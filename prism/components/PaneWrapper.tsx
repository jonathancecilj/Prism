import React from 'react';
import { ProviderConfig, Message } from '../types';
import { getIcon } from '../constants';
import { Maximize2, Minimize2, RotateCcw, Volume2, MoreVertical } from 'lucide-react';
import { SimulatedWebview } from './SimulatedWebview';

interface PaneWrapperProps {
  provider: ProviderConfig;
  messages: Message[];
  isTyping: boolean;
  isFocused: boolean;
  onToggleFocus: (id: string) => void;
  onClear: (id: string) => void;
}

export const PaneWrapper: React.FC<PaneWrapperProps> = ({
  provider,
  messages,
  isTyping,
  isFocused,
  onToggleFocus,
  onClear
}) => {
  return (
    <div
      className={`relative flex flex-col h-full w-full overflow-hidden transition-all duration-500 ease-in-out border border-surface-800 bg-surface-900 shadow-xl group
      ${isFocused ? 'z-40' : 'z-0 hover:border-surface-600'}
      rounded-[1.5rem]`} 
    >
      {/* Material Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-surface-900 border-b border-surface-800 select-none">
        <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg ${provider.bgColor} transition-colors group-hover:bg-opacity-20`}>
                {getIcon(provider.id, `w-4 h-4 text-[${provider.color}]`)}
            </div>
            <span className="text-sm font-medium tracking-wide text-gray-200">
                {provider.name}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-surface-300 border border-surface-800 px-1.5 py-0.5 rounded ml-2">
                Live
            </span>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
            <button 
                onClick={() => onClear(provider.id)}
                className="p-1.5 rounded-full hover:bg-surface-800 text-surface-300 hover:text-white transition-colors" title="Clear Chat">
                <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 rounded-full hover:bg-surface-800 text-surface-300 hover:text-white transition-colors" title="Mute">
                <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button 
                onClick={() => onToggleFocus(provider.id)}
                className="p-1.5 rounded-full hover:bg-surface-800 text-surface-300 hover:text-white transition-colors" 
                title={isFocused ? "Restore Grid" : "Focus Pane"}
            >
                {isFocused ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button className="p-1.5 rounded-full hover:bg-surface-800 text-surface-300 hover:text-white transition-colors">
                <MoreVertical className="w-3.5 h-3.5" />
            </button>
        </div>
      </div>

      {/* Main Content Area (Webview Placeholder) */}
      <div className="flex-1 relative">
        <SimulatedWebview 
            provider={provider} 
            messages={messages} 
            isTyping={isTyping} 
        />
        
        {/* Loading/Active Indicator strip at top of webview */}
        {isTyping && (
             <div 
                className="absolute top-0 left-0 h-0.5 w-full animate-pulse-slow" 
                style={{ backgroundColor: provider.color }}
             />
        )}
      </div>
    </div>
  );
};