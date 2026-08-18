'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  LineChart as LineIcon,
  PieChart as PieIcon,
  Layers,
  Sparkles,
  Sliders,
  Palette,
  Plus,
  Check,
} from 'lucide-react';
import { ChartConfig, ChartType, ColorTheme, Dataset, AggregationType } from '@/types';
import { ChartRenderer } from './ChartRenderer';

interface ChartCustomizerProps {
  dataset: Dataset;
  onAddChartToDashboard: (chart: ChartConfig) => void;
}

const CHART_TYPES: { type: ChartType; label: string; icon: any }[] = [
  { type: 'bar', label: 'Bar', icon: BarChart3 },
  { type: 'horizontal_bar', label: 'H-Bar', icon: BarChart3 },
  { type: 'line', label: 'Line', icon: LineIcon },
  { type: 'area', label: 'Area', icon: Layers },
  { type: 'donut', label: 'Donut', icon: PieIcon },
  { type: 'pie', label: 'Pie', icon: PieIcon },
  { type: 'composed', label: 'Combo', icon: BarChart3 },
  { type: 'radar', label: 'Radar', icon: Layers },
  { type: 'scatter', label: 'Scatter', icon: Sparkles },
];

const COLOR_THEMES: { id: ColorTheme; label: string; preview: string }[] = [
  { id: 'indigo', label: 'Indigo', preview: 'bg-indigo-500' },
  { id: 'emerald', label: 'Emerald', preview: 'bg-emerald-500' },
  { id: 'cyan', label: 'Cyan', preview: 'bg-cyan-500' },
  { id: 'rose', label: 'Rose', preview: 'bg-rose-500' },
  { id: 'amber', label: 'Amber', preview: 'bg-amber-500' },
  { id: 'violet', label: 'Violet', preview: 'bg-violet-500' },
  { id: 'sunset', label: 'Sunset', preview: 'bg-gradient-to-r from-indigo-500 to-amber-400' },
  { id: 'monochrome', label: 'Slate', preview: 'bg-slate-400' },
];

