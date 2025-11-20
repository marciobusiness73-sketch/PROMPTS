import React, { useState } from 'react';
import { Copy, Check, X } from 'lucide-react';

interface OutputDisplayProps {
  content: string;
  title: string;
  onClose: () => void;
  isJson?: boolean;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ content, title, onClose, isJson = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <div className="mt-8 bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-500">
      <div className="bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-700">
        <h3 className="font-semibold text-slate-200">{title}</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-colors ${
              copied 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                : 'bg-slate-700 hover:bg-slate-600 text-slate-300 border border-slate-600'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="p-0 overflow-x-auto">
        <pre className={`p-6 text-sm font-mono leading-relaxed text-slate-300 ${isJson ? 'text-orange-100' : 'whitespace-pre-wrap'}`}>
          {content}
        </pre>
      </div>
    </div>
  );
};

export default OutputDisplay;