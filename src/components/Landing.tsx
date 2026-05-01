
import React, { useState } from 'react';
import { Send, Sparkles, Layout, Code, Wand2 } from 'lucide-react';
import { TEMPLATES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface LandingProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
}

export const Landing: React.FC<LandingProps> = ({ onGenerate, isGenerating }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isGenerating) {
      onGenerate(input);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#09090b] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-primary/5 rounded-full blur-[80px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 w-full max-w-4xl text-center mb-12"
      >
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-primary mb-6 animate-pulse">
          <Sparkles size={14} />
          <span>v1.0 Early Access</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent leading-none">
          Build anything<br/>
          <span className="italic text-primary font-light">with just a vibe.</span>
        </h1>
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
          The expert AI coding agent that turns your thoughts into production-ready web apps instantly.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="z-10 w-full max-w-3xl mb-16"
      >
        <form onSubmit={handleSubmit} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center p-2 shadow-2xl">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe the website or app you want to build..."
              className="flex-1 bg-transparent border-none text-white text-lg px-6 py-4 focus:ring-0 placeholder:text-zinc-600 font-medium"
            />
            <button 
              type="submit"
              disabled={isGenerating || !input.trim()}
              className="bg-primary text-white p-4 rounded-xl shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center space-x-2 font-bold px-8 disabled:opacity-50"
            >
              {isGenerating ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Generate</span>
                  <Wand2 size={20} />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {TEMPLATES.slice(0, 5).map((t, i) => (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + (i * 0.05) }}
              onClick={() => setInput(t.prompt)}
              className="px-4 py-2 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-500 text-sm hover:border-primary/50 hover:text-white hover:bg-zinc-900 transition-all flex items-center space-x-2"
            >
              <Sparkles size={12} className="text-primary/70" />
              <span>{t.title}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="z-10 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl"
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
            <Layout size={24} />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Instant Previews</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">Watch your ideas come to life in a fully interactive, sandboxed preview window.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
            <MessageSquare size={24} />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Vibe Iteration</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">Don't like the color? Want a new section? Just ask the AI to "shift the vibe."</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 mb-4">
            <Code size={24} />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Clean Codebase</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">Under the hood, we generate clean, production-ready HTML, CSS, and JS.</p>
        </div>
      </motion.div>
      
      {/* Loading overlay for generational start */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#09090b]/80 backdrop-blur-md flex flex-col items-center justify-center"
          >
            <div className="relative w-24 h-24 mb-8">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <div className="absolute inset-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Sparkles size={32} className="text-primary animate-pulse" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Initializing Vibe Engine</h2>
            <p className="text-zinc-400 animate-pulse">Architecting your vision into reality...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Simple icon wrapper for landing usage
const MessageSquare = ({ size, className }: { size: number, className?: string }) => {
  return <Sparkles size={size} className={className} />;
};
