'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Sparkles,
  Plus,
  Code2,
  Database,
  BarChart2,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';
import { ChatMessage, ChartConfig, Dataset } from '@/types';
import { ChartRenderer } from './ChartRenderer';

interface AiChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  dataset: Dataset | null;
  selectedModel: string;
  onAddChartToDashboard: (chart: ChartConfig) => void;
}

export function AiChatDrawer({
  isOpen,
  onClose,
  dataset,
  selectedModel,
  onAddChartToDashboard,
}: AiChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (dataset && messages.length === 0) {
      const initialGreeting: ChatMessage = {
        id: 'msg-init',
        role: 'assistant',
        content: `I've analyzed **${dataset.name}** (${dataset.rowCount} rows, ${dataset.columnCount} columns).

Ask any business question, statistical comparison, or chart visualization request below.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowUps: [
          `Top drivers of variance?`,
          `Compare ${dataset.columns[0]?.name} performance`,
          `Are there any anomalous outliers?`,
        ],
      };
      setMessages([initialGreeting]);
    }
  }, [dataset]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const history = messages.slice(-6).map((m) => ({ role: m.role, content: m.content }));
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history,
          dataset,
          model: selectedModel,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to query AI model');
      }

      const aiMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.parsed?.content || data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: data.modelUsed,
        chartRecommendation: data.parsed?.chartRecommendation,
        pythonCode: data.parsed?.pythonCode,
        sqlQuery: data.parsed?.sqlQuery,
        suggestedFollowUps: data.parsed?.suggestedFollowUps?.length
          ? data.parsed.suggestedFollowUps
          : [
              'What actionable strategies do you recommend?',
              'Generate an alternative visualization',
            ],
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `assistant-err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ **Notice**: ${err.message || 'Connection timeout. Falling back to local engine.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: 'Local Heuristics',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop on mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[460px] md:w-[500px] z-50 bg-[#080b12]/95 border-l border-white/[0.08] backdrop-blur-2xl flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Sparkles size={14} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    AI Data Analyst
                  </h3>
                  <p className="text-[10px] text-slate-400">Natural language data intelligence</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => {
                const isAi = msg.role === 'assistant';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isAi ? 'items-start' : 'items-end'} space-y-1`}
                  >
                    <div className="flex items-center gap-1.5 px-1 text-[10px] text-slate-500 font-mono">
                      <span>{isAi ? 'OmniViz AI' : 'You'}</span>
                      {msg.modelUsed && (
                        <span className="text-[9px] px-1 py-0.2 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                          {msg.modelUsed.split('(')[0]}
                        </span>
                      )}
                    </div>

                    <div
                      className={`rounded-xl p-3.5 text-xs leading-relaxed max-w-[90%] sm:max-w-[85%] ${
                        isAi
                          ? 'glass border border-white/[0.06] text-slate-200'
                          : 'bg-indigo-600 text-white shadow-sm'
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{msg.content}</div>

                      {/* Chart preview */}
                      {msg.chartRecommendation && dataset && (
                        <div className="mt-3 p-3 rounded-lg bg-black/40 border border-indigo-500/20 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-indigo-400 flex items-center gap-1">
                              <BarChart2 size={11} /> Suggested Chart
                            </span>
                            <button
                              onClick={() => onAddChartToDashboard(msg.chartRecommendation!)}
                              className="text-[10px] font-medium px-2 py-0.5 rounded bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center gap-1"
                            >
                              <Plus size={10} /> Pin
                            </button>
                          </div>
                          <div className="h-36 flex items-center justify-center">
                            <ChartRenderer config={msg.chartRecommendation} dataset={dataset} height={140} />
                          </div>
                        </div>
                      )}

                      {/* Python code */}
                      {msg.pythonCode && (
                        <div className="mt-2.5 rounded-lg bg-[#05070c] border border-white/[0.06] overflow-hidden">
                          <div className="px-2.5 py-1 bg-white/[0.02] flex items-center justify-between border-b border-white/[0.04]">
                            <span className="text-[9px] font-mono text-slate-400 flex items-center gap-1">
                              <Code2 size={10} className="text-emerald-400" /> Python
                            </span>
                            <button
                              onClick={() => handleCopy(msg.pythonCode!, `py-${msg.id}`)}
                              className="text-slate-400 hover:text-white"
                            >
                              {copiedCodeId === `py-${msg.id}` ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
                            </button>
                          </div>
                          <pre className="p-2.5 text-[10px] font-mono text-emerald-300 overflow-x-auto">
                            <code>{msg.pythonCode}</code>
                          </pre>
                        </div>
                      )}

                      {/* SQL code */}
                      {msg.sqlQuery && (
                        <div className="mt-2.5 rounded-lg bg-[#05070c] border border-white/[0.06] overflow-hidden">
                          <div className="px-2.5 py-1 bg-white/[0.02] flex items-center justify-between border-b border-white/[0.04]">
                            <span className="text-[9px] font-mono text-slate-400 flex items-center gap-1">
                              <Database size={10} className="text-cyan-400" /> SQL
                            </span>
                            <button
                              onClick={() => handleCopy(msg.sqlQuery!, `sql-${msg.id}`)}
                              className="text-slate-400 hover:text-white"
                            >
                              {copiedCodeId === `sql-${msg.id}` ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
                            </button>
                          </div>
                          <pre className="p-2.5 text-[10px] font-mono text-cyan-300 overflow-x-auto">
                            <code>{msg.sqlQuery}</code>
                          </pre>
                        </div>
                      )}
                    </div>

                    {/* Suggested follow ups */}
                    {isAi && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1 max-w-[85%]">
                        {msg.suggestedFollowUps.map((prompt, pIdx) => (
                          <button
                            key={pIdx}
                            onClick={() => handleSend(prompt)}
                            className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] text-slate-400 hover:text-slate-200 transition-colors text-left flex items-center gap-1"
                          >
                            <span>{prompt}</span>
                            <ArrowRight size={9} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-2 text-slate-400 text-xs py-2 px-1">
                  <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                  <span>Synthesizing answer with {selectedModel}...</span>
                </div>
              )}
              <div ref={scrollEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-white/[0.06]">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Ask any question about your data..."
                  disabled={isLoading}
                  className="flex-1 px-3 py-1.5 text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputQuery.trim() || isLoading}
                  className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-white transition-colors"
                >
                  <Send size={13} />
                </button>
              </form>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
