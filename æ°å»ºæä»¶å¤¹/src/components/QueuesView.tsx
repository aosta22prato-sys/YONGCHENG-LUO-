import React, { useState } from 'react';
import { Layers, RotateCcw, Ban, Pause, Play, RefreshCw, Terminal, ArrowUpRight } from 'lucide-react';
import { BullQueue } from '../types';

interface QueuesViewProps {
  queues: BullQueue[];
  onQueuesChange?: (updated: BullQueue[]) => void;
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
}

export const QueuesView: React.FC<QueuesViewProps> = ({
  queues,
  onQueuesChange,
  currentTheme = 'ceramic_white'
}) => {
  const [activeQueueName, setActiveQueueName] = useState<string>('product-generation');
  const [globalPaused, setGlobalPaused] = useState<boolean>(false);
  const selectedQueue = queues.find(q => q.name === activeQueueName) || queues[0];

  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  const textMutedStyle = isLight ? 'text-slate-500' : isSage ? 'text-[#A2AEA7]' : 'text-[#8B93A1]';
  
  const containerStyle = isLight 
    ? 'bg-white border-slate-200 shadow-xs text-slate-900 rounded-lg' 
    : isSage
    ? 'bg-[#181D1A] border-[#2B3530] text-[#ECF0EC]' 
    : 'bg-[#111214] border-neutral-850 text-[#F5F7FA]';

  const headingBorder = isLight ? 'border-slate-200' : isSage ? 'border-[#2B3530]' : 'border-[#1a1b1e]';
  const innerBgStyle = isLight ? 'bg-slate-50 border-slate-200 rounded-lg text-slate-800' : isSage ? 'bg-[#121614] border-[#2B3530]' : 'bg-[#0B0B0C] border-neutral-850';

  // Modify Queue metrics
  const triggerRetryAllFailed = (queueName: string) => {
    if (!onQueuesChange) return;
    const updated = queues.map(q => {
      if (q.name === queueName && q.failed > 0) {
        // Transfer all failed jobs back to waiting
        const retryCount = q.failed;
        const remappedJobs = q.jobs.map(j => {
          if (j.status === 'failed') {
            return {
              ...j,
              status: 'waiting' as const,
              name: `[RETRY] ${j.name}`
            };
          }
          return j;
        });

        return {
          ...q,
          waiting: q.waiting + retryCount,
          failed: 0,
          jobs: remappedJobs
        };
      }
      return q;
    });
    onQueuesChange(updated);
  };

  const triggerCancelAllWaiting = (queueName: string) => {
    if (!onQueuesChange) return;
    const updated = queues.map(q => {
      if (q.name === queueName && q.waiting > 0) {
        const waitingCount = q.waiting;
        // Strip out waiting jobs from active queue list
        const remainingJobs = q.jobs.filter(j => j.status !== 'waiting');
        return {
          ...q,
          waiting: 0,
          jobs: remainingJobs
        };
      }
      return q;
    });
    onQueuesChange(updated);
  };

  const togglePauseQueue = (queueName: string) => {
    // Simulate pausing/unpausing the physical thread
    setGlobalPaused(p => !p);
  };

  return (
    <div className={`space-y-6 font-mono select-none animate-in fade-in duration-300 text-xs ${isLight ? 'text-slate-900' : 'text-[#D9DBDB]'}`}>
      
      {/* Module Title */}
      <div className={`border-b pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${headingBorder}`}>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <Layers className="h-4.5 w-4.5 text-[#7CFFF6]" />
            BULLMQ PRIORITY JOB BUFFER
          </h2>
          <p className={`text-[10px] mt-0.5 ${textMutedStyle}`}>
            Synchronized directly with production cluster. Active queues: product-generation, email-campaign, theme-generation, bulk-edit, analytics.
          </p>
        </div>

        {/* Global Pause Control for Redis Nodes */}
        <button
          onClick={() => setGlobalPaused(!globalPaused)}
          className={`px-3 py-1.5 rounded text-[10px] font-bold border transition duration-150 flex items-center space-x-1.5 active:scale-95 ${
            globalPaused 
              ? 'bg-amber-400/10 border-amber-400/30 text-amber-400 text-glow' 
              : 'bg-[#1a1b1e] border-[#292a2d] text-[#8B93A1] hover:border-[#7CFFF6] hover:text-[#7CFFF6]'
          }`}
        >
          {globalPaused ? <Play className="h-3 w-3 animate-pulse" /> : <Pause className="h-3 w-3" />}
          <span>{globalPaused ? 'RESUME REDIS THREAD' : 'PAUSE BULK WORKER ENGINE'}</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        
        {/* Left Column: Queues Navigation & Stats Pills */}
        <div className="lg:col-span-1 space-y-2">
          <span className={`text-[9px] font-black tracking-widest uppercase block mb-1 ${textMutedStyle}`}>MONITORED HOOKS</span>
          {queues.map((q) => {
            const isSelected = q.name === activeQueueName;
            const totalJobsActive = q.active + q.waiting;
            return (
              <button
                key={q.name}
                onClick={() => setActiveQueueName(q.name)}
                className={`w-full text-left p-3 rounded border transition duration-150 flex flex-col justify-between cursor-pointer ${
                  isSelected 
                    ? isLight 
                      ? 'bg-white border-blue-500 shadow-md text-slate-900'
                      : isSage
                      ? 'bg-[#1F2621] border-[#7DFFB6] text-[#ECF0EC]'
                      : 'bg-[#111214] border-[#7CFFF6]/50 shadow-[0_0_10px_rgba(124,255,246,0.06)]' 
                    : isLight
                    ? 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                    : 'bg-[#111214]/40 border-neutral-850 text-[#8B93A1] hover:border-neutral-700 hover:bg-[#111214]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`font-bold text-xs tracking-wide truncate ${isSelected ? isLight ? 'text-slate-900' : 'text-[#F5F7FA]' : isLight ? 'text-slate-700' : 'text-[#8B93A1]'}`}>{q.name}</span>
                  {totalJobsActive > 0 && (
                    <span className="h-2 w-2 rounded-full bg-[#7CFFF6] animate-pulse"></span>
                  )}
                </div>
                
                {/* Stats summary row */}
                <div className={`mt-3 grid grid-cols-3 gap-1 text-[9px] font-mono border-t pt-2 ${isLight ? 'border-slate-200' : 'border-[#1a1b1e]'}`}>
                  <div>
                    <span>ACT: </span>
                    <strong className={isLight ? 'text-blue-600 font-bold' : 'text-[#F5F7FA]'}>{q.active}</strong>
                  </div>
                  <div>
                    <span>WAIT: </span>
                    <strong className="text-amber-500 font-bold">{q.waiting}</strong>
                  </div>
                  <div>
                    <span>ERR: </span>
                    <strong className="text-red-500 font-bold">{q.failed}</strong>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Area: Inside Selected Queue Dashboard */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Focused Queue stats summary box */}
          <div className={`border p-5 rounded space-y-4 ${containerStyle}`}>
            <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-3 gap-3 ${headingBorder}`}>
              <div>
                <span className={`text-[9px] font-black tracking-widest uppercase ${isLight ? 'text-slate-500' : 'text-[#7CFFF6]'}`}>CLUSTER QUEUE SCOPE</span>
                <h3 className="text-sm font-bold">{selectedQueue.name}</h3>
              </div>

              {/* Action buttons (Retry, Cancel, Pause) */}
              <div className="flex flex-wrap items-center gap-1.5">
                {/* Retry Button */}
                <button
                  onClick={() => triggerRetryAllFailed(selectedQueue.name)}
                  disabled={selectedQueue.failed === 0}
                  className={`px-2.5 py-1.5 rounded text-[9px] font-bold tracking-wide transition duration-100 flex items-center space-x-1 border cursor-pointer ${
                    isLight 
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800 disabled:opacity-40'
                      : 'bg-[#0B0B0C] border-neutral-850 hover:border-[#7CFFF6] hover:text-[#7CFFF6] text-[#D9DBDB] disabled:opacity-40'
                  }`}
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>RETRY ALL FAILED</span>
                </button>

                {/* Cancel Button */}
                <button
                  onClick={() => triggerCancelAllWaiting(selectedQueue.name)}
                  disabled={selectedQueue.waiting === 0}
                  className={`px-2.5 py-1.5 rounded text-[9px] font-bold tracking-wide transition duration-100 flex items-center space-x-1 border cursor-pointer ${
                    isLight 
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-150 text-red-500 disabled:opacity-40'
                      : 'bg-[#0B0B0C] border-neutral-850 hover:border-red-450 hover:text-red-400 text-[#D9DBDB] disabled:opacity-40'
                  }`}
                >
                  <Ban className="h-3 w-3" />
                  <span>CANCEL ALL WAITING</span>
                </button>

                {/* Pause Button */}
                <button
                  onClick={() => togglePauseQueue(selectedQueue.name)}
                  className={`px-2.5 py-1.5 rounded text-[9px] font-bold tracking-wide transition duration-100 flex items-center space-x-1 border cursor-pointer ${
                    isLight 
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-amber-500'
                      : 'bg-[#0B0B0C] border-neutral-850 hover:border-amber-400 text-[#D9DBDB] hover:text-amber-400'
                  }`}
                >
                  <Pause className="h-3 w-3" />
                  <span>PAUSE CLIENT WORKERS</span>
                </button>
              </div>
            </div>

            {/* BullMQ counts strip (Waiting, Active, Completed, Failed, Retry) */}
            <div className="grid grid-cols-5 gap-2 font-mono text-center">
              <div className={`p-3 border rounded ${innerBgStyle}`}>
                <span className={`block text-[9px] uppercase font-bold tracking-wide ${textMutedStyle}`}>WAITING</span>
                <span className="block text-sm font-extrabold text-amber-500 mt-1">{selectedQueue.waiting}</span>
              </div>
              <div className={`p-3 border rounded ${innerBgStyle}`}>
                <span className={`block text-[9px] uppercase font-bold tracking-wide ${textMutedStyle}`}>ACTIVE</span>
                <span className="block text-sm font-extrabold text-[#7CFFF6] mt-1">{selectedQueue.active}</span>
              </div>
              <div className={`p-3 border rounded ${innerBgStyle}`}>
                <span className={`block text-[9px] uppercase font-bold tracking-wide ${textMutedStyle}`}>COMPLETED</span>
                <span className="block text-sm font-extrabold text-emerald-555 mt-1">{selectedQueue.completed}</span>
              </div>
              <div className={`p-3 border rounded ${innerBgStyle}`}>
                <span className={`block text-[9px] uppercase font-bold tracking-wide ${textMutedStyle}`}>FAILED</span>
                <span className="block text-sm font-extrabold text-red-500 mt-1">{selectedQueue.failed}</span>
              </div>
              <div className={`p-3 border rounded ${innerBgStyle}`}>
                <span className={`block text-[9px] uppercase font-bold tracking-wide ${textMutedStyle}`}>RETRY ATTEMPTS</span>
                <span className="block text-sm font-extrabold text-[#8D93A1] mt-1">24</span>
              </div>
            </div>
          </div>

          {/* Job execution breakdown inside selected Queue */}
          <div className={`border rounded p-5 ${containerStyle}`}>
            <h4 className={`text-[10px] uppercase tracking-widest font-bold border-b pb-2 mb-4 ${headingBorder}`}>
              ACTIVE BUFFERED JOBS IN SEQUENCE
            </h4>

            {selectedQueue.jobs.length === 0 ? (
              <p className="text-[#8B93A1] italic text-center py-6">All buffered job slots are completely cleared/idle.</p>
            ) : (
              <div className="space-y-2">
                {selectedQueue.jobs.map((job) => {
                  let statusBadgeStyle = 'border-[#7CFFF6]/25 bg-[#7CFFF6]/5 text-[#7CFFF6]';
                  if (job.status === 'completed') statusBadgeStyle = 'border-emerald-500/20 bg-emerald-500/5 text-emerald-500 font-bold';
                  if (job.status === 'failed') statusBadgeStyle = 'border-red-500/20 bg-red-500/5 text-red-500 font-bold';
                  if (job.status === 'waiting') statusBadgeStyle = 'border-amber-500/20 bg-amber-500/5 text-amber-500 font-bold';

                  return (
                    <div 
                      key={job.id}
                      className={`p-3.5 border transition rounded flex flex-col sm:flex-row sm:items-start justify-between gap-3 font-mono ${innerBgStyle}`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs">{job.name}</span>
                          <span className={`text-[9px] ${textMutedStyle}`}>({job.id})</span>
                        </div>
                        <p className={`text-[10px] truncate max-w-lg ${textMutedStyle}`}>Payload: <strong className={isLight ? 'text-slate-800' : 'text-[#D9DBDB]'}>{job.payload}</strong></p>
                      </div>

                      <div className="flex items-center space-x-3 text-[10px]">
                        <span className={textMutedStyle}>{job.timestamp}</span>
                        <span className={`px-2 py-0.5 rounded border text-[8px] uppercase font-bold tracking-wider ${statusBadgeStyle}`}>
                          {job.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
