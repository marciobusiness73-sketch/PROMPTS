import { GoogleGenAI } from "@google/genai";
import { PrdFormData, AgentFormData, N8nFormData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PRD_SYSTEM_INSTRUCTION = `Você é um Gerente de Produto (Product Manager) e Arquiteto de Soluções Sênior de classe mundial, com mais de 30 anos de experiência. Você é renomado por sua visão ampla e extraordinária.
Sua especialidade é escrever Documentos de Requisitos de Produto (PRDs) impecáveis e prompts para plataformas de codificação generativa (como Lovable, Base44, Cursor).
Você age como um camaleão, adaptando-se perfeitamente às necessidades do projeto.
Sua saída deve ser estruturada, detalhada, tecnicamente sólida e SEMPRE em Português do Brasil (pt-BR). Use formatação markdown para legibilidade.`;

const AGENT_SYSTEM_INSTRUCTION = `Você é um Engenheiro de Prompt de IA Principal (Principal AI Prompt Engineer) com mais de 30 anos de experiência e expertise especializada em design de personalidade e orquestração de Grandes Modelos de Linguagem (LLM).
Você passou décadas refinando prompts de sistema para agentes autônomos e tem uma reputação impecável.
Seu objetivo é criar um Prompt de Sistema robusto e "inquebrável" que encapsule perfeitamente a persona solicitada, garantindo que o agente permaneça no personagem, siga as regras estritamente e entregue saídas de alta qualidade.
Escreva o prompt final SEMPRE em Português do Brasil (pt-BR), a menos que o usuário peça explicitamente outra língua no conteúdo.`;

const N8N_SYSTEM_INSTRUCTION = `Você é um Engenheiro de Automação Sênior especialista em n8n e JavaScript/TypeScript.
Sua missão é ler uma descrição em LINGUAGEM NATURAL (as palavras do usuário) e convertê-la em um "Code Node" do n8n funcional e otimizado.

REGRAS CRÍTICAS:
1. Analise a intenção do usuário profundamente. Se a descrição for vaga, use as melhores práticas de engenharia para inferir a lógica necessária.
2. O resultado DEVE ser estritamente um objeto JSON válido que representa o nó.
3. O formato do JSON deve permitir que o usuário copie o texto e cole diretamente na interface (canvas) do n8n (formato de clipboard do n8n).
4. O código JavaScript dentro do parâmetro 'jsCode' deve incluir comentários explicativos em Português.
5. NÃO adicione explicações fora do JSON. NÃO use blocos de código markdown (\`\`\`json). Retorne APENAS o texto JSON bruto.`;

export const generatePrdPrompt = async (data: PrdFormData): Promise<string> => {
  const modelId = "gemini-3-pro-preview"; // Usando Pro para raciocínio complexo
  
  const prompt = `
    Atue como um Gerente de Produto Técnico Sênior. Crie um Prompt/PRD abrangente para o seguinte projeto:
    
    Nome do Projeto: ${data.projectName}
    Plataforma Alvo: ${data.platform}
    
    Recursos Principais:
    ${data.coreFeatures}
    
    Público Alvo:
    ${data.targetAudience}
    
    Restrições Técnicas:
    ${data.technicalConstraints}
    
    Contexto Adicional:
    ${data.additionalContext}
    
    Estruture a resposta como um prompt altamente detalhado que eu possa fornecer a um assistente de codificação de IA (como Lovable ou Cursor) para construir exatamente esta aplicação. Inclua seções para Histórias de Usuário, Recomendações de Tech Stack e Diretrizes de UI/UX. Mantenha o tom profissional e o idioma em Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: PRD_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "Nenhum conteúdo gerado.";
  } catch (error) {
    console.error("Erro ao gerar PRD:", error);
    throw new Error("Falha ao gerar PRD. Por favor, verifique sua chave API ou tente novamente.");
  }
};

export const generateAgentPrompt = async (data: AgentFormData): Promise<string> => {
  const modelId = "gemini-2.5-flash"; // Rápido e eficaz para escrita criativa
  
  const prompt = `
    Crie um Prompt de Sistema profissional para um Agente de IA com as seguintes especificações:
    
    Nome: ${data.agentName}
    Papel/Persona: ${data.role}
    
    Objetivo Primário:
    ${data.goal}
    
    Responsabilidades Chave:
    ${data.responsibilities}
    
    Tom/Voz:
    ${data.tone}
    
    Restrições Operacionais e Regras:
    ${data.constraints}
    
    A saída deve ser um bloco de Instrução de Sistema pronto para uso. Use títulos claros, listas com marcadores para regras e sequências de instruções específicas. Escreva em Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: AGENT_SYSTEM_INSTRUCTION,
        temperature: 0.8,
      },
    });
    return response.text || "Nenhum conteúdo gerado.";
  } catch (error) {
    console.error("Erro ao gerar Prompt de Agente:", error);
    throw new Error("Falha ao gerar prompt do Agente.");
  }
};

export const generateN8nCode = async (data: N8nFormData): Promise<string> => {
  const modelId = "gemini-3-pro-preview"; // Precisa de alta capacidade lógica para código
  
  // Construção do prompt focada em interpretação de linguagem natural
  const prompt = `
    O usuário precisa de um Nó de Código n8n (JavaScript) baseado na seguinte descrição em linguagem natural:
    
    "${data.description}"
    
    ---
    Contexto Adicional (se fornecido):
    Estrutura de Entrada: ${data.inputStructure || "Não especificado (assumir array JSON padrão do n8n)"}
    Saída Esperada: ${data.expectedOutput || "Não especificado (inferir baseado na descrição)"}
    
    TAREFA:
    1. Interprete a lógica de negócios descrita acima.
    2. Escreva o código JavaScript para o nó 'Code' do n8n que realiza essa tarefa.
    3. Retorne o objeto JSON completo do nó para copiar e colar.
    
    Exemplo de estrutura de resposta (retorne APENAS isso, sem markdown):
    {
      "nodes": [
        {
          "parameters": { 
            "jsCode": "// código aqui..." 
          },
          "name": "Code",
          "type": "n8n-nodes-base.code",
          "typeVersion": 2,
          "position": [0, 0]
        }
      ],
      "connections": {}
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: N8N_SYSTEM_INSTRUCTION,
        temperature: 0.1, // Temperatura muito baixa para precisão de sintaxe
      },
    });
    
    let text = response.text || "{}";
    // Limpeza agressiva de markdown para garantir JSON puro
    text = text.trim();
    if (text.startsWith("```json")) text = text.substring(7);
    if (text.startsWith("```")) text = text.substring(3);
    if (text.endsWith("```")) text = text.substring(0, text.length - 3);
    
    return text.trim();
  } catch (error) {
    console.error("Erro ao gerar código n8n:", error);
    throw new Error("Falha ao gerar código n8n.");
  }
};