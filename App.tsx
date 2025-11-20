import React, { useState, useCallback } from 'react';
import { AppTab, PrdFormData, AgentFormData, N8nFormData } from './types';
import PrdGenerator from './components/PrdGenerator';
import AgentGenerator from './components/AgentGenerator';
import N8nGenerator from './components/N8nGenerator';
import OutputDisplay from './components/OutputDisplay';
import { generatePrdPrompt, generateAgentPrompt, generateN8nCode } from './services/geminiService';
import { Layers, Bot, Workflow, Command } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.PRD);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);
  const [outputTitle, setOutputTitle] = useState('');

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    setGeneratedOutput(null); // Clear output on tab switch
  };

  const handlePrdGenerate = useCallback(async (data: PrdFormData) => {
    setIsLoading(true);
    try {
      const result = await generatePrdPrompt(data);
      setGeneratedOutput(result);
      setOutputTitle(`${data.projectName} - Prompt PRD`);
    } catch (error) {
      alert("Erro ao gerar PRD. Por favor, verifique o console.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAgentGenerate = useCallback(async (data: AgentFormData) => {
    setIsLoading(true);
    try {
      const result = await generateAgentPrompt(data);
      setGeneratedOutput(result);
      setOutputTitle(`${data.agentName} - Prompt de Sistema`);
    } catch (error) {
      alert("Erro ao gerar prompt do Agente.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleN8nGenerate = useCallback(async (data: N8nFormData) => {
    setIsLoading(true);
    try {
      const result = await generateN8nCode(data);
      setGeneratedOutput(result);
      setOutputTitle('Nó de Código n8n (JSON)');
    } catch (error) {
      alert("Erro ao gerar código n8n.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Command className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">PromptMaster Pro</h1>
              <p className="text-xs text-slate-400 font-mono">v1.0.0 | Suíte de Engenharia</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button
            onClick={() => handleTabChange(AppTab.PRD)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === AppTab.PRD
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25 ring-2 ring-primary-500/50'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            Gerador de PRD
          </button>
          <button
            onClick={() => handleTabChange(AppTab.AGENT)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === AppTab.AGENT
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 ring-2 ring-emerald-500/50'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Bot className="w-4 h-4" />
            Agentes de IA
          </button>
          <button
            onClick={() => handleTabChange(AppTab.N8N)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === AppTab.N8N
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/25 ring-2 ring-orange-500/50'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Workflow className="w-4 h-4" />
            Nó de Código n8n
          </button>
        </div>

        {/* Active Component Content */}
        <div className="relative min-h-[400px]">
          {activeTab === AppTab.PRD && (
            <PrdGenerator onGenerate={handlePrdGenerate} isLoading={isLoading} />
          )}
          {activeTab === AppTab.AGENT && (
            <AgentGenerator onGenerate={handleAgentGenerate} isLoading={isLoading} />
          )}
          {activeTab === AppTab.N8N && (
            <N8nGenerator onGenerate={handleN8nGenerate} isLoading={isLoading} />
          )}

          {/* Output Display */}
          {generatedOutput && (
            <div className="mt-8 w-full max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px bg-slate-800 flex-1"></div>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Saída Gerada</span>
                <div className="h-px bg-slate-800 flex-1"></div>
              </div>
              <OutputDisplay 
                content={generatedOutput} 
                title={outputTitle} 
                onClose={() => setGeneratedOutput(null)}
                isJson={activeTab === AppTab.N8N}
              />
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-900 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-600 text-sm">
            Construído com React & Gemini 2.5 Flash | Suíte de Engenharia de Prompt
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;