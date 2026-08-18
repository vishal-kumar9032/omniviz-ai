'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronDown, Check } from 'lucide-react';
import { AI_MODELS } from '@/lib/ai-engine';
import { AiModelConfig } from '@/types';

interface ModelSelectorProps {
  selectedModel: string;
  onSelectModel: (modelId: string) => void;
}

export function ModelSelector({ selectedModel, onSelectModel }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentConfig = AI_MODELS.find((m) => m.id === selectedModel) || AI_MODELS[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getSpeedColor = (speed: AiModelConfig['speed']) => {
    switch (speed) {
      case 'Ultra Fast':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Fast':
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      case 'Balanced':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'High Reasoning':
        return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] text-slate-200 text-xs font-medium transition-all shadow-sm group"
        title="Switch AI Inference Model"
      >
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          <span className="text-slate-400 hidden sm:inline">AI:</span>
          <span className="font-semibold text-slate-100 max-w-[120px] md:max-w-[170px] truncate">
            {currentConfig.name.split('(')[0]}
          </span>
        </div>
        <span className={`text-[9px] px-1 py-0.2 rounded border hidden md:inline font-mono ${getSpeedColor(currentConfig.speed)}`}>
          {currentConfig.speed}
        </span>
        <ChevronDown
          size={12}
          className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-indigo-400' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.12 }}
            className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#0c111e]/95 border border-white/[0.1] backdrop-blur-xl p-2 z-50 shadow-2xl space-y-1"
          >
            <div className="px-2.5 py-1.5 border-b border-white/[0.04]">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={11} className="text-indigo-400" />
                AI Inference Cascade
              </span>
            </div>

            <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
              {AI_MODELS.map((model) => {
                const isSelected = selectedModel === model.id;
                return (
                  <button
                    key={model.id}
                    onClick={() => {
                      onSelectModel(model.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-2 rounded-xl transition-all flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-indigo-600/20 border border-indigo-500/40 text-white'
                        : 'hover:bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium text-xs text-slate-100 truncate">{model.name}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 truncate">{model.description}</p>
                    </div>

                    <div className="flex-shrink-0">
                      {isSelected ? (
                        <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                          <Check size={9} strokeWidth={3} />
                        </div>
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-white/[0.15]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
