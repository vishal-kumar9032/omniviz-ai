'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  FileDown,
  Image as ImageIcon,
  FileText,
  Database,
  Copy,
  Check,
} from 'lucide-react';
import { Dataset, ExecutiveReport } from '@/types';
import { exportToCsv } from '@/lib/data-processing';
import { generateAutoExecutiveReport } from '@/lib/chart-generator';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  dataset: Dataset;
}

export function ExportModal({ isOpen, onClose, dataset }: ExportModalProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const report = generateAutoExecutiveReport(dataset);

  const exportAsPng = async () => {
    setIsExporting(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const element = document.getElementById('executive-dashboard-root');
      if (!element) throw new Error('Dashboard element not found');

      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#080b12',
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${dataset.name}-dashboard.png`;
      link.click();
    } catch (err) {
      console.error('PNG Export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const exportAsPdf = async () => {
    setIsExporting(true);
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4',
      });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text(`OmniViz AI — Executive Report`, 40, 50);

      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(`Dataset: ${dataset.name} · ${dataset.rowCount} Records`, 40, 70);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 40, 85);

      doc.setLineWidth(0.5);
      doc.line(40, 95, 550, 95);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(`Executive Summary`, 40, 120);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      const splitSummary = doc.splitTextToSize(report.summary, 500);
      doc.text(splitSummary, 40, 140);

      let yPos = 140 + splitSummary.length * 13 + 15;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(`Key Quantitative Findings`, 40, yPos);
      yPos += 18;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      report.keyFindings.forEach((finding) => {
        const lines = doc.splitTextToSize(`• ${finding}`, 490);
        doc.text(lines, 40, yPos);
        yPos += lines.length * 13 + 4;
      });

      yPos += 10;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(`Strategic Recommendations`, 40, yPos);
      yPos += 18;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      report.recommendedActions.forEach((rec) => {
        const lines = doc.splitTextToSize(`• ${rec}`, 490);
        doc.text(lines, 40, yPos);
        yPos += lines.length * 13 + 4;
      });

      doc.save(`${dataset.name}-report.pdf`);
    } catch (err) {
      console.error('PDF Export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const copyMarkdownReport = () => {
    const md = `# OmniViz AI Executive Intelligence Report
**Dataset:** ${dataset.name} (${dataset.rowCount} rows, ${dataset.columnCount} columns)
**Date:** ${new Date().toLocaleDateString()}

## Executive Summary
${report.summary}

## Key Quantitative Findings
${report.keyFindings.map((f) => `- ${f}`).join('\n')}

## Strategic Recommendations
${report.recommendedActions.map((r) => `- ${r}`).join('\n')}
`;
    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="relative w-full max-w-md bg-[#0c111e]/95 rounded-2xl p-6 border border-white/[0.1] shadow-2xl z-10 space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-white">Export Intelligence</h3>
                <p className="text-xs text-slate-400">Select presentation or data format</p>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* PDF */}
              <button
                onClick={exportAsPdf}
                disabled={isExporting}
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-indigo-500/30 text-left transition-all space-y-1.5"
              >
                <FileText size={16} className="text-rose-400" />
                <h4 className="text-xs font-semibold text-slate-200">PDF Report</h4>
                <p className="text-[10px] text-slate-400">Executive summary document</p>
              </button>

              {/* PNG */}
              <button
                onClick={exportAsPng}
                disabled={isExporting}
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-indigo-500/30 text-left transition-all space-y-1.5"
              >
                <ImageIcon size={16} className="text-indigo-400" />
                <h4 className="text-xs font-semibold text-slate-200">Canvas PNG</h4>
                <p className="text-[10px] text-slate-400">High-res slide capture</p>
              </button>

              {/* CSV */}
              <button
                onClick={() => exportToCsv(dataset.data, `${dataset.name}-data.csv`)}
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-indigo-500/30 text-left transition-all space-y-1.5"
              >
                <Database size={16} className="text-emerald-400" />
                <h4 className="text-xs font-semibold text-slate-200">Clean CSV</h4>
                <p className="text-[10px] text-slate-400">Tabular spreadsheet records</p>
              </button>

              {/* Markdown */}
              <button
                onClick={copyMarkdownReport}
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-indigo-500/30 text-left transition-all space-y-1.5"
              >
                {copiedMd ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} className="text-cyan-400" />}
                <h4 className="text-xs font-semibold text-slate-200">{copiedMd ? 'Copied!' : 'Markdown'}</h4>
                <p className="text-[10px] text-slate-400">Copy text for Notion/Slack</p>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
