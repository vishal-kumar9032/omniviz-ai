'use client';

import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ChartConfig, ColorTheme, Dataset } from '@/types';
import { aggregateData, formatMetricNumber } from '@/lib/data-processing';
import { Sparkles, TrendingUp } from 'lucide-react';

interface ChartRendererProps {
  config: ChartConfig;
  dataset: Dataset;
  height?: number | string;
}

const PALETTES: Record<ColorTheme, string[]> = {
  indigo: ['#6366f1', '#818cf8', '#4f46e5', '#a5b4fc', '#3730a3'],
  emerald: ['#10b981', '#34d399', '#059669', '#6ee7b7', '#047857'],
  cyan: ['#06b6d4', '#22d3ee', '#0891b2', '#67e8f9', '#0e7490'],
  rose: ['#f43f5e', '#fb7185', '#e11d48', '#fda4af', '#be123c'],
  amber: ['#f59e0b', '#fbbf24', '#d97706', '#fcd34d', '#b45309'],
  violet: ['#8b5cf6', '#a78bfa', '#7c3aed', '#c4b5fd', '#6d28d9'],
  sunset: ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'],
  monochrome: ['#94a3b8', '#cbd5e1', '#64748b', '#e2e8f0', '#475569'],
};

// Clean Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 rounded-xl bg-[#0f1523]/95 border border-white/[0.1] shadow-2xl text-xs space-y-1 z-50 backdrop-blur-md">
        <p className="font-semibold text-slate-200 border-b border-white/[0.06] pb-1 mb-1">{label || payload[0]?.name}</p>
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
              <span>{entry.name || 'Value'}:</span>
            </span>
            <span className="font-mono font-medium text-slate-100">{formatMetricNumber(entry.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function ChartRenderer({ config, dataset, height = 300 }: ChartRendererProps) {
  const colors = PALETTES[config.colorTheme || 'indigo'] || PALETTES.indigo;

  const chartData = useMemo(() => {
    if (config.customData && config.customData.length > 0) {
      return config.customData;
    }
    return aggregateData(
      dataset.data,
      config.xAxis,
      config.yAxis,
      config.aggregation || 'sum',
      config.secondaryYAxis,
      config.groupBy,
      config.sortBy || 'none',
      config.sortOrder || 'desc',
      config.limit || 20
    );
  }, [dataset.data, config]);

  if (!chartData || chartData.length === 0) {
    return (
      <div
        className="w-full flex flex-col items-center justify-center text-slate-500 text-xs p-6 bg-white/[0.01] rounded-xl border border-white/[0.04]"
        style={{ height }}
      >
        <Sparkles size={16} className="mb-1 text-slate-600 animate-pulse" />
        <span>No plottable records for "{config.xAxis}" & "{config.yAxis}"</span>
      </div>
    );
  }

  // Render KPI Card
  if (config.type === 'kpi_card') {
    const total = chartData.reduce((acc, curr) => acc + (curr[config.yAxis] || 0), 0);
    const avg = total / (chartData.length || 1);
    return (
      <div className="w-full h-full flex flex-col justify-center p-5 bg-white/[0.02] rounded-xl border border-white/[0.06] space-y-2">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{config.title}</span>
        <div className="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">
          {formatMetricNumber(total)}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-400">
          <TrendingUp size={13} />
          <span>Avg: {formatMetricNumber(avg)} per {config.xAxis}</span>
        </div>
      </div>
    );
  }

  // Render Bar Chart
  if (config.type === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 20 }}>
          {config.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />}
          <XAxis
            dataKey={config.xAxis}
            stroke="#64748b"
            fontSize={10}
            tickLine={false}
            interval="preserveStartEnd"
            angle={-15}
            textAnchor="end"
          />
          <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={formatMetricNumber} />
          <Tooltip content={<CustomTooltip />} />
          {config.showLegend && <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} />}
          <Bar
            dataKey={config.yAxis}
            fill={colors[0]}
            radius={[4, 4, 0, 0]}
            animationDuration={600}
          />
          {config.secondaryYAxis && (
            <Bar
              dataKey={config.secondaryYAxis}
              fill={colors[1]}
              radius={[4, 4, 0, 0]}
              animationDuration={600}
            />
          )}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // Render Horizontal Bar
  if (config.type === 'horizontal_bar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart layout="vertical" data={chartData} margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
          {config.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />}
          <XAxis type="number" stroke="#64748b" fontSize={10} tickFormatter={formatMetricNumber} />
          <YAxis dataKey={config.xAxis} type="category" stroke="#64748b" fontSize={10} width={70} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey={config.yAxis} fill={colors[0]} radius={[0, 4, 4, 0]} animationDuration={600} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // Render Line Chart
  if (config.type === 'line') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 20 }}>
          {config.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />}
          <XAxis
            dataKey={config.xAxis}
            stroke="#64748b"
            fontSize={10}
            tickLine={false}
            interval="preserveStartEnd"
            angle={-15}
            textAnchor="end"
          />
          <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={formatMetricNumber} />
          <Tooltip content={<CustomTooltip />} />
          {config.showLegend && <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} />}
          <Line
            type="monotone"
            dataKey={config.yAxis}
            stroke={colors[0]}
            strokeWidth={2}
            dot={{ r: 2.5, fill: colors[0] }}
            activeDot={{ r: 5, stroke: '#fff', strokeWidth: 1.5 }}
            animationDuration={600}
          />
          {config.secondaryYAxis && (
            <Line
              type="monotone"
              dataKey={config.secondaryYAxis}
              stroke={colors[1]}
              strokeWidth={2}
              dot={{ r: 2.5, fill: colors[1] }}
              animationDuration={600}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    );
  }

  // Render Area Chart
  if (config.type === 'area') {
    const gradId = `areaGrad-${config.id.replace(/[^a-zA-Z0-9]/g, '')}`;
    return (
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 20 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors[0]} stopOpacity={0.35} />
              <stop offset="95%" stopColor={colors[0]} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          {config.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />}
          <XAxis
            dataKey={config.xAxis}
            stroke="#64748b"
            fontSize={10}
            tickLine={false}
            interval="preserveStartEnd"
            angle={-15}
            textAnchor="end"
          />
          <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={formatMetricNumber} />
          <Tooltip content={<CustomTooltip />} />
          {config.showLegend && <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} />}
          <Area
            type="monotone"
            dataKey={config.yAxis}
            stroke={colors[0]}
            strokeWidth={2}
            fillOpacity={1}
            fill={`url(#${gradId})`}
            animationDuration={600}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  // Render Pie / Donut Chart
  if (config.type === 'pie' || config.type === 'donut') {
    const isDonut = config.type === 'donut';
    return (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Tooltip content={<CustomTooltip />} />
          {config.showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
          <Pie
            data={chartData}
            dataKey={config.yAxis}
            nameKey={config.xAxis}
            cx="50%"
            cy="50%"
            innerRadius={isDonut ? 50 : 0}
            outerRadius={85}
            paddingAngle={isDonut ? 2 : 1}
            animationDuration={600}
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} stroke="rgba(8, 11, 18, 0.8)" />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    );
  }

  // Render Radar Chart
  if (config.type === 'radar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis dataKey={config.xAxis} stroke="#64748b" fontSize={9} />
          <PolarRadiusAxis stroke="#475569" fontSize={8} />
          <Radar
            name={config.yAxis}
            dataKey={config.yAxis}
            stroke={colors[0]}
            fill={colors[0]}
            fillOpacity={0.3}
            animationDuration={600}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    );
  }

  // Render Composed Chart (Bar + Line)
  if (config.type === 'composed') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 20 }}>
          {config.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />}
          <XAxis
            dataKey={config.xAxis}
            stroke="#64748b"
            fontSize={10}
            tickLine={false}
            interval="preserveStartEnd"
            angle={-15}
            textAnchor="end"
          />
          <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={formatMetricNumber} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} />
          <Bar dataKey={config.yAxis} fill={colors[0]} radius={[4, 4, 0, 0]} animationDuration={600} />
          {config.secondaryYAxis && (
            <Line
              type="monotone"
              dataKey={config.secondaryYAxis}
              stroke={colors[1]}
              strokeWidth={2}
              dot={{ r: 3, fill: colors[1] }}
              animationDuration={600}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    );
  }

  // Render Scatter Chart
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart margin={{ top: 10, right: 10, left: -15, bottom: 20 }}>
        {config.showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />}
        <XAxis dataKey={config.xAxis} name={config.xAxis} stroke="#64748b" fontSize={10} tickFormatter={formatMetricNumber} />
        <YAxis dataKey={config.yAxis} name={config.yAxis} stroke="#64748b" fontSize={10} tickFormatter={formatMetricNumber} />
        <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
        <Scatter name={`${config.xAxis} vs ${config.yAxis}`} data={chartData} fill={colors[0]} animationDuration={600} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
