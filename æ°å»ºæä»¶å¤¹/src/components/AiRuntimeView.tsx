import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Terminal, 
  ShieldAlert, 
  CircleAlert, 
  Disc, 
  Sliders, 
  Play, 
  RefreshCw, 
  Layers,
  ArrowRight,
  Database,
  History,
  CheckCircle,
  Clock,
  Eye,
  Settings,
  HelpCircle
} from 'lucide-react';
import { AgentInfo, RuntimeActionLog } from '../types';

interface AiRuntimeViewProps {
  agents: AgentInfo[];
  logs: RuntimeActionLog[];
  promptVersions: any[];
  setPromptVersions: React.Dispatch<React.SetStateAction<any[]>>;
  onAddLog: (newLog: RuntimeActionLog) => void;
  currentTheme: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
  safetyRules: any;
  activeRole: string;
}

export const AiRuntimeView: React.FC<AiRuntimeViewProps> = ({
  agents,
  logs,
  promptVersions,
  setPromptVersions,
  onAddLog,
  currentTheme,
  safetyRules,
  activeRole
}) => {
  const [simulationActive, setSimulationActive] = useState(true);
  const [activeSchemaTab, setActiveSchemaTab] = useState<'product' | 'marketing' | 'finance' | 'support' | 'theme' | 'analytics'>('product');
  
  // Interactive Prompt Execution Playbox
  const [customUserInput, setCustomUserInput] = useState('');
  const [viewerExecution, setViewerExecution] = useState({
    thought: 'Idle - Ready for cognitive payload...',
    tool: 'None',
    response: 'Waiting for dynamic execute instruction...',
    latency: '0ms',
    tokens: 0,
    status: 'idle'
  });
  
  // Real-time Event Bus Feed list state
  const [eventBusStream, setEventBusStream] = useState<any[]>([
    { id: 'E-5', type: 'agent.completed', desc: 'Analytics Agent completed monthly metric aggregation', stamp: '12:01:10', color: 'text-emerald-400 border-emerald-500/20' },
    { id: 'E-4', type: 'queue.created', desc: 'Enqueued descriptive template job: luxury watches SKU', stamp: '12:00:55', color: 'text-[#7CFFF6] border-[#7CFFF6]/20' },
    { id: 'E-3', type: 'agent.started', desc: 'Manager Agent router dispatched token quota parsing', stamp: '12:00:10', color: 'text-amber-300 border-amber-300/20' },
    { id: 'E-2', type: 'agent.failed', desc: 'Support Agent failed socket connection on local client', stamp: '11:58:12', color: 'text-red-400 border-red-500/20' },
    { id: 'E-1', type: 'queue.failed', desc: 'ImgOptim queue worker #04 crashed on file buffer lock', stamp: '11:58:00', color: 'text-red-400 border-red-500/20' }
  ]);

  // Handle active event bus streaming ticks
  useEffect(() => {
    if (!simulationActive) return;

    const interval = setInterval(() => {
      const eventTypes = [
        { type: 'agent.started', desc: 'Marketing Agent started copywriting drafts for Nova Group', color: 'text-amber-300 border-amber-300/20' },
        { type: 'agent.completed', desc: 'Theme Agent successfully injected Ceramic variables', color: 'text-emerald-400 border-emerald-500/20' },
        { type: 'queue.created', desc: 'Triggered BullMQ priority job: rebuild customer indexes', color: 'text-[#7CFFF6] border-[#7CFFF6]/20' },
        { type: 'agent.failed', desc: 'Finance Agent payout rejected by safety bounds constraint', color: 'text-red-400 border-red-500/20' },
        { type: 'queue.failed', desc: 'Email recovery queue reported 3 failures backpressure limits', color: 'text-red-400 border-red-500/20' }
      ];

      const chosen = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      setEventBusStream(prev => [
        {
          id: `E-${Date.now()}`,
          type: chosen.type,
          desc: chosen.desc,
          stamp: new Date().toLocaleTimeString(),
          color: chosen.color
        },
        ...prev.slice(0, 4)
      ]);
    }, 4000);

    return () => clearInterval(interval);
  }, [simulationActive]);

  // Execute Simulation through AI Execution Viewer
  const handleExecutePromptSimulation = () => {
    if (!customUserInput.trim()) return;

    setViewerExecution({
      thought: 'Thinking (Parsing request into semantic embeddings)...',
      tool: 'Detecting...',
      response: 'Processing input query across specialized nodes...',
      latency: '24ms',
      tokens: 0,
      status: 'thinking'
    });

    // Simulate multi-tier step thoughts (Manager Agent -> Task Router -> Specialized Agent)
    setTimeout(() => {
      setViewerExecution(prev => ({
        ...prev,
        thought: 'Manager Agent: Successfully matched navigation query "打开". Routing intent task parameters directly to specialized agents.',
        tool: 'navigate with args: { target: "logs", path: "/orders" }',
        response: 'Evaluating safety thresholds... Max price check clear.'
      }));

      setTimeout(() => {
        // Complete state execution
        setViewerExecution({
          thought: 'Task Router: Cognitive routing finished. Dispatched successfully. Executor verified: Analytics Agent.',
          tool: 'aggregate-metrics with specs: { interval: "hourly_delta", cached: "true" }',
          response: 'Outcome Enacted: "Consolidated operational grids updated". Layout variables restored successfully in memory.',
          latency: '1.42s',
          tokens: 2470,
          status: 'success'
        });

        const simulatedEventLog: RuntimeActionLog = {
          id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleTimeString(),
          action: 'POST /runtime/action (Execution Playbox)',
          payload: JSON.stringify({ input: customUserInput, matchedTool: 'aggregate-metrics' }),
          merchantId: 'MRCH-902',
          status: 'success',
          executor: 'Analytics Agent'
        };
        onAddLog(simulatedEventLog);
        setCustomUserInput('');
      }, 1500);

    }, 1200);
  };

  // Restore / Rollback prompts templates variables
  const handleRestorePromptVersion = (id: string) => {
    setPromptVersions(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, isCurrent: true, updatedBy: activeRole };
      }
      // Set others to false if there is an identity model template matches
      if (p.agent === prev.find(pv => pv.id === id)?.agent) {
        return { ...p, isCurrent: false };
      }
      return p;
    }));

    const restoredItem = promptVersions.find(p => p.id === id);
    if (restoredItem) {
      const rollbackLog: RuntimeActionLog = {
        id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
        timestamp: new Date().toLocaleTimeString(),
        action: 'ROLLBACK_PROMPT_VERSION',
        payload: JSON.stringify({ template: restoredItem.templateName, target_v: restoredItem.id, user: activeRole }),
        merchantId: '',
        status: 'rollback',
        executor: 'Manager Agent'
      };
      onAddLog(rollbackLog);
    }
  };

  // Specialized Agents Input / Output schemas records
  const SCHEMA_TEMPLATES = {
    product: {
      name: 'Product Agent Schemas',
      desc: 'Orchestrates imports, supply calculations, supplier catalog formatting, and asset optimization.',
      input: `{
  "action": "import_catalog" | "optimize_variants",
  "payload": {
    "merchantId": "string (MRCH-90x)",
    "raw_csv_url": "string (url)",
    "optimize_images": "boolean",
    "target_channels": "array [shopify, tiktok]"
  }
}`,
      output: `{
  "status": "success" | "enqueued",
  "stats": {
    "processed_skus": "number",
    "media_optimized": "number",
    "vector_embeddings_index": "string"
  },
  "enqueued_job_id": "string (BullMQ reference ID)"
}`
    },
    marketing: {
      name: 'Marketing Agent Schemas',
      desc: 'Creates discount promotional codes, crafts luxury copywriting, drafts newsletter campaigns, evaluates CTR indicators.',
      input: `{
  "action": "generate_coupon" | "campaign_copywriting",
  "payload": {
    "theme_vibe": "string",
    "discount_pct": "number (0-100)",
    "audience_cohort": "string (inactive_buyers)"
  }
}`,
      output: `{
  "coupon_code": "string (FUTR_XX)",
  "editorial_copywriting_draft": "string",
  "forecast_ctr_score": "number (relative float)"
}`
    },
    finance: {
      name: 'Finance Agent Schemas',
      desc: 'Triggers stripes settlement payouts, checks burn indicators, constructs automated taxes estimates.',
      input: `{
  "action": "reconcile_stripe" | "request_settlement_payout",
  "payload": {
    "recipient_partner": "string",
    "net_amount": "number",
    "currency_code": "string"
  }
}`,
      output: `{
  "reconciliation_hash": "string (tx_h)",
  "safety_layer_signoff": "boolean (requires human approval if net_amount > 1000)"
}`
    },
    support: {
      name: 'Support Agent Schemas',
      desc: 'Scrapes open billing CRM tickets, classifies sentiment scores, drafts high-fidelity replies.',
      input: `{
  "action": "reply_complaint",
  "payload": {
    "ticket_id": "string",
    "raw_sentiment": "number (float -1 to 1)",
    "refund_intent_detected": "boolean"
  }
}`,
      output: `{
  "sentiment_classification": "positive" | "frustrated" | "critical",
  "drafted_email_response": "string",
  "escalated_to_human": "boolean"
}`
    },
    theme: {
      name: 'Theme Agent Schemas',
      desc: 'Modifies dynamic Tailwind layouts, applies Obsidian/Ceramic setups.',
      input: `{
  "action": "switch_css_themes",
  "payload": {
    "theme_key": "obsidian_gold" | "ceramic_white" | "sage_minimalist",
    "custom_brand_accent": "string (hex)"
  }
}`,
      output: `{
  "state_enacted": "success",
  "variables_injected": "string []"
}`
    },
    analytics: {
      name: 'Analytics Agent Schemas',
      desc: 'Computes system token telemetry, forecasts API latencies.',
      input: `{
  "action": "generate-telemetry-digest",
  "payload": {
    "period_range_hours": "number",
    "granular_metrics": "boolean"
  }
}`,
      output: `{
  "token_burn_trend": "ascending" | "flat",
  "latency_percentile_ms": "number (float)"
}`
    }
  };

  const selectedSchema = SCHEMA_TEMPLATES[activeSchemaTab];

  // Responsive Styles matching currenttheme
  const textMutedStyle = currentTheme === 'ceramic_white' ? 'text-[#667085]' : 'text-[#8B93A1]';
  const containerStyle = currentTheme === 'ceramic_white' 
    ? 'bg-white border-[#E4E7EC] shadow-xs text-[#1F2937]' 
    : currentTheme === 'sage_minimalist'
    ? 'bg-[#1B221E] border-[#2A352F] text-[#ECF0EC]' 
    : 'bg-[#111214] border-[#1a1b1e] text-[#F5F7FA]';

  const innerBgStyle = currentTheme === 'ceramic_white' ? 'bg-[#FAFBFC] border-[#E4E7EC]' : 'bg-[#0B0B0C] border-[#1a1b1e]';

  return (
    <div className="space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs">
      
      {/* Top Console Command Header */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <Cpu className="h-4.5 w-4.5 text-[#7CFFF6] animate-pulse" />
            Sovereign Runtime Orchestrator Console
          </h2>
          <p className={`text-[10px] mt-0.5 ${textMutedStyle}`}>
            Realtime monitoring of the LangGraph workflow, active telemetry metrics, and schema validations.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`text-[10px] ${textMutedStyle}`}>WS CONGESTION:</span>
          <button
            onClick={() => setSimulationActive(!simulationActive)}
            className={`px-2 py-1 rounded border text-[9px] font-bold cursor-pointer ${
              simulationActive 
                ? 'bg-[#7CFFF6]/10 text-[#7CFFF6] border-[#7CFFF6]/30' 
                : 'bg-neutral-800 text-neutral-400 border-neutral-700'
            }`}
          >
            {simulationActive ? '● WEBSOCKET LIVE' : '■ SOCKET PAUSED'}
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        
        {/* L1 Metrics & Allocation statistics */}
        <div className={`p-5 rounded border space-y-5 ${containerStyle}`}>
          <div className="border-b border-neutral-800 pb-2">
            <h3 className="text-[10px] uppercase tracking-widest font-bold">L1 Allocation Statistics</h3>
          </div>

          {/* Active Memory usage meter */}
          <div className="space-y-2">
            <div className="flex justify-between text-[11px]">
              <span className={textMutedStyle}>L1 Cache Registry Keys</span>
              <span className="text-[#7CFFF6] font-semibold">127 / 512 keys</span>
            </div>
            <div className="w-full h-1 bg-neutral-800 rounded overflow-hidden">
              <div 
                className="h-full bg-[#7CFFF6] transition-all duration-500 shadow-[0_0_8px_#7CFFF6]" 
                style={{ width: '25.4%' }}
              />
            </div>
            <span className={`text-[9px] block ${textMutedStyle}`}>Key elements persisted inside the Redis partition</span>
          </div>

          {/* Cumulative Token Allocation Billing */}
          <div className="space-y-3 pt-3 border-t border-neutral-850">
            <div className="flex justify-between text-[11px]">
              <span className={textMutedStyle}>Cumulative Token Billing</span>
              <span className="font-bold">7,120,462</span>
            </div>
            <div className="text-[10px] space-y-1.5 pt-1">
              <div className="flex justify-between text-neutral-400">
                <span>Gemini 2.5 Pro</span>
                <span className="text-white">4,520,311 input</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Gemini 2.5 Flash</span>
                <span className="text-white">2,600,151 input</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic AI Execution Viewer */}
        <div className={`p-5 rounded border space-y-4 md:col-span-2 ${containerStyle}`}>
          <div className="border-b border-neutral-800 pb-2 flex items-center justify-between">
            <h3 className="text-[10px] uppercase tracking-widest font-bold">AI Execution telemetry Viewer</h3>
            <span className="text-[#7CFFF6] text-[9px] tracking-widest flex items-center gap-1">
              <Disc className="h-3 w-3 text-[#7CFFF6] animate-spin shrink-0" />
              CONNECTED
            </span>
          </div>

          <div className="flex items-center space-x-3 bg-black/20 p-2 rounded border border-neutral-850">
            <input 
              type="text"
              placeholder="Inject dynamic command simulation (e.g. switch the sage theme highlight)..."
              value={customUserInput}
              onChange={(e) => setCustomUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleExecutePromptSimulation()}
              className="flex-1 bg-transparent border-none outline-none text-[#F5F7FA] text-[11px] placeholder-neutral-500 font-mono"
            />
            <button
              onClick={handleExecutePromptSimulation}
              className="px-3 py-1 bg-[#7CFFF6] text-black font-extrabold uppercase rounded text-[10px] transition active:scale-95 cursor-pointer"
            >
              Simulate Execution
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-[11px] pt-1">
            {/* Thought Box */}
            <div className={`p-3 rounded border flex flex-col justify-between ${innerBgStyle}`}>
              <div>
                <span className="text-[8px] text-[#7CFFF6] uppercase tracking-widest block font-bold mb-1">COGNITIVE STEP THOUGHT</span>
                <p className="font-sans leading-relaxed text-[#F5F7FA]">{viewerExecution.thought}</p>
              </div>
              {viewerExecution.status === 'thinking' && (
                <span className="text-[9px] uppercase tracking-widest text-[#7CFFF6] animate-pulse block mt-2">● LLM INFERENCE STREAMING...</span>
              )}
            </div>

            {/* Resolved Tool Box */}
            <div className={`p-3 rounded border flex flex-col justify-between ${innerBgStyle}`}>
              <div>
                <span className="text-[8px] text-[#7CFFF6] uppercase tracking-widest block font-bold mb-1">RESOLVED REGISTRY TOOL</span>
                <p className="font-mono bg-black/40 p-1 rounded border border-neutral-850/60 leading-relaxed text-yellow-300 select-text break-all">{viewerExecution.tool}</p>
              </div>
              <div className="flex justify-between items-center text-[9px] text-[#8B93A1] mt-2 pt-1.5 border-t border-neutral-850/40">
                <span>Latency: {viewerExecution.latency}</span>
                <span>Tokens: {viewerExecution.tokens}</span>
              </div>
            </div>
          </div>

          <div className="p-2 bg-neutral-900/40 rounded border border-neutral-850/50">
            <span className="text-[8px] text-neutral-500 uppercase font-bold tracking-widest block mb-1">OUTCOME RESPONSE PAYLOAD</span>
            <p className="text-[11px] text-white leading-normal select-text font-mono truncate">{viewerExecution.response}</p>
          </div>
        </div>

      </div>

      {/* Structured prompt versioning AND scrolling event bus split */}
      <div className="grid gap-6 md:grid-cols-3">
        
        {/* Prompt Versioning */}
        <div className={`p-5 rounded border col-span-1 md:col-span-2 space-y-4 ${containerStyle}`}>
          <div className="border-b border-neutral-800 pb-2 flex justify-between items-center">
            <h3 className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
              <History className="h-4 w-4 text-[#7CFFF6] shrink-0" />
              Sovereign Prompt Versioning Engine
            </h3>
            <span className="text-[9px] text-neutral-400">Current active branches: 3</span>
          </div>

          <div className="space-y-2.5">
            {promptVersions.map((pv) => (
              <div key={pv.id} className={`p-3 rounded border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${innerBgStyle}`}>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="bg-neutral-800 text-neutral-300 font-mono font-bold px-1.5 py-0.5 rounded text-[10px] uppercase">{pv.id}</span>
                    <span className="font-bold">{pv.templateName}</span>
                    <span className="text-neutral-500 text-[10px]">|</span>
                    <span className="text-[#7CFFF6] font-semibold">{pv.agent}</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 max-w-xl truncate italic">"{pv.content}"</p>
                  <span className="block text-[8px] text-neutral-500">Last updated by [{pv.updatedBy}] on {pv.timestamp}</span>
                </div>

                <div className="shrink-0 flex items-center space-x-2">
                  {pv.isCurrent ? (
                    <span className="text-[9px] border border-emerald-500 bg-emerald-500/10 text-emerald-400 font-extrabold px-1.5 py-0.5 rounded uppercase">
                      ACTIVE CURRENT
                    </span>
                  ) : (
                    <button
                      onClick={() => handleRestorePromptVersion(pv.id)}
                      className="px-2.5 py-1 bg-[#7CFFF6]/10 hover:bg-[#7CFFF6] hover:text-black hover:border-[#7CFFF6] text-[#7CFFF6] border border-[#7CFFF6]/20 rounded text-[9px] font-bold transition duration-150 active:scale-95 cursor-pointer"
                    >
                      RESTORE VERSION
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Runtime Event Bus Live ticker */}
        <div className={`p-5 rounded border space-y-4 ${containerStyle}`}>
          <div className="border-b border-neutral-800 pb-2">
            <h3 className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-amber-300 shrink-0" />
              RUNTIME EVENT BUS
            </h3>
          </div>

          <p className={`text-[10px] leading-relaxed ${textMutedStyle}`}>
            Realtime emitted streams matching cognitive states during workflow routing iterations.
          </p>

          <div className="space-y-2 max-h-76 overflow-hidden">
            {eventBusStream.map((ev) => (
              <div key={ev.id} className={`p-2.5 rounded border border-neutral-850 flex items-start space-x-2.5 bg-black/20 ${ev.color}`}>
                <span className="h-2 w-2 rounded-full bg-current animate-pulse shrink-0 mt-1"></span>
                <div className="space-y-1 select-text">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className="font-mono text-[9px] uppercase tracking-wider">{ev.type}</span>
                    <span className="text-[8px] opacity-55">{ev.stamp}</span>
                  </div>
                  <p className="text-[10px] leading-relaxed text-white">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Unified Input/Output specifications schemas layout */}
      <div className={`p-5 rounded border space-y-4 ${containerStyle}`}>
        <div className="border-b border-neutral-850 pb-2 flex justify-between items-center flex-wrap gap-2">
          <div>
            <h3 className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
              <Database className="h-4 w-4 text-[#7CFFF6] shrink-0" />
              Unified Cognitive Interfaces (Schema Registry)
            </h3>
            <p className="text-[9px] text-neutral-500 mt-0.5">Specifications of structured key-values validated on LangGraph routing boundaries.</p>
          </div>
          
          <div className="flex space-x-1.5 flex-wrap">
            {[
              { id: 'product', label: 'Product Schema' },
              { id: 'marketing', label: 'Marketing Schema' },
              { id: 'finance', label: 'Finance Schema' },
              { id: 'support', label: 'Support Schema' },
              { id: 'theme', label: 'Theme Schema' },
              { id: 'analytics', label: 'Analytics Schema' }
            ].map((sTab) => (
              <button
                key={sTab.id}
                onClick={() => setActiveSchemaTab(sTab.id as any)}
                className={`px-2 py-1 rounded text-[10px] font-bold border font-mono transition cursor-pointer ${
                  activeSchemaTab === sTab.id 
                    ? 'bg-[#7CFFF6]/15 border-[#7CFFF6] text-[#7CFFF6]' 
                    : 'bg-transparent border-transparent text-neutral-400 hover:border-neutral-800'
                }`}
              >
                {sTab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Schema description and left visual specs panel */}
          <div className="space-y-3 p-4 bg-black/15 rounded border border-neutral-850 flex flex-col justify-between">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#F5F7FA]">{selectedSchema.name} Configuration</h4>
              <p className="text-[11px] text-neutral-400 leading-normal">{selectedSchema.desc}</p>
            </div>

            <div className={`p-4 rounded border ${innerBgStyle} space-y-1.5`}>
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest block font-bold">COGNITIVE COMPLIANCE INDEX</span>
              <span className="text-[20px] font-bold text-emerald-400 leading-none">100% VALIDATED</span>
              <p className="text-[9px] text-neutral-500">Every downstream command payload validated before WebSocket pipeline routing.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 font-mono text-[10px]">
              <div>
                <span className="text-[8px] text-amber-300 uppercase block font-bold mb-1">INPUT SCHEMA (REQ FORMAT)</span>
                <pre className="p-3 bg-neutral-900 border border-neutral-850 text-amber-100 rounded select-all h-60 overflow-y-auto leading-normal whitespace-pre">
                  {selectedSchema.input}
                </pre>
              </div>
              <div>
                <span className="text-[8px] text-[#7CFFF6] uppercase block font-bold mb-1">OUTPUT SCHEMA (RESP FORMAT)</span>
                <pre className="p-3 bg-neutral-900 border border-neutral-850 text-cyan-50 rounded select-all h-60 overflow-y-auto leading-normal whitespace-pre">
                  {selectedSchema.output}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
