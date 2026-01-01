
import React from 'react';

interface ResourceHeaderProps {
  resourceName: string;
  onCopy: () => void;
}

const ResourceHeader: React.FC<ResourceHeaderProps> = ({ resourceName, onCopy }) => {
  return (
    <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-200">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase tracking-wider">Resource Object</span>
          <span className="text-slate-400 text-xs font-medium">v1/objects</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{resourceName}</h2>
      </div>
      <div className="flex items-center gap-3">
        <button 
          onClick={onCopy}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm active:scale-95"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          Copy JSON
        </button>
      </div>
    </div>
  );
};

export default ResourceHeader;
