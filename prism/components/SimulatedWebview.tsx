import React, { useEffect, useRef } from 'react';
import { Message, ProviderConfig } from '../types';
import { getIcon } from '../constants';

interface SimulatedWebviewProps {
  provider: ProviderConfig;
  messages: Message[];
  isTyping: boolean;
}

export const SimulatedWebview: React.FC<SimulatedWebviewProps> = ({ provider, messages, isTyping }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-surface-950/50 backdrop-blur-sm relative">
      {/* Simulation of the actual 3rd party website UI */}
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-surface-300 opacity-60">
           <div className={`p-4 rounded-full mb-4 ${provider.bgColor}`}>
              <div style={{ color: provider.color }}>
                 {getIcon(provider.id, "w-8 h-8")}
              </div>
           </div>
           <h3 className="text-xl font-medium mb-2">How can I help?</h3>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-surface-800 text-white rounded-br-none'
                    : 'text-gray-100 bg-transparent'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div 
                    className="flex items-center gap-2 mb-1 text-xs font-semibold opacity-50 uppercase tracking-wider"
                    style={{ color: provider.color }}
                  >
                    {getIcon(provider.id, "w-3 h-3")} {provider.name}
                  </div>
                )}
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start w-full animate-slide-up">
                <div className="max-w-[85%] px-4 py-3">
                   <div 
                      className="flex items-center gap-2 mb-1 text-xs font-semibold opacity-50 uppercase tracking-wider"
                      style={{ color: provider.color }}
                   >
                     {getIcon(provider.id, "w-3 h-3")} Thinking
                   </div>
                   <div className="flex space-x-1 h-4 items-center">
                     <div className="w-1.5 h-1.5 bg-surface-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                     <div className="w-1.5 h-1.5 bg-surface-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                     <div className="w-1.5 h-1.5 bg-surface-300 rounded-full animate-bounce"></div>
                   </div>
                </div>
             </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
};