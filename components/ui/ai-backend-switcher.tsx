'use client';

import { useState, useEffect } from 'react';
import { Cpu, Sparkles, CheckCircle2, AlertCircle, Settings } from 'lucide-react';

export function AIBackendSwitcher() {
  const [backend, setBackend] = useState<'gemini' | 'llama'>('gemini');
  const [llamaAvailable, setLlamaAvailable] = useState(false);
  const [checking, setChecking] = useState(false);

  const checkLlama = async () => {
    setChecking(true);
    try {
      const res = await fetch('http://localhost:11434/api/tags');
      setLlamaAvailable(res.ok);
    } catch {
      setLlamaAvailable(false);
    }
    setChecking(false);
  };

  useEffect(() => {
    checkLlama();
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-accent/50 rounded-lg">
      <Settings className="h-4 w-4 text-muted-foreground" />
      <span className="text-sm text-muted-foreground">AI:</span>
      
      <button
        onClick={() => setBackend('gemini')}
        className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
          backend === 'gemini' 
            ? 'bg-primary text-primary-foreground' 
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <Sparkles className="h-3 w-3" />
        Gemini
      </button>
      
      <button
        onClick={() => {
          if (llamaAvailable) {
            setBackend('llama');
          }
        }}
        onMouseDown={checkLlama}
        className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
          backend === 'llama'
            ? 'bg-emerald-600 text-white'
            : llamaAvailable
              ? 'text-muted-foreground hover:text-foreground'
              : 'text-muted-foreground/50 cursor-not-allowed'
        }`}
        title={llamaAvailable ? '使用本地 Llama' : 'Ollama 未运行'}
      >
        {checking ? (
          <AlertCircle className="h-3 w-3 animate-pulse" />
        ) : llamaAvailable ? (
          <CheckCircle2 className="h-3 w-3" />
        ) : (
          <Cpu className="h-3 w-3" />
        )}
        Llama
      </button>
    </div>
  );
}
