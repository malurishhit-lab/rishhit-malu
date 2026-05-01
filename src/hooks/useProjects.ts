
import { useState, useEffect } from 'react';
import { Project, Message } from '../types';

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedProjects = localStorage.getItem('vibe_projects');
    if (savedProjects) {
      try {
        const parsed = JSON.parse(savedProjects);
        setProjects(parsed);
      } catch (e) {
        console.error("Failed to parse projects", e);
      }
    }
    setLoading(false);
  }, []);

  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem('vibe_projects', JSON.stringify(updatedProjects));
  };

  const createProject = (name: string, initialCode: string, initialMessage: Message) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name,
      code: initialCode,
      messages: [initialMessage],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updated = [newProject, ...projects];
    saveProjects(updated);
    setCurrentProject(newProject);
    return newProject;
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    const updated = projects.map(p => {
      if (p.id === id) {
        const newProj = { ...p, ...updates, updatedAt: Date.now() };
        if (currentProject?.id === id) setCurrentProject(newProj);
        return newProj;
      }
      return p;
    });
    saveProjects(updated);
  };

  const deleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id);
    saveProjects(updated);
    if (currentProject?.id === id) setCurrentProject(null);
  };

  const selectProject = (id: string) => {
    const project = projects.find(p => p.id === id);
    if (project) setCurrentProject(project);
  };

  return {
    projects,
    currentProject,
    loading,
    createProject,
    updateProject,
    deleteProject,
    selectProject,
    setCurrentProject
  };
};
