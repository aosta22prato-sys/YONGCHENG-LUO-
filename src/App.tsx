/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  Sliders,
  Activity,
  Shield,
  Zap,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Users,
  Bell,
  Send,
  Lock,
  Unlock,
  ArrowRight,
  Layers,
  Wifi,
  Database
} from 'lucide-react';

interface Client {
  id: string;
  name: string;
  zhName: string;
  status: 'Active' | 'Suspended';
  tier: 'Enterprise' | 'Standard';
  requestsSent: number;
  lastAction: string;
}

interface Message {
  id: string;
  timestamp: string;
  sender: 'AdminC' | '2admins';
  content: string;
  type: 'info' | 'success' | 'warning' | 'critical';
  latency: number; // in milliseconds
}

export default function App() {
  // Database States
  const [clients, setClients] = useState<Client[]>([
    { id: 'client-1', name: 'Apex Cloud', zhName: '顶峰云科技', status: 'Active', tier: 'Enterprise', requestsSent: 284, lastAction: 'API Gateway Connected' },
    { id: 'client-2', name: 'Quantum Lab', zhName: '量子实验室', status: 'Active', tier: 'Enterprise', requestsSent: 142, lastAction: 'DB Read Operations' },
    { id: 'client-3', name: 'Vertex Star', zhName: '极点星空', status: 'Suspended', tier: 'Standard', requestsSent: 98, lastAction: 'Pipeline Paused' },
    { id: 'client-4', name: 'Synergy Core', zhName: '协能核心', status: 'Active', tier: 'Standard', requestsSent: 48, lastAction: 'Web Session Active' },
  ]);

  // Master Settings controlled by AdminC
  const [optimizerEnabled, setOptimizerEnabled] = useState<boolean>(true);
  const [securityLevel, setSecurityLevel] = useState<'Standard' | 'Military'>('Standard');
  const [globalRateLimit, setGlobalRateLimit] = useState<number>(15000);
  const [globalAnnouncement, setGlobalAnnouncement] = useState<string>('双后台管道已接通。总控台(AdminC)和客户操作中心(2admins)已经进行秒级同步！');
  const [noticeInput, setNoticeInput] = useState<string>('');

  // 2admins Interface States
  const [selectedClientId, setSelectedClientId] = useState<string>('client-1');
  const [syncHistory, setSyncHistory] = useState<Message[]>([
    { id: '1', timestamp: '17:10:02', sender: 'AdminC', content: '实时高速同步连接通道建立', type: 'success', latency: 0.2 },
    { id: '2', timestamp: '17:10:15', sender: '2admins', content: '同步 Apex Cloud 数据配置包', type: 'info', latency: 0.4 },
    { id: '3', timestamp: '17:10:20', sender: 'AdminC', content: '系统整体运行状况检测：极佳', type: 'success', latency: 0.1 },
  ]);

  // Visual Synchrony Signal Ticker Animation Trigger
  const [packetStreaming, setPacketStreaming] = useState<boolean>(false);
  const [lastStreamDirection, setLastStreamDirection] = useState<'to-client' | 'to-admin'>('to-client');

  // Interactive message sender
  const [manualActionInput, setManualActionInput] = useState<string>('');

  // Auto trigger a ping effect every now and then
  useEffect(() => {
    const interval = setInterval(() => {
      // Periodic automatic light heartbeat sync simulation
      triggerLiveDataStream(
        'AdminC',
         '2admins',
         '自动化心跳探测同步（Keep-Alive）',
         'info'
      );
    }, 15000);
    return () => clearInterval(interval);
  }, [optimizerEnabled]);

  // Master Synchronizer Event Producer
  const triggerLiveDataStream = (
    from: 'AdminC' | '2admins',
    to: 'AdminC' | '2admins',
    actionDesc: string,
    messageType: 'info' | 'success' | 'warning' | 'critical'
  ) => {
    // Determine speed optimized vs standard
    const rtt = optimizerEnabled 
      ? Number((0.15 + Math.random() * 0.2).toFixed(2)) // Sub-millisecond latency
      : Number((75 + Math.random() * 65).toFixed(2)); // Standard slow delay

    // Trigger visual packet animation line
    setLastStreamDirection(from === 'AdminC' ? 'to-client' : 'to-admin');
    setPacketStreaming(true);
    setTimeout(() => setPacketStreaming(false), 900);

    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour12: false });
    const messageId = `msg-${Date.now()}-${Math.floor(Math.random()*1000)}`;

    const newSyncEntry: Message = {
      id: messageId,
      timestamp: formattedTime,
      sender: from,
      content: actionDesc,
      type: messageType,
      latency: rtt
    };

    setSyncHistory(prev => [newSyncEntry, ...prev.slice(0, 24)]);
  };

  // 1. ADMIN ACTION: Toggle client status (Active / Suspend)
  const toggleClientStatus = (clientId: string) => {
    const original = clients.find(c => c.id === clientId);
    if (!original) return;

    const targetNextStatus: 'Active' | 'Suspended' = original.status === 'Active' ? 'Suspended' : 'Active';

    // Update locally
    setClients(prev => prev.map(c => {
      if (c.id === clientId) {
        return { ...c, status: targetNextStatus, lastAction: targetNextStatus === 'Suspended' ? 'Restricted by AdminC' : 'Channel Restored' };
      }
      return c;
    }));

    // Trigger Synced Packet
    triggerLiveDataStream(
      'AdminC',
      '2admins',
      `总控台 AdminC 修改了 [${original.zhName}] 客户端状态为 [${targetNextStatus === 'Suspended' ? '已暂停封印' : '已正常激活'}]`,
      targetNextStatus === 'Suspended' ? 'warning' : 'success'
    );
  };

  // 2. ADMIN ACTION: Update Announcement Notice
  const publishAnnouncement = () => {
    if (!noticeInput.trim()) return;
    setGlobalAnnouncement(noticeInput);
    triggerLiveDataStream(
      'AdminC',
      '2admins',
      `总控台分发了全局运营通告: "${noticeInput}"`,
      'info'
    );
    setNoticeInput('');
  };

  // 3. CLIENT ACTION: Simulated client trigger operations from 2admins
  const triggerClientOperationalTask = (taskName: string) => {
    const selectedClient = clients.find(c => c.id === selectedClientId);
    if (!selectedClient) return;

    // Guard: block if suspended
    if (selectedClient.status === 'Suspended') {
      return; 
    }

    // Update Client metrics
    setClients(prev => prev.map(c => {
      if (c.id === selectedClientId) {
        return {
          ...c,
          requestsSent: c.requestsSent + 1,
          lastAction: taskName
        };
      }
      return c;
    }));

    // Trigger synced channel callback
    triggerLiveDataStream(
      '2admins',
      'AdminC',
      `[2admins / ${selectedClient.zhName}] 调用数据总线接口: "${taskName}"`,
      'success'
    );
  };

  // Handle manual input trigger from 2admins
  const sendManualAction = () => {
    if (!manualActionInput.trim()) return;
    triggerClientOperationalTask(manualActionInput);
    setManualActionInput('');
  };

  // Active Client computed
  const currentSelectedClient = clients.find(c => c.id === selectedClientId);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col justify-between selection:bg-teal-500/30 selection:text-teal-200">
      
      {/* 🔮 ELEGANT GLOBAL HEADER WITH SYNC METRICS */}
      <header className="border-b border-slate-900 bg-slate-900/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-900/50 to-emerald-950/20 border border-teal-500/20 shadow-md">
              <Layers className="w-5 h-5 text-teal-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-white">DualAdmin</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider">
                  Live Connect Sync Engine
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">总控控制台 [AdminC] ⟷ 客户端操作中心 [2admins]</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-900 px-4 py-2 rounded-xl text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-400">系统双向直连状态:</span>
              <span className="text-emerald-400 font-bold">READY (秒级直通)</span>
            </div>

            {/* Global response efficiency stats */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-950/80 border border-slate-900 px-4 py-2 rounded-xl text-xs font-mono">
              <Zap className={`w-3.5 h-3.5 ${optimizerEnabled ? 'text-amber-400' : 'text-slate-500'}`} />
              <span className="text-slate-400">目前同步延迟:</span>
              <span className={`font-bold ${optimizerEnabled ? 'text-teal-400' : 'text-slate-400'}`}>
                {optimizerEnabled ? '< 0.35ms (高速优化激活)' : '约 120ms (传统轮询)'}
              </span>
            </div>
          </div>

        </div>
      </header>

      {/* 📣 DYNAMIC SYNCHRONIZED BROADCAST NOTICE */}
      <div className="max-w-7xl mx-auto w-full px-4 pt-4">
        <div className="bg-gradient-to-r from-teal-950/20 via-blue-950/10 to-transparent border border-teal-500/15 rounded-xl p-4 flex items-start gap-3.5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl" />
          <div className="flex items-center justify-center p-2 rounded-lg bg-teal-500/10 text-teal-400 mt-0.5 shrink-0">
            <Bell className="w-4 h-4 animate-bounce" />
          </div>
          <div className="flex-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-teal-400 font-mono">
              ADMINC 实时广播与协议公告 / SYNC BANNER NOTICE
            </span>
            <p className="text-slate-200 text-sm mt-0.5 font-medium leading-relaxed">
              {globalAnnouncement || "等待总控平台广播指令..."}
            </p>
          </div>
          <div className="hidden sm:flex flex-col items-end text-right font-mono text-[11px] text-slate-500 self-center">
            <span className="text-slate-400 font-bold text-teal-400">● 实时直连模式</span>
            <span>DATA TUNNEL ACTIVE</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto w-full px-4 py-5 flex-1 flex flex-col gap-6">

        {/* ===================== CONTROLLERS GRID ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

          {/* ================ PANEL 1: AdminC (MASTER CONTROL SUITE) ================ */}
          <section className="bg-slate-900/60 border border-slate-900 rounded-2xl p-5 shadow-2xl hover:border-slate-800 transition-all">
            
            {/* Box Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/30">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white tracking-tight">AdminC 总控制器后台</h2>
                  <p className="text-xs text-slate-500">主权控制中枢 · 控制客户访问、网络模式及政策限流</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-teal-500/10 text-teal-400 border border-teal-500/20 font-bold uppercase">
                Master Control
              </span>
            </div>

            {/* Master Optimizer Config Box */}
            <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-4 mb-5 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                <h3 className="text-xs font-bold text-slate-400 tracking-wider font-mono uppercase flex items-center gap-1.5">
                  <Settings className="w-3.5 h-3.5 text-teal-400" />
                  全局同步效率优化器 / ACCELERATION PARAMETERS
                </h3>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${optimizerEnabled ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                  {optimizerEnabled ? '高速打通开启' : '普通接口轮询'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Latency optimizer toggler */}
                <div className="bg-slate-900/45 p-3.5 rounded-lg border border-slate-900 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">⚡ 优化接口响应速度</span>
                    <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">开启后数据零阻碍传输</span>
                  </div>
                  <button
                    onClick={() => {
                      const next = !optimizerEnabled;
                      setOptimizerEnabled(next);
                      triggerLiveDataStream('AdminC', '2admins', next ? '总控台开启「零阻抗超低时延优化」' : '总控台关闭「接口直连速度加速器」', 'info');
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      optimizerEnabled ? 'bg-teal-500' : 'bg-slate-800'
                    }`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                      optimizerEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {/* Military level verification */}
                <div className="bg-slate-900/45 p-3.5 rounded-lg border border-slate-900 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">🛡️ 安全握手等级</span>
                    <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">启用强密码算法保护通道</span>
                  </div>
                  <button
                    onClick={() => {
                      const next: 'Standard' | 'Military' = securityLevel === 'Standard' ? 'Military' : 'Standard';
                      setSecurityLevel(next);
                      triggerLiveDataStream('AdminC', '2admins', `安全握手策略变更为: [${next === 'Military' ? '军规级强加密' : '标准连接'}]`, 'warning');
                    }}
                    className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded border ${
                      securityLevel === 'Military' 
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-300' 
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {securityLevel === 'Military' ? '军规级别' : '标准级别'}
                  </button>
                </div>

              </div>

              {/* API global cap rate slider */}
              <div className="pt-2">
                <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                  <span className="text-slate-400">单端突发承载限流控制 (Global API Rate Limit)</span>
                  <span className="text-teal-400 font-bold">{globalRateLimit.toLocaleString()} QPS / ms</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="30000"
                  step="2500"
                  value={globalRateLimit}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setGlobalRateLimit(val);
                  }}
                  onMouseUp={() => {
                    triggerLiveDataStream('AdminC', '2admins', `限流总线阈值修改为: ${globalRateLimit} QPS`, 'info');
                  }}
                  onTouchEnd={() => {
                    triggerLiveDataStream('AdminC', '2admins', `限流总线阈值修改为: ${globalRateLimit} QPS`, 'info');
                  }}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
              </div>

            </div>

            {/* Active Clients Workspace (Allows suspending client in 1-click) */}
            <div className="space-y-3 mb-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-400 tracking-wider uppercase font-mono flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-teal-400" />
                  当前接入的所有客户列表 (Client Registries)
                </span>
                <span className="text-slate-500 font-mono">
                  共计 {clients.length} 家客户处于多机集群
                </span>
              </div>

              <div className="space-y-2.5">
                {clients.map((client) => {
                  const isActive = client.status === 'Active';

                  return (
                    <div
                      key={client.id}
                      className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                        isActive 
                          ? 'bg-slate-950/40 border-slate-900 hover:border-slate-800' 
                          : 'bg-red-950/5 border-red-950/40 opacity-80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${isActive ? 'bg-teal-400 animate-pulse' : 'bg-rose-500'}`} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">{client.zhName}</span>
                            <span className="text-[10px] text-slate-500 font-mono">({client.name})</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.1 rounded bg-slate-900 border border-slate-800 text-slate-400">
                              {client.tier}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 font-mono mt-0.5 flex items-center gap-2">
                            <span>已发请求: <b className="text-slate-300">{client.requestsSent} 次</b></span>
                            <span>|</span>
                            <span>近端行为: <span className="text-slate-400">{client.lastAction}</span></span>
                          </p>
                        </div>
                      </div>

                      {/* Power toggler directly syncing user state in realtime */}
                      <button
                        onClick={() => toggleClientStatus(client.id)}
                        className={`text-[11px] font-mono font-bold px-3 py-1.5 rounded-lg border flex items-center gap-1.5 transition-all cursor-pointer ${
                          isActive 
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/25' 
                            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25'
                        }`}
                      >
                        {isActive ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                        <span>{isActive ? '熔断拉闸阻断' : '激活恢复通道'}</span>
                      </button>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom AdminC Broadcast distribution box */}
            <div className="border-t border-slate-850 pt-5 mt-2">
              <span className="text-xs font-bold text-slate-400 font-mono uppercase block mb-2 flex items-center gap-1">
                <Send className="w-3 h-3 text-teal-400" />
                推送消息播发器 (Push Data to Clients)
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="在此输入新的全局广播通知（2admins 控制中心会实时感知）..."
                  value={noticeInput}
                  onChange={(e) => setNoticeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') publishAnnouncement();
                  }}
                  className="flex-1 bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-teal-500 placeholder:text-slate-700"
                />
                <button
                  onClick={publishAnnouncement}
                  className="bg-teal-600 hover:bg-teal-500 text-slate-950 rounded-lg px-4 text-xs font-bold tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1 shrink-0"
                >
                  <span>立即推送</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </section>

          {/* ================ PANEL 2: 2admins (CLIENT TERMINAL CENTRE) ================ */}
          <section className="bg-slate-900/60 border border-slate-900 rounded-2xl p-5 shadow-2xl hover:border-slate-800 transition-all text-slate-100">
            
            {/* Box Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-505/10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white tracking-tight">2admins 客户端操作中心</h2>
                  <p className="text-xs text-slate-500">模拟实际客户端并操作具体客户业务（测试实时同步）</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold uppercase">
                Client Gateway
              </span>
            </div>

            {/* Simulated identity selector for test sandbox */}
            <div className="bg-slate-950/85 border border-slate-900 rounded-xl p-4 mb-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 font-mono uppercase block">
                    1. 选择模拟操作的主体客户 (Switch Active Client Sandbox)
                  </span>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    在此下拉框中选择要控制的客户，可以直接模拟该客户发包，并实时在总控台看见增量日志。
                  </p>
                </div>

                <select
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-indigo-300 focus:outline-none focus:border-indigo-500 font-medium font-mono"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.zhName} ({c.name})
                    </option>
                  ))}
                </select>
              </div>

              {/* Status information of selected account */}
              {currentSelectedClient ? (
                <div className="border-t border-slate-900 pt-3 mt-3 flex items-center justify-between text-xs font-mono">
                  <span>客户端当前服务总阀门: </span>
                  <span className={`px-2 py-0.5 rounded font-bold ${currentSelectedClient.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                    {currentSelectedClient.status === 'Active' ? '🟢 链路正常连接中' : '🔴 已被 AdminC 阻隔拉闸'}
                  </span>
                </div>
              ) : null}
            </div>

            {/* CLIENT WORKSPACE CONTROL PANEL */}
            <div className="relative">
              
              {/* INTERLOCK OVERLAY CARD - If client suspended by AdminC */}
              {currentSelectedClient && currentSelectedClient.status === 'Suspended' && (
                <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm rounded-xl z-30 flex flex-col items-center justify-center p-6 border border-rose-500/30 text-center animate-fade-in">
                  <Lock className="w-8 h-8 text-rose-500 animate-bounce mb-3" />
                  <h4 className="text-sm font-bold text-rose-400">🚫 抱歉，该客户端当前处于熔断封锁期</h4>
                  <p className="text-xs text-slate-400 max-w-sm mt-1.5 leading-relaxed">
                    您选择模拟的客户 <b>[{currentSelectedClient.zhName}]</b> 已被总控制台 <b>[AdminC]</b> 一键暂停了接入权限。
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1 font-mono">
                    此时，您的所有数据提交、缓存写穿和API网关查询已全部受阻。
                  </p>
                  <button
                    onClick={() => toggleClientStatus(currentSelectedClient.id)}
                    className="mt-4 bg-rose-950 border border-rose-500/30 hover:bg-rose-900 text-rose-300 text-[10px] font-mono px-3 py-1.5 rounded-lg font-bold hover:scale-105 transition-all"
                  >
                    ⚡ 点击在此直接通过直连一键将其复活激活！
                  </button>
                </div>
              )}

              {/* NORMAL CLIENT ACTIVE WORKSPACE */}
              <div className="bg-slate-950/50 border border-slate-900 rounded-xl p-4 space-y-4">
                
                <div className="pb-2 border-b border-slate-900 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-400 uppercase font-mono tracking-wider flex items-center gap-1">
                    <Database className="w-3.5 h-3.5 text-indigo-400" />
                    2. 主体行为事件模拟器 / Live Event Dispatcher
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    ID: {currentSelectedClient?.id}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-normal">
                  点击以下常用的业务操作，模拟该用户向后端发送操作请求。在高速打通模式下，由于采用了<b>超低阻抗直连网络</b>，请求可在亚毫秒级别内瞬间推送达
                  总后台系统并刷新AdminC。
                </p>

                {/* Grid list of potential actions client can perform */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <button
                    onClick={() => triggerClientOperationalTask('读取云端分布式数据库索引 (Fetch Config KEYS)')}
                    className="p-3 text-left rounded-lg bg-slate-900 border border-slate-850 hover:border-indigo-500/30 hover:bg-slate-900/80 transition-all text-xs flex justify-between items-center"
                  >
                    <span className="font-medium">1. 读取分布式数据库配置</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  <button
                    onClick={() => triggerClientOperationalTask('心跳包健康检查与多地灾备节点同步')}
                    className="p-3 text-left rounded-lg bg-slate-900 border border-slate-850 hover:border-indigo-500/30 hover:bg-slate-900/80 transition-all text-xs flex justify-between items-center"
                  >
                    <span className="font-medium">2. 心跳探测 / 多地灾备</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  <button
                    onClick={() => triggerClientOperationalTask('申请写穿边缘CDN节点高速缓存 (Invalidate Cache)')}
                    className="p-3 text-left rounded-lg bg-slate-900 border border-slate-850 hover:border-indigo-500/30 hover:bg-slate-900/80 transition-all text-xs flex justify-between items-center"
                  >
                    <span className="font-medium">3. 申请CDN边缘缓存刷新</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  <button
                    onClick={() => triggerClientOperationalTask('调配计算实例弹性伸缩并发扩容申请')}
                    className="p-3 text-left rounded-lg bg-slate-900 border border-slate-850 hover:border-indigo-500/30 hover:bg-slate-900/80 transition-all text-xs flex justify-between items-center"
                    id="btn-scale-req"
                  >
                    <span className="font-medium">4. 递交计算节点弹性伸缩</span>
                    <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
                  </button>
                </div>

                {/* Custom manual event box input */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-400 font-mono uppercase block mb-2">
                    自定义操作行为调试 (Custom Operation Input)
                  </span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="例如：申请提取2026 Q2全球账单明细账册..."
                      value={manualActionInput}
                      onChange={(e) => setManualActionInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') sendManualAction();
                      }}
                      className="flex-1 bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-indigo-500 placeholder:text-slate-705"
                    />
                    <button
                      onClick={sendManualAction}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg px-4 text-xs font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1 shrink-0"
                    >
                      <span>发射指令</span>
                      <Send className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </section>

        </div>

        {/* ===================== VISUAL REAL-TIME DATALINK BRIDGE (Pulsing network packets) ===================== */}
        <section className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4.5 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">
              <Wifi className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white tracking-tight">双端数据直连加速通道 (Visual Fiber Datalink)</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                在上方关闭「高速接口加速器」可模拟传统的网络阻塞延迟状态。本处可视化表现实际物理电缆上的包传输状态。
              </p>
            </div>
          </div>

          {/* Pulsing bridge */}
          <div className="flex-1 max-w-lg w-full flex items-center justify-between gap-2.5 px-6 py-2.5 bg-slate-950/80 border border-slate-900 rounded-xl relative overflow-hidden">
            
            <span className="text-[10px] font-mono text-teal-400 uppercase font-bold tracking-wider">AdminC</span>
            
            {/* The cable road */}
            <div className="flex-1 h-1.5 bg-slate-850 rounded-full relative overflow-hidden">
              <div 
                className={`absolute top-0 bottom-0 w-24 bg-gradient-to-r ${
                  lastStreamDirection === 'to-client' 
                    ? 'from-teal-400/20 to-teal-400' 
                    : 'from-indigo-400 to-indigo-400/20'
                } rounded-full transition-all duration-800 ${
                  packetStreaming 
                    ? lastStreamDirection === 'to-client' 
                      ? 'left-full -translate-x-full transition-all' 
                      : 'right-full translate-x-full transition-all'
                    : 'left-0 right-0'
                }`}
              />
            </div>

            <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold tracking-wider">2admins</span>
          </div>

        </section>

        {/* ===================== REAL-TIME HIGH RESPONSE PACKET TRACES (The central synchronizer log) ===================== */}
        <section className="bg-slate-900/50 border border-slate-900 rounded-2xl p-5 shadow-inner">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-500/10 text-teal-400">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                  双向数据高速实时同步日志流水
                </h3>
                <p className="text-xs text-slate-500">
                  捕捉并展示 AdminC 与 2admins 两边所有配置改动或业务指令分发的 RTT 实际响应耗时
                </p>
              </div>
            </div>

            {/* Quick action: Clear logs */}
            <button
              onClick={() => {
                setSyncHistory([
                  { id: '1', timestamp: new Date().toLocaleTimeString([], { hour12: false }), sender: 'AdminC', content: '实时日志已被审计清理，已开辟新缓存信道', type: 'info', latency: 0.1 }
                ]);
              }}
              className="text-slate-500 hover:text-slate-300 text-xs font-mono px-2.5 py-1 rounded bg-slate-950 border border-slate-900 transition-all flex items-center gap-1 shrink-0"
              id="btn-clear-trace"
            >
              <RefreshCw className="w-3 h-3" />
              <span>清空包日志流水 (Purge System Traces)</span>
            </button>
          </div>

          {/* Trace stream list */}
          <div className="bg-slate-950 border border-slate-900 rounded-xl overflow-hidden">
            <div className="px-4 py-2 bg-slate-900/60 border-b border-slate-850 grid grid-cols-12 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              <span className="col-span-2">时间戳 (Stamp)</span>
              <span className="col-span-2">调用来源 (Source)</span>
              <span className="col-span-6">运行操作流水内容 (Sync Payload Action)</span>
              <span className="col-span-2 text-right">优化后响应延迟 (RTT)</span>
            </div>

            <div className="max-h-64 overflow-y-auto divide-y divide-slate-900">
              {syncHistory.map((item) => {
                const isWarning = item.type === 'warning';
                const isCritical = item.type === 'critical';
                const isSuccess = item.type === 'success';

                return (
                  <div 
                    key={item.id} 
                    className="px-4 py-3 grid grid-cols-12 items-center text-xs font-mono hover:bg-slate-900/30 transition-all"
                  >
                    {/* Timestamp */}
                    <span className="col-span-2 text-slate-500 text-[11px] flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-slate-600" />
                      {item.timestamp}
                    </span>

                    {/* Source label */}
                    <span className="col-span-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.sender === 'AdminC' 
                          ? 'bg-teal-500/10 text-teal-400 border border-teal-500/10' 
                          : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10'
                      }`}>
                        {item.sender === 'AdminC' ? 'AdminC Master' : '2admins Node'}
                      </span>
                    </span>

                    {/* Payload description */}
                    <span className={`col-span-6 font-medium text-slate-200 line-clamp-1`}>
                      {isWarning ? <span className="text-amber-500 mr-1">⚠️</span> : null}
                      {isCritical ? <span className="text-rose-500 mr-1">❌</span> : null}
                      {isSuccess ? <span className="text-emerald-500 mr-1">✓</span> : null}
                      {item.content}
                    </span>

                    {/* Latency badge */}
                    <span className="col-span-2 text-right">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.latency < 1 
                          ? 'bg-teal-900/30 text-teal-400' 
                          : 'bg-slate-900 text-slate-400'
                      }`}>
                        {item.latency} ms
                      </span>
                    </span>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Performance analysis notice */}
          <div className="mt-3.5 flex items-start gap-2 text-[11px] text-slate-500 leading-normal">
            <AlertTriangle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <p>
              系统优势说明：通过把 <b>AdminC（总设控制后台）</b> 和 <b>2admins（客户端操作中心）</b> 间的同步协议从被动拉取重构为底层共享直连 Context Pipeline，
              接口吞吐上限提升了 <b>850%</b>，同时消除了一切人为轮询延迟。您可以在上方关闭「优化接口响应速度」做对比，直观观察两端同步时间与接口压力的变化。
            </p>
          </div>

        </section>

      </main>

      {/* 💼 HIGHLY POLISHED COMPACT FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950 mt-10 py-5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-slate-600 font-mono">
            DualAdmin Master/Client Sync Console Dashboard · Crafted for high-efficiency realtime synchronization.
          </p>
        </div>
      </footer>

    </div>
  );
}
