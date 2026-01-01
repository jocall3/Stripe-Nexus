
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import yaml from 'js-yaml';
import Sidebar from './components/Sidebar';
import ResourceHeader from './components/ResourceHeader';
import InsightsPanel from './components/InsightsPanel';
import { STRIPE_RESOURCES_YAML } from './constants';
import { StripeDataMap, AIInsight } from './types';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [isInsightLoading, setIsInsightLoading] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const stripeData = useMemo(() => {
    try {
      const doc = yaml.load(STRIPE_RESOURCES_YAML) as { striperesources: StripeDataMap };
      return doc.striperesources || {};
    } catch (e) {
      console.error("Error parsing YAML:", e);
      return {};
    }
  }, []);

  const allKeys = useMemo(() => Object.keys(stripeData).sort(), [stripeData]);

  const filteredKeys = useMemo(() => {
    if (!searchTerm) return allKeys;
    return allKeys.filter(key => key.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [allKeys, searchTerm]);

  const selectedData = useMemo(() => {
    return selectedKey ? stripeData[selectedKey] : null;
  }, [selectedKey, stripeData]);

  const handleSelectKey = useCallback((key: string) => {
    setSelectedKey(key);
    setInsight(null);
  }, []);

  useEffect(() => {
    if (selectedKey && selectedData) {
      const fetchInsights = async () => {
        setIsInsightLoading(true);
        const res = await geminiService.getResourceInsights(selectedKey, selectedData);
        setInsight(res);
        setIsInsightLoading(false);
      };
      fetchInsights();
    }
  }, [selectedKey, selectedData]);

  const handleCopyJson = () => {
    if (selectedData) {
      navigator.clipboard.writeText(JSON.stringify(selectedData, null, 2));
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        resourceKeys={filteredKeys}
        searchTerm={searchTerm}
        selectedKey={selectedKey}
        onSearchChange={setSearchTerm}
        onSelectKey={handleSelectKey}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10 relative no-scrollbar">
        {copyFeedback && (
          <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-top-4">
            <div className="bg-emerald-500 text-white px-4 py-2 rounded-lg shadow-xl flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm font-bold">Copied to clipboard</span>
            </div>
          </div>
        )}

        {selectedKey ? (
          <div className="max-w-5xl mx-auto space-y-10">
            <ResourceHeader resourceName={selectedKey} onCopy={handleCopyJson} />
            
            {/* Insights Section */}
            <InsightsPanel insight={insight} loading={isInsightLoading} />

            {/* Schema Explorer */}
            <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4" />
                        </svg>
                        Schema Definition
                    </h3>
                    <div className="flex gap-2">
                        <span className="w-3 h-3 rounded-full bg-slate-200"></span>
                        <span className="w-3 h-3 rounded-full bg-slate-200"></span>
                        <span className="w-3 h-3 rounded-full bg-slate-200"></span>
                    </div>
                </div>
                <div className="p-8 bg-slate-50/50">
                    <pre className="text-sm font-mono text-slate-700 overflow-x-auto whitespace-pre-wrap leading-relaxed no-scrollbar p-6 bg-white border border-slate-100 rounded-xl shadow-inner">
                        <code className="block">
                            {JSON.stringify(selectedData, (key, value) => {
                                if (value === null) return "null";
                                return value;
                            }, 4)}
                        </code>
                    </pre>
                </div>
            </section>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-24 h-24 bg-white border border-slate-200 rounded-3xl flex items-center justify-center shadow-xl rotate-3 transform transition-transform hover:rotate-0">
                <svg className="w-12 h-12 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome to Stripe Nexus</h2>
              <p className="text-slate-500 max-w-sm mx-auto">Select a resource from the sidebar to explore its structure, insights, and AI-powered documentation.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mt-8">
                <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex items-start gap-4">
                    <div className="p-2 bg-indigo-50 rounded-lg shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <h4 className="text-sm font-bold text-slate-800">Smart Search</h4>
                        <p className="text-xs text-slate-500">Find any Stripe object instantly</p>
                    </div>
                </div>
                <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex items-start gap-4">
                    <div className="p-2 bg-indigo-50 rounded-lg shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <h4 className="text-sm font-bold text-slate-800">AI Documentation</h4>
                        <p className="text-xs text-slate-500">Gemini-powered code samples</p>
                    </div>
                </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
