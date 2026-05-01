
import React from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeViewProps {
  code: string;
}

export const CodeView: React.FC<CodeViewProps> = ({ code }) => {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0c0c0e] border border-zinc-800 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
        <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-medium font-mono">index.html</span>
        <button 
          onClick={copyToClipboard}
          className="flex items-center space-x-1.5 px-2 py-1 text-[10px] font-medium text-zinc-400 hover:text-white transition-colors bg-zinc-800 hover:bg-zinc-700 rounded"
        >
          {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy Code'}</span>
        </button>
      </div>
      <div className="flex-1 overflow-hidden p-0 relative">
        <pre className="h-full overflow-auto p-4 text-[13px] leading-relaxed font-mono text-zinc-300 selection:bg-primary/30">
          <code>{code}</code>
        </pre>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-zinc-950/20 to-transparent" />
      </div>
    </div>
  );
};
