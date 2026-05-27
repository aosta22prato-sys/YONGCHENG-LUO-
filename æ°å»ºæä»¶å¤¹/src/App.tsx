import { useState, useEffect } from 'react';
import { 
  INITIAL_AGENTS, 
  INITIAL_QUEUES, 
  INITIAL_MERCHANTS, 
  INITIAL_LOGS 
} from './initialData';

// Component imports
import { Sidebar, ActiveTab } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { AiRuntimeView } from './components/AiRuntimeView';
import { MerchantsView } from './components/MerchantsView';
import { StoresView } from './components/StoresView';
import { AgentsView } from './components/AgentsView';
import { QueuesView } from './components/QueuesView';
import { LogsView } from './components/LogsView';
import { BillingView } from './components/BillingView';
import { AnalyticsView } from './components/AnalyticsView';
import { SettingsView } from './components/SettingsView';
import { CommandView } from './components/CommandView';
import { CopilotOverlay } from './components/CopilotOverlay';
import { CivilizationKernelView } from './components/CivilizationKernelView';

// Type structures
import { AgentInfo, BullQueue, MerchantStore, RuntimeActionLog } from './types';
import { ShieldCheck, Info, Sparkles, Terminal, X, Search, Zap } from 'lucide-react';

export default function App() {
  // Master database state (acting as active Redis memory & cache)
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [agents, setAgents] = useState<AgentInfo[]>(INITIAL_AGENTS);
  const [queues, setQueues] = useState<BullQueue[]>(INITIAL_QUEUES);
  const [merchants, setMerchants] = useState<MerchantStore[]>(INITIAL_MERCHANTS);
  const [logs, setLogs] = useState<RuntimeActionLog[]>(INITIAL_LOGS);

  // Active Role for Permission System
  const [activeRole, setActiveRole] = useState<'super_admin' | 'operator' | 'support' | 'finance' | 'developer'>('super_admin');

  // Business vs Developer Mode state
  const [systemMode, setSystemMode] = useState<'developer' | 'business'>('business');

  // Auto-route back to dashboard in Business Mode if the user was on a technical screen
  useEffect(() => {
    if (systemMode === 'business') {
      const businessTabs = ['dashboard', 'merchants', 'stores', 'agents', 'billing', 'analytics'];
      if (!businessTabs.includes(activeTab)) {
        setActiveTab('dashboard');
      }
    }
  }, [systemMode, activeTab]);

  // AI Approval System Queue
  const [approvals, setApprovals] = useState<any[]>([]);

  // Action History with Rollback
  const [actionHistory, setActionHistory] = useState<any[]>([
    { id: 'HIST-201', who: 'Elena Rostova (Support)', agent: 'Support Agent', action: 'Drafted support response text', payload: 'Draft updated to template: Refund Approved', before: 'Status: Pending support response', after: 'Status: Drafted reply sent', timestamp: '12:11:00', rollbackState: null },
    { id: 'HIST-202', who: 'Takashi N. (Merchant)', agent: 'Marketing Agent', action: 'Set discount code promotion', payload: 'Applied code FUTR_CORE_20 (20% Off)', before: 'Discount: None', after: 'Discount: 20%', timestamp: '12:08:00', rollbackState: { type: 'discount', key: 'FUTR_CORE_20', originalValue: 'None', code: 'FUTR_CORE_20' } },
    { id: 'HIST-203', who: 'Sarah K. (Merchant)', agent: 'Theme Agent', action: 'Custom Brand Accent Injected', payload: 'Accent hex set to #FFFF00', before: 'Accent: #7CFFF6', after: 'Accent: #FFFF00', timestamp: '11:55:00', rollbackState: { type: 'brand_accent', originalValue: '#7CFFF6', current: '#FFFF00' } },
    { id: 'HIST-204', who: 'Super Admin (API Proxy)', agent: 'Product Agent', action: 'Dynamic catalog price increase', payload: 'Increased pricing by 15% across low margin wares', before: 'Average Price: $120.00', after: 'Average Price: $138.00', timestamp: '11:45:00', rollbackState: { type: 'average_price', originalValue: 120, current: 138 } }
  ]);

  // Prompt Versioning
  const [promptVersions, setPromptVersions] = useState<any[]>([
    { id: 'v2.4', agent: 'Marketing Agent', templateName: 'Campaign Generation Copier', content: 'Act as a luxury copywriting copywriter. Highlight materials & design parameters...', updatedBy: 'super_admin', isCurrent: true, timestamp: '2026-05-24 10:30:15' },
    { id: 'v2.3', agent: 'Marketing Agent', templateName: 'Campaign Generation Copier', content: 'Generate simple descriptions with hashtags of product wares.', updatedBy: 'developer', isCurrent: false, timestamp: '2026-05-18 14:15:00' },
    { id: 'v1.9', agent: 'Support Agent', templateName: 'Tone of Voice Guide v1.9', content: 'Respond concisely and empathetically. If refund requests are > $1000, refer to Safety bounds.', updatedBy: 'super_admin', isCurrent: true, timestamp: '2026-05-21 09:12:20' }
  ]);

  // Active theme
  const [currentTheme, setCurrentTheme] = useState<'obsidian_gold' | 'ceramic_white' | 'sage_minimalist'>('ceramic_white');

  // Safety limits configuration
  const [safetyRules, setSafetyRules] = useState<any>({
    maxRefund: 1000,
    maxPriceChangePct: 50,
    allowDangerousBulkDelete: false,
    requireAdminForPayouts: true
  });

  // Notification center alerts (38)
  const [notifications, setNotifications] = useState<any[]>([
    { id: 'N-1', type: 'quota', title: 'Quota Threshold Alert', text: 'Nova Apparel Group is OVER LIMIT on their Starter plan tokens! Action is suspended.', timestamp: '12:01:00', read: false },
    { id: 'N-2', type: 'failure', title: 'Task Queue Failure', text: 'Stellar Minimalists Ltd: ImgOptim dial worker failed on container restart.', timestamp: '11:58:00', read: false },
    { id: 'N-3', type: 'warning', title: 'High Latency Warning', text: 'Redis Node L1 spike detected: gateway delay is 2.8ms.', timestamp: '11:45:00', read: true }
  ]);

  // Keyboard shortcut listener Ctrl + K
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [paletteInput, setPaletteInput] = useState('');
  const [globalCommandInput, setGlobalCommandInput] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  // Unified AI chat message log (Output)
  const [chatMessages, setChatMessages] = useState<any[]>([
    { sender: 'AI', text: '您好，这里是 AI 协调遥控输出结果界面。在下方 Command 栏键入指令后将在此呈现结果与自动化建议。', time: '12:00' }
  ]);

  // Monitor keys for Ctrl + K/Cmd + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 📡 Real HTTP Connection & Telemetry Sync Handshake with backend server RAM
  useEffect(() => {
    const syncStateFromBackend = async () => {
      try {
        const [resMerch, resLogs, resApps, resRules, resTheme] = await Promise.all([
          fetch('/api/merchants'),
          fetch('/api/logs'),
          fetch('/api/approvals'),
          fetch('/api/safety-rules'),
          fetch('/api/theme')
        ]);

        if (resMerch.ok) {
          const mData = await resMerch.json();
          setMerchants(mData);
        }
        if (resLogs.ok) {
          const lData = await resLogs.json();
          setLogs(lData);
        }
        if (resApps.ok) {
          const aData = await resApps.json();
          setApprovals(aData);
        }
        if (resRules.ok) {
          const rData = await resRules.json();
          setSafetyRules(rData);
        }
        if (resTheme.ok) {
          const tData = await resTheme.json();
          if (tData.theme) {
            setCurrentTheme(tData.theme);
          }
        }
      } catch (err) {
        console.warn("Handshake fallback: backend dev server booting...", err);
      }
    };

    syncStateFromBackend();
    
    // Set a lightweight 3-second polling telemetry loop
    const pollingInterval = setInterval(syncStateFromBackend, 3000);
    return () => clearInterval(pollingInterval);
  }, []);

  // 📝 Custom Sync Wrappers to intercept state changes and push them to backend
  const handleMerchantsChange = async (updateOrFn: MerchantStore[] | ((prev: MerchantStore[]) => MerchantStore[])) => {
    let nextValue: MerchantStore[];
    if (typeof updateOrFn === 'function') {
      nextValue = updateOrFn(merchants);
    } else {
      nextValue = updateOrFn;
    }
    setMerchants(nextValue);

    try {
      if (nextValue.length > merchants.length) {
        // A new merchant was added via the UI form
        const added = nextValue.filter(x => !merchants.some(y => y.id === x.id))[0];
        if (added) {
          await fetch('/api/merchants', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: added.name,
              merchantName: added.merchantName,
              plan: added.plan,
              limitQuota: added.aiUsage.split(' / ')[1] || '2.0M tokens'
            })
          });
        }
      } else if (nextValue.length === merchants.length) {
        // Compare values to find edited entries
        for (const nextMerchant of nextValue) {
          const original = merchants.find(o => o.id === nextMerchant.id);
          if (original && JSON.stringify(original) !== JSON.stringify(nextMerchant)) {
            await fetch(`/api/merchants/${nextMerchant.id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(nextMerchant)
            });
          }
        }
      }
    } catch (e) {
      console.warn("API write failure, fallback to local memory:", e);
    }
  };

  const handleLogsChange = async (updateOrFn: RuntimeActionLog[] | ((prev: RuntimeActionLog[]) => RuntimeActionLog[])) => {
    let nextValue: RuntimeActionLog[];
    if (typeof updateOrFn === 'function') {
      nextValue = updateOrFn(logs);
    } else {
      nextValue = updateOrFn;
    }
    setLogs(nextValue);

    try {
      if (nextValue.length > logs.length) {
        const added = nextValue.filter(x => !logs.some(y => y.id === x.id))[0];
        if (added) {
          await fetch('/api/logs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(added)
          });
        }
      }
    } catch (e) {
      console.warn("API log error:", e);
    }
  };

  const handleApprovalsChange = async (updateOrFn: any[] | ((prev: any[]) => any[])) => {
    let nextValue: any[];
    if (typeof updateOrFn === 'function') {
      nextValue = updateOrFn(approvals);
    } else {
      nextValue = updateOrFn;
    }
    setApprovals(nextValue);

    try {
      if (nextValue.length > approvals.length) {
        const added = nextValue.filter(x => !approvals.some(y => y.id === x.id))[0];
        if (added) {
          await fetch('/api/approvals', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(added)
          });
        }
      } else {
        // Check for approved/rejected status changes
        for (const nextApp of nextValue) {
          const original = approvals.find(o => o.id === nextApp.id);
          if (original && original.status !== nextApp.status) {
            await fetch(`/api/approvals/${nextApp.id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ status: nextApp.status })
            });
          }
        }
      }
    } catch (e) {
      console.warn("API approvals error:", e);
    }
  };

  const handleSafetyRulesChange = async (updateOrFn: any | ((prev: any) => any)) => {
    let nextValue: any;
    if (typeof updateOrFn === 'function') {
      nextValue = updateOrFn(safetyRules);
    } else {
      nextValue = updateOrFn;
    }
    setSafetyRules(nextValue);

    try {
      await fetch('/api/safety-rules', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextValue)
      });
    } catch (e) {
      console.warn("API safetyRules error:", e);
    }
  };

  useEffect(() => {
    const syncTheme = async () => {
      try {
        await fetch('/api/theme', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ theme: currentTheme })
        });
      } catch (e) {}
    };
    syncTheme();
  }, [currentTheme]);

  // Shared sync method
  const handleForceSync = () => {
    setIsSyncing(true);
    // Add artificial tick
    setTimeout(async () => {
      setIsSyncing(false);
      // Append sync action to consolidated logs
      const syncLog: RuntimeActionLog = {
        id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
        timestamp: new Date().toLocaleTimeString(),
        action: 'redis-sync',
        payload: '{"target": "all-queues", "status": "L1_RE-INDEXED"}',
        merchantId: '',
        status: 'success',
        executor: 'Manager Agent'
      };
      
      const nextLogs = [syncLog, ...logs];
      setLogs(nextLogs);
      try {
        await fetch('/api/logs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(syncLog)
        });
      } catch (e) {}
    }, 1200);
  };

  // Add customized simulated logs
  const handleSimulateLog = (type: 'ai' | 'merchant' | 'error' | 'api') => {
    let newLog: RuntimeActionLog;
    const randomId = `API-${Math.floor(Math.random() * 90000) + 10000}`;
    const stamp = new Date().toLocaleTimeString();

    switch(type) {
      case 'ai':
        newLog = {
          id: randomId,
          timestamp: stamp,
          action: 'tool-call',
          payload: '{"tool": "simulate-ctr", "influence": 0.88}',
          merchantId: 'MRCH-902',
          status: 'success',
          executor: 'Marketing Agent'
        };
        break;
      case 'merchant':
        newLog = {
          id: randomId,
          timestamp: stamp,
          action: 'bulk-edit',
          payload: '{"plan_upgrade": "Enterprise", "scope": "limited"}',
          merchantId: 'MRCH-903',
          status: 'success',
          executor: 'Merchant Agent'
        };
        break;
      case 'error':
        newLog = {
          id: randomId,
          timestamp: stamp,
          action: 'rollback',
          payload: '{"error": "ERR_INSUFFICIENT_FUNDS", "reverted_jobs": ["job-p2"]}',
          merchantId: 'MRCH-905',
          status: 'rollback',
          executor: 'Task Router'
        };
        break;
      case 'api':
        newLog = {
          id: randomId,
          timestamp: stamp,
          action: 'POST /runtime/action',
          payload: '{"action": "navigate", "target": "orders", "merchantId": "MRCH-901"}',
          merchantId: 'MRCH-901',
          status: 'success',
          executor: 'Manager Agent'
        };
        break;
    }
    setLogs(prev => [newLog, ...prev]);
  };

  const handleCommandSubmit = (cmd: string) => {
    if (!cmd.trim()) return;
    
    // Process matching sample intents (Fuzzy matching, multilingual, aliases)
    const lowerCmd = cmd.toLowerCase();
    
    let actionLog: RuntimeActionLog = {
      id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toLocaleTimeString(),
      action: 'POST /runtime/action',
      payload: JSON.stringify({ action: "parse", command: cmd }),
      merchantId: 'MRCH-902',
      status: 'success',
      executor: 'Manager Agent'
    };

    // Notification helper
    const pushNotification = (title: string, text: string, type: 'warning' | 'quota' | 'failure' | 'success') => {
      const newNotif = {
        id: `N-${Date.now()}`,
        type,
        title,
        text,
        timestamp: new Date().toLocaleTimeString(),
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    };

    // Navigation Fuzzy matching engine
    if (lowerCmd.includes('order') || lowerCmd.includes('订单') || lowerCmd.includes('退款') || lowerCmd.includes('refund') || lowerCmd.includes('logs') || lowerCmd.includes('日志')) {
      setActiveTab('logs');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "logs", "router_push": "/logs", "match": "fuzzy_orders_multilingual"}';
      pushNotification('Navigation Service', 'Fuzzy matched: Routed to Consolidated Logs / Orders page.', 'success');
    } else if (lowerCmd.includes('商品') || lowerCmd.includes('product') || lowerCmd.includes('create_product')) {
      setActiveTab('queues');
      actionLog.action = 'tool-call';
      actionLog.payload = '{"tool": "create_product", "queue": "product-generation", "registry": "authorized"}';
      pushNotification('Tool Registry Exec', 'Authorized tool [create_product] enqueued via BullMQ router.', 'success');
    } else if (lowerCmd.includes('商家') || lowerCmd.includes('merchant') || lowerCmd.includes('客户')) {
      setActiveTab('merchants');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "merchants", "router_push": "/merchants"}';
    } else if (lowerCmd.includes('店铺') || lowerCmd.includes('store') || lowerCmd.includes('branch')) {
      setActiveTab('stores');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "stores", "router_push": "/stores"}';
    } else if (lowerCmd.includes('智能体') || lowerCmd.includes('agent') || lowerCmd.includes('mesh')) {
      setActiveTab('agents');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "agents", "router_push": "/agents"}';
    } else if (lowerCmd.includes('队列') || lowerCmd.includes('queue') || lowerCmd.includes('bullmq')) {
      setActiveTab('queues');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "queues", "router_push": "/queues"}';
    } else if (lowerCmd.includes('billing') || lowerCmd.includes('账单') || lowerCmd.includes('计费')) {
      setActiveTab('billing');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "billing", "router_push": "/billing"}';
    } else if (lowerCmd.includes('analytics') || lowerCmd.includes('统计') || lowerCmd.includes('分析')) {
      setActiveTab('analytics');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "analytics", "router_push": "/analytics"}';
    } else if (lowerCmd.includes('settings') || lowerCmd.includes('设置') || lowerCmd.includes('配置')) {
      setActiveTab('settings');
      actionLog.action = 'navigate';
      actionLog.payload = '{"target": "settings", "router_push": "/settings"}';
    } else if (lowerCmd.includes('主题') || lowerCmd.includes('theme') || lowerCmd.includes('change_theme')) {
      actionLog.action = 'change_theme';
      
      // Determine theme targets
      if (lowerCmd.includes('陶瓷') || lowerCmd.includes('ceramic') || lowerCmd.includes('white') || lowerCmd.includes('白')) {
        setCurrentTheme('ceramic_white');
        actionLog.payload = '{"theme": "ceramic_white", "status": "switched"}';
        pushNotification('Theme Engine', 'Switched visual context variables directly to [Ceramic White].', 'success');
      } else if (lowerCmd.includes('鼠') || lowerCmd.includes('sage') || lowerCmd.includes('mint') || lowerCmd.includes('绿')) {
        setCurrentTheme('sage_minimalist');
        actionLog.payload = '{"theme": "sage_minimalist", "status": "switched"}';
        pushNotification('Theme Engine', 'Switched visual context variables directly to [Sage Minimalist].', 'success');
      } else {
        setCurrentTheme('obsidian_gold');
        actionLog.payload = '{"theme": "obsidian_gold", "status": "switched"}';
        pushNotification('Theme Engine', 'Switched visual context variables directly to [Obsidian Gold].', 'success');
      }
    } else {
      // General parsed message
      actionLog.action = 'unmatched-intent';
      actionLog.status = 'failed';
      actionLog.payload = JSON.stringify({ error: "No fuzzy route found for input intent", input: cmd });
      pushNotification('Commander Notice', 'Command received, but did not match any fuzzy navigation nodes.', 'warning');
    }

    // Append to unified AI messages
    const timeStr = new Date().toLocaleTimeString().slice(0, 5);
    const userMsg = { sender: 'User', text: cmd, time: timeStr };
    
    let aiResponseText = '';
    if (lowerCmd.includes('order') || lowerCmd.includes('订单') || lowerCmd.includes('日志') || lowerCmd.includes('查')) {
      aiResponseText = '已为您将工作区切换至 [商户操作账本] 视图，供您审查全部的转账、退款及自动流程痕迹。';
    } else if (lowerCmd.includes('退款') || lowerCmd.includes('refund') || lowerCmd.includes('提现')) {
      aiResponseText = '已自动检测到大额财务指令，并为您建立一笔待放行的审核任务，请点击仪表盘签名。';
      
      const appVal = {
        id: `APP-${Date.now().toString().slice(-3)}`,
        type: 'refund',
        target: `指令快速拨备的售后退款放行申请 ($${(Math.random() * 500 + 400).toFixed(2)})`,
        status: 'pending',
        requestedBy: '商户托管客服 (AI Assitant)',
        severity: 'Critical',
        timestamp: new Date().toLocaleTimeString(),
        payload: { refundAmount: 750, orderId: 'O-2810' },
        limits: '客服单笔超额安全红线触发'
      };
      setApprovals(prev => [appVal, ...prev]);
    } else if (lowerCmd.includes('商品') || lowerCmd.includes('product') || lowerCmd.includes('创')) {
      aiResponseText = '已自动生成潮牌单品物料细节，并在流转队列里排入了一个高并发同步上架计划。';
    } else if (lowerCmd.includes('核心') || lowerCmd.includes('引擎') || lowerCmd.includes('kernel') || lowerCmd.includes('底层')) {
      aiResponseText = '已为您在中间工作区跳转到了底层「核心引擎」模块，展示底层架构配置。';
      setActiveTab('civilization_kernel');
    } else if (lowerCmd.includes('模块') || lowerCmd.includes('智能体') || lowerCmd.includes('agent') || lowerCmd.includes('专员')) {
      aiResponseText = '已自动为您将工作区跳转至主管协作智能专员。调配托管开店助手。';
    } else if (lowerCmd.includes('配额') || lowerCmd.includes('用量') || lowerCmd.includes('账单') || lowerCmd.includes('billing')) {
      aiResponseText = '已切换至用量与月结财务账单大盘，以便您对商户自动耗用代币额进行设置。';
    } else if (lowerCmd.includes('主题') || lowerCmd.includes('theme') || lowerCmd.includes('切换')) {
      aiResponseText = '已经成功对齐并切换系统的 UI 配色主题。满足极简企业级美学。';
    } else {
      aiResponseText = `已接收遥控调度指令：“${cmd}”。正在自动进行语义分析与安全鉴权分发。`;
    }

    const aiMsg = { sender: 'AI', text: aiResponseText, time: timeStr };
    setChatMessages(prev => [...prev, userMsg, aiMsg]);

    setLogs(prev => [actionLog, ...prev]);
    setPaletteInput('');
    setShowCommandPalette(false);
  };

  return (
    <div id="runtime-os-root" className={`flex h-screen w-screen overflow-hidden font-sans antialiased text-xs transition-colors duration-300 theme-${currentTheme} ${
      currentTheme === 'ceramic_white' 
        ? 'bg-[#F6F6F7] text-[#111827]' 
        : currentTheme === 'sage_minimalist'
        ? 'bg-[#121614] text-[#ECF0EC]'
        : 'bg-[#0B0B0C] text-[#F5F7FA]'
    }`}>
      
      {/* Sidebar Navigation Panel */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenCommandPalette={() => setShowCommandPalette(true)}
        currentTheme={currentTheme}
        systemMode={systemMode}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Top Header Controls bar */}
        <Header 
          currentTab={activeTab}
          onOpenCommand={() => setShowCommandPalette(true)}
          systemHealth="Optimal"
          activeRole={activeRole}
          setActiveRole={setActiveRole}
          currentTheme={currentTheme}
          systemMode={systemMode}
          setSystemMode={setSystemMode}
        />

        {/* 3-Pane Side-by-Side Unified Workspace Layout (Middle Content + Right AI Pane) */}
        <div id="three-panel-workspace-container" className="flex-1 flex overflow-hidden relative">
          
          {/* Middle Pane: View Area & Bottom Command Bar */}
          <div className="flex-1 flex flex-col h-full overflow-hidden relative">
            
            {/* Middle Scrollable Content Views */}
            <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-5">
            
            {activeTab === 'dashboard' && (
              <DashboardView
                agents={agents}
                queues={queues}
                merchants={merchants}
                setMerchants={handleMerchantsChange}
                logs={logs}
                setLogs={handleLogsChange}
                onNavigate={setActiveTab}
                triggerSync={handleForceSync}
                isSyncing={isSyncing}
                activeRole={activeRole}
                approvals={approvals}
                setApprovals={handleApprovalsChange}
                actionHistory={actionHistory}
                setActionHistory={setActionHistory}
                safetyRules={safetyRules}
                setSafetyRules={handleSafetyRulesChange}
                notifications={notifications}
                setNotifications={setNotifications}
                currentTheme={currentTheme}
                onChangeTheme={setCurrentTheme}
                onExecuteCommand={handleCommandSubmit}
                systemMode={systemMode}
              />
            )}

            {activeTab === 'ai_runtime' && (
              <AiRuntimeView
                agents={agents}
                logs={logs}
                promptVersions={promptVersions}
                setPromptVersions={setPromptVersions}
                onAddLog={(newLog) => handleLogsChange(prev => [newLog, ...prev])}
                currentTheme={currentTheme}
                safetyRules={safetyRules}
                activeRole={activeRole}
              />
            )}

            {activeTab === 'merchants' && (
              <MerchantsView
                merchants={merchants}
                onMerchantsChange={handleMerchantsChange}
                currentTheme={currentTheme}
              />
            )}

            {activeTab === 'stores' && (
              <StoresView
                currentTheme={currentTheme}
              />
            )}

            {activeTab === 'agents' && (
              <AgentsView
                agents={agents}
                onAgentsChange={setAgents}
                currentTheme={currentTheme}
              />
            )}

            {activeTab === 'queues' && (
              <QueuesView
                queues={queues}
                onQueuesChange={setQueues}
                currentTheme={currentTheme}
              />
            )}

            {activeTab === 'logs' && (
              <LogsView
                logs={logs}
                onFlushLogs={() => setLogs([])}
                onSimulateLog={handleSimulateLog}
                currentTheme={currentTheme}
              />
            )}

            {activeTab === 'billing' && (
              <BillingView
                currentTheme={currentTheme}
              />
            )}

            {activeTab === 'civilization_kernel' && (
              <CivilizationKernelView
                currentTheme={currentTheme}
                onAddLog={(newLog) => handleLogsChange(prev => [newLog, ...prev])}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsView
                currentTheme={currentTheme}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                currentTheme={currentTheme}
              />
            )}

          </main>

          {/* Bottom Command Bar: Modern AI Sovereign Entrance */}
          <div className={`border-t py-4 px-6 shrink-0 transition-colors duration-200 ${
            currentTheme === 'ceramic_white'
              ? 'bg-white border-[#E5E7EB] text-[#111827] shadow-sm'
              : currentTheme === 'sage_minimalist'
              ? 'bg-[#181D1A] border-[#2B3530]'
              : 'bg-[#111214] border-neutral-900 text-white'
          }`}>
            <div className="max-w-4xl mx-auto flex items-center gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={globalCommandInput}
                  onChange={(e) => setGlobalCommandInput(e.target.value)}
                  placeholder="Ask anything or quick action... ⌘K"
                  className={`w-full p-2.5 pl-11 text-xs font-mono rounded-lg border transition-all focus:outline-hidden focus:ring-1 ${
                    currentTheme === 'ceramic_white'
                      ? 'bg-white border-[#E5E7EB] text-[#111827] placeholder-slate-400 focus:ring-[#008060]'
                      : currentTheme === 'sage_minimalist'
                      ? 'bg-[#121614] border-[#2B3530] text-[#ECF0EC] placeholder-[#7C8F82]'
                      : 'bg-black border-neutral-800 text-emerald-400 placeholder-neutral-500 focus:ring-emerald-500 focus:border-emerald-500'
                  }`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleCommandSubmit(globalCommandInput);
                      setGlobalCommandInput('');
                    }
                  }}
                />
                <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5 select-none pointer-events-none">
                  <span className={`text-[9.5px] font-mono tracking-tight font-bold ${
                    currentTheme === 'ceramic_white' 
                      ? 'text-slate-400 bg-slate-50 border px-1 border-slate-200 rounded' 
                      : 'text-neutral-500 bg-neutral-900 px-1 border border-neutral-800 rounded'
                  }`}>⌘ K</span>
                </div>
              </div>
              <button 
                onClick={() => {
                  handleCommandSubmit(globalCommandInput);
                  setGlobalCommandInput('');
                }}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all whitespace-nowrap active:scale-95 cursor-pointer shadow-sm shrink-0 ${
                  currentTheme === 'ceramic_white'
                    ? 'bg-[#111827] hover:bg-neutral-800 text-white'
                    : currentTheme === 'sage_minimalist'
                    ? 'bg-[#4B6B56] hover:bg-[#5C8068] text-white'
                    : 'bg-[#E2B659] hover:bg-amber-500 text-black'
                }`}
              >
                Send
              </button>
            </div>
          </div>

        </div>

          {/* Right Pane: Permanent AI Copilot & CRM Interface */}
          <aside className={`w-96 border-l h-full flex flex-col overflow-hidden shrink-0 transition-colors duration-300 ${
            currentTheme === 'ceramic_white'
              ? 'bg-[#F8FAFC] border-slate-200'
              : currentTheme === 'sage_minimalist'
              ? 'bg-[#151A17] border-[#222A25]'
              : 'bg-[#0A0D14] border-slate-800'
          }`}>
            <CopilotOverlay
              currentTab={activeTab}
              activeRole={activeRole}
              currentTheme={currentTheme}
              onChangeTheme={setCurrentTheme}
              setActiveTab={setActiveTab}
              setLogs={handleLogsChange}
              setMerchants={handleMerchantsChange}
              setApprovals={handleApprovalsChange}
              approvals={approvals}
              systemMode={systemMode}
              isInline={true}
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
            />
          </aside>

        </div>
      </div>

      {/* Renders Raycast / OmniBar Ctrl+K command modal overlay */}
      {showCommandPalette && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-55 animate-in fade-in duration-100 font-mono">
          <div 
            className="w-full max-w-xl bg-[#111214] border border-[#7CFFF6]/30 overflow-hidden shadow-[0_0_30px_rgba(124,255,246,0.12)] rounded-lg flex flex-col scale-in"
            onClick={e => e.stopPropagation()}
          >
            {/* Header / Query bar inside omni modal */}
            <div className="flex items-center space-x-3 p-4 border-b border-[#1a1b1e]">
              <Search className="h-4 w-4 text-[#7CFFF6]" />
              <input
                type="text"
                placeholder="键入所需操作 (例如: 查看日志, 商家订单, 创建商品, 切换鼠尾草绿主题)..."
                value={paletteInput}
                onChange={e => setPaletteInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCommandSubmit(paletteInput)}
                className="flex-1 bg-transparent text-[#F5F7FA] placeholder-[#8B93A1] text-xs focus:outline-hidden"
                autoFocus
              />
              <button 
                onClick={() => setShowCommandPalette(false)}
                className="text-[#8B93A1] hover:text-[#7CFFF6] text-[10px]"
              >
                [按 ESC 退出]
              </button>
            </div>

            {/* Suggeted Commands inside omni-palette */}
            <div className="p-3 bg-[#0B0B0C] border-b border-[#1a1b1e]">
              <span className="text-[8px] text-[#8B93A1] uppercase font-bold tracking-widest block mb-2 px-1">可用推荐示例指令 (可双击或单击快速生效)</span>
              
              <ul className="space-y-1">
                {[
                  { text: '打开订单', action: 'navigate-logs' },
                  { text: '查看退款', action: 'navigate-logs' },
                  { text: '创建商品', action: 'queues-trigger' },
                  { text: '切换黑金主题', action: 'theme-change' }
                ].map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleCommandSubmit(item.text)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-[#111214]/50 border border-[#1a1b1e] hover:border-[#7CFFF6] rounded text-[#8B93A1] hover:text-[#7CFFF6] select-none text-left"
                    >
                      <span className="font-bold">{item.text}</span>
                      <span className="text-[9px] bg-[#0B0B0C] px-1.5 py-0.5 rounded border border-[#1a1b1e]/60 font-mono">执行</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical note footer of command palette */}
            <div className="p-3 bg-[#111214] flex items-center justify-between text-[#8B93A1] text-[9px]">
              <div className="flex items-center space-x-1">
                <Zap className="h-3 w-3 text-[#7CFFF6]" />
                <span>运行时动态接口终端 POST /runtime/action 将映射对应键值动作</span>
              </div>
              <span className="text-[9px]">⌘K</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
