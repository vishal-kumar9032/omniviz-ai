'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Download,
  Hash,
  Type,
  Calendar,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Dataset, DataType } from '@/types';
import { exportToCsv, formatMetricNumber } from '@/lib/data-processing';

interface DataTableProps {
  dataset: Dataset;
}

export function DataTable({ dataset }: DataTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  const handleSort = (colName: string) => {
    if (sortColumn === colName) {
      if (sortDirection === 'asc') setSortDirection('desc');
      else {
        setSortColumn(null);
        setSortDirection('asc');
      }
    } else {
      setSortColumn(colName);
      setSortDirection('asc');
    }
  };

  const filteredData = useMemo(() => {
    let result = dataset.data;

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter((row) =>
        Object.values(row).some((val) => String(val ?? '').toLowerCase().includes(q))
      );
    }

    if (sortColumn) {
      result = [...result].sort((a, b) => {
        const valA = a[sortColumn];
        const valB = b[sortColumn];

        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortDirection === 'asc' ? valA - valB : valB - valA;
        }
        return sortDirection === 'asc'
          ? String(valA ?? '').localeCompare(String(valB ?? ''))
          : String(valB ?? '').localeCompare(String(valA ?? ''));
      });
    }

    return result;
  }, [dataset.data, searchTerm, sortColumn, sortDirection]);

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const getTypeIcon = (type: DataType) => {
    switch (type) {
      case 'number':
        return <Hash size={11} className="text-emerald-400" />;
      case 'date':
        return <Calendar size={11} className="text-cyan-400" />;
      case 'category':
        return <Layers size={11} className="text-indigo-400" />;
      default:
        return <Type size={11} className="text-slate-400" />;
    }
  };

  return (
    <div className="p-5 rounded-2xl glass border border-white/[0.06] space-y-4">
      {/* Table Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-white/[0.04] pb-3">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search table..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white/[0.03] border border-white/[0.06] rounded-lg text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <span className="text-[11px] text-slate-500 font-mono">
            {filteredData.length.toLocaleString()} rows
          </span>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="px-2.5 py-1.5 text-xs bg-white/[0.03] border border-white/[0.06] rounded-lg text-slate-300 focus:outline-none"
          >
            <option value={15}>15 rows</option>
            <option value={30}>30 rows</option>
            <option value={50}>50 rows</option>
          </select>

          <button
            onClick={() => exportToCsv(filteredData, `${dataset.name}-data.csv`)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-slate-300 transition-all"
          >
            <Download size={12} />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto rounded-xl border border-white/[0.04]">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/[0.02] text-slate-400 font-medium border-b border-white/[0.04]">
            <tr>
              <th className="py-2.5 px-3 w-10 text-slate-600 font-mono text-[10px]">#</th>
              {dataset.columns.map((col) => {
                const isSorted = sortColumn === col.name;
                return (
                  <th
                    key={col.name}
                    className="py-2.5 px-3 text-slate-300 cursor-pointer hover:bg-white/[0.02] transition-colors select-none group"
                    onClick={() => handleSort(col.name)}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {getTypeIcon(col.type)}
                        <span className="font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors">
                          {col.name}
                        </span>
                      </div>
                      <div className="text-slate-500">
                        {isSorted ? (
                          sortDirection === 'asc' ? (
                            <ArrowUp size={12} className="text-indigo-400" />
                          ) : (
                            <ArrowDown size={12} className="text-indigo-400" />
                          )
                        ) : (
                          <ArrowUpDown size={11} className="opacity-0 group-hover:opacity-60 transition-opacity" />
                        )}
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.03] text-slate-300">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-2 px-3 font-mono text-[10px] text-slate-600">
                    {(currentPage - 1) * pageSize + rowIdx + 1}
                  </td>
                  {dataset.columns.map((col) => {
                    const val = row[col.name];
                    const isNumber = col.type === 'number' && typeof val === 'number';
                    return (
                      <td key={col.name} className="py-2 px-3 whitespace-nowrap">
                        {val === null || val === undefined ? (
                          <span className="text-slate-600 italic">null</span>
                        ) : isNumber ? (
                          <span className="font-mono text-emerald-300/90">{formatMetricNumber(val)}</span>
                        ) : (
                          <span>{String(val)}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={dataset.columns.length + 1} className="py-8 text-center text-slate-500 text-xs">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
        <span className="text-[11px]">
          Showing {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} records
        </span>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 rounded bg-white/[0.03] border border-white/[0.06] text-slate-400 disabled:opacity-30"
          >
            <ChevronLeft size={13} />
          </button>
          <span className="px-2 py-0.5 text-xs text-slate-300 font-mono">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1 rounded bg-white/[0.03] border border-white/[0.06] text-slate-400 disabled:opacity-30"
          >
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
