import React, { useState } from 'react';
import { PrdFormData } from '../types';
import { Layers, Sparkles } from 'lucide-react';

interface PrdGeneratorProps {
  onGenerate: (data: PrdFormData) => void;
  isLoading: boolean;
}

const PrdGenerator: React.FC<PrdGeneratorProps> = ({ onGenerate, isLoading }) => {
  const [formData, setFormData] = useState<PrdFormData>({
    projectName: '',
    platform: 'Lovable',
    coreFeatures: '',
    targetAudience: '',
    technicalConstraints: '',
    additionalContext: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
          <Layers className="w-6 h-6 text-primary-500" />
          Gerador de PRD & Specs de Plataforma
        </h2>
        <p className="text-slate-400 mt-1">Crie prompts abrangentes para plataformas de codificação com IA como Lovable, Base44 e outras.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Nome do Projeto</label>
            <input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              required
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
              placeholder="ex: Dashboard Super SaaS"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Plataforma Alvo</label>
            <div className="relative">
              <select
                name="platform"
                value={formData.platform}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none appearance-none"
              >
                <option value="Lovable">Lovable (React/Supabase)</option>
                <option value="Base44">Base 44</option>
                <option value="Cursor">Cursor / Windsurf</option>
                <option value="Bolt">Bolt.new</option>
                <option value="General">PRD Geral</option>
              </select>
              <div className="absolute right-3 top-3 pointer-events-none">
                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Recursos Principais</label>
          <textarea
            name="coreFeatures"
            value={formData.coreFeatures}
            onChange={handleChange}
            required
            rows={4}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none resize-y"
            placeholder="Liste as funcionalidades principais (ex: Autenticação de Usuário, Integração de Pagamento, Chat em Tempo Real...)"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Público Alvo</label>
            <input
              type="text"
              name="targetAudience"
              value={formData.targetAudience}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
              placeholder="ex: Pequenos Empresários, Desenvolvedores"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Restrições Técnicas</label>
            <input
              type="text"
              name="technicalConstraints"
              value={formData.technicalConstraints}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
              placeholder="ex: Deve usar Tailwind, Postgres, Mobile First"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Contexto Adicional</label>
          <textarea
            name="additionalContext"
            value={formData.additionalContext}
            onChange={handleChange}
            rows={2}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
            placeholder="Quaisquer preferências de design, inspirações ou regras de negócio específicas..."
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white font-semibold py-3 rounded-lg shadow-lg shadow-primary-500/20 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Engenheirando Prompt...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Gerar PRD Profissional
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default PrdGenerator;