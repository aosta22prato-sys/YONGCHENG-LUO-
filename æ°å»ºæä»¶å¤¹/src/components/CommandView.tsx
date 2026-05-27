import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Lightbulb, Keyboard, Mic, Send, Disc, Sparkles, Code, Play } from 'lucide-react';
import { RuntimeActionLog } from '../types';

interface CommandViewProps {
  onAddLog: (log: RuntimeActionLog) => void;
  onNavigateToTab: (tab: any) => void;
  onChangeThemePreset?: (theme: string) => void;
}

export const CommandView: React.FC<CommandViewProps> = ({
  onAddLog,
  onNavigateToTab,
  onChangeThemePreset
}) => {
  const [inputValue, setInputValue] = useState('');
  const [voiceActive, setVoiceActive] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    'AI Command Ready. Input command or bind voice key.',
    'System matching: "Ctrl + K" hotkey bound.'
  ]);

  // AI Parser diagnostics
  const [parsedBlock, setParsedBlock] = useState<any>(null);
  const [isParsing, setIsParsing] = useState(false);

  // Suggested / Example Commands
  const sampleCommands = [
    { text: '打开订单', desc: 'action: navigate ➔ target: orders' },
    { text: '查看退款', desc: 'action: navigate ➔ target: refunds' },
    { text: '创建商品', desc: 'action: api-call ➔ command: create-product' },
    { text: '切换黑金主题', desc: 'action: custom ➔ theme: black-gold' },
    { text: '查看高风险订单', desc: 'action: query ➔ type: high-risk' }
  ];

  const handleVoiceToggle = () => {
    setVoiceActive(!voiceActive);
    if (!voiceActive) {
      setConsoleLogs(prev => ['[SYSTEM] Active voice streaming node: Listening...', ...prev]);
      // After some delay, mock typing the command
      setTimeout(() => {
        setInputValue('切换黑金主题');
        setVoiceActive(false);
        setConsoleLogs(prev => ['[System] Voice sequence parsed with 98% confidence: "切换黑金主题"', ...prev]);
      }, 2500);
    }
  };

  const handleExecuteCommand = (commandStr: string) => {
    if (!commandStr.trim()) return;
    setIsParsing(true);
    setConsoleLogs(prev => [`[EXEC] Dispatching prompt: "${commandStr}"`, ...prev]);

    setTimeout(() => {
      let resolvedAction = 'api-call';
      let resolvedPayload = '{}';
      let routeTarget = '';

      if (commandStr.includes('订单') || commandStr.toLowerCase().includes('order')) {
        resolvedAction = 'navigate';
        resolvedPayload = '{"target": "orders"}';
        routeTarget = 'logs animate /orders';
        // navigate route
        onNavigateToTab('logs');
        onAddLog({
          id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'navigate',
          payload: '{"target": "orders"}',
          merchantId: 'MRCH-901',
          status: 'success',
          executor: 'Navigation Agent'
        });
      } else if (commandStr.includes('退款') || commandStr.toLowerCase().includes('refund')) {
        resolvedAction = 'navigate';
        resolvedPayload = '{"target": "refunds"}';
        routeTarget = 'logs animate /refunds';
        onNavigateToTab('logs');
        onAddLog({
          id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'navigate',
          payload: '{"target": "refunds"}',
          merchantId: 'MRCH-902',
          status: 'success',
          executor: 'Navigation Agent'
        });
      } else if (commandStr.includes('商品') || commandStr.toLowerCase().includes('product')) {
        resolvedAction = 'tool-call';
        resolvedPayload = '{"tool": "create-product", "meta": {"title": "Autonomous Generated Product"}}';
        onNavigateToTab('queues');
        onAddLog({
          id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'tool-call',
          payload: '{"tool": "create-product"}',
          merchantId: 'MRCH-901',
          status: 'success',
          executor: 'Product Agent'
        });
      } else if (commandStr.includes('主题') || commandStr.toLowerCase().includes('theme')) {
        resolvedAction = 'theme-generation';
        resolvedPayload = '{"preset": "black_gold", "color": "#7CFFF6"}';
        if (onChangeThemePreset) onChangeThemePreset('black_gold');
        onAddLog({
          id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'generate-theme',
          payload: '{"preset": "black_gold"}',
          merchantId: 'MRCH-903',
          status: 'success',
          executor: 'Theme Agent'
        });
        alert('🎨 黑金主题(Dark Obsidian Theme) has been fully loaded in memory! Background and glowing cyans aligned.');
      } else {
        resolvedAction = 'query';
        resolvedPayload = `{"text": "${commandStr}"}`;
      }

      setParsedBlock({
        action: resolvedAction,
        payload: JSON.parse(resolvedPayload),
        merchantId: 'MRCH-901'
      });

      setConsoleLogs(prev => [
        `[PARSED] Gemini response parsed. Code: router.push("${routeTarget || 'logs'}")`,
        ...prev
      ]);

      setIsParsing(false);
      setInputValue('');
    }, 1200);
  };

  return (
    <div className="space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs">
      
      {/* Title */}
      <div className="border-b border-[#1a1b1e] pb-4">
        <h2 className="text-sm font-bold text-[#F5F7FA] uppercase tracking-widest flex items-center gap-2">
          <Terminal className="h-4.5 w-4.5 text-[#7CFFF6]" />
          AI COMMAND CENTER
        </h2>
        <p className="text-[10px] text-[#8B93A1] mt-0.5">
          Orchestrate system paths, trigger tools, and process POST /runtime/action parameters directly.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        
        {/* Command bar input (Raycast style) */}
        <div className="md:col-span-3 space-y-4">
          <span className="text-[9px] font-bold text-[#8B93A1] uppercase tracking-widest block">RAYCAST TERMINAL CONSOLE</span>
          
          <div className="bg-[#111214] border border-[#1a1b1e] hover:border-[#7CFFF6]/50 p-4 rounded-xl space-y-4 transition duration-200">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Type command line action..."
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleExecuteCommand(inputValue)}
                className="w-full bg-[#0B0B0C] text-[#F5F7FA] placeholder-[#8B93A1] border border-[#1a1b1e] focus:border-[#7CFFF6] p-3 text-sm focus:outline-hidden rounded"
              />
              
              {/* Voice indicator / Mic button */}
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`absolute right-3 p-1.5 rounded border transition duration-155 ${
                  voiceActive 
                    ? 'bg-red-500 text-white animate-pulse border-red-500' 
                    : 'bg-[#111214] text-[#8B93A1] border-[#1a1b1e] hover:text-[#7CFFF6]'
                }`}
                title="Trigger voice translation simulation"
              >
                <Mic className="h-4 w-4" />
              </button>
            </div>

            {/* If voice active, render simulated waveform */}
            {voiceActive && (
              <div className="flex items-center justify-center space-x-1.5 bg-[#0B0B0C] p-3 rounded border border-red-500/20 text-red-400">
                <span className="h-3 w-0.5 bg-red-400 animate-bounce delay-75"></span>
                <span className="h-4 w-0.5 bg-red-400 animate-bounce"></span>
                <span className="h-5 w-0.5 bg-red-400 animate-bounce delay-100"></span>
                <span className="h-3.5 w-0.5 bg-red-400 animate-bounce delay-150"></span>
                <span className="text-[10px] tracking-widest uppercase font-bold text-red-400 font-mono pl-3">STREAMING VOICE ANALYZER...</span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-[9px] text-[#8B93A1]">Ready to route via Runtime Layer</span>
              <button
                onClick={() => handleExecuteCommand(inputValue)}
                className="px-3 py-1.5 bg-[#0B0B0C] text-[#7CFFF6] border border-[#1a1b1e] hover:border-[#7CFFF6] active:scale-95"
              >
                DISPATCH RUNTIME
              </button>
            </div>
          </div>

          {/* Quick Examples Selection Grid */}
          <div className="bg-[#111214] border border-[#1a1b1e] p-4 rounded-xl space-y-3">
            <span className="text-[9px] font-bold text-[#8B93A1] uppercase tracking-widest block">SAMPLE COMMAND QUICK-TRIGGERS</span>
            <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 text-[11px] font-mono">
              {sampleCommands.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputValue(item.text);
                    handleExecuteCommand(item.text);
                  }}
                  className="p-2.5 bg-[#0B0B0C] hover:bg-[#1a1b1e] border border-[#1a1b1e] text-left hover:border-[#7CFFF6] rounded transition duration-150 flex flex-col"
                >
                  <strong className="text-[#F5F7FA] font-bold text-glow">{item.text}</strong>
                  <span className="text-[8px] text-[#8B93A1] mt-0.5">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: AI Parser diagnostics output */}
        <div className="md:col-span-2 space-y-4">
          <span className="text-[9px] font-bold text-[#8B93A1] uppercase tracking-widest block">RUNTIME INTENT LAYER DIAGNOSTICS</span>
          
          <div className="bg-[#111214] border border-[#1a1b1e] p-5 rounded-xl space-y-4 h-full flex flex-col justify-between">
            <div>
              <span className="text-[8px] font-black text-[#7CFFF6] tracking-widest uppercase block mb-1">JSON Action Payload Output</span>
              
              {isParsing ? (
                <div className="p-4 bg-[#0B0B0C] rounded border border-[#1a1b1e] flex flex-col items-center justify-center space-y-2 h-44 text-[#8B93A1]">
                  <Disc className="h-5 w-5 animate-spin text-[#7CFFF6]" />
                  <span>Gemini LLM analyzing intent...</span>
                </div>
              ) : parsedBlock ? (
                <pre className="p-4 bg-[#0B0B0C] rounded border border-[#7CFFF6]/20 text-[#7CFFF6] overflow-x-auto text-[11px] select-text">
                  {JSON.stringify(parsedBlock, null, 2)}
                </pre>
              ) : (
                <div className="p-4 bg-[#0B0B0C] rounded border border-[#1a1b1e] leading-relaxed text-[#8B93A1] italic text-center h-44 flex items-center justify-center">
                  Output diagnostic pipeline empty.<br />Select or type an instruction to inspect.
                </div>
              )}
            </div>

            {/* Console Log display */}
            <div className="pt-3 border-t border-[#1a1b1e] space-y-1">
              <span className="text-[8px] font-bold text-[#8B93A1] uppercase tracking-wider block">Terminal Event Feed</span>
              <div className="bg-[#0B0B0C] p-3 rounded text-[10px] text-[#8B93A1] h-32 overflow-y-auto font-mono space-y-1">
                {consoleLogs.map((log, index) => {
                  const isSystem = log.includes('[System]') || log.includes('[PARSED]') || log.includes('[EXEC]');
                  return (
                    <div key={index} className={isSystem ? 'text-[#7CFFF6]' : 'text-[#8B93A1]'}>
                      {log}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
