import React, { useState } from 'react';
import { Activity, ShieldAlert, CheckCircle, RefreshCw, Layers, Terminal, Search, Slash } from 'lucide-react';
import { RuntimeActionLog } from '../types';

interface LogsViewProps {
  logs: RuntimeActionLog[];
  onFlushLogs?: () => void;
  onSimulateLog?: (type: 'ai' | 'merchant' | 'error' | 'api') => void;
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const LogsView: React.FC<LogsViewProps> = ({
  logs,
  onFlushLogs,
  onSimulateLog,
  currentTheme = 'ceramic_white'
}) => {
  const [filterType, setFilterType] = useState<'all' | 'ai' | 'merchant' | 'error' | 'api'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const textMutedStyle = isLight ? 'text-slate-500' : isSage ? 'text-[#A2AEA7]' : 'text-[#8B93A1]';
  const textPrimaryStyle = isLight ? 'text-slate-900 font-bold' : isSage ? 'text-[#ECF0EC]' : 'text-[#F5F7FA]';
  
  const containerStyle = isLight 
    ? 'bg-white border-slate-200 text-slate-900 rounded-lg shadow-xs' 
    : isSage
    ? 'bg-[#181D1A] border-[#2B3530] text-[#ECF0EC]' 
    : 'bg-[#111214] border border-neutral-850 text-[#F5F7FA]';

  const headingBorder = isLight ? 'border-slate-200' : isSage ? 'border-[#2B3530]' : 'border-[#1a1b1e]';
  const innerBgStyle = isLight ? 'bg-slate-50 border-slate-200' : isSage ? 'bg-[#121614] border-[#2B3530]' : 'bg-[#0B0B0C] border-neutral-850';

  // Filtering matching criteria
  const filteredLogs = logs.filter(log => {
    // 1. Search Query filter
    const matchesQuery = 
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) || 
      log.executor.toLowerCase().includes(searchQuery.toLowerCase()) || 
      log.payload.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesQuery) return false;

    // 2. Filter tabs
    if (filterType === 'all') return true;
    if (filterType === 'ai') {
      return ['tool-call', 'generate-theme', 'chatbot'].includes(log.action) || log.executor.includes('Agent');
    }
    if (filterType === 'merchant') {
      return ['bulk-edit', 'create-product'].includes(log.action) || log.merchantId !== '';
    }
    if (filterType === 'error') {
      return log.status === 'failed' || log.status === 'rollback' || log.action === 'rollback';
    }
    if (filterType === 'api') {
      return log.action.includes('navigate') || log.action === 'tool-call';
    }
    return true;
  });

  return (
    <div className={`space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs ${isLight ? 'text-slate-900' : 'text-[#D9DBDB]'}`}>
      
      {/* Title block */}
      <div className={`border-b pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${headingBorder}`}>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <Activity className="h-4.5 w-4.5 text-[#7CFFF6]" />
            CONSOLIDATED AUDITING LEDGER LOGS
          </h2>
          <p className={`text-[10px] mt-0.5 ${textMutedStyle}`}>
            Immutable auditing trail of AI behaviors, merchant activities, schema rollbacks, and active API payloads.
          </p>
        </div>

        {/* Live Simulation of logs */}
        <div className="flex flex-wrap items-center gap-2">
          {onSimulateLog && (
            <>
              <button
                onClick={() => onSimulateLog('ai')}
                className={`px-2 py-1 border text-[9px] rounded transition cursor-pointer ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600'
                    : 'bg-[#111214] border-[#1a1b1e] hover:border-[#7CFFF6] hover:text-[#7CFFF6] text-[#8B93A1]'
                }`}
              >
                + SIM INTELLIGENCE LOG
              </button>
              <button
                onClick={() => onSimulateLog('merchant')}
                className={`px-2 py-1 border text-[9px] rounded transition cursor-pointer ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600'
                    : 'bg-[#111214] border-[#1a1b1e] hover:border-[#7CFFF6] hover:text-[#7CFFF6] text-[#8B93A1]'
                }`}
              >
                + SIM MERCHANT ACTION
              </button>
              <button
                onClick={() => onSimulateLog('error')}
                className={`px-2 py-1 border text-[9px] rounded transition cursor-pointer ${
                  isLight 
                    ? 'bg-red-500/5 border-red-200 hover:bg-red-500/10 text-red-500'
                    : 'bg-[#111214] border-[#1a1b1e] hover:border-red-400 hover:text-red-400 text-red-404/80'
                }`}
              >
                + SIM FAILURE / ROLLBACK
              </button>
            </>
          )}

          {onFlushLogs && (
            <button
              onClick={onFlushLogs}
              className={`px-2.5 py-1.5 border text-red-500 hover:bg-red-500/5 rounded text-[9px] font-bold cursor-pointer ${
                isLight ? 'bg-white border-red-200 shadow-xs' : 'bg-[#111214] border-[#1a1b1e] hover:border-red-400'
              }`}
            >
              WIPE LEDGER
            </button>
          )}
        </div>
      </div>

      {/* Filter and search bar layout */}
      <div className={`border p-4 rounded space-y-3 ${containerStyle}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Tabs Filter */}
          <div className={`flex flex-wrap gap-1 p-1 rounded border ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#0B0B0C] border-[#1a1b1e]'}`}>
            {(['all', 'ai', 'merchant', 'error', 'api'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setFilterType(tab)}
                className={`px-3 py-1.5 rounded text-[9px] uppercase font-bold tracking-wider transition duration-100 cursor-pointer ${
                  filterType === tab 
                    ? isLight
                      ? 'bg-white text-slate-900 shadow-md border border-slate-250'
                      : 'bg-[#111214] text-[#7CFFF6] border border-[#7CFFF6]/20' 
                    : `${textMutedStyle} hover:text-slate-800 border border-transparent`
                }`}
              >
                {tab === 'all' && 'All Action Ledgers'}
                {tab === 'ai' && 'AI Action'}
                {tab === 'merchant' && 'Merchant System'}
                {tab === 'error' && 'Errors & Rollbacks'}
                {tab === 'api' && 'Runtime API Calls'}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#8B93A1]" />
            <input
              type="text"
              placeholder="Search keyword / executor..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={`text-xs py-2 pl-8 pr-4 rounded w-full md:w-64 focus:outline-hidden border focus:border-blue-500 ${
                isLight ? 'bg-slate-55 border-slate-250 text-slate-900 placeholder-slate-400' : 'bg-[#0B0B0C] border-[#1a1b1e] focus:border-[#7CFFF6] placeholder-[#8B93A1]'
              }`}
            />
          </div>

        </div>
      </div>

      {/* Terminal Grid Output */}
      <div className="border border-neutral-800 rounded-lg overflow-hidden bg-[#0B0B0C] text-neutral-150 font-mono shadow-sm">
        
        {/* Terminal Header */}
        <div className="px-4 py-2.5 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between text-[9px] text-neutral-400">
          <div className="flex items-center space-x-2">
            <Terminal className="h-3.5 w-3.5 text-neutral-400" />
            <span className="font-bold tracking-widest uppercase">LOCAL RUNTIME MEMORY KEYRING ACTIVE LOG TRACER</span>
          </div>
          <span className="font-semibold text-neutral-500">DISPLAYING {filteredLogs.length} OF {logs.length} RECORDS</span>
        </div>

        {/* Console Logger rows */}
        <div className="divide-y divide-neutral-800 max-h-[480px] overflow-y-auto bg-neutral-900">
          {filteredLogs.length === 0 ? (
            <div className="p-8 text-center italic text-neutral-500">
              No ledger matches found matching filter profile criteria.
            </div>
          ) : (
            filteredLogs.map(log => {
              // Status Styling details
              let statusStyle = 'text-neutral-400 bg-neutral-800 border-neutral-700';
              if (log.status === 'failed') statusStyle = 'text-red-400 bg-red-950/40 border-red-900/40 font-bold';
              if (log.status === 'rollback') statusStyle = 'text-amber-400 bg-amber-950/40 border-amber-900/40 font-bold';
              if (log.status === 'success') statusStyle = 'text-neutral-200 bg-neutral-950/60 border-neutral-850 font-bold';

              return (
                <div 
                  key={log.id}
                  className="p-3.5 transition duration-100 flex flex-col md:flex-row md:items-start justify-between gap-3 font-mono hover:bg-neutral-850"
                >
                  
                  {/* Left Column info */}
                  <div className="flex items-start space-x-3.5 flex-1 min-w-0">
                    <span className="shrink-0 font-bold select-none pt-0.5 text-neutral-500 text-[10px]">{log.timestamp}</span>
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                        <span className="font-bold text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded border bg-neutral-950 border-neutral-800 text-neutral-200">{log.action}</span>
                        <span className="text-[10px] text-neutral-500">by</span>
                        <strong className="text-[11px] text-neutral-200">{log.executor}</strong>
                        {log.merchantId && (
                          <span className="text-[10px] text-neutral-400 font-bold tracking-wider">[MId: {log.merchantId}]</span>
                        )}
                      </div>
                      <p className="text-[10.5px] p-2 rounded border break-all select-text font-mono bg-neutral-950 border-neutral-800 text-neutral-350 leading-relaxed">
                        {log.payload}
                      </p>
                    </div>
                  </div>

                  {/* Right Status tag column */}
                  <div className="flex items-center space-x-2.5 shrink-0 self-end md:self-start">
                    <span className="text-[9px] text-neutral-500 font-bold">Slot ID: {log.id}</span>
                    <span className={`px-2 py-0.5 rounded border text-[8px] uppercase font-bold ${statusStyle}`}>
                      {log.status}
                    </span>
                  </div>

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
};
