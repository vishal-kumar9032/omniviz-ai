'use client';

import React, { useState } from 'react';
import {
  Layers,
  Hash,
  Type,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  BarChart2,
} from 'lucide-react';
import { Dataset, DataType } from '@/types';
import { detectAnomalies, formatMetricNumber } from '@/lib/data-processing';

interface DataSchemaViewerProps {
  dataset: Dataset;
}

export function DataSchemaViewer({ dataset }: DataSchemaViewerProps) {
  const [selectedColumn, setSelectedColumn] = useState<string>(dataset.columns[0]?.name || '');

  const activeColSchema = dataset.columns.find((c) => c.name === selectedColumn) || dataset.columns[0];
  const totalNulls = dataset.columns.reduce((a, c) => a + c.nullCount, 0);
  const totalCells = dataset.rowCount * dataset.columnCount || 1;
  const completeness = Number(((1 - totalNulls / totalCells) * 100).toFixed(1));
  const numericCols = dataset.columns.filter((c) => c.type === 'number');
  const anomalies = activeColSchema?.type === 'number' ? detectAnomalies(dataset.data, activeColSchema.name) : [];

  const getTypeBadge = (type: DataType) => {
    switch (type) {
      case 'number':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Numeric</span>;
      case 'date':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Date</span>;
      case 'category':
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Category</span>;
      default:
        return <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-500/10 text-slate-400 border border-slate-500/20">String</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Stat Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl glass border border-white/[0.06] space-y-1">
          <span className="text-[11px] font-medium text-slate-400">Total Dimensions</span>
          <div className="text-xl font-bold text-white font-mono">{dataset.columnCount} Features</div>
        </div>

        <div className="p-4 rounded-xl glass border border-white/[0.06] space-y-1">
          <span className="text-[11px] font-medium text-slate-400">Record Count</span>
          <div className="text-xl font-bold text-indigo-400 font-mono">{dataset.rowCount.toLocaleString()}</div>
        </div>

        <div className="p-4 rounded-xl glass border border-white/[0.06] space-y-1">
          <span className="text-[11px] font-medium text-slate-400">Data Integrity</span>
          <div className="text-xl font-bold text-emerald-400 font-mono flex items-center gap-1.5">
            <CheckCircle2 size={16} />
            <span>{completeness}%</span>
          </div>
        </div>

        <div className="p-4 rounded-xl glass border border-white/[0.06] space-y-1">
          <span className="text-[11px] font-medium text-slate-400">Quantitative Ratio</span>
          <div className="text-xl font-bold text-cyan-400 font-mono">{numericCols.length} / {dataset.columnCount}</div>
        </div>
      </div>

      {/* Column Schema Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Column List */}
        <div className="lg:col-span-4 p-4 rounded-2xl glass border border-white/[0.06] space-y-2 max-h-[500px] overflow-y-auto">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block px-1">
            Columns ({dataset.columns.length})
          </span>
          <div className="space-y-1">
            {dataset.columns.map((col) => {
              const isSelected = selectedColumn === col.name;
              return (
                <button
                  key={col.name}
                  onClick={() => setSelectedColumn(col.name)}
                  className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-indigo-600 text-white font-medium shadow-sm'
                      : 'hover:bg-white/[0.03] text-slate-300 bg-white/[0.01]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-xs block truncate">{col.name}</span>
                    <span className={`text-[10px] font-mono ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>
                      {col.uniqueCount} distinct · {col.nullCount} nulls
                    </span>
                  </div>
                  <div>{getTypeBadge(col.type)}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Column Deep Dive */}
        {activeColSchema && (
          <div className="lg:col-span-8 p-6 rounded-2xl glass border border-white/[0.06] space-y-6">
            <div className="flex items-start justify-between border-b border-white/[0.04] pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-white">{activeColSchema.name}</h3>
                  {getTypeBadge(activeColSchema.type)}
                </div>
                <p className="text-xs text-slate-400">
                  Statistical distribution profile for this attribute.
                </p>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-mono text-slate-500">Unique Values</span>
                <div className="text-base font-bold text-white font-mono">{activeColSchema.uniqueCount}</div>
              </div>
            </div>

            {/* Descriptive Statistics */}
            {activeColSchema.type === 'number' && (
              <div className="space-y-3">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <BarChart2 size={13} className="text-emerald-400" />
                  Statistical Metrics
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  <div className="p-3 bg-white/[0.02] rounded-xl border border-white/[0.04] text-center">
                    <span className="text-[10px] text-slate-400 uppercase">Min</span>
                    <div className="text-xs font-bold font-mono text-slate-100 mt-0.5">{formatMetricNumber(activeColSchema.min)}</div>
                  </div>
                  <div className="p-3 bg-white/[0.02] rounded-xl border border-white/[0.04] text-center">
                    <span className="text-[10px] text-slate-400 uppercase">Max</span>
                    <div className="text-xs font-bold font-mono text-slate-100 mt-0.5">{formatMetricNumber(activeColSchema.max)}</div>
                  </div>
                  <div className="p-3 bg-white/[0.02] rounded-xl border border-white/[0.04] text-center">
                    <span className="text-[10px] text-slate-400 uppercase">Mean</span>
                    <div className="text-xs font-bold font-mono text-emerald-400 mt-0.5">{formatMetricNumber(activeColSchema.mean)}</div>
                  </div>
                  <div className="p-3 bg-white/[0.02] rounded-xl border border-white/[0.04] text-center">
                    <span className="text-[10px] text-slate-400 uppercase">Median</span>
                    <div className="text-xs font-bold font-mono text-slate-100 mt-0.5">{formatMetricNumber(activeColSchema.median)}</div>
                  </div>
                  <div className="p-3 bg-white/[0.02] rounded-xl border border-white/[0.04] text-center">
                    <span className="text-[10px] text-slate-400 uppercase">Std Dev</span>
                    <div className="text-xs font-bold font-mono text-amber-400 mt-0.5">{formatMetricNumber(activeColSchema.std)}</div>
                  </div>
                </div>

                {/* Anomalies alert */}
                {anomalies.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-500/[0.08] border border-amber-500/20 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
                      <AlertTriangle size={13} />
                      <span>{anomalies.length} Potential Outliers (|z| &gt; 2.5)</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {anomalies.slice(0, 4).map((a, i) => (
                        <span key={i} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          Row #{a.index + 1}: {a.value}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Sample values */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Sample Values
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeColSchema.sampleValues.map((val, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.06] font-mono text-xs text-slate-200"
                  >
                    {String(val)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
