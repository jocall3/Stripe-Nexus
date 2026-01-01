
import React from 'react';

interface SidebarProps {
  resourceKeys: string[];
  searchTerm: string;
  selectedKey: string | null;
  onSearchChange: (val: string) => void;
  onSelectKey: (key: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  resourceKeys,
  searchTerm,
  selectedKey,
  onSearchChange,
  onSelectKey,
}) => {
  return (
    <div className="w-80 border-r border-slate-200 bg-white flex flex-col h-full shrink-0 shadow-sm z-10">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">Stripe Nexus</h1>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search resources..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <svg
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-1">
        {resourceKeys.length > 0 ? (
          resourceKeys.map((key) => (
            <button
              key={key}
              onClick={() => onSelectKey(key)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                selectedKey === key
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
              }`}
            >
              {key}
            </button>
          ))
        ) : (
          <div className="text-center py-8 px-4">
            <p className="text-slate-400 text-sm">No resources found matching "{searchTerm}"</p>
          </div>
        )}
      </nav>
      <div className="p-4 bg-slate-50 border-t border-slate-200 text-[10px] text-slate-400 font-medium tracking-wider uppercase flex justify-between items-center">
        <span>Stripe Resources v2.5</span>
        <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            Live Data
        </span>
      </div>
    </div>
  );
};

export default Sidebar;
