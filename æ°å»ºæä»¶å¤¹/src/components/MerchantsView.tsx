import React, { useState } from 'react';
import { Users, Search, Plus, Ban, CheckCircle, Edit3, ShieldAlert, Globe, ArrowUpRight, Shield, Sparkles } from 'lucide-react';
import { MerchantStore } from '../types';

interface MerchantsViewProps {
  merchants: MerchantStore[];
  onMerchantsChange?: (updated: MerchantStore[]) => void;
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const MerchantsView: React.FC<MerchantsViewProps> = ({
  merchants,
  onMerchantsChange,
  currentTheme = 'ceramic_white'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingMerchantId, setEditingMerchantId] = useState<string | null>(null);
  const [tempLimitValue, setTempLimitValue] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);

  // New Merchant form state
  const [newName, setNewName] = useState('');
  const [newPlan, setNewPlan] = useState<'Starter' | 'Pro' | 'Enterprise'>('Pro');
  const [newLimit, setNewLimit] = useState('2.0M tokens');

  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const textMutedStyle = isLight ? 'text-slate-500' : isSage ? 'text-[#A2AEA7]' : 'text-[#8B93A1]';
  const textPrimaryStyle = isLight ? 'text-slate-900 font-semibold' : 'text-[#F5F7FA]';
  
  const containerStyle = isLight 
    ? 'bg-white border-slate-200 shadow-xs text-slate-900 rounded-lg' 
    : isSage
    ? 'bg-[#181D1A] border-[#2B3530] text-[#ECF0EC]' 
    : 'bg-[#111214] border-neutral-850 text-[#F5F7FA]';

  const headingBorder = isLight ? 'border-slate-200' : isSage ? 'border-[#2B3530]' : 'border-[#1a1b1e]';
  const innerBgStyle = isLight ? 'bg-slate-50 border-slate-250 rounded-lg text-slate-800' : isSage ? 'bg-[#121614] border-[#2B3530]' : 'bg-[#0B0B0C] border-neutral-850';
  const inputBgStyle = isLight ? 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500' : isSage ? 'bg-[#121614] border-[#2B3530] text-[#ECF0EC] placeholder-neutral-600 focus:border-[#7DFFB6]' : 'bg-[#0B0B0C] border-neutral-800 text-white placeholder-neutral-600 focus:border-[#7CFFF6]';

  const handleUpdateLimit = (id: string, newLimStr: string) => {
    if (!onMerchantsChange) return;
    const updated = merchants.map(m => {
      if (m.id === id) {
        return {
          ...m,
          aiUsage: `${m.aiUsage.split(' / ')[0]} / ${newLimStr}`
        };
      }
      return m;
    });
    onMerchantsChange(updated);
    setEditingMerchantId(null);
  };

  const handleToggleSubscription = (id: string) => {
    if (!onMerchantsChange) return;
    const updated = merchants.map(m => {
      if (m.id === id) {
        const nextStatus = m.subscriptionStatus === 'active' ? 'suspended' : 'active';
        return {
          ...m,
          subscriptionStatus: nextStatus as 'active' | 'suspended'
        };
      }
      return m;
    });
    onMerchantsChange(updated);
  };

  const handleCreateMerchant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    if (!onMerchantsChange) return;

    const newMerchant: MerchantStore = {
      id: `MRCH-${Math.floor(Math.random() * 900) + 100}`,
      name: newName,
      merchantName: 'Operations Proxy',
      plan: newPlan,
      aiUsage: `0 tokens / ${newLimit}`,
      limitPattern: '0% consumed',
      subscriptionStatus: 'active',
      tokenCost: 0
    };

    onMerchantsChange([...merchants, newMerchant]);
    setNewName('');
    setShowAddForm(false);
  };

