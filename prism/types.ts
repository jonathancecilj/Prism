export enum ProviderId {
  ChatGPT = 'chatgpt',
  Gemini = 'gemini',
  Claude = 'claude',
  Grok = 'grok'
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ProviderConfig {
  id: ProviderId;
  name: string;
  color: string;
  bgColor: string;
  icon: string;
  description: string;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
}