
import React, { useState } from 'react';
import { Smartphone, Tablet, Monitor, RefreshCw } from 'lucide-react';

interface PreviewProps {
  code: string;
}

export const Preview: React.FC<PreviewProps> = ({ code }) => {
  const [device, setDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [key, setKey] = useState(0);

  const deviceWidths = {
    mobile: '375px',
    tablet: '768px',
    desktop: '100%',
  };

  return (
    <div className="flex flex-col h-full bg-[#0c0c0e] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setDevice('mobile')}
            className={`p-1.5 rounded-md transition-colors ${device === 'mobile' ? 'bg-primary/20 text-primary' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Smartphone size={18} />
          </button>
          <button 
            onClick={() => setDevice('tablet')}
            className={`p-1.5 rounded-md transition-colors ${device === 'tablet' ? 'bg-primary/20 text-primary' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Tablet size={18} />
          </button>
          <button 
            onClick={() => setDevice('desktop')}
            className={`p-1.5 rounded-md transition-colors ${device === 'desktop' ? 'bg-primary/20 text-primary' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Monitor size={18} />
          </button>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-medium">Live Preview</span>
          <button 
            onClick={() => setKey(k => k + 1)}
            className="p-1.5 text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto bg-zinc-950 flex justify-center p-4">
        <div 
          className="bg-white transition-all duration-300 shadow-xl rounded-sm overflow-hidden h-full"
          style={{ width: deviceWidths[device] }}
        >
          <iframe
            key={key}
            title="preview"
            srcDoc={code}
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-modals allow-forms"
          />
        </div>
      </div>
    </div>
  );
};
