import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Cpu, 
  Users, 
  Heart, 
  Percent, 
  ShieldAlert, 
  Activity, 
  AlertTriangle, 
  Zap, 
  CheckCircle,
  Clock,
  Settings,
  Sliders,
  Sparkles,
  RefreshCw,
  Gauge
} from 'lucide-react';

interface MerchantHealth {
  id: string;
  name: string;
  sales: number;      // in Thousands
  errors: number;     // error count
  uptime: number;     // in percentage e.g. 99.9
  tickets: number;    // open support tickers
  tokensUsed: number; // In millions
}

interface AnalyticsViewProps {
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  currentTheme = 'ceramic_white'
}) => {
  // 51. AI Analytics data
  const aiSuccessRate = 98.6;
  const conversionRateLift = 24.2;

  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const textMutedStyle = isLight ? 'text-slate-500' : isSage ? 'text-[#A2AEA7]' : 'text-[#8B93A1]';
  const textPrimaryStyle = isLight ? 'text-slate-900 font-bold' : isSage ? 'text-[#ECF0EC]' : 'text-[#F5F7FA]';
  
  const containerStyle = isLight 
    ? 'bg-white border-slate-200 text-slate-900 rounded-lg shadow-xs' 
    : isSage
    ? 'bg-[#181D1A] border-[#2B3530] text-[#ECF0EC]' 
    : 'bg-[#111214] border-neutral-850 text-[#F5F7FA]';

  const headingBorder = isLight ? 'border-slate-200' : isSage ? 'border-[#2B3530]' : 'border-[#1a1b1e]';
  const innerBgStyle = isLight ? 'bg-slate-50 border-slate-200' : isSage ? 'bg-[#121614] border-[#2B3530]' : 'bg-[#0B0B0C] border-neutral-850';

  const topActions = [
    { name: 'send_email', count: 420, percent: 42, color: 'bg-emerald-500' },
    { name: 'create_product', count: 220, percent: 22, color: 'bg-[#7CFFF6]' },
    { name: 'change_theme', count: 180, percent: 18, color: 'bg-indigo-500' },
    { name: 'refund_order', count: 100, percent: 10, color: 'bg-amber-500' },
    { name: 'create_campaign', count: 80, percent: 8, color: 'bg-pink-500' }
  ];

  const agentEfficiencies = [
    { agent: 'Support Agent', metric: 'Avg Resolution Speed', value: '42s', score: 98 },
    { agent: 'Product Agent', metric: 'Catalog Tag Accuracy', value: '99.2%', score: 99 },
    { agent: 'Marketing Agent', metric: 'CTR Conversion Lift', value: '+14.5%', score: 92 },
    { agent: 'Theme Agent', metric: 'Contrast Compliant Build Rate', value: '100%', score: 100 },
    { agent: 'Finance Agent', metric: 'Audit Verification Rate', value: '98.8%', score: 96 }
  ];

  // 52. Merchant Health Score Simulator state and formula parameters
  const [merchants, setMerchants] = useState<MerchantHealth[]>([
    { id: 'MRCH-901', name: 'Apex Horizon Flagship', sales: 124, errors: 2, uptime: 99.98, tickets: 1, tokensUsed: 1.8 },
    { id: 'MRCH-902', name: 'Stellar Minimalists London', sales: 64, errors: 4, uptime: 99.85, tickets: 3, tokensUsed: 1.1 },
    { id: 'MRCH-903', name: 'Obsidian Custom Apparel', sales: 18, errors: 12, uptime: 98.12, tickets: 8, tokensUsed: 0.4 },
    { id: 'MRCH-904', name: 'Future Core Wearables', sales: 94, errors: 1, uptime: 99.91, tickets: 2, tokensUsed: 2.1 },
    { id: 'MRCH-905', name: 'Nova Apparel Helsinki', sales: 8, errors: 25, uptime: 92.50, tickets: 18, tokensUsed: 0.08 }
  ]);

  const [selectedMerchantId, setSelectedMerchantId] = useState<string>('MRCH-901');
  const activeMerchant = merchants.find(m => m.id === selectedMerchantId) || merchants[0];

  // Custom simulation inputs for the selected merchant
  const [simSales, setSimSales] = useState<number>(activeMerchant.sales);
  const [simErrors, setSimErrors] = useState<number>(activeMerchant.errors);
  const [simUptime, setSimUptime] = useState<number>(activeMerchant.uptime);
  const [simTickets, setSimTickets] = useState<number>(activeMerchant.tickets);

  // Synchronize simulation sliders back when merchant selection changes
  const handleSelectMerchant = (id: string) => {
    setSelectedMerchantId(id);
    const found = merchants.find(m => m.id === id);
    if (found) {
      setSimSales(found.sales);
      setSimErrors(found.errors);
      setSimUptime(found.uptime);
      setSimTickets(found.tickets);
    }
  };

  // 52. Mathematical Formula to compute Merchant Health Score:
  // Base is uptime (weight 30), sales factor (logarithmic, weight 40), error cost (minus 1.5 per error, weight 15), tickets (minus 1 per ticket, weight 15)
  // Health = Max(0, Min(100, (Uptime - 90) * 10 - Errors * 2.5 - Tickets * 1.5 + (SalesFactor * 1.2)))
  const calculateScore = (salesVal: number, errorsVal: number, uptimeVal: number, ticketsVal: number) => {
    const uptimeFactor = (uptimeVal - 85) * (30 / 15); // scaled uptime relative to base 85
    const salesFactor = Math.min(40, (salesVal / 100) * 20 + 20); // up to 40 weight
    const errorDeduction = errorsVal * 2.5;
    const ticketDeduction = ticketsVal * 1.5;

    let computed = (uptimeFactor + salesFactor) - errorDeduction - ticketDeduction;
    computed = Math.max(0, Math.min(100, Math.round(computed)));
    return computed;
  };

  const calculatedHealth = calculateScore(simSales, simErrors, simUptime, simTickets);

  // Determine healthy color categorization
  let healthLabel = 'Excellent';
  let healthColorClass = 'text-green-400 border-green-500/20 bg-green-500/5';
  let textShadowGlow = '0 0 15px rgba(74, 222, 128, 0.25)';
  if (calculatedHealth < 90 && calculatedHealth >= 75) {
    healthLabel = 'Good';
    healthColorClass = 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
    textShadowGlow = '0 0 15px rgba(52, 211, 153, 0.15)';
  } else if (calculatedHealth < 75 && calculatedHealth >= 60) {
    healthLabel = 'Fair / Throttled';
    healthColorClass = 'text-amber-400 border-amber-500/20 bg-amber-500/5';
    textShadowGlow = '0 0 15px rgba(251, 191, 36, 0.15)';
  } else if (calculatedHealth < 60 && calculatedHealth >= 35) {
    healthLabel = 'Poor / Sandbox Mode';
    healthColorClass = 'text-orange-400 border-orange-500/20 bg-orange-500/5';
    textShadowGlow = '0 0 15px rgba(249, 115, 22, 0.15)';
  } else if (calculatedHealth < 35) {
    healthLabel = 'Critical / Suspended';
    healthColorClass = 'text-red-400 border-red-500/20 bg-red-400/5';
    textShadowGlow = '0 0 15px rgba(248, 113, 113, 0.2)';
  }

  // Update merchant database state with the simulated sliders values
  const handlePersistSimVariables = () => {
    setMerchants(prev => prev.map(m => m.id === selectedMerchantId ? {
      ...m,
      sales: simSales,
      errors: simErrors,
      uptime: simUptime,
      tickets: simTickets
    } : m));
  };

  return (
    <div className={`space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs ${isLight ? 'text-slate-900' : 'text-[#D9DBDB]'}`}>
      
      {/* Title */}
      <div className={`border-b pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${headingBorder}`}>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <BarChart3 className="h-4.5 w-4.5 text-[#7CFFF6]" />
            AI Analytics & Merchant Health Dashboard
          </h2>
          <p className={`text-[10px] mt-0.5 ${textMutedStyle}`}>
            Audit top executing agent tool calls, verify continuous conversion lifts, and calculate tenant health parameters live using the telemetry engine.
          </p>
        </div>

        {/* Dynamic Global KPI Badge */}
        <div className={`border px-3 py-1.5 rounded flex items-center gap-4 shrink-0 text-[10px] ${
          isLight ? 'bg-white border-slate-200' : isSage ? 'bg-[#181D1A] border-[#2B3530]' : 'bg-neutral-900 border-neutral-800'
        }`}>
          <div>
            <span className={`text-[8px] font-bold block ${textMutedStyle}`}>AI SUCCESS RATE</span>
            <div className={`text-sm font-black ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>{aiSuccessRate}%</div>
          </div>
          <div>
            <span className={`text-[8px] font-bold block ${textMutedStyle}`}>CONVERSION LIFT</span>
            <div className="text-sm font-black text-emerald-500">{conversionRateLift}%</div>
          </div>
        </div>
      </div>

      {/* Main Double Grid: AI Analytics (Left column) vs Merchant Health Simulator (Right column) */}
      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* Left Column: 51. AI Analytics representation boards */}
        <div className="space-y-6">
          
          {/* Top Actions chart list */}
          <div className={`border p-5 rounded space-y-4 ${containerStyle}`}>
            <span className={`text-[9px] font-black uppercase tracking-widest block border-b pb-2 ${headingBorder}`}>
              📊 Top AI Executions Distribution (Req 51)
            </span>
            <p className={`text-[10px] ${textMutedStyle}`}>
              Proportion breakdown representing consolidated action routes triggered by self-governing agents.
            </p>

            <div className="space-y-3 pt-2">
              {topActions.map((act) => (
                <div key={act.name} className="space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className={`font-bold font-mono ${isLight ? 'text-slate-800' : 'text-neutral-300'}`}>{act.name}()</span>
                    <span className={textMutedStyle}>{act.count} executions ({act.percent}%)</span>
                  </div>
                  <div className={`w-full h-2 rounded overflow-hidden border ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-neutral-950 border-neutral-900'}`}>
                    <div className={`h-full ${act.color} rounded`} style={{ width: `${act.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metric Lift cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`border p-4 rounded space-y-2 ${containerStyle}`}>
              <span className={`text-[8px] uppercase tracking-widest font-bold block-inline ${textMutedStyle}`}>AI REVENUE LIFT EFFECT</span>
              <div className="text-2xl font-black text-emerald-500">+24.20%</div>
              <span className={`text-[10px] block leading-normal ${textMutedStyle}`}>Lift mapped via automated checkout adjustments and price elasticity models in memory caches.</span>
            </div>

            <div className={`border p-4 rounded space-y-2 ${containerStyle}`}>
              <span className={`text-[8px] uppercase tracking-widest font-bold block-inline ${textMutedStyle}`}>AI SOLVER VERIFY LEVEL</span>
              <div className={`text-2xl font-black ${isLight ? 'text-blue-600' : 'text-[#7CFFF6] text-glow'}`}>98.6%</div>
              <span className={`text-[10px] block leading-normal ${textMutedStyle}`}>Resolution alignment: compiled matching 3,212 customer queries evaluated automatically.</span>
            </div>
          </div>

          {/* Agent performance efficiency list */}
          <div className={`border rounded p-5 space-y-3.5 ${containerStyle}`}>
            <span className={`text-[9px] font-black uppercase tracking-widest block border-b pb-2 ${headingBorder}`}>
              ⚙ Specialized Agent Efficiency Ratios
            </span>

            <div className={`divide-y space-y-2 text-[10px] ${isLight ? 'divide-slate-200' : 'divide-neutral-850'}`}>
              {agentEfficiencies.map((eff, idx) => (
                <div key={eff.agent} className="flex justify-between items-center pt-2 first:pt-0">
                  <div>
                    <strong className="block leading-normal">{eff.agent}</strong>
                    <span className={`text-[9px] block leading-normal ${textMutedStyle}`}>{eff.metric}</span>
                  </div>
                  <div className="text-right">
                    <span className={`block font-bold font-mono ${isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>{eff.value}</span>
                    <span className={`block text-[9px] font-semibold ${textMutedStyle}`}>QOS: {eff.score}/100</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: 52. Merchant Health Score Simulator */}
        <div className="space-y-6">
          
          <div className={`border p-5 rounded space-y-4 ${containerStyle}`}>
            <div className={`pb-2.5 flex justify-between items-center border-b ${headingBorder}`}>
              <span className={`text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 ${isLight ? 'text-slate-500' : 'text-[#7CFFF6]'}`}>
                <Gauge className="h-3.5 w-3.5" /> Merchant Health Score Telemetry (Req 52)
              </span>
              <span className={`text-[8px] uppercase tracking-widest font-serif font-black ${textMutedStyle}`}>FORMULA CALCULATOR</span>
            </div>

            <p className={`text-[10px] leading-normal mb-3 ${textMutedStyle}`}>
              Merchant health reflects live tenant reliability metrics inside our API gateway. Compute scores dynamically using variables corresponding to active transactions:
            </p>

            {/* Merchant Selectors list inside Health widget */}
            <div className={`p-3 rounded border space-y-2 ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#0B0B0C] border-neutral-850'}`}>
              <label className={`text-[8px] uppercase tracking-widest block font-bold ${textMutedStyle}`}>SELECT ACTIVE MERCHANT TO VIEW & ADJUST</label>
              
              <div className="grid grid-cols-5 gap-1 text-center font-bold">
                {merchants.map((m) => {
                  const isSelected = selectedMerchantId === m.id;
                  const currentComputedScore = calculateScore(m.sales, m.errors, m.uptime, m.tickets);
                  
                  let ratingColor = 'text-green-500 font-bold';
                  if (currentComputedScore < 90 && currentComputedScore >= 75) ratingColor = 'text-emerald-500 font-bold';
                  else if (currentComputedScore < 75 && currentComputedScore >= 60) ratingColor = 'text-amber-500 font-bold';
                  else if (currentComputedScore < 60 && currentComputedScore >= 35) ratingColor = 'text-orange-500 font-bold';
                  else if (currentComputedScore < 35) ratingColor = 'text-red-500 font-bold';

                  return (
                    <button
                      key={m.id}
                      onClick={() => handleSelectMerchant(m.id)}
                      className={`p-2 rounded border flex flex-col items-center justify-between transition cursor-pointer select-none h-14 ${
                        isSelected 
                          ? isLight 
                            ? 'bg-white border-blue-500 text-slate-900 shadow-sm'
                            : 'bg-neutral-900 border-[#7CFFF6] text-white' 
                          : isLight
                          ? 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          : 'bg-black/30 border-neutral-850 hover:border-neutral-750 text-neutral-400'
                      }`}
                    >
                      <span className="text-[8px] block tracking-tight uppercase leading-none truncate max-w-full">{m.name.split(' ')[0]}</span>
                      <strong className={`text-xs block mt-1 ${ratingColor}`} style={{ textShadow: isSelected && !isLight ? '0 0 8px rgba(124,255,246,0.1)' : '' }}>
                        {currentComputedScore}
                      </strong>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Live Outputs Gauges */}
            <div className={`p-5 rounded border flex flex-col items-center justify-center text-center space-y-3 ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-neutral-950 border-neutral-850'}`}>
              <span className={`text-[8px] uppercase tracking-widest block font-bold ${textMutedStyle}`}>LIVE TELEMETRY SCORE OUTPUT</span>
              
              <div className="relative flex items-center justify-center p-2 rounded">
                <div 
                  className={`text-4xl font-black font-mono transition-transform duration-300 ${healthColorClass.split(' ')[0]}`}
                  style={{ textShadow: !isLight ? textShadowGlow : '' }}
                >
                  {calculatedHealth}
                </div>
              </div>

              <div>
                <span className={`px-2 py-0.5 border text-[9px] font-extrabold uppercase rounded ${healthColorClass}`}>
                  {healthLabel}
                </span>
                <span className={`text-[10px] block mt-2.5 max-w-sm font-sans italic leading-relaxed ${textMutedStyle}`}>
                  Formula: Max(0, Min(100, (UptimeWeight + SalesFactor) - ErrorCost - TicketCost))
                </span>
              </div>
            </div>

            {/* Simulation Sliders parameters controls */}
            <div className={`space-y-4 pt-1 border-t ${isLight ? 'border-slate-200' : 'border-neutral-850'}`}>
              <span className={`text-[8px] uppercase font-black block tracking-widest mb-1.5 ${textMutedStyle}`}>SIMULATION SLIDERS CONTROLS</span>

              {/* Sales volumes */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span>Monthly Store Sales</span>
                  <strong className={isLight ? 'text-slate-800' : 'text-white'}>${simSales}k USD</strong>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="300" 
                  step="5" 
                  value={simSales}
                  onChange={e => setSimSales(parseInt(e.target.value))}
                  className="w-full accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
              </div>

              {/* Gateway errors */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span>Active Gateway Failures (L1 / L2)</span>
                  <strong className={`font-bold ${simErrors > 15 ? 'text-red-500' : isLight ? 'text-slate-800' : 'text-white'}`}>{simErrors} errors</strong>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40" 
                  step="1" 
                  value={simErrors}
                  onChange={e => setSimErrors(parseInt(e.target.value))}
                  className="w-full accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
              </div>

              {/* Uptime percents */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span>Server Web Availability</span>
                  <strong className={`font-bold ${simUptime < 97 ? 'text-amber-500' : isLight ? 'text-blue-600' : 'text-[#7CFFF6]'}`}>{simUptime.toFixed(2)}% uptime</strong>
                </div>
                <input 
                  type="range" 
                  min="85.0" 
                  max="100.0" 
                  step="0.05" 
                  value={simUptime}
                  onChange={e => setSimUptime(parseFloat(e.target.value))}
                  className="w-full accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
              </div>

              {/* Open tickets */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span>Pending Customer Tickets Count</span>
                  <strong className={isLight ? 'text-slate-805' : 'text-white'}>{simTickets} open tickets</strong>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="25" 
                  step="1" 
                  value={simTickets}
                  onChange={e => setSimTickets(parseInt(e.target.value))}
                  className="w-full accent-[#7CFFF6] bg-neutral-900 cursor-pointer"
                />
              </div>

              {/* Actions persist button */}
              <div className={`pt-2 flex justify-between items-center p-3 rounded border text-[10px] ${isLight ? 'bg-slate-150 border-slate-200' : 'bg-black/20 border-neutral-850'}`}>
                <span className={textMutedStyle}>Persist values into the active L1 memory cache databases?</span>
                <button
                  type="button"
                  onClick={handlePersistSimVariables}
                  className={`px-3.5 py-1.5 font-extrabold uppercase rounded text-[9px] tracking-wider transition active:scale-95 cursor-pointer ${
                    isLight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-[#7CFFF6] text-black hover:bg-[#7CFFF6]/80'
                  }`}
                >
                  Sync to Memory Cache
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
