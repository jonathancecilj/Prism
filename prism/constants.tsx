import React from 'react';
import { ProviderId, ProviderConfig } from './types';
import { Sparkles, Bot, Zap, BrainCircuit } from 'lucide-react';

export const PROVIDERS: Record<ProviderId, ProviderConfig> = {
  [ProviderId.ChatGPT]: {
    id: ProviderId.ChatGPT,
    name: 'ChatGPT',
    color: '#10a37f',
    bgColor: 'bg-[#10a37f]/10',
    icon: 'Bot',
    description: 'OpenAI GPT-4o'
  },
  [ProviderId.Gemini]: {
    id: ProviderId.Gemini,
    name: 'Gemini',
    color: '#4E88D4',
    bgColor: 'bg-[#4E88D4]/10',
    icon: 'Sparkles',
    description: 'Google Gemini Pro'
  },
  [ProviderId.Claude]: {
    id: ProviderId.Claude,
    name: 'Claude',
    color: '#D97757',
    bgColor: 'bg-[#D97757]/10',
    icon: 'BrainCircuit',
    description: 'Anthropic Sonnet'
  },
  [ProviderId.Grok]: {
    id: ProviderId.Grok,
    name: 'Grok',
    color: '#ffffff',
    bgColor: 'bg-white/5',
    icon: 'Zap',
    description: 'xAI Grok'
  }
};

export const getIcon = (providerId: ProviderId, className?: string) => {
  const props = { className };
  switch (providerId) {
    case ProviderId.ChatGPT: return <Bot {...props} />;
    case ProviderId.Gemini: return <Sparkles {...props} />;
    case ProviderId.Claude: return <BrainCircuit {...props} />;
    case ProviderId.Grok: return <Zap {...props} />;
    default: return <Bot {...props} />;
  }
};