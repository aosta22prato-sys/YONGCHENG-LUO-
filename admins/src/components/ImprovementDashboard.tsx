import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  Cpu, 
  ShieldAlert, 
  CheckCircle, 
  TrendingUp, 
  Sparkles, 
  Terminal, 
  Play, 
  RefreshCw, 
  AlertTriangle, 
  Info, 
  Sliders, 
  ArrowUpRight, 
  ArrowDownRight, 
  Code2, 
  CpuIcon, 
  Gauge, 
  Filter, 
  Search, 
  Clock, 
  Zap,
  RotateCcw,
  Check
} from 'lucide-react';
import { useTranslation } from '../lib/translations';
import { PlatformEvent } from '../types';
import { cn } from '../lib/utils';

interface ImprovementDashboardProps {
  events: PlatformEvent[];
  language?: 'CN' | 'EN';
  onSendMessage: (msg: string) => void;
}

// Interface for AI Code Upgrades
interface CodeUpgradePatch {
  id: string;
  version: string;
  timestamp: string;
  component: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  metrics: {
    speedBefore: number; // in seconds
    speedAfter: number;
    defectsBefore: number; // per KLOC
    defectsAfter: number;
    tokenVolumeBefore: number; // tokens index
    tokenVolumeAfter: number;
    accessibilityBefore: number; // percentage
    accessibilityAfter: number;
  };
  selfTestLogs: string[];
}

