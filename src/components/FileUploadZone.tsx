'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  UploadCloud,
  FileSpreadsheet,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Database,
  Layers,
  Zap,
} from 'lucide-react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { Dataset } from '@/types';
import { parseDatasetFromRaw } from '@/lib/data-processing';
import { SAMPLE_DATASETS, SampleDatasetDefinition } from '@/lib/sample-datasets';

interface FileUploadZoneProps {
  onDatasetLoaded: (dataset: Dataset) => void;
}

export function FileUploadZone({ onDatasetLoaded }: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processRows = (rows: Record<string, any>[], name: string, fileName?: string, fileSize?: string) => {
    try {
      if (!rows || rows.length === 0) {
        setErrorMessage('File contains no tabular records.');
        setIsLoading(false);
        return;
      }

      const cleanRows = rows.filter((r) => Object.values(r).some((v) => v !== null && v !== undefined && v !== ''));
      const dataset = parseDatasetFromRaw(cleanRows, name, fileName, fileSize);
      setIsLoading(false);
      onDatasetLoaded(dataset);
    } catch (err: any) {
      console.error('Failed to parse dataset:', err);
      setErrorMessage(err.message || 'Failed to process dataset');
      setIsLoading(false);
    }
  };

  const handleFile = (file: File) => {
    setIsLoading(true);
    setErrorMessage(null);

    const fileName = file.name;
    const fileSize = `${(file.size / 1024).toFixed(1)} KB`;
    const extension = fileName.split('.').pop()?.toLowerCase();

    if (extension === 'csv' || extension === 'tsv' || extension === 'txt') {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          processRows(results.data as Record<string, any>[], fileName.replace(/\.[^/.]+$/, ''), fileName, fileSize);
        },
        error: (error) => {
          setErrorMessage(`CSV Parsing Error: ${error.message}`);
          setIsLoading(false);
        },
      });
    } else if (extension === 'xlsx' || extension === 'xls') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const json = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet);
          processRows(json, fileName.replace(/\.[^/.]+$/, ''), fileName, fileSize);
        } catch (err: any) {
          setErrorMessage(`Excel Parsing Error: ${err.message}`);
          setIsLoading(false);
        }
      };
      reader.readAsArrayBuffer(file);
    } else if (extension === 'json') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = JSON.parse(e.target?.result as string);
          const rows = Array.isArray(content) ? content : [content];
          processRows(rows, fileName.replace(/\.[^/.]+$/, ''), fileName, fileSize);
        } catch (err: any) {
          setErrorMessage(`JSON Parsing Error: ${err.message}`);
          setIsLoading(false);
        }
      };
      reader.readAsText(file);
    } else {
      setErrorMessage('Unsupported format. Please upload CSV, Excel (.xlsx/.xls), or JSON.');
      setIsLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleSampleSelect = (sample: SampleDatasetDefinition) => {
    setIsLoading(true);
    setTimeout(() => {
      processRows(sample.data, sample.name, `${sample.id}.csv`, 'Sample Data');
    }, 150);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-10 py-6 sm:py-12">
      {/* Hero Headline with Clean Spacing */}
      <div className="text-center space-y-3">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium"
        >
          <Sparkles size={12} className="text-indigo-400" />
          <span>Autonomous AI Data Intelligence & Visualization</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Instant Executive Analytics <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-cyan-300">
            from any raw dataset
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed"
        >
          Drop your CSV, Excel, or JSON files to generate interactive dashboards, discover statistical anomalies, and query with multi-model AI.
        </motion.p>
      </div>

      {/* Modern Drag & Drop Zone */}
      <motion.div
        initial={{ opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative cursor-pointer rounded-2xl border transition-all duration-200 p-8 sm:p-12 text-center group ${
          isDragging
            ? 'border-indigo-400 bg-indigo-500/[0.08] shadow-xl shadow-indigo-500/10'
            : 'border-white/[0.08] hover:border-indigo-500/40 bg-white/[0.02] hover:bg-white/[0.04]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.tsv,.xlsx,.xls,.json"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFile(e.target.files[0]);
            }
          }}
        />

        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-105 group-hover:bg-indigo-500/20 transition-all">
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <UploadCloud size={26} />
            )}
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-semibold text-white">
              {isLoading ? 'Profiling schema and calculating statistics...' : 'Drop your dataset here or click to browse'}
            </h3>
            <p className="text-xs text-slate-400">
              Supports CSV, Excel (.xlsx, .xls), TSV, and JSON formats
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <ShieldCheck size={12} className="text-emerald-400" /> 100% In-Browser Privacy
            </span>
            <span>·</span>
            <span>Zero Data Storage</span>
            <span>·</span>
            <span>Up to 50MB</span>
          </div>
        </div>

        {errorMessage && (
          <div className="mt-4 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center justify-center gap-2 max-w-sm mx-auto">
            <AlertCircle size={14} />
            <span>{errorMessage}</span>
          </div>
        )}
      </motion.div>

      {/* 1-Click Ready Datasets Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Database size={14} className="text-indigo-400" />
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Or Try Ready-Made Datasets
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">1-Click Launch</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SAMPLE_DATASETS.map((sample, idx) => (
            <motion.div
              key={sample.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + idx * 0.05 }}
              onClick={() => handleSampleSelect(sample)}
              className="glass p-4 rounded-xl cursor-pointer hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all group flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-indigo-300 uppercase tracking-wider">
                    {sample.category}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {sample.rows} rows
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors">
                  {sample.name}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {sample.description}
                </p>
              </div>

              <div className="pt-3 flex items-center justify-between text-[11px] text-indigo-400 font-medium border-t border-white/[0.04] mt-3">
                <span className="text-slate-400 group-hover:text-slate-200 flex items-center gap-1">
                  <FileSpreadsheet size={12} /> Explore Now
                </span>
                <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