  // Filter
  const filtered = merchants.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.merchantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs ${isLight ? 'text-slate-900' : 'text-[#D9DBDB]'}`}>
      
      {/* View Header */}
      <div className={`border-b pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${headingBorder}`}>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <Users className="h-4.5 w-4.5 text-[#7CFFF6]" />
            MERCHANT SUBSCRIPTIONS & BOUNDARIES
          </h2>
          <p className={`text-[10px] mt-0.5 ${textMutedStyle}`}>
            Orchestrate multi-tenant quotas, dynamic plans routing, and client gateway locks.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className={`px-3 py-1.5 border hover:text-glow rounded font-bold transition duration-150 active:scale-95 text-[10px] cursor-pointer ${
            isLight 
              ? 'bg-white border-slate-200 text-slate-800 hover:border-slate-400 hover:bg-slate-50' 
              : 'bg-[#0B0B0C] border-[#1a1b1e] text-[#D9DBDB] hover:border-[#7CFFF6] hover:text-[#7CFFF6]'
          }`}
        >
          {showAddForm ? 'CLOSE WINDOW' : '+ ONBOARD NEW TIER'}
        </button>
      </div>

      {/* Onboarding Form Slider */}
      {showAddForm && (
        <form onSubmit={handleCreateMerchant} className={`p-5 rounded space-y-4 border ${containerStyle}`}>
          <span className="text-[9px] font-black text-[#7CFFF6] tracking-widest block uppercase">Configure Registered Merchant Slot</span>
          
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={`block text-[9px] uppercase tracking-wider mb-1 ${textMutedStyle}`}>Tenant Name / Platform</label>
              <input
                type="text"
                required
                placeholder="e.g. Acme Tech Labs"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                className={`w-full py-2 px-3 text-xs focus:outline-hidden rounded border ${inputBgStyle}`}
              />
            </div>

            <div>
              <label className={`block text-[9px] uppercase tracking-wider mb-1 ${textMutedStyle}`}>Pricing Band SLA</label>
              <select
                value={newPlan}
                onChange={e => setNewPlan(e.target.value as any)}
                className={`w-full py-2 px-3 text-xs focus:outline-hidden rounded border ${inputBgStyle}`}
              >
                <option value="Starter" className={isLight ? 'bg-white text-slate-800' : 'bg-[#0B0B0C] text-[#F5F7FA]'}>Starter - basic limits</option>
                <option value="Pro" className={isLight ? 'bg-white text-slate-800' : 'bg-[#0B0B0C] text-[#F5F7FA]'}>Pro - priority token allotment</option>
                <option value="Enterprise" className={isLight ? 'bg-white text-slate-800' : 'bg-[#0B0B0C] text-[#F5F7FA]'}>Enterprise - non-blocking</option>
              </select>
            </div>

            <div>
              <label className={`block text-[9px] uppercase tracking-wider mb-1 ${textMutedStyle}`}>Max Token Quota</label>
              <input
                type="text"
                required
                placeholder="e.g. 5.0M tokens"
                value={newLimit}
                onChange={e => setNewLimit(e.target.value)}
                className={`w-full py-2 px-3 text-xs focus:outline-hidden rounded border ${inputBgStyle}`}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className={`px-3 py-1.5 rounded border cursor-pointer ${isLight ? 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100' : 'bg-[#0B0B0C] border-[#1a1b1e] text-[#8B93A1]'}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-1.5 rounded border font-bold cursor-pointer ${isLight ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700' : 'bg-[#0B0B0C] border-[#7CFFF6]/50 text-[#7CFFF6]'}`}
            >
              Confirm Account SLA
            </button>
          </div>
        </form>
      )}

      {/* Filter and limits adjust */}
      <div className="relative">
        <Search className={`absolute left-3 top-3.5 h-4 w-4 ${textMutedStyle}`} />
        <input
          type="text"
          placeholder="Filter merchant profiles via legal name, domain keys..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className={`py-3.5 pl-10 pr-4 rounded w-full border focus:outline-hidden text-xs rounded-xl ${inputBgStyle}`}
        />
      </div>

