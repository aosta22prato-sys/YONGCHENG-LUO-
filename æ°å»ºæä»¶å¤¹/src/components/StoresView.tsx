import React, { useState, useEffect } from 'react';
import { 
  Store, 
  Globe, 
  Trash2, 
  ShieldCheck, 
  Play, 
  Settings, 
  GitFork, 
  Clock, 
  Layers, 
  Undo2, 
  Camera, 
  Lock, 
  Activity, 
  Sliders, 
  CheckCircle, 
  AlertTriangle, 
  Code,
  Sparkles,
  Command,
  FileCode,
  Zap,
  RefreshCw,
  Plus,
  ArrowRight,
  ChevronRight,
  Eye,
  Settings2,
  Cpu
} from 'lucide-react';

interface WorkflowStep {
  id: string;
  type: 'IF' | 'THEN' | 'WAIT' | 'APPROVAL' | 'RETRY';
  title: string;
  payload: string;
}

interface StoreEntity {
  id: string;
  name: string;
  merchantName: string;
  theme: string;
  agents: string[];
  limits: string;
  runtimeState: 'Active' | 'Throttled' | 'Suspended' | 'Sandbox Mode';
  activeWorkflows: string[];
}

interface StoresViewProps {
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const StoresView: React.FC<StoresViewProps> = ({
  currentTheme = 'ceramic_white'
}) => {
  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  // Swiss minimalist dynamic theme helpers
  const containerStyle = isLight 
    ? 'swiss-card text-neutral-900 rounded-lg' 
    : isSage 
      ? 'bg-[#121614] border border-[#1D2521] text-[#E0E5E2] rounded' 
      : 'bg-[#111214] border border-neutral-800 text-[#D9DBDB] rounded';

  const textPrimaryStyle = isLight ? 'text-black font-extrabold' : isSage ? 'text-[#ECF0EC]' : 'text-[#F5F7FA]';
  const textMutedStyle = isLight ? 'text-neutral-500 font-medium' : isSage ? 'text-[#82928A]' : 'text-neutral-400';
  const headingBorder = isLight ? 'border-neutral-200' : isSage ? 'border-[#1D2521]' : 'border-neutral-800';
  const innerBgStyle = isLight ? 'bg-neutral-50/70 border border-neutral-200 rounded' : isSage ? 'bg-[#181E1B] border border-[#252E29]' : 'bg-[#0B0B0C] border border-neutral-850';

  // 52. Merchant Runtime Isolation & Selector state
  const [activeMerchantId, setActiveMerchantId] = useState<string>('MRCH-901');

  // 41. Store Runtime Registry data
  const [stores, setStores] = useState<StoreEntity[]>([
    { id: 'ST-01', name: 'Apex Horizon Flagship', merchantName: 'Apex Horizon Store', theme: 'Obsidian Gold', agents: ['Product Agent', 'Analytics Agent', 'Finance Agent'], limits: 'Max refund $2,000 | 2M tokens', runtimeState: 'Active', activeWorkflows: ['Order Autopilot Routing', 'Dynamic Price Tuning'] },
    { id: 'ST-02', name: 'Stellar Minimalists London', merchantName: 'Stellar Minimalists Ltd', theme: 'Ceramic White', agents: ['Support Agent', 'Theme Agent'], limits: 'Max refund $1,000 | 1M tokens', runtimeState: 'Active', activeWorkflows: ['Sentiment Response Engine'] },
    { id: 'ST-03', name: 'Obsidian Custom Apparel', merchantName: 'Obsidian Gear Co', theme: 'Obsidian Gold', agents: ['Product Agent', 'Marketing Agent'], limits: 'Max refund $500 | 500k tokens', runtimeState: 'Sandbox Mode', activeWorkflows: ['Bulk Media optimizer'] },
    { id: 'ST-04', name: 'Future Core Wearables', merchantName: 'Future Core Wearables', theme: 'Sage Minimalist', agents: ['Product Agent', 'Marketing Agent', 'Theme Agent'], limits: 'Max refund $5,000 | 5M tokens', runtimeState: 'Active', activeWorkflows: ['Campaign Copier Loop'] },
    { id: 'ST-05', name: 'Nova Apparel Helsinki', merchantName: 'Nova Apparel Group', theme: 'Ceramic White', agents: ['Support Agent'], limits: 'Throttled | 100k tokens', runtimeState: 'Throttled', activeWorkflows: ['Auto Refund Rejecter'] }
  ]);

  // Selected store context
  const [selectedStoreId, setSelectedStoreId] = useState<string>('ST-01');
  const currentStore = stores.find(s => s.id === selectedStoreId) || stores[0];

  // 42. Workflow Engine Steps Simulation State
  const [engineState, setEngineState] = useState<'idle' | 'running' | 'waiting_approval' | 'counting_down' | 'completed' | 'failed'>('idle');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [waitTimer, setWaitTimer] = useState<number>(0);
  const [engineLog, setEngineLog] = useState<string[]>([]);

  const initialEngineWorkflow: WorkflowStep[] = [
    { id: 'S1', type: 'IF', title: 'Order Created', payload: 'Check Order Value > $1000' },
    { id: 'S2', type: 'THEN', title: 'Risk Check', payload: 'Query fraud risk score via database' },
    { id: 'S3', type: 'APPROVAL', title: 'Support Approval', payload: 'Verify with corporate admin keys status' },
    { id: 'S4', type: 'THEN', title: 'Update Inventory', payload: 'Deduct exact variant units' },
    { id: 'S5', type: 'WAIT', title: 'Sync Delay', payload: 'Wait 3 Seconds to propagate API' },
    { id: 'S6', type: 'RETRY', title: 'Send Email Notification', payload: 'Deliver billing invoice (2x retries on error)' }
  ];
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>(initialEngineWorkflow);

  // 43. AI Workflow Builder Panel variables
  const [newStepType, setNewStepType] = useState<'IF' | 'THEN' | 'WAIT' | 'APPROVAL' | 'RETRY'>('THEN');
  const [newStepTitle, setNewStepTitle] = useState<string>('');
  const [newStepPayload, setNewStepPayload] = useState<string>('');

  // 44. Agent Scheduler configured patterns
  const [schedulerRules, setSchedulerRules] = useState<any[]>([
    { id: 'SCH-1', task: 'Index Catalog Products', trigger: 'cron', value: '*/30 * * * *', agent: 'Product Agent', state: 'active' },
    { id: 'SCH-2', task: 'Check Ticket Sentiment', trigger: 'event trigger', value: 'ticket.created', agent: 'Support Agent', state: 'active' },
    { id: 'SCH-3', task: 'Compute Daily Income Delta', trigger: 'daily', value: '00:00 UTC', agent: 'Finance Agent', state: 'active' },
    { id: 'SCH-4', task: 'Adjust Visual Theme Hex Codes', trigger: 'weekly', value: 'Monday 08:00', agent: 'Theme Agent', state: 'paused' }
  ]);
  const [selectedSchedTrigger, setSelectedSchedTrigger] = useState<string>('cron');
  const [schedTaskName, setSchedTaskName] = useState<string>('');
  const [schedValue, setSchedValue] = useState<string>('*/10 * * * *');
  const [schedAgent, setSchedAgent] = useState<string>('Product Agent');

  // 45. Runtime Sandbox Isolated queues simulation list
  const [sandboxQueue, setSandboxQueue] = useState<any[]>([
    { id: 'SBOX-301', agent: 'Product Agent', tool: 'bulk_delete', details: 'Purge 142 tags with null value', risk: 'Critical', timestamp: '12:15:30', status: 'isolated' },
    { id: 'SBOX-302', agent: 'Finance Agent', tool: 'refund_order', details: 'Trigger transfer of $1,499.00 USD', risk: 'High', timestamp: '12:19:10', status: 'isolated' },
    { id: 'SBOX-303', agent: 'Theme Agent', tool: 'change_theme', details: 'Inject unvetted custom CSS code framework', risk: 'Medium', timestamp: '12:21:00', status: 'isolated' }
  ]);

  // 46. Rollback System dynamic simulation markers
  const [rollbackConfirmation, setRollbackConfirmation] = useState<string | null>(null);

  // 47. Snapshot System List
  const [snapshots, setSnapshots] = useState<any[]>([
    { id: 'SNAP-20260525-01', timestamp: '2026-05-25 10:12:05', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', size: '12.4 KB', changes: 'Theme: Obsidian Gold' },
    { id: 'SNAP-20260525-02', timestamp: '2026-05-25 11:45:00', hash: '8f3c7d6b8a2e5f3c9d1a4e2b0c4491c149afbf4c8996fb92427ae41e4649b9340', size: '13.1 KB', changes: '2 active workflows enqueued' }
  ]);

  // 59. Plugin System Catalog state
  const [plugins, setPlugins] = useState<any[]>([
    { id: 'PLG-1', name: 'TikTok Social Storefeed Connector', author: 'TikTok ByteDance', status: 'installed', enabled: true, permissions: 'Read orders, Write products' },
    { id: 'PLG-2', name: 'Shopify Webhooks Priority Multiplier', author: 'Shopify Core LLC', status: 'installed', enabled: true, permissions: 'Full catalog access' },
    { id: 'PLG-3', name: 'ImgOptim AI WebP Compression Engine', author: 'Cloudinary Labs', status: 'installed', enabled: false, permissions: 'Media read/write' },
    { id: 'PLG-4', name: 'Mailchimp Outbound Dispatch Broker', author: 'Sovereign Systems', status: 'available', enabled: false, permissions: 'Customer context read' }
  ]);

  // 60. Runtime SDK Code Playground editor content
  const [sdkCode, setSdkCode] = useState<string>(`// Sovereign AI Runtime SDK v2.8
// Author your own tool custom binding!

export async function customToolDefinition() {
  const sdk = await RuntimeSDK.connect("${currentStore.id}");
  
  sdk.registerTool({
    name: "sync_tiktok_ads",
    vibe: "autonomous_marketing",
    input_validation: {
      budget_cap: "number",
      ad_group_id: "string"
    },
    async execute(payload) {
      // Direct API proxy handshake
      return await sdk.api.post("/api/merchant/campaigns", {
        origin: "custom_sdk_playground",
        budget: payload.budget_cap
      });
    }
  });

  sdk.emit("plugin.registered", { tool: "sync_tiktok_ads" });
}`);

  // Workflow engine active tick timer loop logic
  useEffect(() => {
    let timerId: any;
    if (engineState === 'counting_down' && waitTimer > 0) {
      timerId = setTimeout(() => {
        setWaitTimer(prev => prev - 1);
      }, 1000);
    } else if (engineState === 'counting_down' && waitTimer === 0) {
      // Resolve countdown wait and transition to next step
      setEngineLog(prev => [...prev, `[WAIT DETECTED] Wait delay elapsed successfully. Continuing.`]);
      executeStep(activeStepIndex + 1);
    }
    return () => clearTimeout(timerId);
  }, [engineState, waitTimer]);

  const runWorkflowEngineMockObj = () => {
    if (workflowSteps.length === 0) return;
    setEngineState('running');
    setActiveStepIndex(0);
    setEngineLog([`[EVENT EMITTED] Starting workflow execution engine...`]);
    executeStep(0);
  };

  const executeStep = (index: number) => {
    if (index >= workflowSteps.length) {
      setEngineState('completed');
      setActiveStepIndex(-1);
      setEngineLog(prev => [...prev, `[SUCCESS] All logical nodes successfully executed! Active Database states locked.`]);
      return;
    }

    setActiveStepIndex(index);
    const step = workflowSteps[index];
    setEngineLog(prev => [...prev, `[EXECUTING] Step ${index + 1}: [${step.type}] ${step.title} (${step.payload})`]);

    switch (step.type) {
      case 'IF':
        // Branch
        setTimeout(() => {
          setEngineLog(prev => [...prev, `[BRANCH DETECTED] Condition evaluated to TRUE. Routing downward.`]);
          executeStep(index + 1);
        }, 1000);
        break;

      case 'APPROVAL':
        setEngineState('waiting_approval');
        setEngineLog(prev => [...prev, `[RESTRICTED LAYER REQUIRED] Standing by for Administrator sign-off security overlay.`]);
        break;

      case 'WAIT':
        setEngineState('counting_down');
        setWaitTimer(3);
        break;

      case 'RETRY':
        // Simulate minor warning and retry resolve
        setTimeout(() => {
          setEngineLog(prev => [...prev, `[CONNECTION_ERROR] Failed delivery! Retrying step automatically (Attempt 1/2)...`]);
          setTimeout(() => {
            setEngineLog(prev => [...prev, `[CONNECTION_RESOLVED] Mailer socket connected successfully.`]);
            executeStep(index + 1);
          }, 1200);
        }, 800);
        break;

      default:
        // Then step completes standard
        setTimeout(() => {
          executeStep(index + 1);
        }, 1000);
        break;
    }
  };

  const handleApproveWorkflowStep = () => {
    setEngineLog(prev => [...prev, `[BYPASS COMPLETED] Active Administrator signed off step. Sandboxed variables released.`]);
    setEngineState('running');
    executeStep(activeStepIndex + 1);
  };

  // 43. AI Workflow Builder helpers
  const handleAddStepToBuilderFlag = () => {
    if (!newStepTitle.trim()) return;
    const freshStep: WorkflowStep = {
      id: `S-${Date.now()}`,
      type: newStepType,
      title: newStepTitle,
      payload: newStepPayload || 'Default parameter payload'
    };
    setWorkflowSteps([...workflowSteps, freshStep]);
    setNewStepTitle('');
    setNewStepPayload('');
    setEngineLog(prev => [...prev, `[BUILDER UPDATE] Appended custom node [${newStepType}] ${newStepTitle}`]);
  };

  const moveStepUp = (idx: number) => {
    if (idx === 0) return;
    const updated = [...workflowSteps];
    const item = updated[idx];
    updated[idx] = updated[idx - 1];
    updated[idx - 1] = item;
    setWorkflowSteps(updated);
  };

  const deleteStepFromBuilder = (id: string) => {
    setWorkflowSteps(workflowSteps.filter(s => s.id !== id));
  };

  // 44. Agent Scheduler addition
  const handleAddSchedulerRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedTaskName.trim()) return;
    const newRule = {
      id: `SCH-${Date.now()}`,
      task: schedTaskName,
      trigger: selectedSchedTrigger,
      value: schedValue,
      agent: schedAgent,
      state: 'active'
    };
    setSchedulerRules([...schedulerRules, newRule]);
    setSchedTaskName('');
  };