export function ChartCustomizer({ dataset, onAddChartToDashboard }: ChartCustomizerProps) {
  const numericCols = dataset.columns.filter((c) => c.type === 'number');
  const allCols = dataset.columns;

  const defaultX = allCols.find((c) => c.type !== 'number')?.name || allCols[0]?.name || '';
  const defaultY = numericCols[0]?.name || allCols[1]?.name || '';

  const [activeConfig, setActiveConfig] = useState<ChartConfig>({
    id: `custom-chart-${Date.now()}`,
    title: `${defaultY} by ${defaultX}`,
    description: `Analysis of ${defaultY} across ${defaultX}.`,
    type: 'bar',
    xAxis: defaultX,
    yAxis: defaultY,
    secondaryYAxis: '',
    aggregation: 'sum',
    colorTheme: 'indigo',
    sortBy: 'y',
    sortOrder: 'desc',
    limit: 15,
    showGrid: true,
    showLegend: true,
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleSaveToDashboard = () => {
    onAddChartToDashboard({
      ...activeConfig,
      id: `chart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Visual Configuration Panel */}
      <div className="lg:col-span-5 p-5 rounded-2xl glass border border-white/[0.06] space-y-5">
        <div className="flex items-center justify-between border-b border-white/[0.04] pb-3">
          <div className="flex items-center gap-2">
            <Sliders size={16} className="text-indigo-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Visual Chart Studio</h3>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <label className="text-[11px] font-medium text-slate-400">Chart Title</label>
          <input
            type="text"
            value={activeConfig.title}
            onChange={(e) => setActiveConfig({ ...activeConfig, title: e.target.value })}
            className="w-full px-3 py-1.5 text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg text-slate-200 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {/* Chart Type Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-medium text-slate-400">Graph Type</label>
          <div className="grid grid-cols-3 gap-1.5">
            {CHART_TYPES.map((item) => {
              const isSelected = activeConfig.type === item.type;
              const Icon = item.icon;
              return (
                <button
                  key={item.type}
                  onClick={() => setActiveConfig({ ...activeConfig, type: item.type })}
                  className={`flex items-center gap-1.5 p-2 rounded-lg text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                      : 'bg-white/[0.02] text-slate-400 hover:text-slate-200 border border-white/[0.04]'
                  }`}
                >
                  <Icon size={13} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dimension & Metric */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">X-Axis</label>
            <select
              value={activeConfig.xAxis}
              onChange={(e) => setActiveConfig({ ...activeConfig, xAxis: e.target.value })}
              className="w-full px-2.5 py-1.5 text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg text-slate-200 focus:outline-none"
            >
              {allCols.map((c) => (
                <option key={c.name} value={c.name} className="bg-[#0f1523]">
                  {c.name} ({c.type})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">Y-Axis</label>
            <select
              value={activeConfig.yAxis}
              onChange={(e) => setActiveConfig({ ...activeConfig, yAxis: e.target.value })}
              className="w-full px-2.5 py-1.5 text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg text-slate-200 focus:outline-none"
            >
              {allCols.map((c) => (
                <option key={c.name} value={c.name} className="bg-[#0f1523]">
                  {c.name} ({c.type})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Aggregation & Secondary */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">Aggregation</label>
            <select
              value={activeConfig.aggregation}
              onChange={(e) => setActiveConfig({ ...activeConfig, aggregation: e.target.value as AggregationType })}
              className="w-full px-2.5 py-1.5 text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg text-slate-200 focus:outline-none"
            >
              <option value="sum" className="bg-[#0f1523]">SUM (Total)</option>
              <option value="avg" className="bg-[#0f1523]">AVERAGE</option>
              <option value="count" className="bg-[#0f1523]">COUNT</option>
              <option value="min" className="bg-[#0f1523]">MIN</option>
              <option value="max" className="bg-[#0f1523]">MAX</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">Secondary Metric</label>
            <select
              value={activeConfig.secondaryYAxis || ''}
              onChange={(e) => setActiveConfig({ ...activeConfig, secondaryYAxis: e.target.value || undefined })}
              className="w-full px-2.5 py-1.5 text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg text-slate-200 focus:outline-none"
            >
              <option value="" className="bg-[#0f1523]">None</option>
              {numericCols.map((c) => (
                <option key={c.name} value={c.name} className="bg-[#0f1523]">
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Color Palette */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
            <Palette size={12} className="text-indigo-400" />
            Color Theme
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {COLOR_THEMES.map((theme) => {
              const isSelected = activeConfig.colorTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => setActiveConfig({ ...activeConfig, colorTheme: theme.id })}
                  className={`flex items-center gap-1.5 p-1.5 rounded-lg text-[11px] border transition-all ${
                    isSelected
                      ? 'border-indigo-400 bg-indigo-500/10 text-white font-medium'
                      : 'border-white/[0.04] bg-white/[0.02] text-slate-400 hover:border-white/[0.08]'
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${theme.preview}`} />
                  <span className="truncate">{theme.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Chart Preview Canvas */}
      <div className="lg:col-span-7 space-y-4">
        <div className="p-6 rounded-2xl glass border border-white/[0.06] shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.04] pb-3">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
                Live Studio Canvas
              </span>
              <h3 className="text-sm font-bold text-white mt-0.5">{activeConfig.title}</h3>
            </div>

            <button
              onClick={handleSaveToDashboard}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${
                isSaved
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              {isSaved ? (
                <>
                  <Check size={13} />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <Plus size={13} />
                  <span>Pin to Dashboard</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-2 min-h-[340px] flex items-center justify-center">
            <ChartRenderer config={activeConfig} dataset={dataset} height={340} />
          </div>

          <div className="border-t border-white/[0.04] pt-2 flex items-center justify-between text-[11px] text-slate-500">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeConfig.showGrid}
                  onChange={(e) => setActiveConfig({ ...activeConfig, showGrid: e.target.checked })}
                  className="rounded bg-white/[0.04] border-white/[0.08] text-indigo-500 focus:ring-0"
                />
                <span>Grid Lines</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeConfig.showLegend}
                  onChange={(e) => setActiveConfig({ ...activeConfig, showLegend: e.target.checked })}
                  className="rounded bg-white/[0.04] border-white/[0.08] text-indigo-500 focus:ring-0"
                />
                <span>Legend</span>
              </label>
            </div>
            <span className="font-mono">{activeConfig.aggregation.toUpperCase()} ({activeConfig.yAxis})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
