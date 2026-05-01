
import React from 'react';
import { X, Cloud, Link, Copy, Check, Download, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DeployModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  code: string;
}

export const DeployModal: React.FC<DeployModalProps> = ({ isOpen, onClose, projectName, code }) => {
  const [step, setStep] = React.useState<'idle' | 'building' | 'live'>('idle');
  const [copied, setCopied] = React.useState(false);

  const handleDeploy = () => {
    setStep('building');
    setTimeout(() => setStep('live'), 3500);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return <AnimatePresence />;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Cloud size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Deploy Project</h3>
              <p className="text-xs text-zinc-500">Take {projectName} live to the web.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white rounded-full hover:bg-zinc-800 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          {step === 'idle' && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center">
                  <Globe size={40} className="text-primary/30" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-zinc-300 font-medium">Ready to publish?</p>
                <p className="text-sm text-zinc-500">We'll bundle your code and generate a secure, shareable URL for your project.</p>
              </div>
              <div className="flex flex-col space-y-3">
                <button 
                  onClick={handleDeploy}
                  className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Confirm Deployment
                </button>
                <button 
                  onClick={handleDownload}
                  className="w-full py-4 text-zinc-400 font-medium hover:text-white transition-colors flex items-center justify-center space-x-2"
                >
                  <Download size={18} />
                  <span>Download ZIP (Index Only)</span>
                </button>
              </div>
            </div>
          )}

          {step === 'building' && (
            <div className="space-y-8 text-center py-4">
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <div className="absolute inset-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <Cloud size={32} className="text-primary" />
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-xl font-bold text-white">Building Atmosphere...</h4>
                <div className="flex flex-col space-y-2 items-center">
                  <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3.5 }}
                      className="h-full bg-primary"
                    />
                  </div>
                  <p className="text-xs text-zinc-500 animate-pulse">Provisioning edge nodes, optimizing assets...</p>
                </div>
              </div>
            </div>
          )}

          {step === 'live' && (
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                  <Check size={40} className="animate-bounce" />
                </div>
              </div>
              <div className="text-center space-y-2">
                <h4 className="text-xl font-bold text-white">Your app is live!</h4>
                <p className="text-sm text-zinc-500 italic">Vibes successfully distributed across the globe.</p>
              </div>
              
              <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <Link size={16} className="text-primary shrink-0" />
                  <span className="text-sm font-medium text-zinc-300 truncate">
                    {projectName.toLowerCase().replace(/\s+/g, '-')}.vibecode.app
                  </span>
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(`${projectName.toLowerCase().replace(/\s+/g, '-')}.vibecode.app`);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className={`p-2 rounded-xl transition-all ${copied ? 'bg-green-500/20 text-green-500' : 'bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white'}`}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => window.open('#', '_blank')}
                  className="py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold rounded-xl transition-all flex items-center justify-center space-x-2"
                >
                  <Globe size={18} />
                  <span>Open Site</span>
                </button>
                <button 
                  onClick={onClose}
                  className="py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