  // 45. Sandbox queue approval
  const handleApproveSandboxAction = (id: string) => {
    const item = sandboxQueue.find(qi => qi.id === id);
    if (!item) return;

    // Remove from sandbox isolated list and trigger simulation action
    setSandboxQueue(prev => prev.filter(qi => qi.id !== id));
    setEngineLog(prev => [
      ...prev, 
      `[PRODUCTION EXECUTE] Authorized dangerous tool action [${item.tool}] for ${item.agent}`
    ]);
  };

  // 46. Live Rollback controls execution triggers
  const executeDirectRollback = (rollbackKey: 'theme' | 'price' | 'inventory' | 'campaign') => {
    setRollbackConfirmation(`Running structural rollbacks...`);
    setTimeout(() => {
      setRollbackConfirmation(`SUCCESS: Rollback complete. ${rollbackKey.toUpperCase()} values reverted to latest safe Snapshot states.`);
      setTimeout(() => setRollbackConfirmation(null), 5000);
    }, 1500);
  };

  // 47. Create Snapshot trigger
  const handleCreateSnapshot = () => {
    const randomSha = Array.from({length: 32}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const newSnap = {
      id: `SNAP-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      hash: randomSha,
      size: `${(Math.random() * 5 + 10).toFixed(1)} KB`,
      changes: `Manually triggered snapshot state (Active memory partition)`
    };
    setSnapshots([newSnap, ...snapshots]);
  };

  const handleRestoreSnapshot = (id: string) => {
    setRollbackConfirmation(`Restoring full state corresponding to Snapshot block ID: [${id}]...`);
    setTimeout(() => {
      setRollbackConfirmation(`SUCCESS: Core isolated store database restored to context block state!`);
      setTimeout(() => setRollbackConfirmation(null), 5000);
    }, 1500);
  };

  // 59. Plugin control handlers
  const handlePluginToggle = (id: string) => {
    setPlugins(prev => prev.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));
  };

  const handleInstallPlugin = (id: string) => {
    setPlugins(prev => prev.map(p => p.id === id ? { ...p, status: 'installed', enabled: true } : p));
  };

  return (
    <div className="space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs">
      
      {/* OS Header */}
      <div className="border-b border-neutral-800 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-[#F5F7FA] uppercase tracking-widest flex items-center gap-2">
            <Store className="h-4.5 w-4.5 text-[#7CFFF6]" />
            Sovereign Store Registry & Orchestration Cluster
          </h2>
          <p className="text-[10px] text-neutral-400 mt-0.5">
            Orchestrate individual corporate entities, design automated workflows with a full sandbox safety gate, and maintain absolute tenant isolation boundaries.
          </p>
        </div>

        {/* 48. Dynamic Tenant Isolation HUD Selector */}
        <div className="bg-neutral-900 border border-neutral-800 px-3.5 py-1.5 rounded flex items-center gap-3 shrink-0">
          <div className="flex items-center space-x-2">
            <Lock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span className="text-[10px] text-neutral-400 text-right">ACTIVE ISOLATION TENANT:</span>
          </div>
          <select 
            value={activeMerchantId} 
            onChange={(e) => {
              setActiveMerchantId(e.target.value);
              // Find first store corresponding to merchant or select ST-01
              if (e.target.value === 'MRCH-902') setSelectedStoreId('ST-02');
              else if (e.target.value === 'MRCH-903') setSelectedStoreId('ST-03');
              else if (e.target.value === 'MRCH-904') setSelectedStoreId('ST-04');
              else if (e.target.value === 'MRCH-905') setSelectedStoreId('ST-05');
              else setSelectedStoreId('ST-01');
            }}
            className="bg-[#0B0B0C] text-[#7CFFF6] border border-neutral-800 rounded px-2 py-0.5 text-[10px] focus:outline-none"
          >
            <option value="MRCH-901">APEX HORIZON INC (MRCH-901)</option>
            <option value="MRCH-902">STELLAR MINIMALISTS LTD (MRCH-902)</option>
            <option value="MRCH-903">OBSIDIAN GEAR CO (MRCH-903)</option>
            <option value="MRCH-904">FUTURE CORE WEARABLES (MRCH-904)</option>
            <option value="MRCH-905">NOVA APPAREL GROUP (MRCH-905)</option>
          </select>
          <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1 border border-emerald-400/20 rounded font-bold">100% ISOLATED</span>
        </div>
      </div>

      {/* Confirmation feedback alerts */}
      {rollbackConfirmation && (
        <div className="bg-[#7CFFF6]/10 border border-[#7CFFF6]/40 text-[#7CFFF6] p-4 rounded text-xs leading-normal font-bold flex items-center space-x-2.5 animate-pulse">
          <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
          <span>{rollbackConfirmation}</span>
        </div>
      )}

      {/* Main Grid: Stores List (Left 1 Col) vs Details Console Workspace (Right 2 Cols) */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Stores List column */}
        <div className="space-y-4">
          <div className={`p-4 ${containerStyle}`}>
            <h3 className={`text-[10px] uppercase tracking-widest font-black border-b pb-1.5 flex justify-between ${isLight ? 'text-neutral-900 border-neutral-200' : 'text-neutral-400 border-neutral-800'}`}>
              <span>STORE REGISTRY ({stores.length})</span>
              <span className={`font-sans font-normal lowercase ${isLight ? 'text-neutral-400' : 'text-[#8B93A1]'}`}>click to select context</span>
            </h3>

            <div className="space-y-2.5">
              {stores.map((st) => {
                const isSelected = selectedStoreId === st.id;
                let stateTag = isLight
                  ? 'text-neutral-700 bg-neutral-100/80 border-neutral-200 font-bold'
                  : 'text-green-400 bg-green-500/5 border-green-500/20';

                if (st.runtimeState === 'Throttled') {
                  stateTag = isLight
                    ? 'text-neutral-900 bg-neutral-200/50 border-neutral-300 underline underline-offset-2 font-extrabold'
                    : 'text-amber-400 bg-amber-500/5 border-amber-500/20';
                }
                if (st.runtimeState === 'Suspended') {
                  stateTag = isLight
                    ? 'text-neutral-400 bg-neutral-200/90 border-neutral-300 line-through decoration-neutral-400 font-medium'
                    : 'text-red-400 bg-red-500/5 border-red-500/20';
                }
                if (st.runtimeState === 'Sandbox Mode') {
                  stateTag = isLight
                    ? 'text-neutral-600 bg-neutral-50 border-dashed border-neutral-300 font-medium'
                    : 'text-cyan-400 bg-cyan-500/5 border-cyan-500/20';
                }

                return (
                  <button
                    key={st.id}
                    onClick={() => setSelectedStoreId(st.id)}
                    className={`w-full text-left p-3.5 rounded border flex flex-col gap-2 transition cursor-pointer select-none ${
                      isSelected 
                        ? isLight
                          ? 'bg-[#171717] border-[#171717] text-white shadow-xs'
                          : 'bg-[#0B0B0C] border-[#7CFFF6] shadow-[0_0_12px_rgba(124,255,246,0.06)] text-white' 
                        : isLight
                          ? 'bg-white border-neutral-200 hover:border-neutral-400 text-neutral-850 hover:bg-neutral-50/50'
                          : 'bg-neutral-900/60 border-neutral-850 hover:border-neutral-700 text-neutral-400'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <div>
                        <span className={`text-[8px] uppercase tracking-widest font-bold block ${isSelected ? 'text-neutral-400' : 'text-neutral-500'}`}>UNIT: {st.id}</span>
                        <h4 className={`font-bold text-xs mt-0.5 ${isSelected ? 'text-white' : isLight ? 'text-neutral-950' : 'text-white'}`}>{st.name}</h4>
                      </div>
                      <span className={`px-1.5 py-0.5 rounded border text-[8px] uppercase font-bold tracking-wide ${stateTag}`}>
                        {st.runtimeState}
                      </span>
                    </div>

                    <div className={`text-[10px] space-y-0.5 border-t pt-1.5 ${isLight ? 'border-neutral-100 text-neutral-500' : 'border-neutral-800/40 text-neutral-500'}`}>
                      <div className="flex justify-between">
                        <span>Theme:</span>
                        <span className={`font-bold ${isSelected ? 'text-white' : isLight ? 'text-neutral-800' : 'text-neutral-300'}`}>{st.theme}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Active Loops:</span>
                        <span className={isSelected ? 'text-neutral-200' : isLight ? 'text-neutral-700' : 'text-neutral-300'}>{st.activeWorkflows.length} workflows</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 46. Rollback Controls panel inside Sidebar card */}
          <div className="p-4 bg-[#111214] border border-neutral-800 rounded space-y-3.5">
            <div className="border-b border-neutral-800 pb-1.5 flex items-center space-x-1.5">
              <Undo2 className="h-4 w-4 text-red-400 shrink-0" />
              <h3 className="text-[10px] uppercase tracking-widest font-bold text-red-400">Ledger Rollback Actions</h3>
            </div>
            <p className="text-[10px] text-neutral-400 leading-normal">
              Directly reverse malicious or unoptimized autonomous system mutations back to Snapshot benchmarks.
            </p>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              {[
                { title: 'Theme Reversal', key: 'theme', desc: 'Rollback colors & CSS' },
                { title: 'Price Adjust', key: 'price', desc: 'Revert bulk price shifts' },
                { title: 'Inventory Units', key: 'inventory', desc: 'Reset duplicate stock' },
                { title: 'Campaign Purge', key: 'campaign', desc: 'Deactivate bad coupons' }
              ].map((rb) => (
                <button
                  key={rb.key}
                  onClick={() => executeDirectRollback(rb.key as any)}
                  className="p-2 bg-black/40 border border-neutral-850 hover:border-[#7CFFF6] hover:text-[#7CFFF6] rounded text-[#8B93A1] text-left transition duration-150 active:scale-95"
                >
                  <span className="font-bold block text-[10px] whitespace-nowrap">{rb.title}</span>
                  <span className="text-[8px] text-neutral-500 block leading-tight mt-0.5">{rb.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Console Workspace Tabs (Right 2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Store Workspace Summary block */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
              <div>
                <span className="text-[8px] text-neutral-500 uppercase tracking-widest font-bold">COOPERATIVE WORKSPACE</span>
                <h3 className="text-xs font-black text-[#F5F7FA] mt-0.5 uppercase tracking-wide">
                  {currentStore.name} ({currentStore.id}) Settings Cluster
                </h3>
              </div>
              <span className="text-[#8B93A1] text-[10px] flex items-center gap-1">
                <Globe className="h-3.5 w-3.5 text-[#7CFFF6] shrink-0" /> Verified Isolated Boundary
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 text-[10px] text-neutral-400">
              <div className="p-3 bg-black/30 rounded border border-neutral-850">
                <span className="text-neutral-500 block">ENROLLED ROBOTS</span>
                <span className="text-white block mt-1 font-bold">{currentStore.agents.join(', ')}</span>
              </div>
              <div className="p-3 bg-black/30 rounded border border-neutral-850">
                <span className="text-neutral-500 block">SECURITY ENFORCEMENTS</span>
                <span className="text-amber-400 block mt-1 font-bold">{currentStore.limits}</span>
              </div>
              <div className="p-3 bg-black/30 rounded border border-neutral-850">
                <span className="text-neutral-500 block">ACTIVE STAGE ENTIRETY</span>
                <span className="text-[#7CFFF6] block mt-1 font-bold">SHA-256 Partition Verified</span>
              </div>
            </div>
          </div>

          {/* 42. Visual Workflow Engine Simulation Panel */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
              <div className="flex items-center space-x-1.5">
                <GitFork className="h-4.5 w-4.5 text-[#7CFFF6] shrink-0" />
                <h3 className="text-[10px] uppercase tracking-widest font-black">Autonomous Workflow Engine</h3>
              </div>

              <div className="flex items-center space-x-2">
                {engineState !== 'idle' && engineState !== 'completed' && engineState !== 'failed' && (
                  <span className="text-[#7CFFF6] text-[9px] animate-pulse">● WORKFLOW LOOPING</span>
                )}
                <button
                  onClick={runWorkflowEngineMockObj}
                  disabled={engineState === 'running' || engineState === 'counting_down' || engineState === 'waiting_approval'}
                  className="px-3 py-1 bg-[#7CFFF6] text-black font-extrabold uppercase rounded text-[10px] transition active:scale-95 disabled:opacity-50 flex items-center gap-1"
                >
                  <Play className="h-3.5 w-3.5 shrink-0" /> Run Active Loop
                </button>
              </div>
            </div>

            {/* Steps Sequence Interactive Flow (Visual Builder Output Display) */}
            <div className="grid border border-neutral-850 rounded bg-black/20 overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-neutral-850 sm:grid-cols-6 text-center text-[10px]">
              {workflowSteps.map((step, idx) => {
                const isActive = activeStepIndex === idx;
                let stepColor = 'bg-neutral-900/40 border-neutral-850 text-neutral-500';
                if (isActive) {
                  stepColor = 'bg-[#7CFFF6]/10 border-[#7CFFF6] text-[#7CFFF6] animate-pulse';
                  if (engineState === 'waiting_approval') stepColor = 'bg-red-500/10 border-red-500 text-red-500';
                  if (engineState === 'counting_down') stepColor = 'bg-amber-500/10 border-amber-500 text-amber-500';
                } else if (idx < activeStepIndex || (engineState === 'completed' && activeStepIndex === -1)) {
                  stepColor = 'bg-emerald-500/5 text-emerald-400 border-emerald-500/40';
                }

                return (
                  <div key={step.id} className={`p-3 space-y-1 transition relative ${stepColor}`}>
                    <div className="flex justify-between items-center px-1">
                      <span className="text-[8px] opacity-60 font-serif font-bold">#{idx + 1}</span>
                      <span className="text-[8px] bg-black/40 px-1 border border-neutral-850 rounded">{step.type}</span>
                    </div>
                    <span className="block font-bold truncate tracking-wide text-[10px]">{step.title}</span>
                    <span className="block text-[8px] opacity-60 truncate leading-relaxed select-text">{step.payload}</span>
                    
                    {/* Visual Connector pointer */}
                    <div className="hidden sm:block absolute -right-1.5 top-1/2 -translate-y-1/2 z-10">
                      <ChevronRight className="h-3.5 w-3.5 text-neutral-700 font-black shrink-0" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Live Control Overlays inside Workflow */}
            {engineState === 'waiting_approval' && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 text-start rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-bounce">
                <div>
                  <h4 className="font-extrabold text-[#F5F7FA] flex items-center gap-1.5 uppercase text-[11px]">
                    <AlertTriangle className="h-4 w-4 text-red-500" /> Administrative Override Key Needed
                  </h4>
                  <p className="text-[10px] text-neutral-400 mt-1">High price inventory fluctuation requires authorized Super Admin sign-off.</p>
                </div>
                <button
                  onClick={handleApproveWorkflowStep}
                  className="px-3 py-1.5 bg-red-500 hover:bg-red-400 text-white font-extrabold rounded text-[9px] uppercase tracking-wider transition active:scale-95 shrink-0"
                >
                  Authorize Execution Bypass
                </button>
              </div>
            )}

            {engineState === 'counting_down' && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 text-start rounded flex items-center justify-between animate-pulse">
                <div className="flex items-center space-x-2.5">
                  <Clock className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                  <div>
                    <span className="font-bold text-[#F5F7FA] block">TIMED BUFFER COUNTDOWN</span>
                    <span className="text-[9px] text-neutral-400 block mt-0.5">Letting downstream inventory database lock sync...</span>
                  </div>
                </div>
                <span className="text-xl font-black text-amber-500 font-mono tracking-widest">{waitTimer}S</span>
              </div>
            )}

            {/* Workflow Logging terminal outputs block */}
            <div className="bg-[#0b0b0c] p-3 rounded border border-neutral-850">
              <span className="text-[8px] text-neutral-500 uppercase font-black block tracking-widest mb-1.5">Runtime workflow process terminal logs</span>
              <div className="h-28 overflow-y-auto space-y-1 text-[10px] font-mono pr-1 select-text">
                {engineLog.length === 0 ? (
                  <span className="text-neutral-600 italic">No workflow enqueued. Running custom builds logs print output here...</span>
                ) : (
                  engineLog.map((logLine, idx) => (
                    <div key={idx} className="flex space-x-2 leading-relaxed text-gray-400">
                      <span className="text-neutral-600 font-bold shrink-0">&gt;</span>
                      <span>{logLine}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* AI Workflow Builder Drawer & Config Section */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="border-b border-neutral-800 pb-2.5 flex justify-between items-center">
              <div className="flex items-center space-x-1.5">
                <Sliders className="h-4.5 w-4.5 text-[#7CFFF6] shrink-0" />
                <h3 className="text-[10px] uppercase tracking-widest font-black">AI Drag & Build Loops Workspace</h3>
              </div>
              <span className="text-[9px] text-neutral-400">Total Loop Nodes: {workflowSteps.length}</span>
            </div>

            <p className="text-[10px] text-neutral-400 leading-relaxed">
              Drag-and-drop or customize sequential nodes to modify the store autopilots instantly. Modifications save to the core DB proxy.
            </p>

            <div className="grid gap-4 md:grid-cols-3">
              {/* Builder Form Config (Left Column) */}
              <div className="bg-black/20 p-3 rounded border border-neutral-850 space-y-2 flex flex-col justify-between">
                <span className="text-[8px] text-neutral-500 uppercase tracking-widest block font-bold">APPEND LOGICAL NODE</span>
                
                <div className="space-y-2">
                  <div>
                    <label className="text-[8px] text-neutral-400 block mb-0.5">Node Type</label>
                    <select
                      value={newStepType}
                      onChange={(e) => setNewStepType(e.target.value as any)}
                      className="w-full bg-[#0B0B0C] border border-neutral-850 rounded px-2 py-1 text-[10px] text-[#7CFFF6]"
                    >
                      <option value="IF">IF (Conditional)</option>
                      <option value="THEN">THEN (Execute Tool)</option>
                      <option value="APPROVAL">APPROVAL (Human oversight)</option>
                      <option value="WAIT">WAIT (Countdown Timer)</option>
                      <option value="RETRY">RETRY (Fault Tolerant)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[8px] text-neutral-400 block mb-0.5">Title Label</label>
                    <input
                      type="text"
                      placeholder="e.g. Check Fraud Metrics"
                      value={newStepTitle}
                      onChange={(e) => setNewStepTitle(e.target.value)}
                      className="w-full bg-[#0B0B0C] border border-neutral-850 rounded px-2 py-1 text-[10px] text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[8px] text-neutral-400 block mb-0.5">Payload arguments</label>
                    <input
                      type="text"
                      placeholder="e.g. target_weight: 0.95"
                      value={newStepPayload}
                      onChange={(e) => setNewStepPayload(e.target.value)}
                      className="w-full bg-[#0B0B0C] border border-neutral-850 rounded px-2 py-1 text-[10px] text-white focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddStepToBuilderFlag}
                  className="w-full py-1 bg-neutral-900 border border-neutral-800 hover:border-[#7CFFF6] hover:text-[#7CFFF6] transition rounded text-[10px] font-bold uppercase tracking-wide flex items-center justify-center gap-1 mt-2.5 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> Append Step
                </button>
              </div>

              {/* Sequential Interactive List (Right 2 cols) */}
              <div className="col-span-2 bg-black/20 p-3.5 rounded border border-neutral-850 space-y-2 h-64 overflow-y-auto">
                <span className="text-[8px] text-neutral-500 uppercase tracking-widest block font-bold mb-1.5">REARRANGE STEPS & DEPLOY</span>

                <div className="space-y-1.5">
                  {workflowSteps.map((s, idx) => (
                    <div 
                      key={s.id} 
                      className="flex items-center justify-between p-2 bg-neutral-950/40 border border-neutral-850 hover:border-neutral-800 rounded group transition duration-100"
                    >
                      <div className="flex items-center space-x-2 w-10/12">
                        <span className="text-[9px] text-neutral-600 font-bold">{idx + 1}.</span>
                        <span className="px-1.5 py-0.2 bg-neutral-900 border border-neutral-800 rounded text-[8px] text-amber-500 uppercase tracking-wider">{s.type}</span>
                        <div className="truncate">
                          <strong className="text-neutral-300 font-mono text-[10px] block leading-normal">{s.title}</strong>
                          <span className="text-neutral-500 text-[8px] block truncate leading-normal">{s.payload}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => moveStepUp(idx)}
                          disabled={idx === 0}
                          className="p-1 hover:text-[#7CFFF6] transition disabled:opacity-20 text-[9px] tracking-tight bg-black/30 border border-neutral-800 rounded"
                          title="Move Node"
                        >
                          UP
                        </button>
                        <button
                          onClick={() => deleteStepFromBuilder(s.id)}
                          className="p-1 text-red-400 hover:text-red-500 transition text-[9px]"
                          title="Purge Node"
                        >
                          <Trash2 className="h-3 w-3 shrink-0" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 44. Agent Scheduler Panel & Rules lists */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="border-b border-neutral-800 pb-2 flex justify-between items-center">
              <div className="flex items-center space-x-1.5">
                <Clock className="h-4.5 w-4.5 text-amber-300 shrink-0" />
                <h3 className="text-[10px] uppercase tracking-widest font-black">AI Agent Cron & Scheduler Tasks</h3>
              </div>
            </div>

            <form onSubmit={handleAddSchedulerRule} className="grid gap-3 sm:grid-cols-4 bg-black/20 p-3 rounded border border-neutral-850 items-end">
              <div>
                <label className="text-[8px] text-neutral-500 tracking-wide block mb-1">TASK NAME</label>
                <input
                  type="text"
                  placeholder="e.g. Sync Shopify"
                  value={schedTaskName}
                  onChange={(e) => setSchedTaskName(e.target.value)}
                  className="w-full bg-[#0B0B0C] border border-neutral-850 px-2 py-1 rounded text-[10px] text-white focus:outline-none placeholder-neutral-700"
                />
              </div>

              <div>
                <label className="text-[8px] text-neutral-500 tracking-wide block mb-1">TRIGGER MODE</label>
                <select
                  value={selectedSchedTrigger}
                  onChange={(e) => setSelectedSchedTrigger(e.target.value)}
                  className="w-full bg-[#0B0B0C] border border-neutral-850 px-2 py-1 rounded text-[10px] text-white focus:outline-none"
                >
                  <option value="cron">Cron rule pattern</option>
                  <option value="daily">Daily recurrence</option>
                  <option value="weekly">Weekly recurrence</option>
                  <option value="event trigger">Web event stream</option>
                </select>
              </div>

              <div>
                <label className="text-[8px] text-neutral-500 tracking-wide block mb-1">CRON EXPRESSION / TIME</label>
                <input
                  type="text"
                  value={schedValue}
                  onChange={(e) => setSchedValue(e.target.value)}
                  className="w-full bg-[#0B0B0C] border border-neutral-850 px-2 py-1 rounded text-[10px] text-white focus:outline-none font-mono"
                />
              </div>

              <button
                type="submit"
                className="py-1 bg-[#7CFFF6]/10 hover:bg-[#7CFFF6] hover:text-black border border-[#7CFFF6]/30 hover:border-[#7CFFF6] transition rounded text-[10px] font-black uppercase tracking-wider cursor-pointer"
              >
                Schedule Task
              </button>
            </form>

            <div className="grid gap-3 sm:grid-cols-2 text-[10px]">
              {schedulerRules.map((r) => (
                <div key={r.id} className="p-3 bg-neutral-900/60 rounded border border-neutral-850 flex items-center justify-between">
                  <div>
                    <span className="text-[8px] uppercase tracking-widest font-black text-amber-400 font-sans block leading-normal">{r.trigger}: {r.value}</span>
                    <strong className="text-white block mt-0.5 leading-normal">{r.task}</strong>
                    <span className="text-neutral-500 text-[9px] block leading-normal">Executor: {r.agent}</span>
                  </div>
                  <span className="px-1.5 py-0.5 bg-[#7CFFF6]/10 border border-[#7CFFF6]/25 rounded text-[#7CFFF6] font-bold text-[8px] uppercase">
                    ACTIVE MAPPED
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 45. Runtime Sandbox Isolated List */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="border-b border-neutral-800 pb-2">
              <h3 className="text-[10px] uppercase tracking-widest font-black text-red-400 flex items-center gap-1.5">
                <AlertTriangle className="h-4.5 w-4.5 text-red-500 shrink-0" />
                Live Runtime Sandbox Enclosure
              </h3>
            </div>

            <p className="text-[10px] text-neutral-400 leading-relaxed">
              Every dangerous decision (refunds &gt; threshold, bulk deletes, price increases &gt; 50%) is automatically caught and enqueued inside the Sandbox layer. Executions do not touch production store systems until audit signoff.
            </p>

            <div className="space-y-2.5">
              {sandboxQueue.length === 0 ? (
                <div className="p-4 rounded border border-[#7CFFF6]/20 bg-[#7CFFF6]/5 text-center text-[#7CFFF6] font-bold">
                  ✓ SANDBOX IS CURRENTLY COMPLETELY CLEAR. NO ISOLATED THREATS.
                </div>
              ) : (
                sandboxQueue.map((qi) => (
                  <div key={qi.id} className="p-3.5 bg-black/30 rounded border border-neutral-850 flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500 text-[8px] tracking-wider border border-red-500/30 px-1 bg-red-500/5 uppercase font-bold text-[7px]">ISOLATED IN SANDBOX</span>
                        <span className="font-bold text-white text-[10px]">{qi.agent} ➔ {qi.tool}()</span>
                      </div>
                      <p className="text-neutral-300 text-[10px] mt-1 italic">"Parameter payload: {qi.details}"</p>
                      <span className="text-[8px] text-neutral-500 block">Trigger timestamp: {qi.timestamp} | Safety Level: Critical Block</span>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleApproveSandboxAction(qi.id)}
                        className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 rounded text-[9px] font-bold transition active:scale-95"
                      >
                        AUDIT & EXECUTE
                      </button>
                      <button
                        onClick={() => setSandboxQueue(prev => prev.filter(item => item.id !== qi.id))}
                        className="px-2 py-1 bg-red-500/10 hover:bg-red-550 text-red-400 hover:text-white border border-red-500/20 rounded text-[9px] font-bold transition font-mono"
                      >
                        PURGE
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 47. Snapshot Store State Registry Ledger */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="border-b border-neutral-800 pb-2.5 flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Camera className="h-4.5 w-4.5 text-[#7CFFF6] shrink-0" />
                <h3 className="text-[10px] uppercase tracking-widest font-black">Memory Snapshot Registry</h3>
              </div>
              <button
                onClick={handleCreateSnapshot}
                className="px-3 py-1 bg-[#7CFFF6]/10 hover:bg-[#7CFFF6] hover:text-black border border-[#7CFFF6]/40 text-[#7CFFF6] font-extrabold uppercase rounded text-[10px] transition active:scale-95"
              >
                Trigger Store Snapshot
              </button>
            </div>

            <p className="text-[10px] text-neutral-400 leading-normal">
              Snapshots capture the state representation of database parameters, configurations, active workflows, and API weights in memory. Restoring reverts any dynamic AI adjustments.
            </p>

            <div className="rounded border border-neutral-850 overflow-hidden divide-y divide-neutral-850">
              {snapshots.map((snap) => (
                <div key={snap.id} className="p-3 bg-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px]">
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-[#7CFFF6] font-bold">{snap.id}</span>
                      <span className="text-neutral-500 font-sans">|</span>
                      <span className="text-white block font-sans">{snap.timestamp}</span>
                    </div>
                    <span className="block font-mono text-[8px] text-neutral-500 select-all truncate max-w-sm">SHA-256 Hash: {snap.hash}</span>
                    <span className="block text-[9px] text-neutral-400">Captured changes: {snap.changes}</span>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0">
                    <span className="text-neutral-500">{snap.size}</span>
                    <button
                      onClick={() => handleRestoreSnapshot(snap.id)}
                      className="px-2 py-1 bg-neutral-900 hover:bg-[#7CFFF6]/20 border border-neutral-800 hover:border-[#7CFFF6] text-[#7CFFF6] font-bold rounded text-[9px] uppercase tracking-wide transition active:scale-95 cursor-pointer"
                    >
                      Restore Snapshot
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 59. Interactive Third Party Plugin System Panel */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="border-b border-neutral-800 pb-2.5 flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Layers className="h-4.5 w-4.5 text-[#7CFFF6] shrink-0" />
                <h3 className="text-[10px] uppercase tracking-widest font-black">AI Operator Plugin Marketplace</h3>
              </div>
              <span className="text-[9px] text-[#7CFFF6]">ACTIVE PLUGINS: {plugins.filter(p => p.enabled).length}</span>
            </div>

            <p className="text-[10px] text-neutral-400 leading-normal">
              Expand your sovereign ecosystem operations. Third-party packages register custom tool routes securely within our API gateway bounds.
            </p>

            <div className="grid gap-3.5 md:grid-cols-2">
              {plugins.map((plg) => {
                const isActive = plg.status === 'installed' && plg.enabled;

                return (
                  <div key={plg.id} className="p-3.5 bg-black/20 rounded border border-neutral-850 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex justify-between items-start">
                        <strong className="text-xs text-white block truncate leading-normal">{plg.name}</strong>
                        <span className="text-[8px] text-neutral-500 shrink-0 font-sans">By {plg.author}</span>
                      </div>
                      <span className="block text-[8px] text-neutral-500 mt-1 uppercase tracking-wider">Scopes: {plg.permissions}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-neutral-850/60 mt-1 text-[9px]">
                      {plg.status === 'available' ? (
                        <button
                          onClick={() => handleInstallPlugin(plg.id)}
                          className="px-2 py-0.5 border border-neutral-700 hover:border-[#7CFFF6] text-neutral-400 hover:text-[#7CFFF6] rounded text-[8px] uppercase tracking-wide cursor-pointer"
                        >
                          Install Plugin
                        </button>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handlePluginToggle(plg.id)}
                            className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                              plg.enabled ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-neutral-800 text-neutral-500 border border-neutral-700'
                            }`}
                          >
                            {plg.enabled ? 'ENABLED' : 'DISABLED'}
                          </button>
                        </div>
                      )}
                      
                      <span className={`text-[8px] font-bold tracking-wider uppercase ${
                        isActive ? 'text-[#7CFFF6]' : 'text-neutral-600'
                      }`}>
                        {isActive ? 'GATEWAY MOUNTED' : 'UNMOUNTED'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 60. Third Party Developer Custom tool Runtime SDK Playground */}
          <div className="p-5 bg-[#111214] border border-neutral-800 rounded space-y-4">
            <div className="border-b border-neutral-800 pb-2 flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Code className="h-4.5 w-4.5 text-[#7CFFF6] shrink-0" />
                <h3 className="text-[10px] uppercase tracking-widest font-black">Third-Party Developer SDK Code Playbox</h3>
              </div>
              <span className="text-[#7CFFF6] text-[9px]">COMPLIANT: VERIFIED</span>
            </div>

            <p className="text-[10px] text-neutral-400 leading-relaxed">
              Developers can write custom tools, agents, and hooks using the runtime SDK. Edit the code and click deploy to trigger registration hooks into our active BullMQ/Gateway router memory:
            </p>

            <div className="relative rounded overflow-hidden border border-neutral-850 font-mono">
              <div className="bg-[#0B0B0C] px-4 py-1.5 border-b border-neutral-850 text-neutral-500 text-[9px] flex justify-between items-center">
                <span>custom_sdk_plugin.ts</span>
                <span className="text-[#7CFFF6] font-bold">TYPECHECK: PERFECT</span>
              </div>
              <textarea
                value={sdkCode}
                onChange={(e) => setSdkCode(e.target.value)}
                rows={14}
                className="w-full bg-[#0B0B0C]/40 text-[#F5F7FA] p-4 text-[11px] focus:outline-none focus:bg-[#0B0B0C] transition duration-150 resize-y inline-block"
              />
            </div>

            <div className="flex justify-between items-center bg-black/20 p-3 rounded border border-neutral-850">
              <span className="text-neutral-500 text-[10px]">Deploying registers the tool directly to the global event ledger context.</span>
              <button
                type="button"
                onClick={() => {
                  setRollbackConfirmation(`SUCCESS: Custom tool "sync_tiktok_ads" successfully registered via Live SDK. Enqueued event to Redis client.`);
                  setEngineLog(prev => [...prev, `[SDK CLIENT] Registered custom tool sync_tiktok_ads successfully.`]);
                  setTimeout(() => setRollbackConfirmation(null), 5000);
                }}
                className="px-3.5 py-1.5 bg-[#7CFFF6] text-black font-extrabold rounded text-[9px] uppercase tracking-widest transition active:scale-95 cursor-pointer"
              >
                Register Tool via SDK
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