      {/* Grid listing */}
      <div className={`rounded-xl border overflow-hidden ${containerStyle}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className={`border-b text-[9px] uppercase tracking-widest ${isLight ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-[#0c0c0d] border-[#1a1b1e] text-[#8B93A1]'}`}>
                <th className="py-3 px-5">ID / Merchant Entity</th>
                <th className="py-3 px-5">SLA Plan</th>
                <th className="py-3 px-5">AI Token Usage</th>
                <th className="py-3 px-5">Billing Status</th>
                <th className="py-3 px-5 text-right pr-5">Administrative Controls</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-xs ${isLight ? 'divide-slate-200' : 'divide-[#1a1b1e]'}`}>
              {filtered.map((m) => {
                const isActive = m.subscriptionStatus === 'active';
                const isEditing = editingMerchantId === m.id;

                return (
                  <tr key={m.id} className={`transition duration-150 ${isLight ? 'hover:bg-slate-50' : 'hover:bg-[#0B0B0C]'}`}>
                    
                    {/* ID & Name */}
                    <td className="py-4 px-5">
                      <div>
                        <span className={`block font-bold ${isLight ? 'text-slate-900' : 'text-[#F5F7FA]'}`}>{m.name}</span>
                        <span className={`block text-[10px] mt-0.5 ${textMutedStyle}`}>{m.merchantName} ({m.id})</span>
                      </div>
                    </td>

                    {/* SLA Plan Tag */}
                    <td className="py-4 px-5">
                      <span className={`px-2 py-0.5 border rounded text-[9px] uppercase font-bold tracking-wider ${
                        m.plan === 'Enterprise' 
                          ? 'bg-purple-500/10 border-purple-500/30 text-purple-600' 
                          : m.plan === 'Pro'
                            ? isLight 
                              ? 'bg-blue-50 border-blue-200 text-blue-600'
                              : 'bg-cyan-500/10 border-neutral-700 text-[#7CFFF6]'
                            : isLight
                              ? 'bg-slate-150 border-slate-300 text-slate-600'
                              : 'bg-neutral-800/50 border-neutral-700 text-[#8B93A1]'
                      }`}>
                        {m.plan}
                      </span>
                    </td>

                    {/* AI Token Usage stats */}
                    <td className="py-4 px-5 max-w-[200px]">
                      {isEditing ? (
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={tempLimitValue}
                            onChange={e => setTempLimitValue(e.target.value)}
                            className={`text-xs py-1 px-2 rounded max-w-[120px] border ${inputBgStyle}`}
                          />
                          <button
                            onClick={() => handleUpdateLimit(m.id, tempLimitValue)}
                            className="bg-blue-600/15 text-blue-600 hover:bg-blue-600 hover:text-white px-2.5 py-1 rounded text-[10px] font-bold cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div>
                          <span className={`font-mono block ${isLight ? 'text-slate-800 font-semibold' : 'text-[#F5F7FA]'}`}>{m.aiUsage}</span>
                          <span className={`text-[10px] mt-1 block ${isLight ? 'text-blue-600' : 'text-red-400'}`}>{m.limitPattern}</span>
                        </div>
                      )}
                    </td>

                    {/* Subscription billing state */}
                    <td className="py-4 px-5">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase border ${
                        isActive 
                          ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/25' 
                          : 'bg-red-500/10 text-red-500 border-red-500/25'
                      }`}>
                        {m.subscriptionStatus}
                      </span>
                    </td>

                    {/* Controls */}
                    <td className="py-4 px-5 text-right pr-5">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => {
                            setEditingMerchantId(m.id);
                            setTempLimitValue(m.aiUsage.split(' / ')[1] || '2M limits');
                          }}
                          className={`px-2 py-1 border rounded transition text-[10px] cursor-pointer ${
                            isLight 
                              ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-slate-100'
                              : 'bg-[#0B0B0C] border-[#1a1b1e] hover:border-[#7CFFF6] hover:text-[#7CFFF6] text-[#8B93A1]'
                          }`}
                        >
                          EDIT ALLOT
                        </button>
                        <button
                          onClick={() => handleToggleSubscription(m.id)}
                          className={`px-2 py-1 border rounded text-[10px] transition cursor-pointer ${
                            isActive 
                              ? 'bg-red-500/10 hover:bg-red-500/20 text-red-500 border-red-500/20' 
                              : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-550 border-emerald-500/20'
                          }`}
                        >
                          {isActive ? 'SUSPEND LOCK' : 'RESUME KEY'}
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
