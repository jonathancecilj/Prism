import React, { useState, useEffect } from 'react';
import { ProviderId, ChatState, Message } from './types';
import { PROVIDERS } from './constants';
import { PaneWrapper } from './components/PaneWrapper';
import { InputDock } from './components/InputDock';

const App: React.FC = () => {
  // State for each chat provider
  const [chats, setChats] = useState<Record<ProviderId, ChatState>>({
    [ProviderId.ChatGPT]: { messages: [], isTyping: false },
    [ProviderId.Gemini]: { messages: [], isTyping: false },
    [ProviderId.Claude]: { messages: [], isTyping: false },
    [ProviderId.Grok]: { messages: [], isTyping: false },
  });

  const [focusedPane, setFocusedPane] = useState<ProviderId | null>(null);

  // Handle broadcasting a message
  const handleBroadcast = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    // Add user message to all providers
    setChats((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((key) => {
        const id = key as ProviderId;
        next[id] = {
          ...next[id],
          messages: [...next[id].messages, newMessage],
          isTyping: true, // Start loading simulation
        };
      });
      return next;
    });

    // Simulate responses (random delays)
    Object.keys(PROVIDERS).forEach((key) => {
      const id = key as ProviderId;
      setTimeout(() => {
        const responseMessage: Message = {
          id: Date.now().toString() + id,
          role: 'assistant',
          content: generateMockResponse(id, text),
          timestamp: Date.now(),
        };

        setChats((prev) => ({
          ...prev,
          [id]: {
            messages: [...prev[id].messages, responseMessage],
            isTyping: false,
          },
        }));
      }, 1500 + Math.random() * 2500); // Random delay between 1.5s and 4s
    });
  };

  const handleClear = (id: string) => {
      setChats(prev => ({
          ...prev,
          [id]: { messages: [], isTyping: false }
      }));
  };

  // Helper to generate text based on provider personality (Mock)
  const generateMockResponse = (id: ProviderId, query: string): string => {
    const intro = `As ${PROVIDERS[id].name}, here is what I think about "${query.substring(0, 15)}..."`;
    return `${intro} \n\nHere is a detailed breakdown of the request. This is a simulated response to demonstrate the UI layout capabilities of the wrapper application. In a real environment, this text would be replaced by the <webview> content from the specific provider.`;
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#0f0f10] text-white relative overflow-hidden">
      
      {/* Background Gradient/Glow Effect */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none z-0" />

      {/* Main Grid Layout */}
      <main className="flex-1 p-4 pb-28 relative z-10 transition-all duration-500 ease-in-out">
        <div className={`grid h-full w-full gap-4 transition-all duration-500 ${
            focusedPane 
            ? 'grid-cols-1 grid-rows-1' 
            : 'grid-cols-1 md:grid-cols-2 grid-rows-2'
        }`}>
          {Object.values(PROVIDERS).map((provider) => {
            const isVisible = focusedPane ? focusedPane === provider.id : true;
            if (!isVisible) return null;

            return (
              <PaneWrapper
                key={provider.id}
                provider={provider}
                messages={chats[provider.id].messages}
                isTyping={chats[provider.id].isTyping}
                isFocused={focusedPane === provider.id}
                onToggleFocus={() => setFocusedPane(focusedPane === provider.id ? null : provider.id)}
                onClear={handleClear}
              />
            );
          })}
        </div>
      </main>

      {/* Floating Command Center */}
      {/* Fixed type error: 'isTyping' does not exist on type 'unknown' by explicitly typing 'c' */}
      <InputDock onSend={handleBroadcast} disabled={Object.values(chats).some((c: ChatState) => c.isTyping)} />

      {/* Header Overlay (subtle branding) */}
      <div className="fixed top-0 left-0 p-4 pointer-events-none z-50 opacity-30">
          <h1 className="text-xs font-bold tracking-[0.2em] text-white uppercase flex items-center gap-2">
            PRISM <span className="text-blue-500 text-lg leading-none">⬡</span> v1.0
          </h1>
      </div>

    </div>
  );
};

export default App;