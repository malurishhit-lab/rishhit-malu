
import React, { useState } from 'react';
import { Project, Message } from '../types';
import { MessageSquare, Plus, History, Trash2, Send, ChevronLeft, ChevronRight, Layout, Code as CodeIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  projects: Project[];
  currentProject: Project | null;
  onSelectProject: (id: string) => void;
  onNewProject: () => void;
  onDeleteProject: (id: string) => void;
  onSendMessage: (content: string) => void;
  isGenerating: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  projects,
  currentProject,
  onSelectProject,
  onNewProject,
  onDeleteProject,
  onSendMessage,
  isGenerating
}) => {
  const [input, setInput] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'history'>('chat');
  const [collapsed, setCollapsed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isGenerating) {
      onSendMessage(input);
      setInput('');
    }
  };

  if (collapsed) {
    return (
      <div className="w-16 flex flex-col items-center py-6 bg-zinc-900 border-r border-zinc-800 transition-all duration-300">
        <button onClick={() => setCollapsed(false)} className="p-2 text-zinc-500 hover:text-white rounded-md">
          <ChevronRight size={20} />
        </button>
        <div className="mt-8 space-y-6">
          <button onClick={onNewProject} className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            <Plus size={20} />
          </button>
          <button onClick={() => { setActiveTab('chat'); setCollapsed(false); }} className="p-2 text-zinc-500 hover:text-white">
            <MessageSquare size={20} />
          </button>
          <button onClick={() => { setActiveTab('history'); setCollapsed(false); }} className="p-2 text-zinc-500 hover:text-white">
            <History size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 flex flex-col bg-[#0c0c0e] border-r border-zinc-800 transition-all duration-300">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white italic">V</div>
          <span className="font-bold text-lg tracking-tight">VibeCode<span className="text-primary italic">.AI</span></span>
        </div>
        <button onClick={() => setCollapsed(true)} className="p-1.5 text-zinc-500 hover:text-white">
          <ChevronLeft size={18} />
        </button>
      </div>

      <div className="px-4 py-2">
        <div className="flex bg-zinc-900 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex-1 flex items-center justify-center space-x-2 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'chat' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <MessageSquare size={14} />
            <span>Chat</span>
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 flex items-center justify-center space-x-2 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'history' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <History size={14} />
            <span>History</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {activeTab === 'chat' ? (
            <motion.div 
              key="chat"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="h-full flex flex-col p-4"
            >
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide">
                {currentProject?.messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[90%] px-3 py-2 rounded-2xl text-[13px] leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-zinc-900 text-zinc-300 rounded-tl-none border border-zinc-800'
                    }`}>
                      {msg.content}
                    </div>
                    <span className="text-[9px] text-zinc-600 mt-1 px-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
                {isGenerating && (
                  <div className="flex flex-col items-start">
                    <div className="bg-zinc-900 text-zinc-300 px-3 py-2 rounded-2xl rounded-tl-none border border-zinc-800 flex items-center space-x-2">
                       <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce"></div>
                      </div>
                      <span className="text-[11px] text-zinc-500 italic">Coding vibes...</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="history"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="h-full flex flex-col p-4 space-y-2 overflow-y-auto"
            >
              <button 
                onClick={onNewProject}
                className="flex items-center space-x-2 w-full p-3 mb-2 rounded-xl border border-dashed border-zinc-700 text-zinc-500 hover:text-white hover:border-primary/50 transition-all text-sm font-medium"
              >
                <Plus size={16} />
                <span>Create New Project</span>
              </button>
              
              {projects.map((project) => (
                <div 
                  key={project.id}
                  onClick={() => onSelectProject(project.id)}
                  className={`group relative flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                    currentProject?.id === project.id 
                      ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/20' 
                      : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex flex-col overflow-hidden">
                    <span className={`text-sm font-medium truncate ${currentProject?.id === project.id ? 'text-primary' : 'text-zinc-300'}`}>
                      {project.name}
                    </span>
                    <span className="text-[10px] text-zinc-600 mt-0.5">
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteProject(project.id); }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-zinc-600 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-zinc-800">
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Edit your vibe..."
            className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 text-sm rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 resize-none h-24 placeholder:text-zinc-600 transition-all font-sans"
          />
          <button 
            type="submit"
            disabled={isGenerating || !input.trim()}
            className="absolute right-2.5 bottom-2.5 p-2 bg-primary text-white rounded-lg shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-[10px] text-zinc-600 mt-3 text-center px-4">
          Describe what you want to change or add features to your site.
        </p>
      </div>
    </div>
  );
};
