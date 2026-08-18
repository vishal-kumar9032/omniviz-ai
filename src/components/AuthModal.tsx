'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signIn } from 'next-auth/react';
import { X, Sparkles, Shield, ArrowRight, Github, User, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [guestName, setGuestName] = useState('Data Explorer');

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
      onClose();
    } catch (err) {
      console.error('Guest sign in failed:', err);
      setLoadingProvider(null);
    }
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
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', duration: 0.35, bounce: 0.2 }}
            className="relative w-full max-w-md glass-dropdown rounded-2xl p-6 md:p-8 border border-slate-700/80 shadow-2xl z-10 overflow-hidden"
          >
            {/* Ambient background glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-brand-500/20 border border-brand-500/30 text-brand-400">
                    <Sparkles size={16} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-400">
                    OmniViz Intelligence
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">Access Platform</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Sign in with your enterprise identity or launch instant guest mode.
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              {/* Google OAuth Button */}
              <button
                onClick={() => handleOAuthSignIn('google')}
                disabled={!!loadingProvider}
                className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl bg-surface-50 hover:bg-surface-100 border border-slate-700 hover:border-slate-600 text-slate-100 text-sm font-medium transition-all shadow-sm group disabled:opacity-50"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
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
                <span>{loadingProvider === 'google' ? 'Authenticating...' : 'Continue with Google'}</span>
              </button>

              {/* GitHub OAuth Button */}
              <button
                onClick={() => handleOAuthSignIn('github')}
                disabled={!!loadingProvider}
                className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl bg-surface-50 hover:bg-surface-100 border border-slate-700 hover:border-slate-600 text-slate-100 text-sm font-medium transition-all shadow-sm group disabled:opacity-50"
              >
                <Github size={18} className="text-slate-200" />
                <span>{loadingProvider === 'github' ? 'Authenticating...' : 'Continue with GitHub'}</span>
              </button>

              <div className="relative my-4 flex items-center justify-center">
                <div className="border-t border-slate-800 w-full" />
                <span className="bg-slate-900 px-3 text-[11px] uppercase tracking-wider text-slate-500 font-semibold absolute">
                  or
                </span>
              </div>

              {/* 1-Click Guest Access */}
              <div className="p-4 rounded-xl bg-brand-500/10 border border-brand-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User size={15} className="text-brand-400" />
                    <span className="text-xs font-semibold text-brand-300">Instant Demo Mode</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1 font-medium">
                    <CheckCircle2 size={10} /> Zero Config
                  </span>
                </div>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter analyst name..."
                  className="w-full px-3 py-2 text-xs bg-slate-900/90 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 transition-colors"
                />
                <button
                  onClick={handleGuestSignIn}
                  disabled={!!loadingProvider}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition-all shadow-md shadow-brand-600/20 group"
                >
                  <span>{loadingProvider === 'guest' ? 'Entering Workspace...' : 'Launch Instant Session'}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            <div className="mt-5 text-center flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <Shield size={12} />
              <span>OAuth 2.0 PKCE Verified · Enterprise Security</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
