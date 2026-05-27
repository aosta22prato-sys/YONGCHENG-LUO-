import { useState } from 'react';
import { ApiLog } from '../types';
import { Terminal, Trash2, ChevronDown, ChevronUp, Eye, CheckCircle2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ApiLoggerDevToolsProps {
  logs: ApiLog[];
  onClear: () => void;
}

export default function ApiLoggerDevTools({ logs, onClear }: ApiLoggerDevToolsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-neutral-900 border-t border-neutral-800 font-mono text-xs text-neutral-300 shadow-2xl">
      {/* Header bar controls */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-4 py-2.5 bg-neutral-950 cursor-pointer select-none hover:bg-neutral-900 transition-colors border-b border-neutral-800"
        id="dev-tools-header"
      >
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-neutral-400" />
          <span className="font-semibold text-neutral-100 uppercase tracking-wider">Medusa REST API Logger</span>
          <span className="bg-neutral-800 text-neutral-300 border border-neutral-700 px-2 py-0.5 rounded text-[10px] font-bold">
            {logs.length} Operations
          </span>
        </div>
        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={onClear} 
            className="flex items-center gap-1.5 px-2 py-1 text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-colors"
            title="Clear Log History"
            id="clear-logs-btn"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-1 text-neutral-400 hover:text-neutral-100 rounded hover:bg-neutral-800 transition-colors"
            id="toggle-panel-btn"
          >
            {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Main logs terminal content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 260 }}
            exit={{ height: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="flex flex-row overflow-hidden"
          >
            {/* Logs List Pane */}
            <div className="w-1/2 border-r border-neutral-800 overflow-y-auto h-full divide-y divide-neutral-850">
              {logs.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-8 text-neutral-500 h-full">
                  <Terminal className="h-8 w-8 mb-2 stroke-1" />
                  <p>No active API requests. Interact with the store or admin portal to trigger Medusa REST endpoints.</p>
                </div>
              ) : (
                [...logs].reverse().map((log) => {
                  const isSelected = selectedLogId === log.id;
                  const isSuccess = log.status >= 200 && log.status < 300;
                  return (
                    <div 
                      key={log.id} 
                      onClick={() => setSelectedLogId(isSelected ? null : log.id)}
                      className={`p-2.5 flex items-start gap-2 cursor-pointer transition-colors ${
                        isSelected ? 'bg-neutral-850 text-neutral-100' : 'hover:bg-neutral-850/55'
                      }`}
                    >
                      <div className="mt-0.5">
                        {isSuccess ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                        )}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 font-medium">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                              log.method === 'GET' ? 'bg-neutral-800 text-neutral-200 border-neutral-700' :
                              log.method === 'POST' ? 'bg-neutral-100 text-neutral-900 border-neutral-300' :
                              log.method === 'PUT' ? 'bg-neutral-900 text-neutral-300 border-neutral-800' :
                              'bg-neutral-950 text-neutral-400 border-neutral-800'
                            }`}>
                              {log.method}
                            </span>
                            <span className="text-neutral-200 select-all">{log.endpoint}</span>
                          </div>
                          <span className={`font-bold ${isSuccess ? 'text-neutral-250' : 'text-neutral-400'}`}>
                            {log.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-neutral-500">
                          <span>{log.timestamp}</span>
                          <span className="flex items-center gap-0.5 text-neutral-300">
                            <Eye className="h-3 w-3" /> Inspect Payload
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Inspect Payload Pane */}
            <div className="w-1/2 bg-neutral-950 p-4 overflow-y-auto h-full border-neutral-800">
              {(() => {
                const selectedLog = logs.find(l => l.id === selectedLogId);
                if (!selectedLog) {
                  return (
                    <div className="flex flex-col items-center justify-center p-8 text-neutral-500 h-full text-center">
                      <Eye className="h-8 w-8 mb-2 stroke-1" />
                      <p>Select an API transaction from the list to preview formatted JSON request payloads and server responses.</p>
                    </div>
                  );
                }
                return (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase text-neutral-400 mb-1 tracking-wider">REST API Route</h4>
                      <p className="p-2 bg-neutral-900 border border-neutral-800 rounded text-neutral-200 font-mono text-[11px] break-all select-all">
                        {selectedLog.method} https://api.medusa-server/v2{selectedLog.endpoint}
                      </p>
                    </div>

                    {selectedLog.payload && Object.keys(selectedLog.payload).length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase text-neutral-400 mb-1 tracking-wider">Request Body / Args</h4>
                        <pre className="p-2 bg-neutral-900 border border-neutral-800 rounded text-amber-300 font-mono text-[11px] overflow-x-auto">
                          {JSON.stringify(selectedLog.payload, null, 2)}
                        </pre>
                      </div>
                    )}

                    <div>
                      <h4 className="text-xs font-semibold uppercase text-neutral-400 mb-1 tracking-wider">Response Details</h4>
                      <pre className="p-2 bg-neutral-900 border border-neutral-800 rounded text-emerald-400 font-mono text-[11px] overflow-x-auto">
                        {JSON.stringify(selectedLog.response, null, 2)}
                      </pre>
                    </div>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
