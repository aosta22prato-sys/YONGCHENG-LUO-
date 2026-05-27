import React, { useState } from 'react';
import { 
  Bot, 
  Play, 
  XOctagon, 
  Coins, 
  Users, 
  Activity, 
  HeartPulse, 
  Globe,
  Zap,
  ArrowUpRight,
  RefreshCw,
  Terminal,
  Cpu,
  Layers,
  ShieldAlert,
  Sliders,
  CheckCircle,
  XCircle,
  ArrowRight,
  Sparkles,
  Award,
  BellRing,
  Trash2,
  DollarSign,
  Palette,
  X,
  ChevronDown,
  ChevronUp,
  MapPin,
  Package,
  User,
  Phone
} from 'lucide-react';
import { AgentInfo, BullQueue, MerchantStore, RuntimeActionLog } from '../types';
import { Button } from './Button';

interface DashboardViewProps {
  agents: AgentInfo[];
  queues: BullQueue[];
  merchants: MerchantStore[];
  setMerchants: React.Dispatch<React.SetStateAction<MerchantStore[]>>;
  logs: RuntimeActionLog[];
  setLogs: React.Dispatch<React.SetStateAction<RuntimeActionLog[]>>;
  onNavigate: (tab: any) => void;
  triggerSync?: () => void;
  isSyncing?: boolean;
  activeRole: 'super_admin' | 'operator' | 'support' | 'finance' | 'developer';
  approvals: any[];
  setApprovals: React.Dispatch<React.SetStateAction<any[]>>;
  actionHistory: any[];
  setActionHistory: React.Dispatch<React.SetStateAction<any[]>>;
  safetyRules: any;
  setSafetyRules: React.Dispatch<React.SetStateAction<any>>;
  notifications: any[];
  setNotifications: React.Dispatch<React.SetStateAction<any[]>>;
  currentTheme: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
  onChangeTheme: (theme: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist') => void;
  onExecuteCommand?: (cmd: string) => void;
  systemMode?: 'developer' | 'business';
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  agents,
  queues,
  merchants,
  setMerchants,
  logs,
  setLogs,
  onNavigate,
  triggerSync,
  isSyncing = false,
  activeRole,
  approvals,
  setApprovals,
  actionHistory,
  setActionHistory,
  safetyRules,
  setSafetyRules,
  notifications,
  setNotifications,
  currentTheme,
  onChangeTheme,
  onExecuteCommand,
  systemMode = 'business'
}) => {
  const [activeTabDetail, setActiveTabDetail] = useState<'approvals' | 'saas_limits' | 'safety_layer' | 'history'>('approvals');
  const [expandedApprovalIds, setExpandedApprovalIds] = useState<Record<string, boolean>>({});

  const toggleApprovalExpand = (id: string) => {
    setExpandedApprovalIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Sync activeTabDetail to business-friendly operations if in business mode
  React.useEffect(() => {
    if (systemMode === 'business') {
      if (!['approvals', 'history'].includes(activeTabDetail)) {
        setActiveTabDetail('approvals');
      }
    }
  }, [systemMode, activeTabDetail]);
  const [upgradeLoadingId, setUpgradeLoadingId] = useState<string | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  // Stats Calculations
  const activeAgentsCount = agents.filter(a => a.status === 'executing').length;
  const runningTasks = queues.reduce((sum, q) => sum + q.active + q.waiting, 0);
  const failedTasks = queues.reduce((sum, q) => sum + q.failed, 0);
  const totalTokens = 7120462;

  // Clear a notification helper
  const handleClearNotif = (notifId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notifId));
  };

  // RBAC Permission Validator
  const verifyActionAllowed = (actionKey: string, requiredRoles: string[]): boolean => {
    if (requiredRoles.includes(activeRole)) {
      setPermissionError(null);
      return true;
    }
    const errMsg = `Access Denied: Action [${actionKey}] requires role: [${requiredRoles.join(' or ').toUpperCase()}]. Your active role is [${activeRole.toUpperCase()}].`;
    setPermissionError(errMsg);
    setTimeout(() => setPermissionError(null), 6000);
    return false;
  };

  // Add Log Entry
  const pushNewLog = (action: string, payload: any, status: 'success' | 'failed' | 'rollback', executor: string, merchantId: string = '') => {
    const freshLog: RuntimeActionLog = {
      id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toLocaleTimeString(),
      action,
      payload: JSON.stringify(payload),
      merchantId,
      status,
      executor
    };
    setLogs(prev => [freshLog, ...prev]);
  };

  // AI Approval Queue Action Execution
  const handleApprovalAction = (id: string, decision: 'approve' | 'reject') => {
    // Only super_admin is authorized to sign off on high risk actions
    if (!verifyActionAllowed('Approve AI High-risk Payload', ['super_admin'])) {
      return;
    }

    const item = approvals.find(ap => ap.id === id);
    if (!item) return;

    // Mutate Approval Status
    setApprovals(prev => prev.map(ap => ap.id === id ? { ...ap, status: decision === 'approve' ? 'approved' : 'rejected' } : ap));

    if (decision === 'approve') {
      // Simulate calling backend APIs (Orders, products, customers) - strictly avoiding database writes
      let apiRoute = '';
      if (item.type === 'bulk_delete') apiRoute = '/api/merchant/products';
      if (item.type === 'refund') apiRoute = '/api/merchant/orders';
      if (item.type === 'price_change') apiRoute = '/api/merchant/themes';
      if (item.type === 'payout') apiRoute = '/api/merchant/customers';

      // Record to consolidated ledger logs
      pushNewLog(`POST ${apiRoute} (API Proxy Client)`, { 
        approvedBy: activeRole, 
        original_request: item.type,
        approval_id: item.id,
        payload_meta: item.payload 
      }, 'success', `${item.requestedBy} Gateway Sync`);

      // Add to action history (so it can be rolled back later!)
      const histItem = {
        id: `HIST-${Date.now()}`,
        who: `Super Admin (Bypassed)`,
        agent: item.requestedBy,
        action: `Approved: ${item.target}`,
        payload: JSON.stringify(item.payload),
        before: `Approved status: pending`,
        after: `Approved status: enacted`,
        timestamp: new Date().toLocaleTimeString(),
        rollbackState: { type: item.type, originalPayload: item.payload, id: item.id }
      };
      setActionHistory(prev => [histItem, ...prev]);

      // Execute actual UI states logic changes
      if (item.type === 'refund') {
        // Find Stellar Minimalists Ltd and decrease their token cost or status representation
        setMerchants(prev => prev.map(m => m.id === 'MRCH-902' ? { ...m, tokenCost: Math.max(0, m.tokenCost - 100) } : m));
      }
    } else {
      // Handle Rejection
      pushNewLog(`REJECT_ACTION (${item.type})`, { rejectedBy: activeRole, request: item }, 'failed', 'Manager Agent');
    }
  };

  // Simulated Rolls Back action history logic directly!
  const handleRollbackAction = (id: string) => {
    if (!verifyActionAllowed('Rollback Administrative Action', ['super_admin', 'developer'])) {
      return;
    }

    const item = actionHistory.find(h => h.id === id);
    if (!item) return;

    // Execute state reversal simulation
    if (item.rollbackState) {
      const rollbackType = item.rollbackState.type;

      // Reverse pricing averages
      if (rollbackType === 'average_price') {
        pushNewLog('ROLLBACK: Reverting generic catalog prices', { price_reverted: '$138.00 ➔ $120.00' }, 'rollback', 'Task Router');
      } 
      // Reverse dynamic brand accents
      else if (rollbackType === 'brand_accent') {
        pushNewLog('ROLLBACK: Restoring Obsidian default hex code', { accent_restored: '#7CFFF6' }, 'rollback', 'Theme Agent');
      }
      // Reverse discount promotions
      else if (rollbackType === 'discount') {
        pushNewLog('ROLLBACK: Cancelling discount code campaign', { promo_removed: 'FUTR_CORE_20' }, 'rollback', 'Marketing Agent');
      }
      // Reverse refund payout status
      else if (rollbackType === 'refund') {
        setMerchants(prev => prev.map(m => m.id === 'MRCH-902' ? { ...m, tokenCost: m.tokenCost + 100 } : m));
        pushNewLog('ROLLBACK: Revoking customer order credit payout', { orderId: 'O-1892', value: '$1,499.00' }, 'rollback', 'Finance Agent');
      }
    } else {
      // General warning
      pushNewLog('ROLLBACK: Execution parameters reverted', { target: item.action }, 'rollback', 'Manager Agent');
    }

    // Remove from active lists
    setActionHistory(prev => prev.filter(h => h.id !== id));
  };

  // Simulated Upgrade of Over-limit Merchant SaaS plans
  const handleUpgradeMerchant = (merchantId: string) => {
    setUpgradeLoadingId(merchantId);
    
    setTimeout(() => {
      setMerchants(prev => prev.map(m => {
        if (m.id === merchantId) {
          return {
            ...m,
            plan: 'Pro',
            aiUsage: '520k tokens / 2M limit',
            limitPattern: '26% consumed',
            subscriptionStatus: 'active'
          };
        }
        return m;
      }));
      setUpgradeLoadingId(null);
      
      // Update warning notification as completed
      setNotifications(prev => prev.filter(n => n.id !== 'N-1'));
      pushNewLog('POST /api/merchant/themes (SaaS Layer Update)', { 
        merchantId, 
        upgradedPlan: 'Pro', 
        tokenLimitBypass: '2M' 
      }, 'success', 'SaaS billing engine');
    }, 1200);
  };

  // Themes list representation
  const themePresetCards = [
    { id: 'obsidian_gold', label: 'Obsidian Gold', desc: 'Glowing terminal slate', bg: 'bg-[#111214] border-neutral-700', text: 'text-amber-400' },
    { id: 'ceramic_white', label: 'Sovereign Minimalist', desc: 'Swiss high-contrast black & light canvas', bg: 'swiss-card', text: 'text-neutral-900 font-extrabold' },
    { id: 'sage_minimalist', label: 'Sage Minimalist', desc: 'Serene botanical canvas', bg: 'bg-[#121614] border-[#2A352F]', text: 'text-[#A3E635]' }
  ] as const;

  // Render Theme color helpers
  const containerStyle = currentTheme === 'ceramic_white' 
    ? 'swiss-card text-neutral-900' 
    : currentTheme === 'sage_minimalist'
    ? 'bg-[#1B221E] border-[#2A352F] text-[#ECF0EC]' 
    : 'bg-[#111214] border-[#1a1b1e] text-[#F5F7FA]';

  const headingStyle = currentTheme === 'ceramic_white' ? 'text-black font-extrabold tracking-tight' : 'text-[#F5F7FA]';
  const textMutedStyle = currentTheme === 'ceramic_white' ? 'text-neutral-500 font-medium' : 'text-[#8B93A1]';
  const innerBgStyle = currentTheme === 'ceramic_white' ? 'bg-neutral-50/70 border-neutral-200 rounded-lg' : 'bg-[#0B0B0C] border-[#1a1b1e]';
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* 头部摘要栏 (HUD Header) */}
      <div className={`p-6 rounded-lg border flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative overflow-hidden ${containerStyle}`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-1">
          <h2 className="text-sm font-extrabold tracking-tight flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-500 shrink-0 animate-pulse" />
            商户商业服务协同大盘
          </h2>
          <p className={`text-xs max-w-2xl leading-relaxed ${textMutedStyle}`}>
            一句话开店全局商户运行状态、自动化业务专员工作记录与系统安全策略配置。
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            currentTheme={currentTheme}
            onClick={() => {
              setShowAdvanced(true);
              setActiveTabDetail('safety_layer');
            }}
            icon={Sliders}
          >
            运行安全高级配置
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            currentTheme={currentTheme}
            onClick={triggerSync}
            disabled={isSyncing}
            icon={RefreshCw}
          >
            {isSyncing ? '同步中...' : '同步云配置'}
          </Button>
        </div>
      </div>

      {/* 安全警告提示 (RBAC Block) */}
      {permissionError && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-500 p-4 rounded-lg text-xs flex items-center space-x-3 select-none animate-pulse">
          <ShieldAlert className="h-5 w-5 text-rose-500 shrink-0" />
          <div className="flex-1">
            <span className="font-bold">安全干预拦截:</span> {permissionError}
          </div>
          <span className="text-[10px] opacity-70">拦截记录已保存。</span>
        </div>
      )}

      {/* 预警通知中心 (Notification Center - Minimal Stark Banner) */}
      {notifications.length > 0 && (
        <div className={`p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${containerStyle}`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-amber-500/10 text-amber-500 animate-pulse">
              <BellRing className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-xs font-bold">待处理业务预警通知 ({notifications.length})</h3>
              <p className={`text-xs mt-0.5 ${textMutedStyle}`}>
                {notifications[0].title}: {notifications[0].text}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="ghost"
              size="xs"
              currentTheme={currentTheme}
              onClick={() => handleClearNotif(notifications[0].id)}
            >
              忽略
            </Button>
            <Button
              variant="primary"
              size="xs"
              currentTheme={currentTheme}
              onClick={() => {
                setShowAdvanced(true);
                setActiveTabDetail('saas_limits');
              }}
            >
              配置配额 限额 ➔
            </Button>
          </div>
        </div>
      )}

      {/* 第一层：核心指标卡片组 (Core Metrics Grid in a Minimalist Bento Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
        
        {/* Bento 1: Platform Scale (Double Column Span on larger screens) */}
        <div className={`lg:col-span-2 p-5 rounded-lg border flex flex-col justify-between relative overflow-hidden group transition-all duration-300 hover:shadow-xs ${containerStyle}`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-bold uppercase tracking-wider ${textMutedStyle}`}>平台接入商户 & 生态体系</span>
              <Users className="h-4.5 w-4.5 shrink-0 text-blue-500" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight">{merchants.length} 家</h3>
              <span className={`text-xs mt-1 block ${textMutedStyle}`}>商户数据库持续在线并保持同步</span>
            </div>
            
            {/* Sparkline & Detail layout inside the bento */}
            <div className={`p-3 rounded-lg border ${innerBgStyle} flex items-center justify-between gap-4 mt-2`}>
              <div className="space-y-1">
                <span className="text-[9px] text-neutral-400 font-bold uppercase">分等限额比率</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500 font-medium">Pro: {merchants.filter(m => m.plan === 'Pro').length} 家</span>
                  <span className="text-[10px] text-slate-500 font-medium">Starter: {merchants.filter(m => m.plan === 'Starter').length} 家</span>
                </div>
              </div>
              
              {/* Dynamic decorative sparkline */}
              <div className="flex items-end gap-1 h-6 shrink-0">
                {[20, 45, 30, 50, 75, 40, 60, 85].map((val, i) => (
                  <div 
                    key={i} 
                    style={{ height: `${val}%` }} 
                    className="w-1 rounded-full bg-neutral-300 dark:bg-neutral-800"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bento 2: Operational Heartbeat */}
        <div className={`p-5 rounded-lg border flex flex-col justify-between group transition-all duration-300 hover:shadow-xs ${containerStyle}`}>
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${textMutedStyle}`}>在线工作专员</span>
            <Bot className="h-4.5 w-4.5 shrink-0 text-amber-500" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold tracking-tight">{activeAgentsCount} / {agents.length} 个</h3>
            <span className={`text-xs mt-1 block ${textMutedStyle}`}>自主专员集群值守运行中</span>
          </div>
          <div className="mt-3.5 space-y-1">
            {agents.slice(0, 2).map((a, i) => (
              <div key={i} className="flex items-center justify-between text-[10px]">
                <span className="text-slate-600 dark:text-slate-400 truncate max-w-[80%]">{a.displayName}</span>
                <span className={`h-1.5 w-1.5 rounded-full ${a.status === 'executing' ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-400'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Bento 3: BullMQ Pipeline */}
        <div className={`p-5 rounded-lg border flex flex-col justify-between group transition-all duration-300 hover:shadow-xs ${containerStyle}`}>
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${textMutedStyle}`}>近期自动任务</span>
            <Layers className="h-4.5 w-4.5 shrink-0 text-orange-500" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold tracking-tight">{runningTasks} 项</h3>
            <span className={`text-xs mt-1 block ${textMutedStyle}`}>延迟通道良好，无堆积节点</span>
          </div>
          <div className="mt-3 w-full bg-slate-200 dark:bg-neutral-800 h-1.5 rounded-full overflow-hidden flex">
            <div className="bg-emerald-500 h-full" style={{ width: '75%' }} />
            <div className="bg-amber-500 h-full" style={{ width: '20%' }} />
            <div className="bg-rose-500 h-full" style={{ width: '5%' }} />
          </div>
        </div>

        {/* Bento 4: Self-Heal Core Success Rate */}
        <div className={`lg:col-span-1 p-5 rounded-lg border flex flex-col justify-between group transition-all duration-300 hover:shadow-xs ${containerStyle}`}>
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${textMutedStyle}`}>流转成功率</span>
            <XOctagon className="h-4.5 w-4.5 shrink-0 text-emerald-500" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold tracking-tight text-emerald-500">99.96%</h3>
            <span className={`text-xs mt-1 block ${textMutedStyle}`}>自适应防错校验引擎就绪</span>
          </div>
          <div className="mt-3 py-1 px-2.5 rounded-md bg-emerald-500/5 border border-emerald-500/10 text-[9px] text-emerald-600 dark:text-emerald-400 font-bold block text-center uppercase tracking-tight">
            🛡️ 容错防护层全面启动
          </div>
        </div>

      </div>

      {/* 第二层：快速业务操作区 (Quick Actions Pane) */}
      <div className={`p-6 rounded-lg border shadow-xs transition-colors duration-150 ${containerStyle}`}>
        <div className="flex justify-between items-center mb-4 border-b pb-3 border-slate-200/10 dark:border-white/5">
          <h2 className={`text-xs font-bold tracking-widest uppercase flex items-center gap-2 ${headingStyle}`}>
            <span className="p-1 rounded bg-blue-500/10 text-blue-500 shrink-0 text-xs">⚡</span>
            智能向导助手 (Quick Actions)
          </h2>
          <span className="text-[10px] text-slate-400 font-sans">
            快捷流转业务指令与界面交互
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { 
              name: '查看业务账本', 
              cmd: '查看系统运行日志与订单事务', 
              emoji: '📦', 
              bg: 'hover:border-blue-500/40', 
              textColor: 'text-blue-500', 
              desc: '查看店铺全局记录与商户结算运行日志' 
            },
            { 
              name: '上架潮流新品 SKU', 
              cmd: '新建 streetwear 连帽衫商品', 
              emoji: '📊', 
              bg: 'hover:border-emerald-500/40', 
              textColor: 'text-emerald-500', 
              desc: '调配商品专员在绑定的商户中新增款式' 
            },
            { 
              name: '介入退款核准申请', 
              cmd: '极速处理退款 O-1921', 
              emoji: '💸', 
              bg: 'hover:border-red-500/40', 
              textColor: 'text-red-500', 
              desc: '极速创建待管理员手动核可的退款表单' 
            },
            { 
              name: '瑞士极简白皮肤', 
              cmd: '切换极简陶瓷白主题', 
              emoji: '🎨', 
              bg: 'hover:border-purple-500/40', 
              textColor: 'text-purple-500', 
              desc: '重载以包豪斯无衬线高对比度的主题皮肤' 
            }
          ].map((item, idx) => (
            <button 
              key={idx}
              onClick={() => onExecuteCommand && onExecuteCommand(item.cmd)}
              className={`p-4 rounded-lg border text-left flex flex-col justify-between transition group active:scale-98 cursor-pointer ${innerBgStyle} ${item.bg}`}
            >
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xl select-none">{item.emoji}</span>
                  <span className={`text-xs font-extrabold ${currentTheme === 'ceramic_white' ? 'text-slate-900' : 'text-slate-100'}`}>
                    {item.name}
                  </span>
                </div>
                <p className={`text-xs leading-relaxed line-clamp-2 ${textMutedStyle}`}>
                  {item.desc}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200/10 dark:border-white/5 pt-2.5 text-[10px] font-sans text-slate-400">
                <span className="truncate max-w-[80%]">发布命令: "{item.cmd}"</span>
                <span className={`opacity-0 group-hover:opacity-100 transition-opacity font-bold ${item.textColor}`}>
                  运行 ➔
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 第三层：核心运维事务专区 (Double Column Layout for Approvals and Ledger Records) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Approvals Queue (Spans 2/3 space) */}
        <div className={`lg:col-span-2 p-6 rounded-lg border flex flex-col space-y-4 ${containerStyle}`}>
          <div className="flex justify-between items-center border-b pb-3 border-slate-200/10 dark:border-white/5">
            <h2 className={`text-xs font-bold tracking-widest uppercase flex items-center gap-2 ${headingStyle}`}>
              <span className="p-1 rounded bg-amber-500/10 text-amber-500 shrink-0 text-xs">🛡️</span>
              待处理安全审批事务 (Safety Approval Pipeline)
            </h2>
            <span className="bg-amber-500 text-black font-extrabold text-[10px] px-2 py-0.5 rounded-full">
              {approvals.filter(ap => ap.status === 'pending').length} 待决
            </span>
          </div>

          <div className="space-y-3 min-h-60 overflow-y-auto pr-1">
            {approvals.length === 0 ? (
              <div className={`p-8 text-center border-dashed border rounded-lg ${textMutedStyle}`}>
                暂无待审批的敏感业务操作请求
              </div>
            ) : (
              approvals.map((ap) => {
                const isPending = ap.status === 'pending';
                let tagColor = 'text-amber-500 bg-amber-500/10 border-amber-500/20';
                if (ap.severity === 'Critical') tagColor = 'text-rose-500 bg-rose-500/10 border-rose-500/20';

                return (
                  <div key={ap.id} className={`p-4 rounded-lg border flex flex-col space-y-3 transition ${innerBgStyle}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-0.5 text-[9px] border font-bold uppercase rounded-md ${tagColor}`}>
                          {ap.severity === 'Critical' ? '重要风险' : '一般变动'}
                        </span>
                        <span className="font-extrabold text-xs tracking-tight">{ap.target}</span>
                      </div>
                      <span className="text-xs text-slate-400 font-mono">{ap.timestamp}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-200/5 pt-2 gap-4">
                      <div>
                        <span>触发源: </span>
                        <span className="font-bold text-slate-600 dark:text-slate-300">{ap.requestedBy}</span>
                      </div>
                      <div>
                        <span>受控规则: </span>
                        <span className="text-amber-500 font-mono italic text-xs">{ap.limits}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <div className="text-[11px] text-slate-500 bg-slate-100/50 dark:bg-slate-900/10 p-2 rounded-md truncate max-w-xs font-mono border border-slate-200/5">
                        特征参数 (Payload): {JSON.stringify(ap.payload)}
                      </div>
                      <div className="flex space-x-2 shrink-0">
                        {isPending ? (
                          <>
                            <Button
                              variant="danger"
                              size="xs"
                              currentTheme={currentTheme}
                              onClick={() => handleApprovalAction(ap.id, 'reject')}
                            >
                              驳回
                            </Button>
                            <Button
                              variant="primary"
                              size="xs"
                              currentTheme={currentTheme}
                              onClick={() => handleApprovalAction(ap.id, 'approve')}
                            >
                              授权通过
                            </Button>
                          </>
                        ) : (
                          <span className={`text-xs uppercase font-bold flex items-center gap-1.5 ${
                            ap.status === 'approved' ? 'text-emerald-500' : 'text-rose-500'
                          }`}>
                            {ap.status === 'approved' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                            {ap.status === 'approved' ? '已授权放行' : '已核销驳回'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Collapsible details for Pending or Completed Approvals */}
                    <div className="border-t border-dashed border-slate-200/10 dark:border-white/5 pt-2">
                      <button
                        onClick={() => toggleApprovalExpand(ap.id)}
                        className={`flex items-center gap-1.5 text-[11px] font-bold cursor-pointer transition select-none ${
                          currentTheme === 'ceramic_white'
                            ? 'text-blue-600 hover:text-blue-800'
                            : 'text-[#7CFFF6] hover:text-[#7CFFF6]/80'
                        }`}
                      >
                        {expandedApprovalIds[ap.id] ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" />
                            收起商品 SKU 与地址详情
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5 animate-pulse" />
                            展开具体商品 SKU 与地址详情 (减少操作步骤)
                          </>
                        )}
                      </button>
                    </div>

                    {expandedApprovalIds[ap.id] && (
                      <div className="space-y-3 bg-slate-100/40 dark:bg-slate-950/40 p-3 rounded-lg border border-slate-200/10 dark:border-white/5 text-[11px] text-slate-600 dark:text-slate-300 animate-in fade-in slide-in-from-top-1 duration-150">
                        {/* 1. SKU Details */}
                        <div className="space-y-1.5">
                          <div className="font-extrabold text-[11px] text-slate-850 dark:text-neutral-200 flex items-center gap-1.5">
                            <Package className="h-3.5 w-3.5 text-blue-500" />
                            <span>商品/标签明细 (SKU Item Details)</span>
                          </div>
                          <div className="bg-white/50 dark:bg-slate-900/40 p-2.5 rounded border border-slate-200/10 dark:border-white/5 font-sans">
                            {ap.type === 'refund' ? (
                              <div className="flex justify-between items-center text-xs">
                                <div>
                                  <div className="font-bold text-slate-800 dark:text-neutral-150">曜石黑金機能防风外套 (Plus Limited Edition)</div>
                                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">SKU: OB-G-801-XL | Size: XL | Accent: Black-Gold</div>
                                </div>
                                <div className="text-right font-mono shrink-0 ml-4">
                                  <span className="text-slate-400">1 x </span>
                                  <span className="font-bold text-slate-800 dark:text-neutral-100">$1,499.00</span>
                                </div>
                              </div>
                            ) : ap.type === 'bulk_delete' ? (
                              <div className="space-y-1 text-xs">
                                <div className="font-bold text-slate-850 dark:text-neutral-150">过期属性/无关联分类标签 (Expired Properties Bulk Clean)</div>
                                <div className="text-[10px] text-slate-400 font-mono">
                                  对象总数: <span className="text-emerald-500 font-bold">142 个记录</span> | 操作指令: drop_index & clean_cascade
                                </div>
                                <p className="text-[10px] text-slate-450 leading-relaxed">
                                  扫描检测到超过 180 天未产生交易、当前库存为零的独立 SKU 衍生款 (如 ST-M-902, ST-A-412 等标签)。
                                </p>
                              </div>
                            ) : ap.type === 'price_change' ? (
                              <div className="flex justify-between items-center text-xs">
                                <div>
                                  <div className="font-bold text-slate-850 dark:text-neutral-150">极简极客定制连帽衫 (Streetwear Classic Heavyweight)</div>
                                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">SKU: JK-K-988-HOODIE | Product ID: {ap.payload?.productId || 'P-988'}</div>
                                </div>
                                <div className="text-right font-mono shrink-0 ml-4">
                                  <span className="text-slate-400 text-[9px] block">调幅 (+65%)</span>
                                  <span className="font-bold text-slate-800 dark:text-neutral-100">$80.00 ➔ $132.00</span>
                                </div>
                              </div>
                            ) : (
                              <div className="text-xs">
                                <div className="font-bold text-slate-850 dark:text-neutral-150">任务实体参数明细 (Configuration Details Map)</div>
                                <div className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {ap.id}-GENERIC | Payload Size: {JSON.stringify(ap.payload).length} bytes</div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 2. Customer Delivery / Entities Addresses */}
                        <div className="space-y-1.5 pt-1">
                          <div className="font-extrabold text-[11px] text-slate-850 dark:text-neutral-200 flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                            <span>关联运送或归属实体地址 (Recipient / Corp Entity Address)</span>
                          </div>
                          <div className="bg-white/50 dark:bg-slate-900/40 p-2.5 rounded border border-slate-200/10 dark:border-white/5 text-xs font-sans">
                            {ap.type === 'refund' ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">收件客户 (Recipient Customer)</div>
                                  <div className="font-bold text-slate-800 dark:text-neutral-100 flex items-center gap-1 mt-0.5">
                                    <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                    <span>Zane Parker (Prime Resident Premium)</span>
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">安全联系电话 (Phone)</div>
                                  <div className="font-mono text-slate-850 dark:text-neutral-200 flex items-center gap-1 mt-0.5">
                                    <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                    <span>+44 20 7946 0912</span>
                                  </div>
                                </div>
                                <div className="sm:col-span-2">
                                  <div className="text-[10px] text-slate-400 font-sans">收货详细目的地 (Shipping Destination)</div>
                                  <div className="text-slate-800 dark:text-neutral-150 mt-0.5 leading-relaxed font-sans text-xs">
                                    Flat 14B, 18-22 Broadwick St, Soho, London, W1F 8FA, United Kingdom (英国伦敦苏活区博德维克大道)
                                  </div>
                                </div>
                              </div>
                            ) : ap.type === 'bulk_delete' ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">申请商编实体 (Merchant Entity)</div>
                                  <div className="font-bold text-slate-800 dark:text-neutral-100 mt-0.5">
                                    Aero Labs Inc. (极简极客科技)
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">备案注册节点 IP</div>
                                  <div className="font-mono text-slate-850 dark:text-neutral-200 mt-0.5">
                                    172.56.89.124 (AWS-London-SLA)
                                  </div>
                                </div>
                                <div className="sm:col-span-2">
                                  <div className="text-[10px] text-slate-400 font-sans">注册登记实体办公店首选地址 (Registered Headquarters Address)</div>
                                  <div className="text-slate-800 dark:text-neutral-150 mt-0.5 leading-relaxed font-sans text-xs">
                                    422 Science Park Ave, Bldg B, Silicon Valley, CA 94043, United States (美国加州硅谷科学园大道)
                                  </div>
                                </div>
                              </div>
                            ) : ap.type === 'price_change' ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">商户申请负责人 (Store Representative)</div>
                                  <div className="font-bold text-slate-800 dark:text-neutral-100 flex items-center gap-1 mt-0.5">
                                    <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                    <span>Sarah K. (Senior Brand Specialist)</span>
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">服务联络热线 (Phone)</div>
                                  <div className="font-mono text-slate-850 dark:text-neutral-200 flex items-center gap-1 mt-0.5">
                                    <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                    <span>+41 44 233 4455</span>
                                  </div>
                                </div>
                                <div className="sm:col-span-2">
                                  <div className="text-[10px] text-slate-400 font-sans">仓储物流与商户总部地址 (Warehouse HQ Registration Address)</div>
                                  <div className="text-slate-800 dark:text-neutral-150 mt-0.5 leading-relaxed font-sans text-xs">
                                    Bahnhofstrasse 106, 8001 Zürich, Switzerland (瑞士苏黎世班霍夫大街)
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">责任归属代理人 (Responsible Authorized Agent)</div>
                                  <div className="font-bold text-[#111827] dark:text-neutral-100 mt-0.5">
                                    {ap.requestedBy}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] text-slate-400 font-sans">系统默认电话 (Default Service Line)</div>
                                  <div className="font-mono text-slate-850 dark:text-neutral-200 mt-0.5">
                                    +86 138-1234-5678
                                  </div>
                                </div>
                                <div className="sm:col-span-2">
                                  <div className="text-[10px] text-slate-400 font-sans">智能控制网关归属中转站地址 (Default Gateway Routing Centre)</div>
                                  <div className="text-slate-800 dark:text-neutral-150 mt-0.5 leading-relaxed font-sans text-xs">
                                    北京市朝阳区建国门外大街1号国贸商城 W-Center B28 (中国北京智能分派枢纽)
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 3. Associated Events / Related Logs */}
                        <div className="space-y-1.5 pt-1">
                          <div className="font-extrabold text-[11px] text-slate-850 dark:text-neutral-200 flex items-center gap-1.5">
                            <Activity className="h-3.5 w-3.5 text-indigo-500" />
                            <span>关联审核事件及链路状态 (Associated Regulatory Events / Logs)</span>
                          </div>
                          <div className="bg-white/50 dark:bg-slate-900/40 p-2.5 rounded border border-slate-200/10 dark:border-white/5 text-xs font-sans space-y-2">
                            <div className="flex items-start justify-between border-b border-neutral-100 dark:border-white/5 pb-1.5 text-[11px]">
                              <div className="flex gap-2">
                                <span className="text-neutral-400 font-mono">11:58:12</span>
                                <div>
                                  <span className="font-medium text-[#111827] dark:text-neutral-100">触发放行风控准入检验</span>
                                  <p className="text-[10px] text-[#6B7280] mt-0.5">系统检测到当前待发起操作超出商户单笔放行控制，触发安全审查挂起。</p>
                                </div>
                              </div>
                              <span className="px-1.5 py-0.5 text-[9px] bg-rose-50 text-rose-600 border border-rose-200 rounded shrink-0">待审批</span>
                            </div>

                            <div className="flex items-start justify-between text-[11px]">
                              <div className="flex gap-2">
                                <span className="text-neutral-400 font-mono">11:58:10</span>
                                <div>
                                  <span className="font-medium text-[#111827] dark:text-neutral-100">托管渠道助理呈核请求</span>
                                  <p className="text-[10px] text-[#6B7280] mt-0.5">自动托管机器人代理创建了此放款放行申请工单，并将详细地址与SKU标签数据核准提交。</p>
                                </div>
                              </div>
                              <span className="px-1.5 py-0.5 text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-200 rounded shrink-0">就绪</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Recent Audits & Action rollback trails (Spans 1/3 space) */}
        <div className={`p-6 rounded-lg border flex flex-col space-y-4 ${containerStyle}`}>
          <div className="flex justify-between items-center border-b pb-3 border-slate-200/10 dark:border-white/5">
            <h2 className={`text-xs font-bold tracking-widest uppercase flex items-center gap-2 ${headingStyle}`}>
              <span className="p-1 rounded bg-emerald-500/10 text-emerald-500 shrink-0 text-xs">📖</span>
              运维审计台 (Ledger Trail)
            </h2>
            <span className="text-[10px] text-slate-400 font-sans">
              近期变动
            </span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {actionHistory.length === 0 ? (
              <div className={`p-8 text-center border-dashed border rounded-lg ${textMutedStyle}`}>
                暂无状态变更记录
              </div>
            ) : (
              actionHistory.map((hist) => (
                <div key={hist.id} className={`p-3 rounded-lg border text-[11px] flex flex-col space-y-2.5 transition ${innerBgStyle}`}>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-700 dark:text-neutral-200 uppercase text-[9px]">{hist.who}</span>
                      <span className="text-[10px] text-slate-450 font-mono">{hist.timestamp}</span>
                    </div>
                    <span className="block font-semibold text-slate-800 dark:text-neutral-200">{hist.action}</span>
                    <span className="block text-[10px] text-slate-400 italic mt-0.5">快照: {hist.before} ➔ {hist.after}</span>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-slate-200/5 pt-2">
                    <span className="text-emerald-500 font-medium text-[9px] truncate max-w-[60%]">{hist.agent}</span>
                    {hist.rollbackState ? (
                      <button
                        onClick={() => handleRollbackAction(hist.id)}
                        className="px-2 py-0.5 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white border border-rose-500/30 rounded text-[9px] font-bold transition active:scale-95 flex items-center gap-1 cursor-pointer"
                      >
                        <XOctagon className="h-2.5 w-2.5" />
                        <span>撤销此笔变动</span>
                      </button>
                    ) : (
                      <span className="text-[9px] text-slate-450 italic">禁止篡改</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Advanced Overlay Sidebar/Drawer Panel (Tech Parameters inside Slideout Drawer) */}
      {showAdvanced && (
        <>
          {/* Fading Backdrop Filter */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 transition-opacity duration-300 animate-in fade-in"
            onClick={() => setShowAdvanced(false)}
          />

          {/* Slide-over Technical Panel container */}
          <div className={`fixed top-0 right-0 h-screen w-full sm:w-[500px] z-[60] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out transform translate-x-0 animate-in slide-in-from-right font-sans ${
            currentTheme === 'ceramic_white'
              ? 'bg-white border-l border-neutral-200 text-neutral-900'
              : currentTheme === 'sage_minimalist'
              ? 'bg-[#121614] border-l border-[#232C26] text-[#ECF0EC]'
              : 'bg-[#0E1119] border-l border-slate-800 text-slate-100'
          }`}>
            
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-200/10 dark:border-white/5 flex items-center justify-between sm:px-6">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-blue-500/15 text-blue-500">
                  <Sliders className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    运行安全高级配置
                  </h3>
                  <p className="text-[10px] text-neutral-450">底层系统限额与风控调度中心</p>
                </div>
              </div>

              <button 
                onClick={() => setShowAdvanced(false)}
                className="p-1 px-1.5 text-neutral-400 hover:text-red-500 rounded-lg transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Secondary Navigation Tabs */}
            <div className="px-5 border-b border-slate-200/10 dark:border-white/5 flex gap-1 pt-2 pb-2">
              {[
                { id: 'safety_layer', label: '防护层限额设置', icon: ShieldAlert },
                { id: 'saas_limits', label: '套餐配额监控', icon: Award },
                { id: 'theme', label: '色彩皮肤美学', icon: Palette }
              ].map((tab) => {
                const TabIcon = tab.icon;
                const isCur = activeTabDetail === tab.id || (tab.id === 'theme' && !['safety_layer', 'saas_limits'].includes(activeTabDetail));
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabDetail(tab.id as any)}
                    className={`flex-1 flex items-center justify-center space-x-1.5 py-2 px-1 rounded-md text-xs font-bold transition border cursor-pointer ${
                      isCur
                        ? currentTheme === 'ceramic_white'
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : currentTheme === 'ceramic_white'
                        ? 'bg-transparent border-transparent hover:border-slate-200 text-slate-500'
                        : 'bg-transparent border-transparent hover:border-neutral-800 text-neutral-400'
                    }`}
                  >
                    <TabIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Drawer Subareas rendering */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 sm:p-6">
              
              {/* Tab: Safety Layer Parameters */}
              {activeTabDetail === 'safety_layer' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold">业务自适应风控条件设定 (Automated Safety Sliders)</h4>
                    <p className={`text-[11px] leading-relaxed ${textMutedStyle}`}>
                      设定自动化流水作业的最大干预安全阈值，超过指定界限后，专员操作将挂链转入超级管理员安全审核信道。
                    </p>
                  </div>

                  <div className="space-y-5 pt-1">
                    {/* Range 1 */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-300">单笔退款最高免密审核额度</span>
                        <span className="font-mono font-bold text-emerald-500">${safetyRules.maxRefund} USD</span>
                      </div>
                      <input 
                        type="range" 
                        min="100" 
                        max="5000" 
                        step="100"
                        value={safetyRules.maxRefund}
                        onChange={(e) => setSafetyRules({ ...safetyRules, maxRefund: Number(e.target.value) })}
                        className="w-full h-1 bg-slate-200 dark:bg-neutral-800 rounded outline-none accent-emerald-500 cursor-pointer"
                      />
                      <span className="text-[9px] text-neutral-400 block">设定专员允许自助放行的大额客户申诉上限</span>
                    </div>

                    {/* Range 2 */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-300">单品价格自主浮动改价警告限额</span>
                        <span className="font-mono font-bold text-emerald-500">{safetyRules.maxPriceChangePct}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="10" 
                        max="100" 
                        value={safetyRules.maxPriceChangePct}
                        onChange={(e) => setSafetyRules({ ...safetyRules, maxPriceChangePct: Number(e.target.value) })}
                        className="w-full h-1 bg-slate-200 dark:bg-neutral-800 rounded outline-none accent-emerald-500 cursor-pointer"
                      />
                      <span className="text-[9px] text-neutral-400 block">专员调配商品大促折扣时所能够偏离原价的最大差值</span>
                    </div>

                    {/* Toggles Switches custom */}
                    <div className="space-y-3.5 pt-4 border-t border-slate-200/10 dark:border-white/5">
                      <div className={`p-4 rounded-lg border flex items-center justify-between ${innerBgStyle}`}>
                        <div className="space-y-1">
                          <span className="text-slate-600 dark:text-slate-300 font-bold text-xs block">高危批量操作强制熔断</span>
                          <span className="text-[10px] text-slate-400 block">阻止专员自主删除大批量无效 SKU 商品</span>
                        </div>
                        <button 
                          onClick={() => setSafetyRules({ ...safetyRules, allowDangerousBulkDelete: !safetyRules.allowDangerousBulkDelete })}
                          className={`px-3 py-1 rounded text-[11px] border font-bold h-7 cursor-pointer transition ${
                            safetyRules.allowDangerousBulkDelete 
                              ? 'text-emerald-500 border-emerald-500/40 bg-emerald-500/10' 
                              : 'text-rose-500 border-rose-500/40 bg-rose-500/10'
                          }`}
                        >
                          {safetyRules.allowDangerousBulkDelete ? '熔断防护已开' : '绕过防灾'}
                        </button>
                      </div>

                      <div className={`p-4 rounded-lg border flex items-center justify-between ${innerBgStyle}`}>
                        <div className="space-y-1">
                          <span className="text-slate-600 dark:text-slate-300 font-bold text-xs block">结算支付强校验强核销</span>
                          <span className="text-[10px] text-slate-400 block">单笔大额交易要求管理员密钥双轨签署</span>
                        </div>
                        <button 
                          onClick={() => setSafetyRules({ ...safetyRules, requireAdminForPayouts: !safetyRules.requireAdminForPayouts })}
                          className={`px-3 py-1 rounded text-[11px] border font-bold h-7 cursor-pointer transition ${
                            safetyRules.requireAdminForPayouts 
                              ? 'text-emerald-500 border-emerald-500/40 bg-emerald-500/10' 
                              : 'text-neutral-500 border-neutral-300 dark:border-neutral-750'
                          }`}
                        >
                          {safetyRules.requireAdminForPayouts ? '大额强校验' : '可直接授权'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: SaaS Plan Limits Monitor */}
              {activeTabDetail === 'saas_limits' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold">多商户计划配额监控 (SaaS Limit Guard)</h4>
                    <p className={`text-[11px] leading-relaxed ${textMutedStyle}`}>
                      自适应分配底层硬件计算算力和 API Token 指向。发生配额超限值时的专员自主工作节奏干预状态：
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className={`p-4 rounded-lg border flex flex-col justify-between ${innerBgStyle}`}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-amber-500 text-xs">Starter 基础套餐商户配额</span>
                        <span className="text-[9px] bg-amber-500/10 text-amber-500 px-1.5 rounded border border-amber-500/20">45% 资源占比</span>
                      </div>
                      <div className="space-y-2 text-[11px] mt-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-400">单月处理上限已用</span>
                          <span className="font-mono font-bold">50万 Token (100% 已满)</span>
                        </div>
                        <div className="h-1 bg-rose-500/20 w-full rounded overflow-hidden">
                          <div className="bg-rose-500 h-full w-[100%]" />
                        </div>
                        <span className="text-[9px] text-rose-500 font-bold mt-1.5 block">⚠️ 1 个活跃商户账户额度超出，处于挂起状态</span>
                      </div>
                    </div>

                    <div className={`p-4 rounded-lg border flex flex-col justify-between ${innerBgStyle}`}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-[#7CFFF6] text-xs">Pro 专业商户套餐配额</span>
                        <span className="text-[9px] bg-[#7CFFF6]/10 text-[#7CFFF6] px-1.5 rounded border border-[#7CFFF6]/20">Pro 高速信道</span>
                      </div>
                      <div className="space-y-2 text-[11px] mt-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-400">单月计划额度</span>
                          <span className="font-mono font-bold">200万 Token (完成 26%)</span>
                        </div>
                        <div className="h-1 bg-slate-300 dark:bg-neutral-800 w-full rounded overflow-hidden">
                          <div className="bg-[#7CFFF6] h-full w-[26%]" />
                        </div>
                        <span className="text-[9px] text-emerald-500 font-bold mt-1.5 block">运行环境良好，自动限流暂未触发</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-500/5 rounded-lg border border-yellow-500/20 flex flex-col space-y-2 mt-4 text-[11px]">
                    <span className="font-bold text-yellow-600 dark:text-yellow-450">系统快照干预决策</span>
                    <p className={`text-[10px] leading-relaxed ${textMutedStyle}`}>
                      需要为受阻的基础套餐商户执行一键扩容升级部署吗？
                    </p>
                    <button
                      onClick={() => handleUpgradeMerchant('MRCH-905')}
                      className={`h-8 font-bold border rounded-md transition duration-150 flex items-center justify-center cursor-pointer ${
                        currentTheme === 'ceramic_white'
                          ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                      }`}
                    >
                      立刻解除超限并恢复挂链商户 ➔
                    </button>
                  </div>
                </div>
              )}

              {/* Tab: UI Aesthetic Themes */}
              {(!['safety_layer', 'saas_limits'].includes(activeTabDetail)) && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold">视觉色彩主题美化设定 (Aesthetics Config)</h4>
                    <p className={`text-[11px] leading-relaxed ${textMutedStyle}`}>
                      重载管理面板全局主题。更换主题时，协同助手面板与主流程板色调将保持同步。
                    </p>
                  </div>

                  <div className="space-y-2">
                    {themePresetCards.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => onChangeTheme(preset.id)}
                        className={`w-full text-left p-3 rounded-md border flex items-center justify-between transition cursor-pointer ${
                          currentTheme === preset.id
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'bg-transparent border-slate-200 hover:border-slate-300 text-slate-600 dark:text-slate-400 dark:border-slate-800'
                        }`}
                      >
                        <div className="mr-2">
                          <span className="block text-xs font-bold leading-normal">
                            {preset.id === 'obsidian_gold' ? '曜石黑金 (Obsidian)' : preset.id === 'ceramic_white' ? '瑞士包豪斯 (Ceramic)' : '鼠尾草草本绿 (Sage)'}
                          </span>
                        </div>
                        {currentTheme === preset.id && (
                          <span className="text-[9px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-bold">
                            生效中
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Drawer Footer */}
            <div className="p-5 border-t border-slate-200/10 dark:border-white/5 bg-slate-950/20 text-[10px] text-slate-400 text-center flex flex-col sm:px-6">
              <span>所有安全及配额技术变动已在沙盒策略生效，高并发操作受实时守护。</span>
            </div>

          </div>
        </>
      )}

    </div>
  );
};
