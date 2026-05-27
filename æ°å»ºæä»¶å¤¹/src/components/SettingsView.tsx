import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Shield, 
  Key, 
  Database, 
  Cpu, 
  HardDrive, 
  Volume2, 
  Mic, 
  Play, 
  Square, 
  ArrowRight, 
  Activity, 
  Lock, 
  Terminal, 
  FileText, 
  Download, 
  AlertOctagon, 
  AlertTriangle,
  Layers,
  CheckCircle,
  ToggleLeft,
  ToggleRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

interface AuditRecord {
  timestamp: string;
  agentRef: string;
  action: string;
  payload: string;
  evaluationReason: string;
  ledgerHash: string;
}

export const SettingsView: React.FC<{ currentTheme?: string }> = ({ currentTheme = 'obsidian_gold' }) => {
  const [apiKey, setApiKey] = useState('gsk_live_v281_72x_a7cfff6_secured');
  const [redisMasterHost, setRedisMasterHost] = useState('127.0.0.1');
  const [redisPort, setRedisPort] = useState('6379');

  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const containerStyle = isLight 
    ? 'bg-white border-slate-200 text-slate-900' 
    : isSage 
      ? 'bg-[#121614] border-[#1D2521] text-[#E0E5E2]' 
      : 'bg-[#111214] border-neutral-800 text-[#D9DBDB]';

  const headingBorder = isLight 
    ? 'border-slate-150' 
    : isSage 
      ? 'border-[#1D2521]' 
      : 'border-neutral-800';

  const innerBgStyle = isLight 
    ? 'bg-slate-50 border-slate-200 text-slate-800' 
    : isSage 
      ? 'bg-[#181E1B] border-[#252E29]' 
      : 'bg-[#0B0B0C] border-neutral-850';

  const textMutedStyle = isLight 
    ? 'text-slate-500' 
    : isSage 
      ? 'text-[#82928A]' 
      : 'text-neutral-400';

  const inputStyle = isLight
    ? 'bg-white border-slate-200 text-slate-800 focus:border-blue-500'
    : isSage
      ? 'bg-[#1A211D] border-[#2D3932] text-[#E0E5E2] focus:border-emerald-500'
      : 'bg-[#0B0B0C] border border-neutral-800 focus:border-[#7CFFF6] text-[#7CFFF6]';

  // 56. Voice Runtime STT & TTS Simulator states
  const [voiceInput, setVoiceInput] = useState<string>('Search the catalog for obsidian jackets and draft coupon for high value user');
  const [isSTTActive, setIsSTTActive] = useState<boolean>(false);
  const [sttProgressWord, setSttProgressWord] = useState<string[]>([]);
  const [sttFullArray, setSttFullArray] = useState<string[]>([]);
  const [isTTSActive, setIsTTSActive] = useState<boolean>(false);
  const [ttsSpeed, setTtsSpeed] = useState<number>(1.0);
  const [waveSeed, setWaveSeed] = useState<number>(0);

  // 61. AI Audit System Ledger list
  const [auditRecords, setAuditRecords] = useState<AuditRecord[]>([
    { timestamp: '12:15:02', agentRef: 'Marketing Agent', action: 'Inject Campaign Code FUTR_CORE_20', payload: 'applied discount_pct: 20', evaluationReason: 'Customer sentiment score fell below safe benchmark <-0.4, triggering retention flows.', ledgerHash: '2f5a6b7d...8e9d' },
    { timestamp: '12:12:10', agentRef: 'Analytics Agent', action: 'Extend Redis cache TTL to 3600s', payload: 'set ttl: 3600', evaluationReason: 'L1 database gateway latency spike reached threshold 2.8ms, minimizing DB write locks.', ledgerHash: '0a3c2e11...f4d5' },
    { timestamp: '12:05:01', agentRef: 'Finance Agent', action: 'Bypass manual approval threshold', payload: 'refund_amt: 950.00', evaluationReason: 'Refund below the critical limit of $1000. Safety rules checks passed successfully.', ledgerHash: 'dd88f12a...99cf' },
    { timestamp: '11:50:45', agentRef: 'Product Agent', action: 'Re-index search keywords mapping', payload: 'catalog_id: PROD-901', evaluationReason: 'SaaS quota threshold adjusted due to plan upgrade starter to growth.', ledgerHash: 'f5f2a11b...ee8c' }
  ]);

  // 62. Runtime Monitoring indicators state
  const [vitals, setVitals] = useState({
    cpu: 14,
    ram: 1.28,
    maxRam: 4.0,
    redisState: 'Connected',
    apiLatency: 120,
    tasksProcessed: 14205
  });

  // 63. Worker Cluster representations stack
  const [workers, setWorkers] = useState([
    { id: 'W-01', name: 'Email Dispatch Worker', load: 8, stack: 0, status: 'IDLE' },
    { id: 'W-02', name: 'AI Decision Mind Worker', load: 68, stack: 14, status: 'PROCESSING' },
    { id: 'W-03', name: 'Media Optimizer Asset Worker', load: 0, stack: 0, status: 'DORMANT' },
    { id: 'W-04', name: 'Billing Analytics Ledger Stack', load: 12, stack: 1, status: 'IDLE' }
  ]);

  // 69. Runtime Security policies states
  const [securityRules, setSecurityRules] = useState({
    rateLimit: 60,
    apiGuard: true,
    authGuardCustom: true,
    abuseDetection: true,
    wafAction: 'Block & Log'
  });

  // Animated tickers effect simulating live server monitors (Req 62, 63 & 56 tts wave)
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate minor jitter in server vitals
      setVitals(v => ({
        ...v,
        cpu: Math.max(8, Math.min(85, v.cpu + (Math.random() * 10 - 5))),
        apiLatency: Math.max(90, Math.min(160, Math.round(v.apiLatency + (Math.random() * 14 - 7)))),
        tasksProcessed: v.tasksProcessed + (Math.random() > 0.75 ? 1 : 0)
      }));

      // Simulate load shifts on workers
      setWorkers(prev => prev.map(w => {
        if (w.status === 'PROCESSING') {
          return { ...w, load: Math.max(40, Math.min(95, Math.round(w.load + (Math.random() * 16 - 8)))) };
        } else if (w.status === 'IDLE') {
          return { ...w, load: Math.max(3, Math.min(15, Math.round(w.load + (Math.random() * 4 - 2)))) };
        }
        return w;
      }));

      // Increase wave ticks for audio wave visualization when active
      if (isTTSActive) {
        setWaveSeed(seed => (seed + 1) % 100);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [isTTSActive]);

  // STT simulation: prints word by word
  const runSpeechToTextSimulation = () => {
    setIsSTTActive(true);
    setSttProgressWord([]);
    const words = voiceInput.split(' ');
    let currentIdx = 0;

    const interval = setInterval(() => {
      if (currentIdx < words.length) {
        setSttProgressWord(prev => [...prev, words[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setIsSTTActive(false);
      }
    }, 250);
  };

  const runTextToSpeechSimulation = () => {
    setIsTTSActive(true);
    // Automatically turn off after 4 seconds
    setTimeout(() => {
      setIsTTSActive(false);
    }, 4000);
  };

  const handleExportAuditLedger = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(auditRecords, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "sovereign_ai_audit_ledger.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className={`space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs ${isLight ? 'text-slate-700' : 'text-[#D9DBDB]'}`}>
      
      {/* OS Header */}
      <div className={`border-b pb-4 ${headingBorder}`}>
        <h2 className={`text-sm font-bold uppercase tracking-widest flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-[#F5F7FA]'}`}>
          <Settings className={`h-4.5 w-4.5 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`} />
          Gateway Settings & Voice Audio Control Cabin
        </h2>
        <p className={`text-[10px] mt-0.5 ${textMutedStyle}`}>
          Tune APIs keys mapping, evaluate live server CPU diagnostics, deploy outbound cluster workers, audit structured AI ledgers, and execute STT/TTS loops.
        </p>
      </div>

      {/* Grid: Credentials (Left) vs Cashing (Right) - Preexisting from base code */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className={`p-5 rounded space-y-4 border ${containerStyle}`}>
          <span className={`text-[9px] font-black uppercase tracking-widest block pb-1.5 flex items-center gap-1.5 border-b ${headingBorder} ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
            <Key className="h-3.5 w-3.5" /> API CREDENTIALS MAPPING
          </span>

          <div className="space-y-3">
            <div>
              <label className={`block text-[8px] uppercase tracking-wider mb-1 ${textMutedStyle}`}>Active Google Gemini API Secret</label>
              <input
                type="password"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                className={`w-full py-2 px-3 text-xs focus:outline-none rounded border ${inputStyle}`}
              />
              <span className={`text-[8px] mt-1 block font-sans ${textMutedStyle}`}>Executed server-side automatically to prevent public leaks. Code integrates lazy clients.</span>
            </div>

            <div className="pt-1.5">
              <span className={`text-[10px] block font-bold mb-1 ${isLight ? 'text-slate-800' : 'text-neutral-400'}`}>OAuth Protocols</span>
              <p className={`text-[10px] leading-relaxed font-sans ${textMutedStyle}`}>
                Hands-on token verification synchronizes securely against our connected Google Workspace boundaries.
              </p>
            </div>
          </div>
        </div>

        <div className={`p-5 rounded space-y-4 border ${containerStyle}`}>
          <span className={`text-[9px] font-black uppercase tracking-widest block pb-1.5 flex items-center gap-1.5 border-b ${headingBorder} ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
            <Database className="h-3.5 w-3.5" /> REDIS STATE CACHING
          </span>

          <div className="grid gap-3 grid-cols-2 text-[10px]">
            <div>
              <label className={`block text-[8px] uppercase tracking-wider mb-1 ${textMutedStyle}`}>Cluster Host</label>
              <input
                type="text"
                value={redisMasterHost}
                onChange={e => setRedisMasterHost(e.target.value)}
                className={`w-full py-1.5 px-2.5 text-xs focus:outline-none font-mono rounded border ${inputStyle}`}
              />
            </div>

            <div>
              <label className={`block text-[8px] uppercase tracking-wider mb-1 ${textMutedStyle}`}>Port</label>
              <input
                type="text"
                value={redisPort}
                onChange={e => setRedisPort(e.target.value)}
                className={`w-full py-1.5 px-2.5 text-xs focus:outline-none font-mono rounded border ${inputStyle}`}
              />
            </div>
          </div>

          <div className={`p-3 rounded border space-y-1 ${innerBgStyle}`}>
            <div className="flex justify-between items-center">
              <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest font-sans block">REDIS ACTIVE HEALTH SYNC</span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <p className={`text-[10px] leading-relaxed ${textMutedStyle}`}>
              BullMQ queues stack, dynamic prompt variations registries, and session memory structures cache within Redis L1 database.
            </p>
          </div>
        </div>
      </div>

      {/* 56. Voice Runtime STT / TTS Audio Playground */}
      <div className={`p-5 rounded space-y-4 border ${containerStyle}`}>
        <div className={`pb-2.5 flex items-center justify-between border-b ${headingBorder}`}>
          <span className={`text-[9px] font-black uppercase tracking-widest block flex items-center gap-1.5 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
            <Volume2 className="h-4.5 w-4.5" /> Voice Runtime Playground (STT / TTS Audio Engine - Req 56)
          </span>
          <span className={`text-[8px] font-bold uppercase ${textMutedStyle}`}>Multi-modal Pipeline Active</span>
        </div>

        <p className={`text-[10px] leading-relaxed mb-3 ${textMutedStyle}`}>
          Author and verify audio translations. Simulate Speech-to-text (STT) parsing, and run Text-to-speech (TTS) voice speech synthesis with live amplitude indicators.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          
          {/* STT Column */}
          <div className={`p-4 rounded border space-y-3 ${innerBgStyle}`}>
            <span className={`text-[8px] uppercase tracking-widest font-black block ${textMutedStyle}`}>SPEECH TO TEXT (STT) CONCOCTER</span>
            
            <textarea
              value={voiceInput}
              onChange={e => setVoiceInput(e.target.value)}
              rows={3}
              placeholder="Input mock speech script..."
              className={`w-full border p-2.5 rounded text-[11px] focus:outline-none resize-none ${
                isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-black/40 text-white border-neutral-850'
              }`}
            />

            <div className="flex items-center justify-between">
              <span className={`text-[9px] ${textMutedStyle}`}>Click button to simulate speech wave import:</span>
              <button
                type="button"
                onClick={runSpeechToTextSimulation}
                disabled={isSTTActive}
                className="px-3 py-1.5 bg-[#7CFFF6]/10 hover:bg-[#7CFFF6] hover:text-black border border-[#7CFFF6]/30 text-[#7CFFF6] font-extrabold uppercase rounded text-[10px] flex items-center gap-1.5 transition active:scale-95 disabled:opacity-40 cursor-pointer"
              >
                <Mic className="h-3.5 w-3.5 shrink-0" /> {isSTTActive ? 'PARSING...' : 'Simulate Speak Voice'}
              </button>
            </div>

            {/* Simulated Word-by-word streaming readout highlights */}
            <div className={`p-3 rounded border min-h-16 flex flex-wrap gap-1.5 items-center justify-start content-center select-text ${
              isLight ? 'bg-slate-100 border-slate-250' : 'bg-black/80 border-neutral-900'
            }`}>
              {sttProgressWord.length === 0 ? (
                <span className={`italic text-[10px] ${textMutedStyle}`}>Speak simulator is silent. Click speak to record STT output...</span>
              ) : (
                sttProgressWord.map((w, i) => (
                  <span 
                    key={i} 
                    className="px-1.5 py-0.5 bg-[#7CFFF6]/20 text-[#7CFFF6] border border-[#7CFFF6]/35 rounded text-[10px] font-bold select-all"
                  >
                    {w}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* TTS Column */}
          <div className={`p-4 rounded border space-y-4 ${innerBgStyle}`}>
            <span className={`text-[8px] uppercase tracking-widest font-black block ${textMutedStyle}`}>TEXT TO SPEECH (TTS) SYNTH PORT</span>

            <div className={`p-3 border rounded flex justify-between items-center gap-3 ${
              isLight ? 'bg-white border-slate-200' : 'bg-neutral-900 border-neutral-850'
            }`}>
              <div>
                <strong className={isLight ? 'text-slate-850' : 'text-white'}>Sovereign Voice Synthesizer Model v1.9</strong>
                <span className={`text-[8px] block mt-0.5 ${textMutedStyle}`}>Vibe: Warm corporate female assistant</span>
              </div>
              <button
                type="button"
                onClick={runTextToSpeechSimulation}
                className={`px-3.5 py-1.5 rounded font-extrabold uppercase text-[10px] flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${
                  isTTSActive ? 'bg-red-500 border border-red-400 text-white animate-pulse' : 'bg-emerald-500 border border-emerald-400 text-black'
                }`}
              >
                {isTTSActive ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isTTSActive ? 'STOP AUDIO' : 'SPEAK TEXT'}
              </button>
            </div>

            {/* Dynamic visual amplitude wave graphic */}
            <div className={`h-10 border rounded flex items-center justify-center overflow-hidden relative ${
              isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#070708] border-neutral-900'
            }`}>
              {isTTSActive ? (
                <div className="flex items-end h-8 space-x-0.5">
                  {Array.from({ length: 28 }).map((_, idx) => {
                    // Generate pseudo-random interactive height matching seed
                    const baseHeight = 4 + (Math.sin(((idx * 1.5) + waveSeed) * 0.4) * 12) + (Math.cos(((idx * 2) + waveSeed) * 0.3) * 8);
                    const actualHeight = Math.max(1.5, Math.min(26, baseHeight));
                    return (
                      <div 
                        key={idx} 
                        className={`w-1 rounded-t transition ${isLight ? 'bg-blue-600' : 'bg-[#7CFFF6]'}`} 
                        style={{ height: `${actualHeight}px` }} 
                      />
                    );
                  })}
                </div>
              ) : (
                <div className={`w-full border-t border-dashed absolute top-1/2 -translate-y-1/2 text-center text-[9px] block ${
                  isLight ? 'border-slate-300 text-slate-400' : 'border-neutral-800 text-neutral-600'
                }`}>
                  COHERENCE WAVE FLATLINE (STANDBY STATE)
                </div>
              )}
            </div>

            {/* Speech rate controller */}
            <div className={`flex justify-between items-center text-[10px] ${textMutedStyle}`}>
              <span>Speech playback speed rate:</span>
              <div className="flex items-center space-x-2">
                <input 
                  type="range" 
                  min="0.5" 
                  max="2.0" 
                  step="0.1" 
                  value={ttsSpeed} 
                  onChange={e => setTtsSpeed(parseFloat(e.target.value))}
                  className="accent-[#7CFFF6] h-1.5 w-24 cursor-pointer bg-neutral-900"
                />
                <span className={`font-bold w-10 text-right ${isLight ? 'text-blue-600 font-extrabold' : 'text-[#7CFFF6]'}`}>{ttsSpeed.toFixed(1)}x</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Grid: Server Systems monitoring vitals & Workers Clusters representation stack */}
      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* 62. Live Dials parameters */}
        <div className={`p-5 rounded space-y-4 border ${containerStyle}`}>
          <div className={`pb-2 flex justify-between items-center border-b ${headingBorder}`}>
            <span className={`text-[9px] font-black uppercase tracking-widest block flex items-center gap-1.5 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
              <Activity className="h-4.5 w-4.5" /> Core Gateway Server vitals (Req 62)
            </span>
            <span className={`h-2 w-2 rounded-full animate-pulse ${isLight ? 'bg-blue-600' : 'bg-[#7CFFF6]'}`}></span>
          </div>

          <p className={`text-[10px] leading-normal ${textMutedStyle}`}>
            Real-time server load indices representing active physical execution containers running the AI compiler scripts.
          </p>

          <div className="grid gap-4 sm:grid-cols-3 text-center">
            
            {/* CPU Vitals */}
            <div className={`p-3 rounded border flex flex-col items-center justify-between ${innerBgStyle}`}>
              <span className={`text-[8px] uppercase font-black tracking-widest block ${textMutedStyle}`}>CPU Core load</span>
              <strong className={`text-lg font-black font-mono block mt-2 ${isLight ? 'text-slate-850' : 'text-white'}`}>{vitals.cpu.toFixed(1)}%</strong>
              <div className={`w-full h-1.5 rounded overflow-hidden border mt-1.5 ${isLight ? 'bg-slate-200 border-slate-300' : 'bg-neutral-900 border-neutral-850'}`}>
                <div 
                  className={`h-full ${vitals.cpu > 70 ? 'bg-red-500 animate-pulse' : isLight ? 'bg-blue-600' : 'bg-[#7CFFF6]'} rounded`}
                  style={{ width: `${vitals.cpu}%` }}
                />
              </div>
            </div>

            {/* RAM Vitals */}
            <div className={`p-3 rounded border flex flex-col items-center justify-between ${innerBgStyle}`}>
              <span className={`text-[8px] uppercase font-black tracking-widest block ${textMutedStyle}`}>Memory Allocation</span>
              <strong className={`text-lg font-black font-mono block mt-2 ${isLight ? 'text-slate-850' : 'text-white'}`}>{vitals.ram.toFixed(2)} GB</strong>
              <span className={`text-[8px] block ${textMutedStyle}`}>Cap: {vitals.maxRam.toFixed(1)} GB</span>
            </div>

            {/* Gateway Latency Vitals */}
            <div className={`p-3 rounded border flex flex-col items-center justify-between ${innerBgStyle}`}>
              <span className={`text-[8px] uppercase font-black tracking-widest block ${textMutedStyle}`}>API Latency</span>
              <strong className={`text-lg font-black font-mono block mt-2 ${isLight ? 'text-slate-850' : 'text-white'}`}>{vitals.apiLatency}ms</strong>
              <span className={`text-[8.5px] block font-bold leading-none mt-1 ${isLight ? 'text-blue-600 font-extrabold' : 'text-[#7CFFF6]'}`}>Stagger: Stable</span>
            </div>

          </div>

          <div className={`p-3.5 border rounded flex justify-between items-center text-[10px] ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-neutral-950/40 border-neutral-850'
          }`}>
            <div>
              <strong className={isLight ? 'text-slate-850' : 'text-white'}>Redis Cluster Server Node Connection</strong>
              <span className="text-emerald-500 block text-[9px] mt-0.5 font-bold">● STATE: Connected / Master healthy</span>
            </div>
            <div className="text-right">
              <span className={`block ${textMutedStyle}`}>Total jobs processed:</span>
              <strong className={`font-mono block ${isLight ? 'text-slate-850 font-black' : 'text-white'}`}>{vitals.tasksProcessed}</strong>
            </div>
          </div>
        </div>

        {/* 63. Worker Cluster representations cards */}
        <div className={`p-5 rounded space-y-4 border ${containerStyle}`}>
          <div className={`pb-2.5 flex justify-between items-center border-b ${headingBorder}`}>
            <span className={`text-[9px] font-black uppercase tracking-widest block flex items-center gap-1.5 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
              <Cpu className="h-4.5 w-4.5" /> BullMQ Distributed Worker Cluster (Req 63)
            </span>
            <span className={`text-[9px] ${textMutedStyle}`}>Nodes enqueued: {workers.length}</span>
          </div>

          <p className={`text-[10px] leading-normal ${textMutedStyle}`}>
            BullMQ workers segment tasks to prevent process blocking. Mapped workers run isolated cluster threads for email, image optimization, analytics, and brains.
          </p>

          <div className="space-y-2">
            {workers.map((w) => {
              let statusTag = isLight 
                ? 'text-teal-700 bg-teal-50 border-teal-200'
                : 'text-green-400 bg-green-500/10 border-green-500/20';
              if (w.status === 'PROCESSING') {
                statusTag = isLight 
                  ? 'text-blue-700 bg-blue-50 border-blue-200 animate-pulse'
                  : 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 animate-pulse';
              }
              if (w.status === 'DORMANT') {
                statusTag = isLight
                  ? 'text-slate-500 bg-slate-50 border-slate-150'
                  : 'text-neutral-600 bg-neutral-850/10 border-neutral-850';
              }

              return (
                <div key={w.id} className={`p-3 rounded border flex items-center justify-between text-[10px] gap-3 ${innerBgStyle}`}>
                  <div>
                    <div className="flex items-center space-x-2">
                      <strong className={`font-bold block ${isLight ? 'text-slate-800' : 'text-white'}`}>{w.id === 'W-02' ? '🧠 ' : ''}{w.name}</strong>
                      <span className={`px-1 rounded border text-[8px] uppercase font-bold tracking-wider leading-none ${statusTag}`}>{w.status}</span>
                    </div>
                    <span className={`text-[8px] block mt-0.5 ${textMutedStyle}`}>Thread load limit parameters: CPU Core #{w.id.slice(-1)} bound</span>
                  </div>

                  <div className="text-right flex items-center space-x-4">
                    <div className="shrink-0 leading-normal">
                      <span className={`text-[8px] block ${textMutedStyle}`}>Thread Load:</span>
                      <strong className={`font-mono block ${isLight ? 'text-slate-800 font-bold' : 'text-white'}`}>{w.load}%</strong>
                    </div>
                    
                    <div className="shrink-0 leading-normal">
                      <span className={`text-[8px] block ${textMutedStyle}`}>Enqueued Stack:</span>
                      <strong className={`font-mono block ${isLight ? 'text-slate-800 font-bold' : 'text-white'}`}>{w.stack} jobs</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 69. Runtime Security policies widget dashboard */}
      <div className={`p-5 rounded space-y-4 border ${containerStyle}`}>
        <div className={`pb-2 flex items-center justify-between border-b ${headingBorder}`}>
          <span className="text-[9px] font-black uppercase tracking-widest block flex items-center gap-1.5 text-red-500">
            <Shield className="h-4.5 w-4.5 text-red-500" /> Gateway Firewall & Security Enforcements (Req 69)
          </span>
          <span className="text-red-500 text-[9px] font-bold bg-red-400/10 border border-red-500/20 px-1 rounded uppercase">API GATEWAY SHIELD</span>
        </div>

        <p className={`text-[10px] leading-normal ${textMutedStyle}`}>
          Defend sovereign client routes against malicious actors. Guard against denial-of-service, request injections, and coordinate token throttling values.
        </p>

        <div className="grid gap-4 sm:grid-cols-4 select-none">
          
          {/* Rate limiter toggle */}
          <div className={`p-3.5 border rounded space-y-2 flex flex-col justify-between ${innerBgStyle}`}>
            <div>
              <strong className={`text-[11px] block leading-normal ${isLight ? 'text-slate-800' : 'text-white'}`}>API Rate Limiter</strong>
              <span className={`text-[8.5px] block mt-0.5 leading-snug ${textMutedStyle}`}>Restrict peak queries volume per minutes</span>
            </div>
            
            <div className="flex items-center space-x-1.5">
              <input
                type="number"
                value={securityRules.rateLimit}
                onChange={e => setSecurityRules({...securityRules, rateLimit: parseInt(e.target.value) || 0})}
                className={`w-16 text-xs px-1.5 py-0.5 text-center font-mono rounded border focus:outline-none ${
                  isLight ? 'bg-white text-slate-800 border-slate-250 focus:border-blue-500' : 'bg-black text-white border-neutral-800 focus:border-[#7CFFF6]'
                }`}
              />
              <span className={`text-[9.5px] ${textMutedStyle}`}>req / min</span>
            </div>
          </div>

          {/* API Firewall Guard toggler */}
          <button 
            type="button"
            onClick={() => setSecurityRules({...securityRules, apiGuard: !securityRules.apiGuard})}
            className={`p-3.5 border rounded text-left flex flex-col justify-between cursor-pointer group select-none ${innerBgStyle} ${
              isLight ? 'hover:border-blue-500' : 'hover:border-[#7CFFF6]'
            }`}
          >
            <div>
              <strong className={`text-[11px] block leading-normal transition ${isLight ? 'text-slate-850 group-hover:text-blue-600' : 'text-white group-hover:text-[#7CFFF6]'}`}>App API Guard</strong>
              <span className={`text-[8.5px] block mt-0.5 leading-snug ${textMutedStyle}`}>Toggle sanitizers inspecting gateway calls</span>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              {securityRules.apiGuard 
                ? <ToggleRight className={`h-5 w-5 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`} /> 
                : <ToggleLeft className="h-5 w-5 text-neutral-500" />
              }
              <span className={`text-[8px] font-bold ${
                securityRules.apiGuard 
                  ? isLight ? 'text-blue-600' : 'text-[#7CFFF6]' 
                  : 'text-neutral-500'
              }`}>
                {securityRules.apiGuard ? 'ENFORCED' : 'OFF'}
              </span>
            </div>
          </button>

          {/* Auth Security guard */}
          <button 
            type="button"
            onClick={() => setSecurityRules({...securityRules, authGuardCustom: !securityRules.authGuardCustom})}
            className={`p-3.5 border rounded text-left flex flex-col justify-between cursor-pointer group select-none ${innerBgStyle} ${
              isLight ? 'hover:border-blue-500' : 'hover:border-[#7CFFF6]'
            }`}
          >
            <div>
              <strong className={`text-[11px] block leading-normal transition ${isLight ? 'text-slate-850 group-hover:text-blue-600' : 'text-white group-hover:text-[#7CFFF6]'}`}>Cryptographic Auth Gate</strong>
              <span className={`text-[8.5px] block mt-0.5 leading-snug ${textMutedStyle}`}>Require valid HMAC keys sign off checks</span>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              {securityRules.authGuardCustom 
                ? <ToggleRight className={`h-5 w-5 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`} /> 
                : <ToggleLeft className="h-5 w-5 text-neutral-500" />
              }
              <span className={`text-[8px] font-bold ${
                securityRules.authGuardCustom 
                  ? isLight ? 'text-blue-600' : 'text-[#7CFFF6]' 
                  : 'text-neutral-500'
              }`}>
                {securityRules.authGuardCustom ? 'ENFORCED' : 'OFF'}
              </span>
            </div>
          </button>

          {/* Abuse Detection toggler */}
          <button 
            type="button"
            onClick={() => setSecurityRules({...securityRules, abuseDetection: !securityRules.abuseDetection})}
            className={`p-3.5 border rounded text-left flex flex-col justify-between cursor-pointer group select-none ${innerBgStyle} ${
              isLight ? 'hover:border-blue-500' : 'hover:border-[#7CFFF6]'
            }`}
          >
            <div>
              <strong className={`text-[11px] block leading-normal transition ${isLight ? 'text-slate-850 group-hover:text-blue-600' : 'text-white group-hover:text-[#7CFFF6]'}`}>AI Abuse Sentinel</strong>
              <span className={`text-[8.5px] block mt-0.5 leading-snug ${textMutedStyle}`}>Inspect queries for prompt injections</span>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              {securityRules.abuseDetection 
                ? <ToggleRight className={`h-5 w-5 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`} /> 
                : <ToggleLeft className="h-5 w-5 text-neutral-500" />
              }
              <span className={`text-[8px] font-bold ${
                securityRules.abuseDetection 
                  ? isLight ? 'text-blue-600' : 'text-[#7CFFF6]' 
                  : 'text-neutral-500'
              }`}>
                {securityRules.abuseDetection ? 'ENFORCED' : 'OFF'}
              </span>
            </div>
          </button>

        </div>
      </div>

      {/* 61. AI Audit System Ledger structured ledger log */}
      <div className={`p-5 rounded border ${containerStyle}`}>
        <div className={`flex justify-between items-center border-b pb-2 mb-4 ${headingBorder}`}>
          <h4 className="text-[10px] uppercase tracking-widest text-red-550 font-bold flex items-center gap-1.5">
            <FileText className="h-4.5 w-4.5 text-red-500 shrink-0" /> AI Decisional Audit-Ledger Logs
          </h4>
          <button
            onClick={handleExportAuditLedger}
            className={`px-3 py-1 font-extrabold uppercase rounded text-[10px] transition active:scale-95 flex items-center gap-1.5 cursor-pointer ${
              isLight 
                ? 'bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100' 
                : 'bg-[#7CFFF6]/10 hover:bg-[#7CFFF6] hover:text-black border border-[#7CFFF6]/30 text-[#7CFFF6]'
            }`}
          >
            <Download className="h-3.5 w-3.5" /> Export Audit Ledger
          </button>
        </div>

        <p className={`text-[10px] leading-normal mb-3 ${textMutedStyle}`}>
          Sovereign AI decision matrices write directly to a structured decentralized cryptographic audit ledger block. Immutable ledger ensures compliance integrity.
        </p>

        <div className={`rounded overflow-hidden divide-y text-[10.5px] ${isLight ? 'border border-slate-250 divide-slate-200' : 'border border-neutral-850 divide-neutral-850'}`}>
          {auditRecords.map((rec, i) => (
            <div key={i} className={`p-3 flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 select-text ${
              isLight ? 'bg-slate-50/50' : 'bg-black/15'
            }`}>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className={`font-bold ${textMutedStyle}`}>[{rec.timestamp}]</span>
                  <span className="text-red-500 font-bold">{rec.agentRef}</span>
                  <span className={`font-sans ${textMutedStyle}`}>➔</span>
                  <span className={`font-heavy font-mono ${isLight ? 'text-slate-900 font-bold' : 'text-white'}`}>{rec.action}()</span>
                </div>
                <div className="text-[10px] block font-sans text-neutral-500">
                  Reason context: <span className={`italic ${isLight ? 'text-slate-600' : 'text-neutral-300'}`}>"{rec.evaluationReason}"</span>
                </div>
                <div className="text-[9.5px] font-mono text-neutral-500">
                  Argument payload: <span className={isLight ? 'text-slate-750' : 'text-neutral-450'}>{rec.payload}</span>
                </div>
              </div>

              <div className="shrink-0 text-right leading-relaxed text-[9px]">
                <span className={`font-sans uppercase block ${textMutedStyle}`}>LEDGER SHA3 HASH</span>
                <span className={`font-mono block font-bold ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>{rec.ledgerHash}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔌 一句话开店前端真实物理拼接对接中心 */}
      <div className={`p-5 rounded border shadow-sm ${containerStyle}`}>
        <div className={`flex justify-between items-center border-b pb-2 mb-4 ${headingBorder}`}>
          <h4 className="text-[11px] uppercase tracking-widest text-[#7CFFF6] font-bold flex items-center gap-1.5 matches-theme-text">
            <span className="p-1.5 rounded-full bg-blue-500/10 text-blue-500 shrink-0 select-none">🔌</span>
            一句话开店系统 ➔ 物理数据连接总枢纽 (Realtime Frontend Link)
          </h4>
          <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/20 shadow-xs">
            ● SOCKET & API GATEWAY LIVE
          </span>
        </div>

        <p className={`text-[10px] leading-relaxed mb-4 ${textMutedStyle}`}>
          您的<strong>「一句话开店系统」</strong>前端可以通过标准的 RESTful 接口与本项目后台（OS Supervisor）进行深度的双向数据通信。
          任何新开店铺、安全限额调整或高危 AI 操作，均会<strong>秒级同步</strong>展现在当前管理后台。
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Active Endpoints Card */}
          <div className={`p-4 rounded border space-y-3.5 ${innerBgStyle}`}>
            <span className={`text-[9.5px] font-black uppercase tracking-widest block text-red-500`}>1. 核心物理对接接口名录 (REST API ROUTES)</span>
            
            <div className="space-y-2.5 font-mono text-[10px]">
              <div className="flex items-start justify-between p-2 rounded bg-black/30 border border-neutral-850">
                <div>
                  <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-[8px] font-bold uppercase select-none mr-2">POST</span>
                  <strong className={isLight ? 'text-slate-800' : 'text-white'}>/api/merchants</strong>
                </div>
                <span className={textMutedStyle}>自动化注册/同步新开店铺</span>
              </div>

              <div className="flex items-start justify-between p-2 rounded bg-black/30 border border-neutral-850">
                <div>
                  <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 rounded text-[8px] font-bold uppercase select-none mr-2">POST</span>
                  <strong className={isLight ? 'text-slate-800' : 'text-white'}>/api/logs</strong>
                </div>
                <span className={textMutedStyle}>实时上报高危 AI 日志、错误与流合</span>
              </div>

              <div className="flex items-start justify-between p-2 rounded bg-black/30 border border-neutral-850">
                <div>
                  <span className="px-1.5 py-0.5 bg-cyan-500/20 text-cyan-400 rounded text-[8px] font-bold uppercase select-none mr-2">POST</span>
                  <strong className={isLight ? 'text-slate-800' : 'text-white'}>/api/approvals</strong>
                </div>
                <span className={textMutedStyle}>提报需要超级管理员二次审批的大额退款</span>
              </div>

              <div className="flex items-start justify-between p-2 rounded bg-black/30 border border-neutral-850">
                <div>
                  <span className="px-1.5 py-0.5 bg-purple-500/20 text-purple-400 rounded text-[8px] font-bold uppercase select-none mr-2">GET</span>
                  <strong className={isLight ? 'text-slate-800' : 'text-white'}>/api/safety-rules</strong>
                </div>
                <span className={textMutedStyle}>获取由 OS 设定的 AI 安全红线及配额</span>
              </div>
            </div>

            <div className="pt-2 text-[9px] leading-relaxed select-text">
              <span className={`block font-bold text-slate-400 uppercase tracking-wider mb-1`}>🔌 数据中转原理：</span>
              一句话开店客户侧前端运行后，调用 <code>POST /api/merchants</code> 上报其元数据、主题色及套餐配置，OS 总台接收后将其载入 Redis 运行时内存，实时显示在『商家/店铺列表』中，并可随时下发<strong>降级、限流、挂起</strong>等管理指令。
            </div>
          </div>

          {/* Copyable code snippets */}
          <div className="space-y-3.5">
            <span className={`text-[9.5px] font-black uppercase tracking-widest block text-red-500`}>2. 前端极速对接接入代码 (READY-TO-COPY CODE)</span>

            <div className="relative">
              <div className="absolute right-2 top-2 z-10">
                <span className="text-[7.5px] px-1.5 py-0.5 bg-blue-500/20 border border-blue-500/35 rounded text-blue-400 uppercase font-black uppercase select-none">
                  javascript SDK
                </span>
              </div>
              <pre className={`p-3 rounded border text-[9.5px] font-mono overflow-x-auto whitespace-pre leading-relaxed select-text ${
                isLight ? 'bg-slate-100 border-slate-200 text-slate-800' : 'bg-black/90 border-neutral-900 text-[#7CFFF6]'
              }`}>
{`// 🚀 一键接入连接模板：
const BACKEND_HOST = window.location.origin; // 总台监听地址

async function syncNewStorefront(storeData) {
  try {
    const response = await fetch(\`\${BACKEND_HOST}/api/merchants\`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: storeData.name || "极简一句话小店",
        merchantName: storeData.owner || "太空数码舱",
        plan: storeData.plan || "Growth",
        limitQuota: storeData.quota || "5.0M tokens"
      })
    });
    
    const result = await response.json();
    console.log("OS 管理后台同步完成 ->", result);
    return result;
  } catch (error) {
    console.error("总台握手失败:", error);
  }
}

// 模拟一句话开店时调用：
// syncNewStorefront({ name: "极狐潮牌服饰店", owner: "Jihu Fashion Co" });`}
              </pre>
            </div>

            <div className={`p-3.5 rounded border leading-relaxed ${innerBgStyle}`}>
              <div className="flex items-center space-x-1.5 text-blue-500 mb-1">
                <span className="font-bold text-[10.5px]">💡 调试与本地测试</span>
              </div>
              <p className={`text-[10px] leading-relaxed ${textMutedStyle}`}>
                支持多端跨域请求（CORS）。外部一句话开店客户端可以直接利用 <code>fetch()</code> 全量连接本项目暴露在外部的 <strong>端口 3000</strong>，
                完全无需任何中介。如果是在本地模拟，只需要让前端请求 <code>http://localhost:3000</code> 即可。
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
