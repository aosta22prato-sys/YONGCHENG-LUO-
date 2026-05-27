import React, { useState } from 'react';
import { 
  DollarSign, 
  ShieldAlert, 
  CreditCard, 
  Layers, 
  ArrowUpRight, 
  CheckCircle2, 
  Volume2, 
  Image as ImageIcon, 
  Cpu, 
  Brain, 
  Sliders, 
  AlertTriangle, 
  HelpCircle, 
  TrendingUp, 
  Lock, 
  Database,
  RefreshCw,
  Wallet
} from 'lucide-react';

interface BillingViewProps {
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const BillingView: React.FC<BillingViewProps> = ({
  currentTheme = 'ceramic_white'
}) => {
  // 49. AI Cost Controller state
  const [costMultipliers, setCostMultipliers] = useState({
    openai: 1.0,
    claude: 1.0,
    embedding: 1.0,
    image: 1.0,
    voice: 1.0
  });

  const [simulatedUsage, setSimulatedUsage] = useState({
    openaiTokens: 1450000,
    claudeTokens: 250000,
    embeddings: 8500000,
    images: 1420,
    voiceMinutes: 440
  });

  // Rates (Base / 1k or Unit)
  const rates = {
    openai: 0.0015,     // per 1k tokens
    claude: 0.015,      // per 1k tokens
    embedding: 0.0001,  // per 1k tokens
    image: 0.03,        // per generated asset
    voice: 0.015        // per minute (STT/TTS)
  };

  // 50. Runtime Quotas state variables
  const [quotas, setQuotas] = useState({
    executions: 345,
    maxExecutions: 1000,
    tokens: 2.15, // Millions
    maxTokens: 5.0, // Millions
    workflows: 8,
    maxWorkflows: 20,
    uploads: 15.4, // MB
    maxUploads: 100 // MB
  });

  const [budgetCap, setBudgetCap] = useState<number>(450);
  const [stopOnOverlimit, setStopOnOverlimit] = useState<boolean>(true);

  // Compute live actual real-time cost breakdown based on rates, multipliers and usage
  const openaiCost = (simulatedUsage.openaiTokens / 1000) * rates.openai * costMultipliers.openai;
  const claudeCost = (simulatedUsage.claudeTokens / 1000) * rates.claude * costMultipliers.claude;
  const embeddingCost = (simulatedUsage.embeddings / 1000) * rates.embedding * costMultipliers.embedding;
  const imageCost = simulatedUsage.images * rates.image * costMultipliers.image;
  const voiceCost = simulatedUsage.voiceMinutes * rates.voice * costMultipliers.voice;

  const totalCost = openaiCost + claudeCost + embeddingCost + imageCost + voiceCost;
  const capReached = totalCost >= budgetCap;

  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const textMutedStyle = isLight ? 'text-slate-500' : isSage ? 'text-[#A2AEA7]' : 'text-[#8B93A1]';
  const textPrimaryStyle = isLight ? 'text-slate-900 font-bold' : isSage ? 'text-[#ECF0EC]' : 'text-[#F5F7FA]';
  
  const containerStyle = isLight 
    ? 'bg-white border-slate-200 text-slate-900 rounded-lg shadow-xs' 
    : isSage
    ? 'bg-[#181D1A] border-[#2B3530]' 
    : 'bg-[#111214] border border-neutral-850';

  const headingBorder = isLight ? 'border-slate-200' : isSage ? 'border-[#2B3530]' : 'border-[#1a1b1e]';
  const innerBgStyle = isLight ? 'bg-slate-50 border-slate-200' : isSage ? 'bg-[#121614] border-[#2B3530]' : 'bg-[#0B0B0C] border-neutral-850';

  // Ledger updates simulation
  const [ledgerOperations, setLedgerOperations] = useState<any[]>([
    { id: 'BLG-101', timestamp: '12:00:00', text: 'Monthly active subscription collected: SAGE Plan for Apex Horizon (ST-01)', type: 'credit', value: 1450.00 },
    { id: 'BLG-102', timestamp: '11:45:10', text: 'Gemini 2.5 Pro fine-tuned bulk catalog generation quota fee debited', type: 'debit', value: 24.15 },
    { id: 'BLG-103', timestamp: '11:30:00', text: 'Stellar Minimalists London custom theme compilation worker run', type: 'debit', value: 6.80 },
    { id: 'BLG-104', timestamp: '09:12:00', text: 'Client balance replenishment recorded from Takashi N. (MRCH-904)', type: 'credit', value: 250.00 }
  ]);

  const handleReplenishBalance = () => {
    const freshOp = {
      id: `BLG-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      text: 'Super Admin dynamic credit mapping transaction injected via Stripe Web API',
      type: 'credit',
      value: 100.00
    };
    setLedgerOperations([freshOp, ...ledgerOperations]);
  };

  return (
    <div className={`space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs ${isLight ? 'text-slate-900' : 'text-[#D9DBDB]'}`}>
      
      {/* OS Title */}
      <div className={`border-b pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${headingBorder}`}>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <DollarSign className="h-4.5 w-4.5 text-[#7CFFF6]" />
            AI Cost Control & Gateway Quota Manager
          </h2>
          <p className="text-[10px] text-neutral-400 mt-0.5">
            Evaluate real-time model token consumption bills, configure dynamic quota caps, and verify compliant resource thresholds across the Gateway API router.
          </p>
        </div>

        {/* 49. Dynamic Live balance card widget */}
        <div className={`p-2 px-3 rounded flex items-center gap-4 shrink-0 border ${
          isLight ? 'bg-slate-50 border-slate-200' : isSage ? 'bg-[#181D1A] border-[#2B3530]' : 'bg-neutral-900 border-neutral-800'
        }`}>
          <div>
            <span className={`text-[8px] font-bold block uppercase ${textMutedStyle}`}>CURRENT BALANCE PREPAID</span>
            <div className="text-sm font-black text-emerald-500">$2,442.20</div>
          </div>
          <button
            onClick={handleReplenishBalance}
            className="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold uppercase rounded text-[9px] transition active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <Wallet className="h-3.5 w-3.5" /> Credit +$100
          </button>
        </div>
      </div>

      {/* Safety Alert Warning if budget exceeded */}
      {capReached && (
        <div className="bg-red-500/10 border border-red-500/40 text-red-500 p-4 rounded text-xs leading-normal font-bold flex items-center space-x-2.5 animate-bounce">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <div>
            <span>CRITICAL WARNING: AI budget threshold allocation [${budgetCap.toFixed(2)}] is currently EXCEEDED!</span>
            {stopOnOverlimit && (
              <span className={`block text-[10px] font-normal mt-0.5 uppercase ${isLight ? 'text-slate-600' : 'text-gray-300'}`}>"Stop on Overlimit" is ACTIVE. The gateway is rejecting further token executions.</span>
            )}
          </div>
        </div>
      )}

      {/* Main Grid: AI Cost control multipliers & Live Costs vs Runtime Quota monitoring bars */}
      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* 49. AI Cost Controller parameters */}
        <div className={`border p-5 rounded space-y-4 ${containerStyle}`}>
          <div className={`pb-2 flex justify-between items-center border-b ${headingBorder}`}>
            <span className={`text-[9px] font-black uppercase tracking-widest block flex items-center gap-1.5 ${isLight ? 'text-slate-505' : 'text-[#7CFFF6]'}`}>
              <Cpu className="h-3.5 w-3.5" /> AI Cost Controller Multipliers (Req 49)
            </span>
            <span className={`text-[10px] ${textMutedStyle}`}>Total Live Rate: ${(totalCost / 12).toFixed(4)} / hr</span>
          </div>

          <p className={`text-[10px] leading-normal mb-3 ${textMutedStyle}`}>
            Real-time hourly dynamic cost calculator. Slide to mock active pricing multipliers and check how expenditures calculate relative to the active prepaid cluster budgets.
          </p>

          <div className="space-y-4">
            
            {/* OpenAI slider */}
            <div className={`p-3 rounded border ${innerBgStyle}`}>
              <div className="flex justify-between items-center mb-1 text-[11px]">
                <div className="flex items-center space-x-1.5 font-bold">
                  <Brain className="h-3.5 w-3.5 text-blue-500" />
                  <span>OpenAI LLM Models (GPT-4o / Suite)</span>
                </div>
                <span className={`font-mono font-bold ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                  ${(rates.openai * costMultipliers.openai).toFixed(4)} / 1k tok
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <input 
                  type="range" 
                  min="0.5" 
                  max="3.0" 
                  step="0.1" 
                  value={costMultipliers.openai}
                  onChange={e => setCostMultipliers({...costMultipliers, openai: parseFloat(e.target.value)})}
                  className="flex-1 accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
                <span className={`text-[9px] shrink-0 font-bold w-12 text-right ${isLight ? 'text-slate-800' : 'text-white'}`}>Multiplier: {costMultipliers.openai.toFixed(1)}x</span>
              </div>
              <div className={`mt-1 flex justify-between text-[8px] ${textMutedStyle}`}>
                <span>Base Rate: $0.0015/1k</span>
                <span>Sum Expenditure: ${openaiCost.toFixed(2)}</span>
              </div>
            </div>

            {/* Claude slider */}
            <div className={`p-3 rounded border ${innerBgStyle}`}>
              <div className="flex justify-between items-center mb-1 text-[11px]">
                <div className="flex items-center space-x-1.5 font-bold">
                  <Brain className="h-3.5 w-3.5 text-orange-500" />
                  <span>Claude Deep Reasoning Models (3.5 Sonnet)</span>
                </div>
                <span className={`font-mono font-bold ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                  ${(rates.claude * costMultipliers.claude).toFixed(4)} / 1k tok
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <input 
                  type="range" 
                  min="0.5" 
                  max="3.0" 
                  step="0.1" 
                  value={costMultipliers.claude}
                  onChange={e => setCostMultipliers({...costMultipliers, claude: parseFloat(e.target.value)})}
                  className="flex-1 accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
                <span className={`text-[9px] shrink-0 font-bold w-12 text-right ${isLight ? 'text-slate-800' : 'text-white'}`}>Multiplier: {costMultipliers.claude.toFixed(1)}x</span>
              </div>
              <div className={`mt-1 flex justify-between text-[8px] ${textMutedStyle}`}>
                <span>Base Rate: $0.0150/1k</span>
                <span>Sum Expenditure: ${claudeCost.toFixed(2)}</span>
              </div>
            </div>

            {/* Embeddings slider */}
            <div className={`p-3 rounded border ${innerBgStyle}`}>
              <div className="flex justify-between items-center mb-1 text-[11px]">
                <div className="flex items-center space-x-1.5 font-bold">
                  <Database className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Sovereign Vectors & Embeddings API</span>
                </div>
                <span className={`font-mono font-bold ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                  ${(rates.embedding * costMultipliers.embedding).toFixed(5)} / 1k tok
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <input 
                  type="range" 
                  min="0.5" 
                  max="3.0" 
                  step="0.1" 
                  value={costMultipliers.embedding}
                  onChange={e => setCostMultipliers({...costMultipliers, embedding: parseFloat(e.target.value)})}
                  className="flex-1 accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
                <span className={`text-[9px] shrink-0 font-bold w-12 text-right ${isLight ? 'text-slate-800' : 'text-white'}`}>Multiplier: {costMultipliers.embedding.toFixed(1)}x</span>
              </div>
              <div className={`mt-1 flex justify-between text-[8px] ${textMutedStyle}`}>
                <span>Base Rate: $0.0001/1k</span>
                <span>Sum Expenditure: ${embeddingCost.toFixed(2)}</span>
              </div>
            </div>

            {/* AI Image Generation slider */}
            <div className={`p-3 rounded border ${innerBgStyle}`}>
              <div className="flex justify-between items-center mb-1 text-[11px]">
                <div className="flex items-center space-x-1.5 font-bold">
                  <ImageIcon className="h-3.5 w-3.5 text-pink-500" />
                  <span>AI Image Generation Runtime (Ad Media Assets)</span>
                </div>
                <span className={`font-mono font-bold ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                  ${(rates.image * costMultipliers.image).toFixed(3)} / image
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <input 
                  type="range" 
                  min="0.5" 
                  max="3.0" 
                  step="0.1" 
                  value={costMultipliers.image}
                  onChange={e => setCostMultipliers({...costMultipliers, image: parseFloat(e.target.value)})}
                  className="flex-1 accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
                <span className={`text-[9px] shrink-0 font-bold w-12 text-right ${isLight ? 'text-slate-800' : 'text-white'}`}>Multiplier: {costMultipliers.image.toFixed(1)}x</span>
              </div>
              <div className={`mt-1 flex justify-between text-[8px] ${textMutedStyle}`}>
                <span>Base Rate: $0.0300/asset</span>
                <span>Sum Expenditure: ${imageCost.toFixed(2)}</span>
              </div>
            </div>

            {/* AI Voice Minute Generation slider */}
            <div className={`p-3 rounded border ${innerBgStyle}`}>
              <div className="flex justify-between items-center mb-1 text-[11px]">
                <div className="flex items-center space-x-1.5 font-bold">
                  <Volume2 className="h-3.5 w-3.5 text-cyan- def text-cyan-500" />
                  <span>AI Voice Translation (STT / TTS minutes)</span>
                </div>
                <span className={`font-mono font-bold ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                  ${(rates.voice * costMultipliers.voice).toFixed(3)} / minute
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <input 
                  type="range" 
                  min="0.5" 
                  max="3.0" 
                  step="0.1" 
                  value={costMultipliers.voice}
                  onChange={e => setCostMultipliers({...costMultipliers, voice: parseFloat(e.target.value)})}
                  className="flex-1 accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
                <span className={`text-[9px] shrink-0 font-bold w-12 text-right ${isLight ? 'text-slate-800' : 'text-white'}`}>Multiplier: {costMultipliers.voice.toFixed(1)}x</span>
              </div>
              <div className={`mt-1 flex justify-between text-[8px] ${textMutedStyle}`}>
                <span>Base Rate: $0.0150/minute</span>
                <span>Sum Expenditure: ${voiceCost.toFixed(2)}</span>
              </div>
            </div>

          </div>
        </div>

        {/* 50. Runtime Quotas configuration panel */}
        <div className="space-y-6">
          
          <div className={`border p-5 rounded space-y-4 ${containerStyle}`}>
            <div className={`pb-2 flex justify-between items-center border-b ${headingBorder}`}>
              <span className={`text-[9px] font-black uppercase tracking-widest block flex items-center gap-1.5 ${isLight ? 'text-slate-500' : 'text-[#7CFFF6]'}`}>
                <Sliders className="h-3.5 w-3.5" /> Dynamic Runtime Quotas & Sizing (Req 50)
              </span>
              <span className={`text-[8px] font-bold px-1 rounded ${isLight ? 'bg-blue-100 text-blue-700' : 'bg-[#7CFFF6]/10 text-[#7CFFF6]'}`}>SECURED GATEWAY</span>
            </div>

            <p className={`text-[10px] leading-normal ${textMutedStyle}`}>
              Adjust current actual values vs absolute maximum allowed thresholds. Breaking quota maximum barriers triggers compliance warning tags instantly.
            </p>

            <div className="space-y-4">
              
              {/* Max Executions */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <strong className={isLight ? 'text-slate-850' : 'text-neutral-300'}>Max Autopilot Executions</strong>
                  <span className={`font-mono font-bold ${quotas.executions >= quotas.maxExecutions ? 'text-red-500' : isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                    {quotas.executions} / {quotas.maxExecutions} runs
                  </span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <input
                    type="range"
                    min="100"
                    max="1500"
                    step="50"
                    value={quotas.executions}
                    onChange={e => setQuotas({...quotas, executions: parseInt(e.target.value)})}
                    className="flex-1 accent-cyan-400 bg-neutral-900 cursor-pointer"
                  />
                  <input
                    type="range"
                    min="200"
                    max="2000"
                    step="50"
                    value={quotas.maxExecutions}
                    onChange={e => setQuotas({...quotas, maxExecutions: parseInt(e.target.value)})}
                    className={`w-18 text-[9px] px-1 py-0.5 rounded border cursor-pointer ${
                      isLight ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-[#0B0B0C] border-neutral-800 text-[#7CFFF6]'
                    }`}
                  />
                </div>
                <div className={`flex justify-between text-[8px] ${textMutedStyle}`}>
                  <span>Usage: {((quotas.executions / quotas.maxExecutions) * 100).toFixed(1)}%</span>
                  {quotas.executions >= quotas.maxExecutions && <span className="text-red-500 font-bold">BARRIER BREACHED</span>}
                </div>
              </div>

              {/* Max Tokens */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <strong className={isLight ? 'text-slate-850' : 'text-neutral-300'}>Max LLM Tokens Allowed</strong>
                  <span className={`font-mono font-bold ${quotas.tokens >= quotas.maxTokens ? 'text-red-550' : isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                    {quotas.tokens.toFixed(2)}M / {quotas.maxTokens.toFixed(1)}M tokens
                  </span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <input
                    type="range"
                    min="1.0"
                    max="8.0"
                    step="0.05"
                    value={quotas.tokens}
                    onChange={e => setQuotas({...quotas, tokens: parseFloat(e.target.value)})}
                    className="flex-1 accent-cyan-400 bg-neutral-900 cursor-pointer"
                  />
                  <input
                    type="range"
                    min="2.0"
                    max="10.0"
                    step="0.5"
                    value={quotas.maxTokens}
                    onChange={e => setQuotas({...quotas, maxTokens: parseFloat(e.target.value)})}
                    className={`w-18 text-[9px] px-1 py-0.5 rounded border cursor-pointer ${
                      isLight ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-[#0B0B0C] text-[#7CFFF6] border-neutral-800'
                    }`}
                  />
                </div>
                <div className={`flex justify-between text-[8px] ${textMutedStyle}`}>
                  <span>Usage: {((quotas.tokens / quotas.maxTokens) * 100).toFixed(1)}%</span>
                  {quotas.tokens >= quotas.maxTokens && <span className="text-red-500 font-bold">BARRIER BREACHED</span>}
                </div>
              </div>

              {/* Max Workflows */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <strong className={isLight ? 'text-slate-850' : 'text-neutral-300'}>Max Compiled Workflows Registry</strong>
                  <span className={`font-mono font-bold ${quotas.workflows >= quotas.maxWorkflows ? 'text-red-550' : isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                    {quotas.workflows} / {quotas.maxWorkflows} active loops
                  </span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <input
                    type="range"
                    min="2"
                    max="25"
                    step="1"
                    value={quotas.workflows}
                    onChange={e => setQuotas({...quotas, workflows: parseInt(e.target.value)})}
                    className="flex-1 accent-cyan-400 bg-neutral-900 cursor-pointer"
                  />
                  <input
                    type="range"
                    min="5"
                    max="40"
                    step="1"
                    value={quotas.maxWorkflows}
                    onChange={e => setQuotas({...quotas, maxWorkflows: parseInt(e.target.value)})}
                    className={`w-18 text-[9px] px-1 py-0.5 rounded border cursor-pointer ${
                      isLight ? 'bg-slate-50 border-slate-200 text-slate-850' : 'bg-[#0B0B0C] text-[#7CFFF6] border-neutral-800'
                    }`}
                  />
                </div>
                <div className={`flex justify-between text-[8px] ${textMutedStyle}`}>
                  <span>Usage: {((quotas.workflows / quotas.maxWorkflows) * 100).toFixed(1)}%</span>
                  {quotas.workflows >= quotas.maxWorkflows && <span className="text-red-500 font-bold">BARRIER BREACHED</span>}
                </div>
              </div>

              {/* Max Uploads */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <strong className={isLight ? 'text-slate-850' : 'text-neutral-300'}>Max Asset Upload Payload</strong>
                  <span className={`font-mono font-bold ${quotas.uploads >= quotas.maxUploads ? 'text-red-550' : isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                    {quotas.uploads.toFixed(1)}MB / {quotas.maxUploads}MB
                  </span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <input
                    type="range"
                    min="5"
                    max="150"
                    step="2.5"
                    value={quotas.uploads}
                    onChange={e => setQuotas({...quotas, uploads: parseFloat(e.target.value)})}
                    className="flex-1 accent-cyan-400 bg-neutral-900 cursor-pointer"
                  />
                  <input
                    type="range"
                    min="20"
                    max="200"
                    step="10"
                    value={quotas.maxUploads}
                    onChange={e => setQuotas({...quotas, maxUploads: parseInt(e.target.value)})}
                    className={`w-18 text-[9px] px-1 py-0.5 rounded border cursor-pointer ${
                      isLight ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-[#0B0B0C] text-[#7CFFF6] border-neutral-800'
                    }`}
                  />
                </div>
                <div className={`flex justify-between text-[8px] ${textMutedStyle}`}>
                  <span>Usage: {((quotas.uploads / quotas.maxUploads) * 100).toFixed(1)}%</span>
                  {quotas.uploads >= quotas.maxUploads && <span className="text-red-500 font-bold">BARRIER BREACHED</span>}
                </div>
              </div>

            </div>
          </div>

          {/* Budget ceiling controls */}
          <div className={`p-4 border rounded space-y-3 ${containerStyle}`}>
            <span className="text-[10px] font-bold block uppercase mb-1 flex items-center gap-1.5 ">
              <Lock className="h-3.5 w-3.5 text-red-500" /> Gateway Spending Safeguards
            </span>
            
            <div className="grid gap-3 sm:grid-cols-2 text-[10px]">
              <div>
                <label className={`text-[8px] block mb-1 ${textMutedStyle}`}>GLOBAL SPENDING BUDGET CAP</label>
                <div className="flex items-center space-x-2">
                  <span className={textMutedStyle}>$</span>
                  <input
                    type="number"
                    value={budgetCap}
                    onChange={e => setBudgetCap(parseFloat(e.target.value) || 0)}
                    className={`rounded px-2 py-1 w-24 border font-mono text-xs focus:outline-none focus:border-blue-500 ${
                      isLight ? 'bg-slate-50 border-slate-250 text-slate-800' : 'bg-black/60 text-white border-neutral-850 focus:border-[#7CFFF6]'
                    }`}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="stop_over_lim"
                  checked={stopOnOverlimit}
                  onChange={e => setStopOnOverlimit(e.target.checked)}
                  className="rounded bg-black focus:outline-none border-neutral-805 accent-blue-500 h-3.5 w-3.5"
                />
                <label htmlFor="stop_over_lim" className={`leading-snug cursor-pointer select-none ${textMutedStyle}`}>
                  <strong className={`block ${isLight ? 'text-slate-800' : 'text-white'}`}>Stop on overlimit</strong>
                  Rejects further API tokens if budget cap exceeded.
                </label>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Ledger transactions ledger */}
      <div className={`border rounded p-5 ${containerStyle}`}>
        <div className={`flex justify-between items-center border-b pb-2 mb-4 ${headingBorder}`}>
          <h4 className="text-[10px] uppercase tracking-widest font-bold">
            Realtime Gateway Billing Ledger API
          </h4>
          <span className={`text-[9px] font-sans ${textMutedStyle}`}>Automatic debits on tool and token transactions</span>
        </div>

        {/* Big Total Cost stats card */}
        <div className="grid gap-4 sm:grid-cols-3 mb-5 text-center">
          <div className={`p-3 rounded border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0B0B0C] border-neutral-850'}`}>
            <span className={`text-[9px] block ${textMutedStyle}`}>TOTAL COST ACCUMULATED</span>
            <span className={`text-lg font-black block mt-1 ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>${totalCost.toFixed(2)}</span>
          </div>
          <div className={`p-3 rounded border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0B0B0C] border-neutral-850'}`}>
            <span className={`text-[9px] block ${textMutedStyle}`}>REMAINING PREPAID SAGE CAP</span>
            <span className="text-emerald-500 text-lg font-black block mt-1">${(2442.20 - totalCost).toFixed(2)}</span>
          </div>
          <div className={`p-3 rounded border flex flex-col justify-center items-center ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0B0B0C] border-neutral-850'}`}>
            <span className={`text-[9px] block ${textMutedStyle}`}>STATUS</span>
            <span className={`text-[10px] font-black uppercase mt-1 px-1.5 border py-0.3 rounded ${
              capReached ? 'text-red-500 border-red-500/30 bg-red-500/5' : 'text-emerald-500 border-emerald-500/30 bg-emerald-500/5'
            }`}>
              {capReached ? 'CAP TRIGGERED' : 'COMPLIANT RUNTIME'}
            </span>
          </div>
        </div>

        <div className="space-y-1.5 font-mono text-[11px]">
          {ledgerOperations.map((op, idx) => (
            <div key={op.id || idx} className={`p-2.5 rounded border flex justify-between items-center select-text ${
              isLight ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-neutral-950/40 border-neutral-900 text-[#8B93A1]'
            }`}>
              <span className="leading-relaxed">
                <span className={`block sm:inline mr-2 ${textMutedStyle}`}>[{op.timestamp}]</span>
                <span className={isLight ? 'text-slate-800 font-bold' : 'text-neutral-300'}>{op.text}</span>
              </span>
              <span className={`font-bold ml-4 whitespace-nowrap ${op.type === 'credit' ? 'text-emerald-500' : isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>
                {op.type === 'credit' ? '+' : '-'}${op.value.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