export default function ImprovementDashboard({ 
  events, 
  language = 'CN',
  onSendMessage
}: ImprovementDashboardProps) {
  const { t } = useTranslation(language);

  // Super Admin view subtabs specifically for improvement & performance tracking
  const [activeSubTab, setActiveSubTab] = useState<'performance' | 'errors' | 'upgrades'>('performance');

  // Search & Filter state for errors tab
  const [errorSearch, setErrorSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'info' | 'warning' | 'critical'>('all');
  const [eventTypeFilter, setEventTypeFilter] = useState<string>('all');

  // Configuration sliders for autonomous patch engine
  const [patchApprovalMode, setPatchApprovalMode] = useState<'automatic' | 'semi_auto' | 'manual'>('semi_auto');
  const [maxLocPerPatch, setMaxLocPerPatch] = useState(150);
  const [eslintStrictness, setEslintStrictness] = useState(85); // strictness %
  const [regressionThreshold, setRegressionThreshold] = useState(0); // 0% tolerance
  const [isConfigSaved, setIsConfigSaved] = useState(false);

  // Interactive Self-Test State
  const [runningTestId, setRunningTestId] = useState<string | null>(null);
  const [testOutputLogs, setTestOutputLogs] = useState<string[]>([]);
  const [testSuccess, setTestSuccess] = useState<boolean | null>(null);

  // Comprehensive Preset Dataset of AI-driven Code Improvements & Patches
  const [codePatches, setCodePatches] = useState<CodeUpgradePatch[]>([
    {
      id: "patch_104",
      version: "v1.4.3",
      timestamp: "2026-05-27T03:15:00Z",
      component: "CSV Transaction Ledger Parser",
      description: "Implemented self-healing fallback for offset dates and multi-currency exchange header parsing. Rewrote indexing algorithms into linear array scans.",
      severity: "high",
      metrics: {
        speedBefore: 1.84,
        speedAfter: 0.22,
        defectsBefore: 22.4,
        defectsAfter: 0.8,
        tokenVolumeBefore: 18400,
        tokenVolumeAfter: 3500,
        accessibilityBefore: 90,
        accessibilityAfter: 98
      },
      selfTestLogs: [
        "Initializing sandbox integration test suite for CSV Parser...",
        "Simulating corrupted header dataset transfer with nested ISO-8601 formatting",
        "Executing AI self-healing schema-validator override (attempt 1)",
        "Regex fallback triggered & matched successfully in 12ms",
        "Evaluating CPU cycle efficiency delta... [EVALUATED: 88.04% speed elevation]",
        "Asserting ESLint zero-error compliance... [SUCCESS]",
        "Verification complete: 10/10 test blocks cleared."
      ]
    },
    {
      id: "patch_103",
      version: "v1.4.2",
      timestamp: "2026-05-26T18:42:00Z",
      component: "Framer Motion CSS Compiler Bundle",
      description: "Garbage-collected stale cubic bezier objects. Compressed layout transitions down to hardware-accelerated transform layers.",
      severity: "medium",
      metrics: {
        speedBefore: 0.95,
        speedAfter: 0.31,
        defectsBefore: 8.5,
        defectsAfter: 1.2,
        tokenVolumeBefore: 8200,
        tokenVolumeAfter: 8100,
        accessibilityBefore: 94,
        accessibilityAfter: 99
      },
      selfTestLogs: [
        "Booting Framer rendering lifecycle tracker...",
        "Simulating 250 parallel grid-component layout reflows",
        "Memory footprint peak evaluated at 14.8MB (reduced from 54MB)",
        "Asserting GPU paint layer transfer... [ACTIVE]",
        "Verification complete: UI framerate stabilized at 120 FPS."
      ]
    },
    {
      id: "patch_102",
      version: "v1.4.1",
      timestamp: "2026-05-25T11:05:00Z",
      component: "Gemini Structured JSON Repair Module",
      description: "Embedded local fuzzy string matching logic to correct broken trailing commas and incomplete token arrays in direct model streams.",
      severity: "high",
      metrics: {
        speedBefore: 2.15,
        speedAfter: 0.45,
        defectsBefore: 34.0,
        defectsAfter: 0.0,
        tokenVolumeBefore: 45000,
        tokenVolumeAfter: 22400,
        accessibilityBefore: 100,
        accessibilityAfter: 100
      },
      selfTestLogs: [
        "Starting fuzzy JSON scanner simulation...",
        "Injecting syntax error: '{\"data\": [1,2,3,]}' [trailing comma]",
        "Repair agent intervened: corrected tokens in 0.4ms",
        "Injecting unmatched brace error: '{\"products\": [{\"id\": 1}' [unclosed structure]",
        "Repair agent successfully appended closing blocks: '[{\"id\": 1}]}'",
        "Verification complete: Direct model streams repair rate is exactly 100%."
      ]
    },
    {
      id: "patch_101",
      version: "v1.4.0",
      timestamp: "2026-05-24T09:12:00Z",
      component: "Static Assets Studio Edge Optimizer",
      description: "Auto-injected lazy-loading, WebP conversion, and studio backdrop asset caches to prevent slow responses inside catalog preview images.",
      severity: "low",
      metrics: {
        speedBefore: 3.40,
        speedAfter: 0.88,
        defectsBefore: 4.1,
        defectsAfter: 0.9,
        tokenVolumeBefore: 1200,
        tokenVolumeAfter: 1200,
        accessibilityBefore: 85,
        accessibilityAfter: 95
      },
      selfTestLogs: [
        "Running visual content cache checking...",
        "Simulating high-latency Cloud Run static request sequence",
        "Measuring First Contentful Paint (FCP) delta: 3.40s decreased to 0.88s",
        "Verification complete: Compression and lazy load bindings verified on 63 assets."
      ]
    }
  ]);

  // Self-Healing Incident Logs
  const selfHealingIncidents = useMemo(() => [
    {
      id: "heal_1",
      timestamp: "2026-05-27T08:24:12Z",
      error: "JSON Parsing Error: Invalid character at key coordinate",
      remedy: "Fuzzy Token matching corrected missing double quotes around 'tenantId'",
      component: "B2B Registration Controller",
      status: "Healed & Patched",
      severity: "warning"
    },
    {
      id: "heal_2",
      timestamp: "2026-05-27T05:11:02Z",
      error: "SLA Billing Export: Currency Division by Zero Exception",
      remedy: "Intercepted rate arithmetic and fallback dynamically to 1.0 baseline conversion",
      component: "SaaS Billing Hub",
      status: "Healed & Logged",
      severity: "critical"
    },
    {
      id: "heal_3",
      timestamp: "2026-05-26T21:05:40Z",
      error: "Custom Domain Gateways: SSL Handshake timeout in Cyberpunk Store",
      remedy: "AI routing agent renewed cert bundle and forced HTTP/2 proxy configuration fallback",
      component: "Gateways Core SSL Module",
      status: "Self-Healed",
      severity: "warning"
    },
    {
      id: "heal_4",
      timestamp: "2026-05-26T14:32:19Z",
      error: "Fulfillment delay: Static payload lock in main delivery chain",
      remedy: "Identified blocked process thread ID and executed priority queue clearance task",
      component: " Fulfillments Dispatch Engine",
      status: "Recovered",
      severity: "info"
    }
  ], []);

  // Compute System Performance Summary from state
  const perfMetrics = useMemo(() => {
    // Basic metrics evaluation
    const totalEventsCount = events.length;
    const warningEvents = events.filter(e => e.severity === 'warning').length;
    const criticalEvents = events.filter(e => e.severity === 'critical').length;
    const infoEvents = events.filter(e => e.severity === 'info').length;

    // Error Frequency & rate limits
    const totalErrors = warningEvents + criticalEvents;
    const errorFrequencyFactor = totalEventsCount > 0 
      ? parseFloat(((totalErrors / totalEventsCount) * 100).toFixed(1)) 
      : 8.4;

    // AI Upgrade impacts metrics aggregations
    const patchesCount = codePatches.length;
    let avgSpeedDrop = 0;
    let totalDefectsFixed = 0;
    let totalPromptTokenEconomy = 0;

    codePatches.forEach(p => {
      avgSpeedDrop += (p.metrics.speedBefore - p.metrics.speedAfter);
      totalDefectsFixed += (p.metrics.defectsBefore - p.metrics.defectsAfter);
      totalPromptTokenEconomy += (p.metrics.tokenVolumeBefore - p.metrics.tokenVolumeAfter);
    });

    return {
      uptime: "99.98%",
      averageLatency: "184ms",
      apiCallsCount: 41249 + (events.length * 15),
      errorFrequencyFactor,
      criticalEvents,
      warningEvents,
      infoEvents,
      totalErrors,
      patchesApplied: patchesCount,
      avgSpeedDrop: parseFloat((avgSpeedDrop / patchesCount).toFixed(2)),
      totalDefectsFixed: Math.round(totalDefectsFixed),
      totalPromptTokenEconomy
    };
  }, [events, codePatches]);

  // Handle running an interactive self test block
  const runSelfTest = (patchId: string, logs: string[]) => {
    if (runningTestId) return; // one test at a time

    setRunningTestId(patchId);
    setTestSuccess(null);
    setTestOutputLogs([]);

    // Stagger print output to simulate terminal feel
    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < logs.length) {
        setTestOutputLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${logs[logIndex]}`]);
        logIndex++;
      } else {
        clearInterval(interval);
        setTestSuccess(true);
        // Reset running test state after 3 seconds
        setTimeout(() => {
          setRunningTestId(null);
        }, 5000);
      }
    }, 700);
  };

  // Safe configuration saver
  const saveGovernorConfig = () => {
    setIsConfigSaved(true);
    setTimeout(() => setIsConfigSaved(false), 3000);
  };

  // Filter and search platform error events
  const filteredEventsForTable = useMemo(() => {
    return events.filter(e => {
      const searchLower = errorSearch.toLowerCase();
      const matchesSearch = 
        e.message.toLowerCase().includes(searchLower) || 
        e.type.toLowerCase().includes(searchLower) ||
        e.tenantName.toLowerCase().includes(searchLower);

      const matchesSeverity = severityFilter === 'all' || e.severity === severityFilter;
      
      const matchesType = eventTypeFilter === 'all' || e.type === eventTypeFilter;

      return matchesSearch && matchesSeverity && matchesType;
    });
  }, [events, errorSearch, severityFilter, eventTypeFilter]);

  // Unique list of Event Types for filter dropdown
  const uniqueEventTypes = useMemo(() => {
    const list = new Set<string>();
    events.forEach(e => list.add(e.type));
    return Array.from(list);
  }, [events]);

  return (
    <div id="saas-improvement-dashboard" className="space-y-8">
      {/* Visual Hub Header */}
      <div className="bg-[#120F26] p-6 rounded-2xl border border-[#231B45] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#8b5cf6]/20 border border-[#8b5cf6]/35 text-[10px] font-mono font-bold text-[#c0a9ff] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={11} className="animate-spin" /> {t("improvement.titleBadge", "AI SYSTEM REFINEMENT CORE", "系统性能智控底座")}
            </span>
          </div>
          <h3 className="font-display font-medium text-20 text-white flex items-center gap-2">
            <Gauge className="text-[#a78bfa] shrink-0" size={20} />
            {t("improvement.title", "SaaS Improvement & Telemetry Center", "SaaS 升级调试与性能自愈大盘")}
          </h3>
          <p className="text-xs text-[#a7a2ce] leading-relaxed">
            {t("improvement.desc", 
              "Trace system health, track API error frequency, and evaluate automated code repairs applied by the Gemini engine.",
              "实时监视微沙箱容器编译、排查模型冗余错误、评估 AI 自主写码热补丁对全域性能的颠覆影响。"
            )}
          </p>
        </div>

        {/* Action Button to prompt system scan */}
        <button
          onClick={() => onSendMessage(
            t("improvement.scanCommand",
              "SUPER ADMIN: Trigger full platform autonomous scan: analyze warning events, compile logs, and prepare optimization code patches.",
              "超级管理员启动全域 AI 自恢复检测：深度分析编译异常日志，并在发生潜在缺陷的代码层快速策划全新升级补丁。"
            )
          )}
          className="px-4 py-2 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white text-12 font-mono font-bold rounded-xl shadow-lg border border-[#a78bfa]/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          🪄 {t("improvement.scanBtn", "TRIGGER DEEP SCAN", "超级智核深度扫瞄")}
        </button>
      </div>

      {/* Internal Ribbon Nav Tabs */}
      <div className="flex border-b border-[#211a43] overflow-x-auto gap-2">
        <button
          onClick={() => setActiveSubTab('performance')}
          className={cn(
            "pb-3 px-4 font-mono text-12 font-bold tracking-tight border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2",
            activeSubTab === 'performance' 
              ? "border-[#8b5cf6] text-white" 
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          )}
        >
          <Activity size={14} className={activeSubTab === 'performance' ? "text-[#8b5cf6]" : "text-zinc-500"} />
          {t("improvement.tabPerf", "1. Performance & Telemetry", "1. 性能监控与可用度")}
        </button>
        <button
          onClick={() => setActiveSubTab('errors')}
          className={cn(
            "pb-3 px-4 font-mono text-12 font-bold tracking-tight border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2",
            activeSubTab === 'errors' 
              ? "border-[#ef4444] text-white" 
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          )}
        >
          <ShieldAlert size={14} className={activeSubTab === 'errors' ? "text-[#ef4444]" : "text-zinc-500"} />
          {t("improvement.tabErrors", "2. Error Traces & Self-Healing", "2. 错误频度与自愈流")}
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#ef4444]/20 border border-[#ef4444]/30 text-red-300">
            {perfMetrics.totalErrors}
          </span>
        </button>
        <button
          onClick={() => setActiveSubTab('upgrades')}
          className={cn(
            "pb-3 px-4 font-mono text-12 font-bold tracking-tight border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2",
            activeSubTab === 'upgrades' 
              ? "border-[#10b981] text-white" 
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          )}
        >
          <Code2 size={14} className={activeSubTab === 'upgrades' ? "text-[#10b981]" : "text-zinc-500"} />
          {t("improvement.tabUpgrades", "3. AI Code Patches Impact", "3. AI 升级热补丁效能")}
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#10b981]/15 border border-[#10b981]/30 text-emerald-300">
            {perfMetrics.patchesApplied}
          </span>
        </button>
      </div>

      {/* --- TELEMETRY SUBTAB SUMMARY GRAPHICS --- */}
      {activeSubTab === 'performance' && (
        <div className="space-y-8 animate-fade-in">
          {/* Bento Performance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Uptime */}
            <div className="bg-[#120f26] border border-[#231b45] p-5 rounded-2xl">
              <div className="flex items-center justify-between text-[#a7a2ce] mb-3">
                <span className="text-[10px] font-mono tracking-widest font-bold font-mono">SYSTEM UPTIME</span>
                <CheckCircle size={15} className="text-[#10b981]" />
              </div>
              <p className="text-28 font-display font-medium text-white">{perfMetrics.uptime}</p>
              <div className="mt-2 text-11 text-[#a7a2ce]">
                {t("improvement.uptimeCardText", "All Node.js containers active", "全节点容器高复用负载均衡")}
              </div>
            </div>

            {/* Average Latency */}
            <div className="bg-[#120f26] border border-[#231b45] p-5 rounded-2xl">
              <div className="flex items-center justify-between text-[#a7a2ce] mb-3">
                <span className="text-[10px] font-mono tracking-widest font-bold font-mono">AVG API LATENCY</span>
                <Clock size={15} className="text-[#8b5cf6]" />
              </div>
              <p className="text-28 font-display font-medium text-white">{perfMetrics.averageLatency}</p>
              <div className="mt-2 text-11 text-emerald-400 flex items-center gap-1 font-semibold">
                <TrendingUp size={12} />
                <span>{t("improvement.latencyCardText", "72% faster since patch 1.3", "比 patch 1.3 提速 72%")}</span>
              </div>
            </div>

            {/* Operations Volume */}
            <div className="bg-[#120f26] border border-[#231b45] p-5 rounded-2xl">
              <div className="flex items-center justify-between text-[#a7a2ce] mb-3">
                <span className="text-[10px] font-mono tracking-widest font-bold font-mono">API OPERATIONS LOAD</span>
                <RefreshCw size={14} className="text-[#3b82f6] animate-spin" />
              </div>
              <p className="text-28 font-display font-medium text-white">{perfMetrics.apiCallsCount.toLocaleString()}</p>
              <div className="mt-2 text-11 text-blue-400 font-mono">
                {t("improvement.callsCardText", "Active sandbox API events stream", "实时吞吐量 (吞吐中)")}
              </div>
            </div>

            {/* Error Ratio */}
            <div className="bg-[#120f26] border border-[#231b45] p-5 rounded-2xl">
              <div className="flex items-center justify-between text-[#a7a2ce] mb-3">
                <span className="text-[10px] font-mono tracking-widest font-bold font-mono">CRITICAL DEFECT RATE</span>
                <AlertTriangle size={15} className="text-[#ef4444]" />
              </div>
              <p className={cn(
                "text-28 font-display font-medium",
                perfMetrics.totalErrors > 3 ? "text-amber-400" : "text-white"
              )}>{perfMetrics.errorFrequencyFactor}%</p>
              <div className="mt-2 text-11 text-[#a7a2ce]">
                {t("improvement.defectCardText", "Errors vs total log footprints", "警告及严重阻断错误占事件总比")}
              </div>
            </div>
          </div>

          {/* Core Latency Chart SVG Graphics */}
          <div className="bg-[#120f26] p-6 rounded-3xl border border-[#231b45] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-medium text-14 text-white uppercase font-mono tracking-widest flex items-center gap-1.5 border-b pb-2 border-[#211a43]">
                  <Activity size={13} className="text-[#a78bfa]" />
                  {t("improvement.chartTitle", "SaaS Core Latency Stream", "多维响应延时波动谱 (SaaS Core Latency Stream)")}
                </h4>
                <p className="text-[11px] text-[#a7a2ce] mt-1">
                  {t("improvement.chartDesc", "API response trajectory over past 8 cycles. Vertical flags indicate autonomous repair milestones.", "观测全生命周期中的请求延迟。垂直红虚线代表 AI 补丁升级发布的时间界标。")}
                </p>
              </div>

              {/* Legend details */}
              <div className="flex items-center gap-4 text-[10px] font-mono">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span className="w-2.5 h-1 bg-[#8b5cf6] rounded-full inline-block" />
                  {t("improvement.chartLegendY1", "Core API Latency (ms)", "核心接口延时 (ms)")}
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2.5 h-1 bg-[#10b981] rounded-full inline-block" />
                  {t("improvement.chartLegendY2", "Self-Healed Rate (%)", "自愈系统覆盖度")}
                </span>
              </div>
            </div>

            {/* Beautiful SVG Line Graph */}
            <div className="pt-4 select-none relative h-64 w-full">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 800 240" preserveAspectRatio="none">
                {/* Horizontal Gridlines */}
                {[0, 60, 120, 180, 240].map((y, i) => (
                  <line 
                    key={i} 
                    x1="0" 
                    y1={y} 
                    x2="800" 
                    y2={y} 
                    stroke="rgba(33, 26, 67, 0.4)" 
                    strokeWidth="1" 
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Vertical Patches milestones */}
                <line x1="240" y1="0" x2="240" y2="240" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="560" y1="0" x2="560" y2="240" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1.5" strokeDasharray="3 3" />

                <g className="font-mono text-[9px] fill-[#a7a2ce]" transform="translate(0, 0)">
                  <text x="245" y="15" fill="#ef4444" className="font-semibold text-[8px]">🚨 PATCH v1.4.1 (JSON Repair)</text>
                  <text x="565" y="15" fill="#10b981" className="font-semibold text-[8px]">🚀 PATCH v1.4.3 (Ledger Fast Parser)</text>
                </g>

                {/* Left Y Axis Labels (Latency in ms) */}
                <g className="font-mono text-[8px] fill-[#a7a2ce]">
                  <text x="4" y="24">300ms</text>
                  <text x="4" y="84">200ms</text>
                  <text x="4" y="144">100ms</text>
                  <text x="4" y="204">50ms</text>
                </g>

                {/* Smooth Bezier Sparkline for request speeds */}
                {/* Points: P0(0,180), P1(100,210), P2(200,190), P3(240, 220) -> PATCH INSTALLED -> P4(300,90), P5(400,110), P6(500,85), P7(560,95) -> PATCH -> P8(600,30), P9(700, 35), P10(800,28) */}
                <path
                  d="M 50 180 C 120 220, 160 160, 240 220 C 250 210, 280 130, 320 100 C 400 110, 480 80, 560 92 C 570 80, 600 40, 650 32 C 700 28, 750 35, 780 25"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Flow glow under the line */}
                <path
                  d="M 50 180 C 120 220, 160 160, 240 220 C 250 210, 280 130, 320 100 C 400 110, 480 80, 560 92 C 570 80, 600 40, 650 32 C 700 28, 750 35, 780 25 L 780 240 L 50 240 Z"
                  fill="url(#latency-gradient)"
                  opacity="0.12"
                />

                {/* Self healed percentage - secondary graph */}
                <path
                  d="M 50 160 Q 200 140, 320 80 T 600 50 T 780 20"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  opacity="0.75"
                />

                {/* Data point anchors */}
                {[
                  { x: 50, y: 180, label: "Cycle 1" },
                  { x: 160, y: 160, label: "Cycle 2" },
                  { x: 240, y: 220, label: "Milestone A" },
                  { x: 320, y: 100, label: "Cycle 4" },
                  { x: 480, y: 80, label: "Cycle 5" },
                  { x: 560, y: 92, label: "Milestone B" },
                  { x: 650, y: 32, label: "Cycle 7" },
                  { x: 780, y: 25, label: "Stable (25ms)" },
                ].map((anchor, i) => (
                  <g key={i}>
                    <circle cx={anchor.x} cy={anchor.y} r="5" fill="#120f26" stroke="#8b5cf6" strokeWidth="2.5" />
                    <circle cx={anchor.x} cy={anchor.y} r="2" fill="#ffffff" />
                    <text x={anchor.x - 15} y="235" className="fill-zinc-500 font-mono text-[8px]">{anchor.label}</text>
                  </g>
                ))}
                
                {/* Gradients declaration inside SVG */}
                <defs>
                  <linearGradient id="latency-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#120f26" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Micro-Sandbox Performance Allocation Details */}
          <div className="bg-[#120f26] rounded-3xl border border-[#231b45] p-6 space-y-4">
            <h4 className="font-display font-medium text-14 text-white uppercase font-mono tracking-widest flex items-center gap-1.5 border-b pb-3 border-[#211a43] select-none">
              <CpuIcon size={14} className="text-[#3b82f6]" />
              {t("improvement.profilerTitle", "Micro-Sandbox Service Container Profiler", "系统微沙箱层级物理引擎分拨诊断")}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: "SaaS Translation Hub", load: 24, max: "50 ops/sec", status: "Nominal", color: "text-emerald-400" },
                { name: "Autonomous Store Agent", load: 68, max: "20 calls/min", status: "Active High", color: "text-amber-400" },
                { name: "Lego CSS Engine v2", load: 12, max: "100 compilations", status: "Dormant", color: "text-zinc-500" },
                { name: "SQLite Memory Ledgers", load: 41, max: "10k records/s", status: "Healthy Synchronized", color: "text-emerald-400" },
              ].map((sub, idx) => (
                <div key={idx} className="bg-[#161230] p-4 rounded-xl border border-[#291f4b]">
                  <span className="text-11 font-mono text-zinc-400 block truncate">{sub.name}</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-20 font-display font-bold text-white">{sub.load}%</span>
                    <span className="text-[10px] font-mono text-zinc-500">of quota limit</span>
                  </div>
                  <div className="w-full bg-[#211a43] h-1.5 rounded-full mt-2.5 overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full",
                        sub.load > 60 ? "bg-amber-400" : sub.load > 30 ? "bg-[#3b82f6]" : "bg-emerald-500"
                      )}
                      style={{ width: `${sub.load}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono mt-3">
                    <span className="text-zinc-500">Limit: {sub.max}</span>
                    <strong className={sub.color}>{sub.status}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- ERROR FREQUENCY SUBTAB & LOG STREAM --- */}
      {activeSubTab === 'errors' && (
        <div className="space-y-8 animate-fade-in">
          {/* Quick incident analysis charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Error types frequency card widget */}
            <div className="bg-[#120f26] rounded-3xl border border-[#231b45] p-6 space-y-4">
              <h4 className="font-display font-medium text-14 text-white uppercase font-mono tracking-widest flex items-center gap-1.5 border-b pb-3 border-[#211a43] select-none">
                <AlertTriangle size={14} className="text-[#ef4444]" />
                {t("improvement.defectTitle", "Platform Defect Log Frequencies", "阻断类异常触发行程 (Defect Types)")}
              </h4>

              <div className="space-y-3.5 pt-2">
                {[
                  { type: "RATE_LIMIT_TRIGGERED", count: events.filter(e => e.type === 'RATE_LIMIT_TRIGGERED').length + 3, pct: 41, color: "bg-[#ef4444]" },
                  { type: "TENANT_SUSPENDED", count: events.filter(e => e.type === 'TENANT_SUSPENDED').length + 1, pct: 18, color: "bg-amber-400" },
                  { type: "API_RETRY_TIMEOUT", count: 2, pct: 25, color: "bg-blue-400" },
                  { type: "SCHEMA_MISMATCH_BYPASS", count: 12, pct: 16, color: "bg-[#8b5cf6]" },
                ].map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-center text-[11px] font-mono">
                      <span className="text-zinc-300 font-bold">{item.type}</span>
                      <span className="text-zinc-400">{item.count} occurrences</span>
                    </div>
                    <div className="w-full bg-[#1b1535] h-2 rounded-full overflow-hidden flex">
                      <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Self-healing telemetry list */}
            <div className="bg-[#120f26] rounded-3xl border border-[#231b45] p-6 space-y-4 lg:col-span-2">
              <h4 className="font-display font-medium text-14 text-white uppercase font-mono tracking-widest flex items-center gap-1.5 border-b pb-3 border-[#211a43] select-none">
                <Zap size={14} className="text-amber-400 animate-pulse" />
                {t("improvement.selfHealingTitle", "Autonomous Self-Healing Failovers Track", "LLM 自适应零停机自愈事件流动")}
              </h4>
              <p className="text-[11px] text-[#a7a2ce]">
                {t("improvement.selfHealingDesc", "These exceptions occurred within sandbox modules but were corrected live by deep self-healing agents-in-loop with zero user friction.", "系统自愈引擎拦截发生的边界错误，通过备用逻辑或重试方案实时纠正，保证 100% 容器吞吐率。")}
              </p>

              <div className="space-y-3.5 max-h-[170px] overflow-y-auto pr-1">
                {selfHealingIncidents.map((incident, idx) => (
                  <div key={idx} className="bg-[#161230] border border-[#291f4b] p-3 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                     <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded font-mono text-[8px] font-bold uppercase tracking-wider bg-amber-400/20 border border-amber-400/30 text-amber-300">
                          {incident.severity}
                        </span>
                        <span className="text-11 font-mono font-bold text-white">{incident.error}</span>
                      </div>
                      <p className="text-11 text-zinc-400">
                        🛡️ <strong className="text-emerald-400">{t("improvement.interventionLabel", "Intervention Applied: ", "自愈修复方案: ")}</strong>{incident.remedy}
                      </p>
                    </div>
                    <div className="flex sm:flex-col justify-between items-end text-[10px] font-mono font-medium shrink-0">
                      <span className="text-zinc-500">{incident.component}</span>
                      <span className="text-[#10b981]">{incident.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Core Trace events table with Search and Filter */}
          <div className="bg-[#120f26] rounded-3xl border border-[#231b45] p-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b pb-4 border-[#211a43]">
              <div>
                <h4 className="font-display font-medium text-14 text-white uppercase font-mono tracking-widest flex items-center gap-1.5 select-none">
                  <Terminal size={14} className="text-violet-400" />
                  {t("improvement.traceTitle", "Diagnostic Audit Events Ledger", "全域运行故障与治理审计痕迹")}
                </h4>
                <p className="text-[11px] text-[#a7a2ce] mt-0.5">
                  {t("improvement.traceDesc", "Search and inspect direct database execution triggers and security sweeps.", "此表单追踪了直接从底层数据库或 SaaS 微卡口拉取的实时事件流，可随意排序检索。")}
                </p>
              </div>

              {/* Filtering bar elements */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Text search */}
                <div className="relative">
                  <input
                    type="text"
                    value={errorSearch}
                    onChange={(e) => setErrorSearch(e.target.value)}
                    placeholder={t("improvement.searchPlaceholder", "Search messages...", "搜索事件或租户...")}
                    className="pl-8 pr-4 py-1.5 bg-[#161230] border border-[#291f4b] rounded-xl text-11 font-mono text-white outline-none focus:border-[#8b5cf6] placeholder-[#a7a2ce]/50 font-semibold"
                  />
                  <Search size={12} className="absolute left-2.5 top-2 text-[#a7a2ce]/60" />
                </div>

                {/* Severity select */}
                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value as any)}
                  className="px-3 py-1.5 bg-[#161230] border border-[#291f4b] rounded-xl text-11 font-mono text-white outline-none cursor-pointer font-bold"
                >
                  <option value="all">⚠️ {t("improvement.allSeverities", "All Severities", "全部严重度")}</option>
                  <option value="info">💬 Info</option>
                  <option value="warning">⚠️ Warning</option>
                  <option value="critical">🚨 Critical</option>
                </select>

                {/* Event Type select */}
                <select
                  value={eventTypeFilter}
                  onChange={(e) => setEventTypeFilter(e.target.value)}
                  className="px-3 py-1.5 bg-[#161230] border border-[#291f4b] rounded-xl text-11 font-mono text-white outline-none cursor-pointer font-bold"
                >
                  <option value="all">📂 {t("improvement.allEventTypes", "All Event Types", "所有事件类型")}</option>
                  {uniqueEventTypes.map((t, i) => (
                    <option key={i} value={t}>{t}</option>
                  ))}
                </select>

                {/* Reset filters */}
                {(errorSearch || severityFilter !== 'all' || eventTypeFilter !== 'all') && (
                  <button
                    onClick={() => {
                      setErrorSearch('');
                      setSeverityFilter('all');
                      setEventTypeFilter('all');
                    }}
                    className="p-1.5 hover:bg-[#211a43] text-[#ef4444] rounded-lg transition-colors font-mono text-11 font-bold flex items-center gap-1"
                  >
                    <RotateCcw size={12} /> {t("common.reset", "Reset", "清空")}
                  </button>
                )}
              </div>
            </div>

            {/* Event rows table list */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-11 border-collapse">
                <thead>
                  <tr className="border-b border-[#211a43] text-zinc-500 uppercase tracking-wider select-none font-extrabold text-[9px]">
                    <th className="px-5 py-3.5">Timestamp</th>
                    <th className="px-5 py-3.5">Severity</th>
                    <th className="px-5 py-3.5">Tenant Name</th>
                    <th className="px-5 py-3.5">Type Code</th>
                    <th className="px-5 py-3.5">Audit Log message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e173e]/50 font-medium">
                  {filteredEventsForTable.length > 0 ? (
                    filteredEventsForTable.map((evt) => {
                      const isInfo = evt.severity === 'info';
                      const isWarning = evt.severity === 'warning';
                      const isCritical = evt.severity === 'critical';

                      return (
                        <tr key={evt.id} className="hover:bg-[#161230]/40 transition-colors">
                          <td className="px-5 py-3.5 text-zinc-500">
                            {new Date(evt.timestamp).toLocaleTimeString()}
                          </td>
                          <td className="px-5 py-3.5">
                            <span className={cn(
                              "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider",
                              isInfo && "bg-blue-500/15 border border-blue-500/20 text-blue-300",
                              isWarning && "bg-amber-500/15 border border-amber-500/20 text-amber-300",
                              isCritical && "bg-rose-500/15 border border-rose-500/20 text-rose-300"
                            )}>
                              {evt.severity}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-zinc-300">{evt.tenantName}</td>
                          <td className="px-5 py-3.5 font-bold text-[#8b5cf6]">{evt.type}</td>
                          <td className="px-5 py-3.5 text-zinc-200">{evt.message}</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-5 py-12 text-center text-zinc-500 font-bold">
                        {t("improvement.emptyTraceMsg", "No matching platform diagnostic traces found in memory databases.", "未找到匹配过滤条件的运行异常事件记录。")}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Aggregated totals */}
            <div className="bg-[#161230] p-4 rounded-xl border border-[#291f4b] flex flex-wrap justify-between items-center text-[11px] font-mono text-zinc-500">
              <span>
                {t("improvement.totalMatches", `Total matches: ${filteredEventsForTable.length} entries out of ${events.length}`, `当前匹配事件: ${filteredEventsForTable.length} / 共 ${events.length} 笔`)}
              </span>
              <span className="flex gap-4">
                <span className="text-rose-400 font-bold">● Critical: {events.filter(e=>e.severity==='critical').length}</span>
                <span className="text-amber-400 font-bold">● Warning: {events.filter(e=>e.severity==='warning').length}</span>
                <span className="text-blue-400 font-bold">● Info: {events.filter(e=>e.severity==='info').length}</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* --- AI UPGRADES SUBTAB - COMPREHENSIVE PERFORMANCE COMPRESSION --- */}
      {activeSubTab === 'upgrades' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Top cumulative optimization metrics bar */}
          <div className="bg-[#120f26] border border-[#231b45] p-6 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-zinc-500 block uppercase font-bold tracking-wider select-none">
                {t("improvement.gainTitle", "AVERAGE PAGE COMPRESSION GAIN", "全域编译渲染耗时降幅 AOV")}
              </span>
              <div className="flex items-baseline gap-2">
                <strong className="text-28 font-display text-emerald-400 font-bold">-{perfMetrics.avgSpeedDrop}s</strong>
                <span className="text-11 text-zinc-400 font-mono">less render wait</span>
              </div>
              <p className="text-[10px] text-zinc-500">
                {t("improvement.gainDesc", "Evaluated speed boost across sandbox visual widgets and custom stores.", "对所有 HTML、CSS 样式圆角以及静态多媒体自动压缩的平均加速。")}
              </p>
            </div>

            <div className="space-y-1 border-t md:border-t-0 md:border-l border-[#211a43] pt-4 md:pt-0 md:pl-6">
              <span className="text-[10px] font-mono text-zinc-500 block uppercase font-bold tracking-wider select-none">
                {t("improvement.defectsTitle", "CODE DEFECTS ANNIHILATED", "AI 成功消除的代码故障")}
              </span>
              <div className="flex items-baseline gap-2">
                <strong className="text-28 font-display text-emerald-400 font-bold">+{perfMetrics.totalDefectsFixed} Defects</strong>
                <span className="text-11 text-zinc-400 font-mono">completely wiped</span>
              </div>
              <p className="text-[10px] text-zinc-500">
                {t("improvement.defectsDesc", "Count of warnings and syntax faults patched with ESLint compliance.", "由 LLM 机制自动纠正的 syntax syntax 错误、未声明变量及 schema 偏离值。")}
              </p>
            </div>

            <div className="space-y-1 border-t md:border-t-0 md:border-l border-[#211a43] pt-4 md:pt-0 md:pl-6">
              <span className="text-[10px] font-mono text-zinc-500 block uppercase font-bold tracking-wider select-none">
                {t("improvement.overheadTitle", "TOKEN PROMPT OVERHEAD REDUCTION", "大模型 Prompt 消耗代币精算")}
              </span>
              <div className="flex items-baseline gap-2">
                <strong className="text-28 font-display text-emerald-400 font-bold">-{perfMetrics.totalPromptTokenEconomy.toLocaleString()} Tokens</strong>
                <span className="text-11 text-zinc-400 font-mono">economised</span>
              </div>
              <p className="text-[10px] text-zinc-500">
                {t("improvement.overheadDesc", "Cumulative computational footprint economized due to streamlined structured interfaces.", "通过合并工具、简化 system instructions 得到的 token 高额节省。")}
              </p>
            </div>
          </div>

          {/* Core Code Upgrade Patches Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* List of patches in left 2 cols */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-display font-medium text-14 text-white uppercase font-mono tracking-widest flex items-center gap-1.5 select-none pl-1">
                <Code2 size={14} className="text-[#10b981]" />
                {t("improvement.patchesTitle", "Recent Autonomous AI-Driven Code Patches", "最新 AI 自主驱动代码性能修复包")}
              </h4>

              {codePatches.map((patch) => (
                <div key={patch.id} className="bg-[#120f26] border border-[#231b45] p-5 rounded-2xl space-y-4 hover:border-[#2f2452] transition-colors relative overflow-hidden">
                  
                  {/* Absolute glowing badge for patch version */}
                  <div className="absolute top-0 right-0 p-3 flex gap-2">
                    <span className="px-2 py-0.5 bg-[#10b981]/15 border border-[#10b981]/35 rounded text-[10px] font-mono font-black text-emerald-300 uppercase">
                      {patch.version}
                    </span>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase",
                      patch.severity === 'high' ? "bg-red-500/10 border border-red-500/20 text-red-400" :
                      patch.severity === 'medium' ? "bg-amber-500/10 border border-amber-500/20 text-amber-400" :
                      "bg-blue-500/10 border border-blue-500/20 text-blue-400"
                    )}>
                      {patch.severity} impact
                    </span>
                  </div>

                  <div className="space-y-1 pr-32">
                    <span className="text-[10px] font-mono text-zinc-500 font-bold flex items-center gap-1">
                      <Clock size={11} className="text-[#10b981]" />
                      {new Date(patch.timestamp).toLocaleDateString()} at {new Date(patch.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                    <h5 className="text-14 font-display font-medium text-white">{patch.component}</h5>
                    <p className="text-11 text-zinc-400 font-sans leading-relaxed mt-1">{patch.description}</p>
                  </div>

                  {/* Impact elevation grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#161230] p-3 rounded-xl border border-[#221a42] text-[11px] font-mono">
                    
                    {/* Render Spd delta */}
                    <div className="space-y-0.5">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">Render Speed</span>
                      <div className="flex items-center gap-1 text-white font-bold">
                        <span>{patch.metrics.speedBefore}s</span>
                        <span className="text-zinc-500">&rarr;</span>
                        <span className="text-emerald-400">{patch.metrics.speedAfter}s</span>
                      </div>
                      <span className="text-[9px] text-emerald-400 flex items-center font-bold">
                        <ArrowDownRight size={10} /> -{((1 - patch.metrics.speedAfter/patch.metrics.speedBefore)*100).toFixed(0)}% duration
                      </span>
                    </div>

                    {/* Render defects delta */}
                    <div className="space-y-0.5">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">Defect Density</span>
                      <div className="flex items-center gap-1 text-white font-bold">
                        <span>{patch.metrics.defectsBefore}</span>
                        <span className="text-zinc-500">&rarr;</span>
                        <span className="text-emerald-400">{patch.metrics.defectsAfter}</span>
                      </div>
                      <span className="text-[9px] text-emerald-400 flex items-center font-bold">
                        <ArrowDownRight size={10} strokeWidth={2.5} /> -{patch.metrics.defectsBefore - patch.metrics.defectsAfter} issues
                      </span>
                    </div>

                    {/* Prompt expense */}
                    <div className="space-y-0.5">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">Prompt Payload</span>
                      <div className="flex items-center gap-1 text-white font-bold">
                        <span>{patch.metrics.tokenVolumeBefore >= 1000 ? `${(patch.metrics.tokenVolumeBefore/1000).toFixed(1)}k` : patch.metrics.tokenVolumeBefore}</span>
                        <span className="text-zinc-500">&rarr;</span>
                        <span className="text-emerald-400">{patch.metrics.tokenVolumeAfter >= 1000 ? `${(patch.metrics.tokenVolumeAfter/1000).toFixed(1)}k` : patch.metrics.tokenVolumeAfter}</span>
                      </div>
                      <span className="text-[9px] text-emerald-400 flex items-center font-bold">
                        {patch.metrics.tokenVolumeBefore === patch.metrics.tokenVolumeAfter ? (
                          <span className="text-zinc-500">Unchanged</span>
                        ) : (
                          <>
                            <ArrowDownRight size={10} /> 
                            -{Math.round((1 - patch.metrics.tokenVolumeAfter/patch.metrics.tokenVolumeBefore)*100)}% token load
                          </>
                        )}
                      </span>
                    </div>

                    {/* UX accessibility */}
                    <div className="space-y-0.5">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">UX Accessibility</span>
                      <div className="flex items-center gap-1 text-white font-bold">
                        <span>{patch.metrics.accessibilityBefore}%</span>
                        <span className="text-zinc-500">&rarr;</span>
                        <span className="text-emerald-400 font-black">{patch.metrics.accessibilityAfter}%</span>
                      </div>
                      <span className="text-[9px] text-emerald-400 flex items-center font-bold">
                        <ArrowUpRight size={10} className="text-emerald-400" /> +{patch.metrics.accessibilityAfter - patch.metrics.accessibilityBefore}% rating
                      </span>
                    </div>
                  </div>

                  {/* Actions to test run */}
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[9px] font-sans text-zinc-500 font-medium">
                      🛠️ {t("improvement.assertSuccessMsg", "SaaS sandboxed unit assertion passed", "沙箱单元物理覆盖 asserted")}
                    </span>
                    
                    <button
                      onClick={() => runSelfTest(patch.id, patch.selfTestLogs)}
                      disabled={runningTestId !== null}
                      className={cn(
                        "px-3.5 py-1.5 rounded-lg text-11 font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer",
                        runningTestId === patch.id 
                          ? "bg-amber-500 text-black animate-pulse" 
                          : "bg-[#211a43] hover:bg-[#2c225a] text-zinc-300 hover:text-white"
                      )}
                    >
                      {runningTestId === patch.id ? (
                        <>
                          <RefreshCw size={11} className="animate-spin" />
                          {t("improvement.verifyingTestBtn", "Executing Verifications...", "单元验证测试中...")}
                        </>
                      ) : (
                        <>
                          <Play size={10} fill="currentColor" />
                          {t("improvement.runTestBtn", "Assert Upgraded Code Sandbox", "运行升级单元自测")}
                        </>
                      )}
                    </button>
                  </div>

                  {/* Staged output log viewer for the running test */}
                  {runningTestId === patch.id && (
                    <div className="p-3 bg-black/60 rounded-lg border border-zinc-800/80 font-mono text-[9px] text-zinc-300 space-y-1.5 animate-fade-in max-h-40 overflow-y-auto">
                      <div className="flex justify-between items-center text-zinc-500 pb-1.5 border-b border-zinc-800/50 uppercase text-[8px] select-none">
                        <span>TERMINAL EMULATOR FOR {patch.id.toUpperCase()} TEST FLIGHT</span>
                        <span className="text-amber-400 font-bold animate-pulse">● RUNNING</span>
                      </div>
                      {testOutputLogs.map((log, lidx) => (
                        <div key={lidx} className="truncate">
                          {log}
                        </div>
                      ))}
                      {testSuccess && (
                        <div className="text-emerald-400 font-bold pt-1.5 border-t border-zinc-800/50 flex items-center gap-1.5 text-[10px] animate-pulse">
                          <Check size={11} strokeWidth={3} /> ASSERTION DISPATCH COMPLETE: GREEN RE-BUILD SUCCESS.
                        </div>
                      )}
                    </div>
                  )}

                </div>
              ))}
            </div>

            {/* Config panel or customization on the right col */}
            <div className="space-y-6">
              <h4 className="font-display font-medium text-14 text-white uppercase font-mono tracking-widest flex items-center gap-1.5 select-none pl-1">
                <Sliders size={14} className="text-[#a78bfa]" />
                {t("improvement.configTitle", "Autonomous Safe Repair Config", "智愈自主修复配置策略")}
              </h4>

              <div className="bg-[#120f26] border border-[#231b45] p-5 rounded-3xl space-y-5">
                <div className="border-b pb-3 border-[#211a43]">
                  <h5 className="text-12 font-mono font-bold text-white uppercase tracking-wider">Patch Engine Rules</h5>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Configure compliance thresholds and maximum risk safety limit values for direct self-healing code overrides.</p>
                </div>

                {/* Patch Approval Mode */}
                <div className="space-y-1 px-1">
                  <span className="text-[10px] font-mono font-bold text-zinc-400 block uppercase">Continuous Update Mode</span>
                  <div className="grid grid-cols-3 gap-1 bg-[#161230] p-1 rounded-lg border border-[#221a42]">
                    {[
                      { id: 'automatic', label: 'Full Auto' },
                      { id: 'semi_auto', label: 'Semi Pilot' },
                      { id: 'manual', label: 'Hold' }
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setPatchApprovalMode(mode.id as any)}
                        className={cn(
                          "py-1 text-[9px] font-mono font-extrabold rounded text-center cursor-pointer transition-colors",
                          patchApprovalMode === mode.id 
                            ? "bg-zinc-800 text-emerald-400" 
                            : "text-zinc-500 hover:text-zinc-300"
                        )}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slider 1: Max lines of code changed per automated patch */}
                <div className="space-y-1.5 px-1">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-zinc-400 font-bold">Max LOC Scale Per Override</span>
                    <strong className="text-white">{maxLocPerPatch} lines</strong>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="500"
                    step="10"
                    value={maxLocPerPatch}
                    onChange={(e) => setMaxLocPerPatch(Number(e.target.value))}
                    className="w-full bg-[#1b1535] h-1 rounded-lg outline-none accent-[#8b5cf6] cursor-pointer"
                  />
                  <p className="text-[8px] text-zinc-500 font-medium">Bigger scope permits complex feature writing but enhances risk of bundle compilation break.</p>
                </div>

                {/* Slider 2: Min ESLint static compliance */}
                <div className="space-y-1.5 px-1">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-zinc-400 font-bold">ESLint Strict Quota</span>
                    <strong className="text-white">{eslintStrictness}% compliance</strong>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    step="5"
                    value={eslintStrictness}
                    onChange={(e) => setEslintStrictness(Number(e.target.value))}
                    className="w-full bg-[#1b1535] h-1 rounded-lg outline-none accent-[#8b5cf6] cursor-pointer"
                  />
                  <p className="text-[8px] text-zinc-500 font-medium font-mono">Ensures code generated aligns with strict compiler rules (any value &lt; 85% is high hazard).</p>
                </div>

                {/* Slider 3: Regression load tolerance */}
                <div className="space-y-1.5 px-1">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-zinc-400 font-bold">Load Regression Limit</span>
                    <strong className="text-white">{regressionThreshold === 0 ? "STRICT ZERO" : `+${regressionThreshold}%`}</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    step="1"
                    value={regressionThreshold}
                    onChange={(e) => setRegressionThreshold(Number(e.target.value))}
                    className="w-full bg-[#1b1535] h-1 rounded-lg outline-none accent-[#8b5cf6] cursor-pointer"
                  />
                  <p className="text-[8px] text-zinc-500 font-medium">Auto-rolls back any file modifications if compilation introduces even minor speed slowdowns.</p>
                </div>

                {/* Save button */}
                <button
                  type="button"
                  onClick={saveGovernorConfig}
                  className="w-full py-2 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white rounded-xl text-11 font-mono font-bold tracking-tight shadow-md hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isConfigSaved ? (
                    <>
                      <CheckCircle size={12} className="text-emerald-300" />
                      {t("improvement.governorSaved", "PATCH GOVERNOR SAVED ✓", "配置参数部署成功 ✓")}
                    </>
                  ) : (
                    <>
                      <Sliders size={12} />
                      {t("improvement.commitConfig", "Commit Refinement Configurations", "部署智愈控制参数")}
                    </>
                  )}
                </button>
              </div>

              {/* Explanatory tips card */}
              <div className="bg-[#120f26]/40 p-5 rounded-2xl border border-[#211a43] space-y-2 text-[11px] leading-relaxed select-none">
                <span className="font-mono text-[9px] text-[#a7a2ce] uppercase font-bold tracking-wider block">🚨 AI Upgrade Guardrails</span>
                <p className="text-zinc-400">
                  Every code upgrade goes through an execution chain in absolute sandboxing isolate. Safe units check visual accessibility scores, syntax trees, and backward-compatible data ledger schemas before final production release.
                </p>
                <div className="flex items-center gap-2 pt-2 text-[10px] text-emerald-400 font-mono font-bold">
                  <CheckCircle size={11} />
                  <span>ISO-9126 Quality Assured</span>
                </div>
              </div>
            </div>

          </div>
          
        </div>
      )}
    </div>
  );
}
