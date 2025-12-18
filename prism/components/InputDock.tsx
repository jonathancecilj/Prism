import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Paperclip, Sparkles, Globe, Settings2 } from 'lucide-react';

interface InputDockProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export const InputDock: React.FC<InputDockProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!text.trim() || disabled) return;
    onSend(text);
    setText('');
    // Reset height
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [text]);

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
      <div 
        className={`
            w-full max-w-4xl transition-all duration-300 ease-out-expo
            bg-[#1e1e20] border border-surface-800/60
            rounded-[2rem] shadow-2xl shadow-black/50
            backdrop-blur-xl
            ${isFocused ? 'scale-[1.01] border-surface-600' : 'scale-100'}
        `}
      >
        <div className="flex flex-col p-2">
            
            {/* Input Area */}
            <div className="flex items-end gap-2 px-2">
                <button className="p-3 mb-1 text-surface-300 hover:text-white hover:bg-surface-800 rounded-full transition-colors">
                    <Paperclip className="w-5 h-5" />
                </button>
                
                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Broadcast to all agents..."
                    disabled={disabled}
                    rows={1}
                    className="flex-1 max-h-[120px] py-3.5 bg-transparent text-white placeholder-surface-300/50 resize-none outline-none text-base border-none focus:ring-0"
                />

                <div className="flex items-end gap-1 mb-1">
                    {!text ? (
                        <button className="p-3 text-surface-300 hover:text-white hover:bg-surface-800 rounded-full transition-colors">
                            <Mic className="w-5 h-5" />
                        </button>
                    ) : (
                        <button 
                            onClick={handleSubmit}
                            disabled={disabled}
                            className={`p-3 rounded-full transition-all duration-200 ${disabled ? 'bg-surface-800 text-surface-300' : 'bg-white text-black hover:bg-gray-200 shadow-lg shadow-white/10'}`}
                        >
                            <Send className="w-5 h-5 ml-0.5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Utility Bar (collapsed usually, visible here for detail) */}
            <div className="flex items-center justify-between px-4 py-1.5 border-t border-white/5 mt-1">
                 <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-surface-300 bg-surface-800/50 hover:bg-surface-800 hover:text-white transition-colors border border-white/5">
                        <Sparkles className="w-3 h-3 text-brand-gemini" />
                        <span>Enhance Prompt</span>
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-surface-300 bg-surface-800/50 hover:bg-surface-800 hover:text-white transition-colors border border-white/5">
                        <Globe className="w-3 h-3" />
                        <span>Web Search</span>
                    </button>
                 </div>
                 <div className="text-[10px] text-surface-300 flex items-center gap-2">
                    <span>4 Agents Ready</span>
                    <Settings2 className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};