import React from 'react';
import { 
  Terminal, 
  Cpu, 
  Users, 
  Store, 
  Bot, 
  Layers, 
  Activity, 
  DollarSign, 
  BarChart3, 
  Settings as SettingsIcon,
  LayoutDashboard
} from 'lucide-react';

export type ActiveTab = 
  | 'dashboard'
  | 'civilization_kernel'
  | 'ai_runtime'
  | 'merchants'
  | 'stores'
  | 'agents'
  | 'queues'
  | 'logs'
  | 'billing'
  | 'analytics'
  | 'settings';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenCommandPalette?: () => void;
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
  systemMode?: 'developer' | 'business';
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenCommandPalette,
  currentTheme = 'ceramic_white',
  systemMode = 'business'
}) => {
  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  // Dynamic Theme Styling - Unified Shopify #F6F6F7 Background for light mode
  const sidebarBg = isLight
    ? 'bg-[#F6F6F7] border-r border-[#E5E7EB]'
    : isSage
    ? 'bg-[#121614] border-r border-[#1D2521]'
    : 'bg-[#0F172A] border-r border-[#1E293B]';

  const titleText = isLight ? 'text-[#111827] font-bold' : 'text-white';
  const mutedText = isLight ? 'text-[#6B7280] font-medium' : 'text-slate-400';
  const sectionHeader = isLight ? 'text-[#6B7280]' : 'text-slate-500';

  const logoBg = isLight ? 'bg-[#111827] text-white font-bold' : 'bg-indigo-600 text-white font-bold';

  const cmdBtnBg = isLight
    ? 'bg-white hover:bg-neutral-100 border-[#E5E7EB] text-[#6B7280] hover:text-[#111827]'
    : 'bg-[#1E293B]/60 border-[#334155]/60 text-slate-400';

  const menuItems = [
    { id: 'dashboard' as ActiveTab, label: '销售大盘', icon: LayoutDashboard, desc: '关键业务指标监控' },
    { id: 'merchants' as ActiveTab, label: '商户名录', icon: Users, desc: '商户数据与信用度' },
    { id: 'stores' as ActiveTab, label: '关联门店', icon: Store, desc: '已接入的销售终端' },
    { id: 'agents' as ActiveTab, label: '智能助理', icon: Bot, desc: '店铺值守运营代表' },
    { id: 'logs' as ActiveTab, label: '操作账本', icon: Activity, desc: '商户全局操作事件' },
    { id: 'billing' as ActiveTab, label: '费用与配额', icon: DollarSign, desc: '配额设定与月结管理' },
    { id: 'analytics' as ActiveTab, label: '销售洞察', icon: BarChart3, desc: '趋势分析及增长报告' },
    { id: 'settings' as ActiveTab, label: '基本设定', icon: SettingsIcon, desc: '基本运行变量配置' },
  ];

  return (
    <aside className={`w-[240px] flex flex-col h-full font-sans select-none shrink-0 border-r ${sidebarBg}`}>
      
      {/* Brand & Workspace Switcher */}
      <div className={`flex h-16 items-center px-4 space-x-2 shrink-0 border-b ${isLight ? 'border-[#E5E7EB]' : 'border-[#1E293B]'}`}>
        <div className={`flex h-7 w-7 items-center justify-center rounded-md text-[13px] ${logoBg}`}>
          S
        </div>
        <div className="flex-1 truncate">
          <div className="flex items-center justify-between">
            <h1 className={`text-xs font-bold leading-tight truncate ${titleText}`}>
              Aero Studio
            </h1>
            <span className="text-[9px] bg-[#008060]/10 text-[#008060] px-1 rounded font-bold shrink-0 scale-90">
              PRO
            </span>
          </div>
          <p className={`text-[9px] truncate tracking-normal font-sans ${mutedText}`}>
            极简国潮旗舰店
          </p>
        </div>
      </div>

      {/* Workspace Switcher Component for simple enterprise feel */}
      <div className="px-3 pt-3 pb-2 shrink-0">
        <div className={`flex items-center justify-between px-2.5 py-1.5 rounded-md border text-[10.5px] font-medium leading-none ${isLight ? 'bg-white border-[#E5E7EB] text-[#111827]' : 'bg-slate-900 border-slate-800 text-slate-200'}`}>
          <span className="truncate">工作区: 默认渠道商户</span>
          <span className="text-[8px] text-[#6B7280]">▼</span>
        </div>
      </div>

      {/* Search Shortcut */}
      <div className="px-3 pb-2 shrink-0">
        <button 
          onClick={onOpenCommandPalette}
          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border transition duration-150 text-left cursor-pointer ${cmdBtnBg}`}
        >
          <span className="text-[10.5px] font-normal font-sans">快捷搜索...</span>
          <span className={`text-[9px] px-1 py-0.5 rounded border font-mono ${isLight ? 'bg-white border-neutral-200 text-[#6B7280]' : 'bg-[#0F172A] border-[#334155]/60 text-slate-300'}`}>⌘K</span>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-2 py-2 space-y-1 overflow-y-auto">
        <span className={`px-2.5 text-[9px] font-bold uppercase tracking-wider block mb-2 ${sectionHeader}`}>
          管理核心
        </span>
        
        <ul className="space-y-0.5">
          {menuItems.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            
            // Item classes selection for quiet Shopify styling: Shallow light highlight
            const itemClass = isLight
              ? isActive
                ? 'bg-[#E5E7EB] text-[#111827] font-semibold'
                : 'text-[#6B7280] hover:bg-[#E5E7EB]/45 hover:text-[#111827]'
              : isActive
              ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white';

            const iconClass = isLight
              ? 'text-[#6B7280]'
              : isActive ? 'text-indigo-400' : 'text-slate-400';

            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`group w-full flex items-center space-x-2.5 px-2.5 py-1.5 rounded-md transition duration-150 text-left ${itemClass}`}
                >
                  <IconComp className={`h-3.5 w-3.5 shrink-0 transition ${iconClass}`} />
                  <div className="truncate">
                    <span className="block text-[11.5px] tracking-tight font-medium">
                      {item.label}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bottom health bar or state is removed entirely, fulfilling standard rules of simplicity */}
    </aside>
  );
};
