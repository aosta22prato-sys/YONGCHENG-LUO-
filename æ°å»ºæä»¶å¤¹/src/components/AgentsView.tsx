import React, { useState } from 'react';
import { Bot, Cpu, Briefcase, Zap, CheckCircle, Activity, Circle, Terminal } from 'lucide-react';
import { AgentInfo } from '../types';

interface AgentsViewProps {
  agents: AgentInfo[];
  onAgentsChange?: (updated: AgentInfo[]) => void;
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const AgentsView: React.FC<AgentsViewProps> = ({
  agents,
  onAgentsChange,
  currentTheme = 'ceramic_white'
}) => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>('marketing-agent');
  const activeAgent = agents.find(a => a.id === selectedAgentId) || agents[0];

  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const textMutedStyle = isLight ? 'text-slate-500' : isSage ? 'text-[#A2AEA7]' : 'text-[#8B93A1]';
  const textPrimaryStyle = isLight ? 'text-slate-900' : isSage ? 'text-[#ECF0EC]' : 'text-[#F5F7FA]';

  const containerStyle = isLight 
    ? 'bg-white border-slate-200 shadow-xs text-slate-900 rounded-lg' 
    : isSage
    ? 'bg-[#181D1A] border-[#2B3530] text-[#ECF0EC]' 
    : 'bg-[#111214] border-neutral-850 text-[#F5F7FA]';

  const headingBorder = isLight ? 'border-slate-200' : isSage ? 'border-[#2B3530]' : 'border-[#1a1b1e]';
  const innerBgStyle = isLight ? 'bg-slate-50 border-slate-200 rounded-lg' : isSage ? 'bg-[#121614] border-[#2B3530]' : 'bg-[#0B0B0C] border-neutral-850';

