'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { 
  chat, 
  generate, 
  generateStream,
  aiRuntime,
  type ChatMessage 
} from '@/lib/ai-runtime';

export function AIChatExample() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'ready' | 'error'>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 检查连接状态
  const checkConnections = async () => {
    setStatus('checking');
    try {
      const states = await aiRuntime.checkAllConnections();
      console.log('Provider states:', states);
      setStatus(Object.values(states).some(Boolean) ? 'ready' : 'error');
    } catch {
      setStatus('error');
    }
  };

  useEffect(() => {
    checkConnections();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingText]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = { 
      role: 'user', 
      content: input,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setStreamingText('');

    try {
      // 方式1：简单聊天
      // const response = await chat(input);

      // 方式2：流式响应（推荐）
      const newMessages = [...messages, userMsg];
      
      for await (const chunk of generateStream(newMessages)) {
        setStreamingText(prev => prev + chunk.text);
        if (chunk.done) {
          setMessages(prev => [...prev, {
            role: 'assistant',
            content: streamingText + chunk.text,
            timestamp: new Date()
          }]);
          setStreamingText('');
        }
      }
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '抱歉，发生了错误。请稍后再试。',
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] border border-border rounded-lg bg-card">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          <span className="font-medium">AI Assistant</span>
        </div>
        <div className="flex items-center gap-2">
          {status === 'checking' && <RefreshCw className="h-4 w-4 text-muted-foreground animate-spin" />}
          {status === 'ready' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
          {status === 'error' && <AlertCircle className="h-4 w-4 text-destructive" />}
          <button
            onClick={checkConnections}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            检查连接
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-2 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div className={`p-3 rounded-lg ${
                msg.role === 'user' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted'
              }`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        
        {streamingText && (
          <div className="flex gap-3">
            <div className="flex gap-2 max-w-[80%]">
              <div className="h-8 w-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4" />
              </div>
              <div className="p-3 rounded-lg bg-muted">
                {streamingText}
                <span className="animate-pulse">▌</span>
              </div>
            </div>
          </div>
        )}
        
        {messages.length === 0 && !isTyping && (
          <div className="text-center text-muted-foreground py-10">
            <Bot className="h-10 w-10 mx-auto mb-3 opacity-50" />
            <p>开始和 AI 对话吧！</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="输入消息..."
            disabled={isTyping}
            className="flex-1 px-3 py-2 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={isTyping || !input.trim()}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2"
          >
            {isTyping ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
