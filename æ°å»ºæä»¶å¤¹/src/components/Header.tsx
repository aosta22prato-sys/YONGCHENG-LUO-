import React from 'react';
import { Network, Terminal, Shield, Zap, Circle } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onOpenCommand: () => void;
  systemHealth: string;
  activeRole: 'super_admin' | 'operator' | 'support' | 'finance' | 'developer';
  setActiveRole: (role: 'super_admin' | 'operator' | 'support' | 'finance' | 'developer') => void;
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
  systemMode?: 'developer' | 'business';
  setSystemMode?: (mode: 'developer' | 'business') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onOpenCommand,
  systemHealth,
  activeRole,
  setActiveRole,
  currentTheme = 'ceramic_white',
  systemMode = 'business',
  setSystemMode = (_mode: 'developer' | 'business') => {}
}) => {
  const getTabTitle = (tab: string) => {
    switch(tab) {
      case 'dashboard': return '业务概要';
      case 'ai_runtime': return '自动化运行';
      case 'merchants': return '商户管理';
      case 'stores': return '店铺管理';
      case 'agents': return '智能代理';
      case 'queues': return '处理队列';
      case 'logs': return '运行日志';
      case 'billing': return '计费与统计';
      case 'analytics': return '数据分析';
      case 'settings': return '系统设置';
      default: return '智能业务调度中心';
    }
  };

  // Theme-aware styles
  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const headerBg = isLight 
    ? 'bg-white border-b border-[#E5E7EB]' 
    : isSage 
    ? 'bg-[#181D1A] border-[#2B3530]' 
    : 'bg-[#111214] border-[#1a1b1e]';

  const innerBg = isLight 
    ? 'bg-[#F6F6F7] border-[#E5E7EB]' 
    : isSage 
    ? 'bg-[#121614] border-[#2B3530]' 
    : 'bg-[#0B0B0C] border-neutral-850';

  const textPrimary = isLight 
    ? 'text-[#111827]' 
    : isSage 
    ? 'text-[#ECF0EC]' 
    : 'text-[#F5F7FA]';

  const textMuted = isLight 
    ? 'text-[#6B7280]' 
    : isSage 
    ? 'text-[#A2AEA7]' 
    : 'text-neutral-500';

  const textLabel = isLight 
    ? 'text-[#6B7280]' 
    : isSage 
    ? 'text-[#ECF0EC]' 
    : 'text-[#8B93A1]';

  const tagText = isLight 
    ? 'text-[#008060]' 
    : isSage 
    ? 'text-emerald-400' 
    : 'text-[#7CFFF6]';

  const btnStyle = isLight 
    ? 'bg-[#F6F6F7] border-[#E5E7EB] hover:border-neutral-300 text-[#111827]' 
    : isSage 
    ? 'bg-[#121614] border-[#2B3530] hover:border-[#42524A] text-[#ECF0EC] hover:text-[#7CFFF6]' 
    : 'bg-[#0B0B0C] border-neutral-850 hover:border-neutral-700 text-[#8B93A1] hover:text-[#F5F7FA]';

  const optionsBg = isLight ? 'bg-white text-slate-800' : isSage ? 'bg-[#121614] text-[#ECF0EC]' : 'bg-[#0B0B0C] text-[#F5F7FA]';

  return (
    <header className={`h-16 flex items-center justify-between px-6 font-sans select-none shrink-0 border-b ${headerBg}`}>
      
      {/* Left Area: Context tag */}
      <div className="flex items-center space-x-4">
        <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border ${innerBg}`}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <span className={`text-[10px] font-bold uppercase tracking-wider ${tagText}`}>
            已连接
          </span>
        </div>
        
        <div className={`text-xs ${textMuted} hidden md:flex items-center space-x-1.5`}>
          <span>/</span>
          <span className={`${textPrimary} font-semibold tracking-tight uppercase`}>
            {getTabTitle(currentTab)}
          </span>
        </div>
      </div>

      {/* Right Area: Status icons & Action button */}
      <div className="flex items-center space-x-4">
        
        {/* Dynamic Mode Switcher (商业模式 VS 开发模式) */}
        <div className={`flex items-center p-0.5 rounded-lg border ${innerBg} gap-0.5 font-sans`}>
          <button
            onClick={() => {
              setSystemMode('business');
              setActiveRole('operator');
            }}
            className={`px-2.5 py-1.5 text-[10px] font-extrabold rounded-md transition duration-150 active:scale-95 flex items-center gap-1 cursor-pointer ${
              systemMode === 'business'
                ? isLight
                  ? 'bg-neutral-900 border border-neutral-950 text-white shadow-xs'
                  : 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-black'
                : 'bg-transparent border-transparent text-neutral-400 hover:text-neutral-700 dark:hover:text-[#A2AEA7]'
            }`}
          >
            💼 商业模式
          </button>
          <button
            onClick={() => {
              setSystemMode('developer');
              setActiveRole('super_admin');
            }}
            className={`px-2.5 py-1.5 text-[10px] font-extrabold rounded-md transition duration-150 active:scale-95 flex items-center gap-1 cursor-pointer ${
              systemMode === 'developer'
                ? isLight
                  ? 'bg-neutral-900 border border-neutral-950 text-white shadow-xs'
                  : 'bg-blue-500/15 border border-blue-500/30 text-blue-400 font-black'
                : 'bg-transparent border-transparent text-neutral-400 hover:text-neutral-700 dark:hover:text-slate-300'
            }`}
          >
            🛠️ 开发模式
          </button>
        </div>

        {/* Real-time latency clock */}
        <div className={`hidden lg:flex items-center space-x-2 ${textLabel} text-xs`}>
          <Circle className={`h-2.5 w-2.5 fill-emerald-500 text-emerald-500`} />
          <span className={`text-[10px] ${textMuted} font-bold`}>运行状态:</span>
          <span className={`${textPrimary} font-semibold`}>自动流转正常</span>
        </div>

        {/* Command center trigger button */}
        <button 
          onClick={onOpenCommand}
          className={`flex items-center space-x-1.5 px-3 py-1.5 border rounded-lg text-xs font-medium transition duration-150 active:scale-95 cursor-pointer ${btnStyle}`}
        >
          <Zap className={`h-3.5 w-3.5 ${isLight ? 'text-neutral-900' : 'text-blue-500'}`} />
          <span>快捷指令</span>
        </button>

        {/* Local system UTC Clock */}
        <div className={`text-xs ${textMuted} border-l pl-4 hidden sm:block ${isLight ? 'border-slate-200' : isSage ? 'border-[#2B3530]' : 'border-[#1a1b1e]'}`}>
          系统时间 (UTC): <span className={`${textPrimary} font-semibold font-mono`}>12:01:42</span>
        </div>
      </div>
    </header>
  );
};
