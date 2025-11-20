import React, { useState } from 'react';
import { AgentFormData } from '../types';
import { Bot, Zap } from 'lucide-react';

interface AgentGeneratorProps {
  onGenerate: (data: AgentFormData) => void;
  isLoading: boolean;
}

const AgentGenerator: React.FC<AgentGeneratorProps> = ({ onGenerate, isLoading }) => {
  const [formData, setFormData] = useState<AgentFormData>({
    agentName: '',
    role: '',
    goal: '',
    responsibilities: '',
    tone: '',
    constraints: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Bot className="w-6 h-6 text-emerald-500" />
          Arquiteto de Agentes de IA
        </h2>
        <p className="text-slate-400 mt-1">Projete prompts de sistema inquebráveis para agentes de IA especializados.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Nome do Agente</label>
            <input
              type="text"
              name="agentName"
              value={formData.agentName}
              onChange={handleChange}
              required
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
              placeholder="ex: Codex"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Papel / Persona</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
              placeholder="ex: Engenheiro Backend Python Sênior"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Objetivo Primário</label>
          <textarea
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            required
            rows={3}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
            placeholder="Qual é a coisa mais importante que este agente deve alcançar?"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Responsabilidades Chave</label>
          <textarea
            name="responsibilities"
            value={formData.responsibilities}
            onChange={handleChange}
            rows={3}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
            placeholder="Liste tarefas específicas (ex: Refatorar código, Escrever testes unitários, Documentar API)"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Tom & Voz</label>
            <input
              type="text"
              name="tone"
              value={formData.tone}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
              placeholder="ex: Profissional, Conciso, Sarcástico"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Restrições</label>
            <input
              type="text"
              name="constraints"
              value={formData.constraints}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
              placeholder="ex: Nunca usar Markdown, Máximo de 50 palavras"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-3 rounded-lg shadow-lg shadow-emerald-500/20 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Projetando Persona...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Construir Prompt de Sistema
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default AgentGenerator;