  const getStatusBadge = (status: 'idle' | 'executing' | 'paused' | 'error') => {
    switch(status) {
      case 'executing':
        return <span className="text-emerald-550 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded text-[9px] uppercase font-bold animate-pulse">● EXECUTING</span>;
      case 'idle':
        return <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold border ${isLight ? 'text-slate-500 bg-slate-100 border-slate-200' : 'text-[#8B93A1] bg-[#1a1b1e] border-[#292a2d]'}`}>● STANDBY</span>;
      case 'paused':
        return <span className="text-amber-500 bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 rounded text-[9px] uppercase font-bold">■ PAUSED</span>;
      case 'error':
        return <span className="text-red-500 bg-red-400/10 border border-red-500/25 px-2 py-0.5 rounded text-[9px] uppercase font-bold">▲ ERROR</span>;
    }
  };

  const handleToggleAgentState = (agentId: string) => {
    if (!onAgentsChange) return;
    const updated = agents.map(a => {
      if (a.id === agentId) {
        let nextStatus: AgentInfo['status'] = 'idle';
        if (a.status === 'idle') nextStatus = 'executing';
        else if (a.status === 'executing') nextStatus = 'paused';
        else if (a.status === 'paused') nextStatus = 'idle';
        
        return {
          ...a,
          status: nextStatus,
          logs: [
            `[${new Date().toLocaleTimeString()}] Status transition manually triggered to [${nextStatus.toUpperCase()}]`,
            ...a.logs
          ]
        };
      }
      return a;
    });
    onAgentsChange(updated);
  };

  return (
    <div className={`space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs ${isLight ? 'text-slate-900 border-slate-200' : 'text-[#D9DBDB]'}`}>
      
      {/* Page Title */}
      <div className={`border-b pb-4 ${headingBorder}`}>
        <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
          <Bot className="h-4.5 w-4.5 text-[#7CFFF6]" />
          MULTI-AGENT AUTONOMOUS MESH
        </h2>
        <p className={`text-[10px] mt-0.5 ${textMutedStyle}`}>
          Review, trigger, and inspect state boundaries across 6 self-governing LLM application handlers.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Left Column: List of 6 Agents */}
        <div className="space-y-2 lg:col-span-1">
          <span className={`text-[9px] font-bold tracking-widest uppercase block mb-1 ${textMutedStyle}`}>CHOOSE AGENT NODE</span>
          {agents.map((agent) => {
            const isSelected = agent.id === selectedAgentId;
            return (
              <button
                key={agent.id}
                onClick={() => setSelectedAgentId(agent.id)}
                className={`w-full text-left p-3.5 rounded border transition duration-150 flex flex-col justify-between cursor-pointer ${
                  isSelected 
                    ? isLight 
                      ? 'bg-white border-blue-500 shadow-md text-slate-900'
                      : isSage
                      ? 'bg-[#1F2621] border-[#7DFFB6] text-[#ECF0EC]'
                      : 'bg-[#111214] border-[#7CFFF6]/50 shadow-[0_0_12px_rgba(124,255,246,0.08)] text-[#F5F7FA]' 
                    : isLight
                    ? 'bg-white/80 border-slate-150 text-slate-700 hover:border-slate-350 hover:bg-white'
                    : 'bg-[#111214]/50 border-neutral-850 text-[#D9DBDB] hover:border-[#292a2d] hover:bg-[#111214]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold text-xs tracking-wide">{agent.name}</span>
                  {getStatusBadge(agent.status)}
                </div>
                
                <div className={`mt-3 flex items-center justify-between text-[9px] font-mono w-full ${textMutedStyle}`}>
                  <span>MODEL: <strong className={isLight ? 'text-slate-800' : 'text-[#D9DBDB]'}>{agent.model}</strong></span>
                  <span>TASKS: <strong className={isLight ? 'text-slate-800' : 'text-[#D9DBDB]'}>{agent.taskCount}</strong></span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: In-depth Agent Details */}
        <div className={`p-5 rounded space-y-6 lg:col-span-2 border ${containerStyle}`}>
          <div className={`flex items-center justify-between border-b pb-3 ${headingBorder}`}>
            <div>
              <span className="text-[9px] font-black text-[#7CFFF6] tracking-widest uppercase block mb-0.5">ACTIVE CONSOLE FOCUS</span>
              <h3 className="text-sm font-bold">{activeAgent.name}</h3>
            </div>
            
            {/* Quick action simulation */}
            <button
              onClick={() => handleToggleAgentState(activeAgent.id)}
              className={`px-3 py-1.5 border text-glow rounded text-[10px] transition duration-150 active:scale-95 cursor-pointer ${
                isLight 
                  ? 'bg-slate-50 border-slate-200 hover:border-slate-400 text-slate-800' 
                  : 'bg-[#0B0B0C] border-neutral-850 hover:border-[#7CFFF6] text-[#7CFFF6]'
              }`}
            >
              CYCLE STATE DIAGNOSTICS
            </button>
          </div>

          {/* Quick Specifications */}
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
            <div className={`p-3 rounded border ${innerBgStyle}`}>
              <span className={`text-[9px] uppercase tracking-wider block ${textMutedStyle}`}>Model Route</span>
              <span className="text-xs font-bold block mt-1">{activeAgent.model}</span>
            </div>
            <div className={`p-3 rounded border ${innerBgStyle}`}>
              <span className={`text-[9px] uppercase tracking-wider block ${textMutedStyle}`}>Tasks Executed</span>
              <span className="text-xs font-bold block mt-1">{activeAgent.taskCount}</span>
            </div>
            <div className={`p-3 rounded border col-span-2 sm:col-span-1 ${innerBgStyle}`}>
              <span className={`text-[9px] uppercase tracking-wider block ${textMutedStyle}`}>RAM Footprint</span>
              <span className="text-xs font-bold block mt-1">{activeAgent.memory}</span>
            </div>
          </div>

          {/* Available Tools pill layout */}
          <div className="space-y-2">
            <span className={`text-[9px] uppercase tracking-widest font-bold block ${textMutedStyle}`}>RECONCILIATION TOOLS LOADED</span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeAgent.tools.map((tool, idx) => (
                <span 
                  key={idx}
                  className={`px-2 py-1 rounded text-[10px] font-mono border hover:border-blue-500/50 transition duration-100 cursor-pointer ${innerBgStyle}`}
                >
                  ⚙️ {tool}()
                </span>
              ))}
            </div>
          </div>

          {/* Agent-specific live logs terminal */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Terminal className={`h-3.5 w-3.5 ${textMutedStyle}`} />
              <span className={`text-[9px] uppercase tracking-widest font-bold block ${textMutedStyle}`}>AGENT LOG RECORD (DEEP DIAGNOSIS)</span>
            </div>
            <div className={`p-4 font-mono text-[11px] whitespace-pre-wrap leading-relaxed select-text space-y-2 border ${innerBgStyle}`}>
              {activeAgent.logs.map((log, index) => (
                <div key={index} className="border-l-2 border-dashed border-slate-300 pl-2 hover:border-[#7CFFF6] transition-colors duration-100">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
