export enum AppTab {
  PRD = 'prd',
  AGENT = 'agent',
  N8N = 'n8n',
}

export interface GeneratedContent {
  text: string;
  timestamp: number;
}

export interface PrdFormData {
  projectName: string;
  platform: string;
  coreFeatures: string;
  targetAudience: string;
  technicalConstraints: string;
  additionalContext: string;
}

export interface AgentFormData {
  agentName: string;
  role: string;
  goal: string;
  responsibilities: string;
  tone: string;
  constraints: string;
}

export interface N8nFormData {
  description: string;
  inputStructure: string;
  expectedOutput: string;
}
