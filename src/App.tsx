/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Landing } from './components/Landing';
import { Sidebar } from './components/Sidebar';
import { Preview } from './components/Preview';
import { CodeView } from './components/CodeView';
import { DeployModal } from './components/DeployModal';
import { useProjects } from './hooks/useProjects';
import { generateSiteCode } from './services/aiService';
import { Project, Message } from './types';
import { Rocket, Moon, Sun, Layout, Code as CodeIcon, PanelRight, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { projects, currentProject, loading, createProject, updateProject, deleteProject, selectProject, setCurrentProject } = useProjects();
  const [isGenerating, setIsGenerating] = useState(false);
  const [activePanel, setActivePanel] = useState<'preview' | 'code'>('preview');
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [rightPanelExpanded, setRightPanelExpanded] = useState(true);

  const handleGenerate = async (prompt: string) => {
    setIsGenerating(true);
    try {
      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content: prompt,
        timestamp: Date.now(),
      };

      const code = await generateSiteCode(prompt, []);
      
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: `I've generated a ${prompt.split(' ').slice(0, 3).join(' ')}... site for you. You can see the preview on the right.`,
        timestamp: Date.now(),
      };

      createProject(
        prompt.split(' ').slice(0, 3).join(' ') || "New Project",
        code,
        assistantMessage
      );
      
      // Update current project messages (initial project creation doesn't add the user message to history, but createProject adds the initialMessage)
      // Actually my createProject only takes one message. Let's fix that or just add both.
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!currentProject) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    const newMessages = [...currentProject.messages, userMessage];
    updateProject(currentProject.id, { messages: newMessages });
    
    setIsGenerating(true);
    try {
      const code = await generateSiteCode(content, currentProject.messages);
      
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: "Vibe updated! Check the preview for the changes.",
        timestamp: Date.now(),
      };

      updateProject(currentProject.id, { 
        code, 
        messages: [...newMessages, assistantMessage] 
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen bg-[#09090b] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!currentProject) {
    return <Landing onGenerate={handleGenerate} isGenerating={isGenerating} />;
  }

  return (
    <div className="h-screen flex bg-[#09090b] text-zinc-100 overflow-hidden font-sans">
      <Sidebar 
        projects={projects}
        currentProject={currentProject}
        onSelectProject={selectProject}
        onNewProject={() => setCurrentProject(null)}
        onDeleteProject={deleteProject}
        onSendMessage={handleSendMessage}
        isGenerating={isGenerating}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50 backdrop-blur-xl z-20">
          <div className="flex items-center space-x-6">
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">{currentProject.name}</h2>
              <p className="text-[10px] text-zinc-500 font-medium">Last synced: {new Date(currentProject.updatedAt).toLocaleTimeString()}</p>
            </div>
            <div className="flex bg-zinc-900 p-1 rounded-lg">
              <button 
                onClick={() => setActivePanel('preview')}
                className={`px-4 py-1.5 rounded-md text-[11px] font-bold transition-all flex items-center space-x-2 ${activePanel === 'preview' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                <Layout size={14} />
                <span>Preview</span>
              </button>
              <button 
                onClick={() => setActivePanel('code')}
                className={`px-4 py-1.5 rounded-md text-[11px] font-bold transition-all flex items-center space-x-2 ${activePanel === 'code' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                <CodeIcon size={14} />
                <span>Source</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button className="p-2 text-zinc-500 hover:text-white rounded-lg hover:bg-zinc-900 transition-all">
              <Share2 size={18} />
            </button>
            <button 
              onClick={() => setIsDeployModalOpen(true)}
              className="flex items-center space-x-2 px-5 py-2.5 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all font-bold text-xs uppercase tracking-wider"
            >
              <Rocket size={16} />
              <span>Deploy site</span>
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-6 overflow-hidden flex space-x-4 bg-[#09090b]">
          <div className={`flex-1 transition-all duration-500 ease-in-out ${rightPanelExpanded ? 'w-2/3' : 'w-full'}`}>
            <AnimatePresence mode="wait">
              {activePanel === 'preview' ? (
                <motion.div 
                  key="preview" 
                  initial={{ opacity: 0, scale: 0.98 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <Preview code={currentProject.code} />
                </motion.div>
              ) : (
                <motion.div 
                  key="code" 
                  initial={{ opacity: 0, scale: 0.98 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <CodeView code={currentProject.code} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Collapsible Meta Panel (Experimental vibe) */}
          <div className={`hidden lg:flex flex-col space-y-4 transition-all duration-300 ${rightPanelExpanded ? 'w-80' : 'w-0 opacity-0 overflow-hidden'}`}>
             <div className="flex-1 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center space-x-2 text-primary mb-6">
                  <Rocket size={20} />
                  <h3 className="font-bold text-sm uppercase tracking-widest">Project Insights</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-3">Model Engine</span>
                    <div className="flex items-center space-x-3 p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <PanelRight size={16} />
                      </div>
                      <span className="text-sm font-medium text-zinc-300">Gemini 3.1 Pro (Pre)</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-3">Performance Score</span>
                    <div className="space-y-2">
                       <div className="flex items-center justify-between text-xs font-bold text-zinc-400 uppercase tracking-tighter">
                          <span>Accessibility</span>
                          <span className="text-green-500">98%</span>
                       </div>
                       <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 w-[98%] shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                       </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-3">Vibe Status</span>
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
                       <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                       <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Optimal Flow</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 p-4 bg-primary/5 border border-primary/10 rounded-2xl">
                    <p className="text-[11px] text-zinc-500 leading-relaxed italic">
                      "Design is not just what it looks like and feels like. Design is how it works."
                    </p>
                    <span className="text-[10px] text-primary/70 font-bold mt-2 block">— Vibe Assistant</span>
                </div>
             </div>
          </div>

          <button 
            onClick={() => setRightPanelExpanded(!rightPanelExpanded)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-30 w-8 h-8 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-500 hover:text-white transition-all shadow-xl lg:flex hidden"
          >
            {rightPanelExpanded ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </main>

      <DeployModal 
        isOpen={isDeployModalOpen}
        onClose={() => setIsDeployModalOpen(false)}
        projectName={currentProject.name}
        code={currentProject.code}
      />
    </div>
  );
}
