'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BarChart3,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Github,
  CheckCircle2,
  Lock,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [guestName, setGuestName] = useState('Data Analyst');

  const handleOAuthSignIn = async (provider: string) => {
    try {
      setLoadingProvider(provider);
      await signIn(provider, { callbackUrl: '/' });
    } catch (err) {
      console.error('Sign in failed:', err);
      setLoadingProvider(null);
    }
  };

  const handleGuestSignIn = async () => {
    try {
      setLoadingProvider('guest');
      await signIn('demo-guest', {
        username: guestName || 'Executive Analyst',
        callbackUrl: '/',
      });
      router.push('/');
    } catch (err) {
      console.error('Guest sign in failed:', err);
      setLoadingProvider(null);
    }
  };

  return (
    <div className="min-h-screen bg-mesh text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 p-[1px] shadow-sm">
            <div className="w-full h-full bg-[#0d121f] rounded-[7px] flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-indigo-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-sm tracking-tight text-white">OmniViz</span>
            <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-widest">AI</span>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs font-medium text-slate-400 hover:text-white flex items-center gap-1 transition-colors px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06]"
        >
          <span>Open Studio</span>
          <ChevronRight size={13} />
        </Link>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl w-full mx-auto px-6 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Side: Value proposition */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium">
            <Sparkles size={12} className="text-indigo-400" />
            <span>Autonomous Enterprise Data Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Intelligence Layer for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-cyan-300">
              Modern Data Analytics
            </span>
          </h1>

          <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
            Instantly turn raw CSV, Excel, and JSON datasets into executive KPI dashboards, statistical anomaly detection, and conversational insights powered by multi-model AI.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2 max-w-lg">
            {[
              'Groq LPU & Gemini Inference',
              '10+ Interactive Chart Types',
              'Automated Z-Score Outliers',
              '100% In-Browser Privacy',
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 size={13} className="text-emerald-400 flex-shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Clean Login Card */}
        <div className="lg:col-span-5">
          <div className="glass p-6 sm:p-8 rounded-2xl border border-white/[0.08] shadow-2xl space-y-5">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white tracking-tight">Sign In to OmniViz</h3>
              <p className="text-xs text-slate-400">
                Authenticate with OAuth or launch instant guest mode.
              </p>
            </div>

            <div className="space-y-2.5">
              {/* Google OAuth Button */}
              <button
                onClick={() => handleOAuthSignIn('google')}
                disabled={!!loadingProvider}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-200 text-xs font-medium transition-all group disabled:opacity-50"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.3-.8-.4-1.8-.4-2.8s.1-2 .4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                  />
                </svg>
                <span>{loadingProvider === 'google' ? 'Connecting...' : 'Continue with Google'}</span>
              </button>

              {/* GitHub OAuth Button */}
              <button
                onClick={() => handleOAuthSignIn('github')}
                disabled={!!loadingProvider}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-200 text-xs font-medium transition-all group disabled:opacity-50"
              >
                <Github size={15} className="text-slate-200" />
                <span>{loadingProvider === 'github' ? 'Connecting...' : 'Continue with GitHub'}</span>
              </button>

              <div className="relative my-3 flex items-center justify-center">
                <div className="border-t border-white/[0.06] w-full" />
                <span className="bg-[#0c111e] px-2 text-[10px] uppercase tracking-wider text-slate-500 font-medium absolute">
                  or quick access
                </span>
              </div>

              {/* Instant Guest Explore Mode */}
              <div className="p-3.5 rounded-xl bg-indigo-500/[0.06] border border-indigo-500/20 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-indigo-300">1-Click Demo Sandbox</span>
                  <span className="text-[10px] text-emerald-400 font-mono">Zero Setup</span>
                </div>

                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter analyst name..."
                  className="w-full px-3 py-1.5 text-xs bg-[#080b12] border border-white/[0.08] rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
                />

                <button
                  onClick={handleGuestSignIn}
                  disabled={!!loadingProvider}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-sm group"
                >
                  <span>{loadingProvider === 'guest' ? 'Entering Studio...' : 'Launch Instant Session'}</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-center gap-3 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck size={11} className="text-emerald-400" /> SOC2 Verified
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Lock size={10} className="text-indigo-400" /> AES-256
              </span>
              <span>·</span>
              <span>GDPR Ready</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-6 border-t border-white/[0.04] text-center text-xs text-slate-500 z-10">
        © 2026 OmniViz AI. Built for elite analytics and data intelligence teams.
      </footer>
    </div>
  );
}
