'use client';

import React, { useState } from 'react';
import {
  FileCode2,
  Database,
  Code,
  Copy,
  Check,
  Play,
  Download,
  Terminal,
  AlertCircle,
} from 'lucide-react';
import { Dataset } from '@/types';

interface CodeWorkspaceProps {
  dataset: Dataset;
}

export function CodeWorkspace({ dataset }: CodeWorkspaceProps) {
  const [activeLang, setActiveLang] = useState<'python' | 'sql' | 'js'>('python');
  const [copied, setCopied] = useState(false);
  const [jsCode, setJsCode] = useState(
    `// In-browser transformation on 'data' array\nreturn data.filter(r => r.${dataset.columns[0]?.name} !== null)\n  .slice(0, 10);`
  );
  const [jsOutput, setJsOutput] = useState<string | null>(null);
  const [jsError, setJsError] = useState<string | null>(null);

  const numericCols = dataset.columns.filter((c) => c.type === 'number');
  const primaryMetric = numericCols[0]?.name || dataset.columns[1]?.name || 'value';
  const primaryDim = dataset.columns[0]?.name || 'category';

  const pythonCode = `# OmniViz AI — Automated Python Analytics
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# 1. Load Data
df = pd.read_csv("${dataset.fileName || 'dataset.csv'}")

# 2. Aggregation by ${primaryDim}
grouped = df.groupby("${primaryDim}")["${primaryMetric}"].agg(["count", "mean", "sum"]).reset_index()
grouped = grouped.sort_values(by="sum", ascending=False)

# 3. High-Resolution Visual Plot
plt.figure(figsize=(10, 5), dpi=300)
sns.set_theme(style="whitegrid")
sns.barplot(data=grouped.head(10), x="${primaryDim}", y="sum", palette="mako")

plt.title("${primaryMetric} by ${primaryDim}", fontsize=13, pad=12)
plt.xticks(rotation=25, ha="right")
plt.tight_layout()
plt.savefig("analysis_plot.png")
`;

  const sqlCode = `-- OmniViz AI — Warehouse SQL Query (PostgreSQL / Snowflake / BigQuery)
WITH base AS (
    SELECT
        ${dataset.columns.map((c) => `${c.name}`).join(',\n        ')}
    FROM
        analytics_raw.${dataset.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}
)
SELECT
    ${primaryDim},
    COUNT(*) AS records,
    SUM(${primaryMetric}) AS total_${primaryMetric.toLowerCase()},
    ROUND(AVG(${primaryMetric}), 2) AS avg_${primaryMetric.toLowerCase()}
FROM
    base
GROUP BY
    ${primaryDim}
ORDER BY
    total_${primaryMetric.toLowerCase()} DESC
LIMIT 25;
`;

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (code: string, filename: string) => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const runJsCode = () => {
    setJsError(null);
    setJsOutput(null);
    try {
      const sandboxFn = new Function('data', jsCode);
      const result = sandboxFn(dataset.data);
      setJsOutput(JSON.stringify(result, null, 2));
    } catch (err: any) {
      setJsError(err.message || 'Execution error');
    }
  };

  return (
    <div className="p-5 rounded-2xl glass border border-white/[0.06] space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.04] pb-3">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-emerald-400" />
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Code & Transformation</h3>
        </div>

        <div className="flex items-center gap-1 bg-white/[0.03] p-1 rounded-xl border border-white/[0.06]">
          <button
            onClick={() => setActiveLang('python')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activeLang === 'python' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Python
          </button>
          <button
            onClick={() => setActiveLang('sql')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activeLang === 'sql' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            SQL
          </button>
          <button
            onClick={() => setActiveLang('js')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activeLang === 'js' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            JS Sandbox
          </button>
        </div>
      </div>

      {/* Python View */}
      {activeLang === 'python' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-mono text-[11px]">Pandas / Seaborn Script</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(pythonCode)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] text-slate-300 text-xs"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={() => handleDownload(pythonCode, 'analysis.py')}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium"
              >
                <Download size={12} />
                <span>Download .py</span>
              </button>
            </div>
          </div>
          <div className="rounded-xl bg-[#05070c] border border-white/[0.06] p-4 font-mono text-xs text-emerald-300/90 overflow-x-auto">
            <pre>
              <code>{pythonCode}</code>
            </pre>
          </div>
        </div>
      )}

      {/* SQL View */}
      {activeLang === 'sql' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-mono text-[11px]">PostgreSQL / Snowflake / BigQuery SQL</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(sqlCode)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] text-slate-300 text-xs"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={() => handleDownload(sqlCode, 'query.sql')}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium"
              >
                <Download size={12} />
                <span>Download .sql</span>
              </button>
            </div>
          </div>
          <div className="rounded-xl bg-[#05070c] border border-white/[0.06] p-4 font-mono text-xs text-cyan-300/90 overflow-x-auto">
            <pre>
              <code>{sqlCode}</code>
            </pre>
          </div>
        </div>
      )}

      {/* JS Sandbox */}
      {activeLang === 'js' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-mono text-[11px]">Execute custom JS over records</span>
            <button
              onClick={runJsCode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
            >
              <Play size={12} />
              <span>Run Script</span>
            </button>
          </div>

          <textarea
            value={jsCode}
            onChange={(e) => setJsCode(e.target.value)}
            rows={4}
            className="w-full p-3 rounded-xl bg-[#05070c] border border-white/[0.06] font-mono text-xs text-amber-200 focus:outline-none focus:border-indigo-500"
          />

          {jsError && (
            <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle size={13} />
              <span>{jsError}</span>
            </div>
          )}

          {jsOutput && (
            <div className="p-3 rounded-xl bg-[#05070c] border border-white/[0.06] font-mono text-xs text-slate-200 max-h-48 overflow-auto">
              <pre>
                <code>{jsOutput}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
