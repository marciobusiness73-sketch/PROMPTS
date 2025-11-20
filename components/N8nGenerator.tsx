import React, { useState } from 'react';
import { N8nFormData } from '../types';
import { Workflow, Code, Sparkles } from 'lucide-react';

interface N8nGeneratorProps {
  onGenerate: (data: N8nFormData) => void;
  isLoading: boolean;
}

const N8nGenerator: React.FC<N8nGeneratorProps> = ({ onGenerate, isLoading }) => {
  const [formData, setFormData] = useState<N8nFormData>({
    description: '',
    inputStructure: '',
    expectedOutput: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
          <Workflow className="w-6 h-6 text-orange-500" />
          Gerador de Nó n8n (Code Node)
        </h2>
        <p className="text-slate-400 mt-1">Descreva sua ideia com suas palavras e receba o JSON pronto para o n8n.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl">
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-orange-400" />
            Descreva sua ideia (Linguagem Natural)
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={6}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none font-sans text-base leading-relaxed placeholder:text-slate-600"
            placeholder="Exemplo: Eu tenho uma lista de pedidos onde preciso somar o valor total apenas dos itens 'aprovados' e formatar a data para o padrão brasileiro. Se o valor for maior que 1000, adicione uma flag 'VIP'."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Dados de Entrada (Opcional)</label>
            <textarea
              name="inputStructure"
              value={formData.inputStructure}
              onChange={handleChange}
              rows={3}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none font-mono text-xs text-slate-300 placeholder:text-slate-600"
              placeholder={'Cole um exemplo do JSON que entra neste nó, se tiver.\nEx: [{"json": {"id": 1, "status": "ok"}}]'}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Saída Desejada (Opcional)</label>
            <textarea
              name="expectedOutput"
              value={formData.expectedOutput}
              onChange={handleChange}
              rows={3}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none font-mono text-xs text-slate-300 placeholder:text-slate-600"
              placeholder="Detalhes extras sobre como o JSON deve sair.\nEx: Quero apenas os campos 'id' e 'totalFormatado'."
            />
          </div>
        </div>

        <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 text-sm text-orange-200">
          <p className="flex items-start gap-2">
             <span className="font-bold">Instrução:</span> 
             A IA analisará sua descrição e gerará um objeto JSON válido. Basta clicar em "Copiar" no resultado e colar (Ctrl+V) direto na tela do seu fluxo no n8n.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-semibold py-3 rounded-lg shadow-lg shadow-orange-500/20 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Codificando Lógica...
            </>
          ) : (
            <>
              <Code className="w-5 h-5" />
              Gerar JSON para n8n
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default N8nGenerator;