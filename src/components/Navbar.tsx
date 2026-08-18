'use client';

import React from 'react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import {
  BarChart3,
  Bot,
  Layers,
  Table,
  FileCode2,
  Share2,
  UploadCloud,
  LogOut,
  User,
  Sparkles,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';
import { Dataset } from '@/types';
import { ModelSelector } from './ModelSelector';

export type TabType = 'dashboard' | 'charts' | 'data' | 'schema' | 'code';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  dataset: Dataset | null;
  selectedModel: string;
  onSelectModel: (modelId: string) => void;
  onOpenAuth: () => void;
  onOpenChat: () => void;
  onOpenExport: () => void;
  onNewUpload: () => void;
  isChatOpen: boolean;
}

export function Navbar({
  activeTab,
  setActiveTab,
  dataset,
  selectedModel,
  onSelectModel,
  onOpenAuth,
  onOpenChat,
  onOpenExport,
  onNewUpload,
  isChatOpen,
}: NavbarProps) {
  const { data: session } = useSession();

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Executive Board', icon: <LayoutDashboard size={14} /> },
    { id: 'charts', label: 'Chart Studio', icon: <BarChart3 size={14} /> },
    { id: 'data', label: 'Data Grid', icon: <Table size={14} /> },
    { id: 'schema', label: 'Schema Audit', icon: <Layers size={14} /> },
    { id: 'code', label: 'Python & SQL', icon: <FileCode2 size={14} /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[#080b12]/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          {/* Logo & Dataset Context */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 p-[1px] shadow-sm">
                <div className="w-full h-full bg-[#0d121f] rounded-[7px] flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold text-sm tracking-tight text-white">OmniViz</span>
                <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-widest">AI</span>
              </div>
            </Link>

            {dataset && (
              <div className="hidden md:flex items-center gap-2 pl-3 border-l border-white/[0.08]">
                <span className="text-xs text-slate-300 font-medium max-w-[140px] truncate">{dataset.name}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                  {dataset.rowCount.toLocaleString()} rows
                </span>
              </div>
            )}
          </div>

          {/* Center Navigation Tabs (when dataset is loaded) */}
          {dataset && (
            <nav className="hidden lg:flex items-center gap-1 bg-white/[0.02] p-1 rounded-xl border border-white/[0.06]">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600/90 text-white shadow-sm font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Model Selector */}
            <ModelSelector selectedModel={selectedModel} onSelectModel={onSelectModel} />

            {dataset && (
              <>
                <button
                  onClick={onNewUpload}
                  className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] transition-all"
                  title="Upload another file"
                >
                  <UploadCloud size={13} className="text-slate-400" />
                  <span>New</span>
                </button>

                <button
                  onClick={onOpenExport}
                  className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] transition-all"
                  title="Export dashboard"
                >
                  <Share2 size={13} className="text-slate-400" />
                  <span>Export</span>
                </button>

                {/* AI Chat Button */}
                <button
                  onClick={onOpenChat}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isChatOpen
                      ? 'bg-indigo-600 text-white ring-1 ring-indigo-400'
                      : 'bg-indigo-600/80 hover:bg-indigo-600 text-white shadow-sm'
                  }`}
                >
                  <Sparkles size={13} />
                  <span className="hidden sm:inline">AI Analyst</span>
                </button>
              </>
            )}

            {/* Auth Link / Session */}
            {session ? (
              <div className="flex items-center gap-2 pl-2 border-l border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  {session.user?.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name || 'User'}
                      className="w-6 h-6 rounded-full ring-1 ring-white/20 object-cover"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-[10px]">
                      {session.user?.name?.[0] || 'U'}
                    </div>
                  )}
                  <span className="text-xs text-slate-300 hidden xl:inline max-w-[90px] truncate">
                    {session.user?.name || 'User'}
                  </span>
                </div>
                <button
                  onClick={() => signOut()}
                  className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                  title="Sign Out"
                >
                  <LogOut size={13} />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-slate-200 transition-all"
              >
                <User size={13} className="text-slate-400" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Tab Bar */}
        {dataset && (
          <div className="lg:hidden flex items-center gap-1 overflow-x-auto py-2 border-t border-white/[0.06] scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200 bg-white/[0.02]'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
