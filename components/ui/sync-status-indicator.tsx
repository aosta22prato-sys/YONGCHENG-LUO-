'use client';

import { useState, useEffect } from 'react';
import { Activity, RefreshCw, AlertCircle } from 'lucide-react';

interface HealthResponse {
  success: boolean;
  status: string;
  unifiedServer: string;
  details?: {
    status: string;
    unified: boolean;
    port: string;
  };
  error?: string;
}

export function SyncStatusIndicator() {
  const [status, setStatus] = useState<'connected' | 'disconnected' | 'checking'>('checking');
  const [details, setDetails] = useState<HealthResponse | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const checkHealth = async () => {
    setIsRefreshing(true);
    try {
      const resp = await fetch('/api/health', {
        headers: { 'Cache-Control': 'no-cache' }
      });
      if (resp.ok) {
        const data: HealthResponse = await resp.json();
        if (data.success && data.unifiedServer === 'connected') {
          setStatus('connected');
          setDetails(data);
        } else {
          setStatus('disconnected');
          setDetails(data);
        }
      } else {
        setStatus('disconnected');
        setDetails(null);
      }
    } catch (e) {
      setStatus('disconnected');
      setDetails(null);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-sidebar-accent/30 border border-sidebar-border/10">
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          {status === 'connected' ? (
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          ) : status === 'disconnected' ? (
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
          ) : (
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
          )}
          
          <span className="text-[11px] font-semibold tracking-wider text-sidebar-foreground/90 uppercase">
            {status === 'connected' ? '统一 API 已同步' : status === 'disconnected' ? '同步连接失败' : '正在检测同步...'}
          </span>
        </div>

        <button 
          onClick={checkHealth}
          disabled={isRefreshing}
          className="p-1 rounded hover:bg-white/10 text-sidebar-foreground/60 hover:text-white transition-all disabled:opacity-40"
          title="立即重新同步"
        >
          <RefreshCw className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="text-[10px] text-sidebar-foreground/50 font-mono flex items-center gap-1">
        {status === 'connected' ? (
          <>
            <Activity className="h-3 w-3 text-emerald-500 shrink-0" />
            <span>Port: {details?.details?.port || '4000'} | Db: memory-shared</span>
          </>
        ) : (
          <>
            <AlertCircle className="h-3 w-3 text-rose-500 shrink-0" />
            <span className="truncate max-w-[170px]" title={details?.error || 'Unreachable'}>
              {details?.error || '无法建立端口通讯'}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
