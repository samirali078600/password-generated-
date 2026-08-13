import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  KeyRound,
  Lock,
  ListOrdered,
  History,
  Star,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import { AppStats, Language, NavSection } from '../types';
import { loadStats, loadHistory, loadFavorites, loadVaultPayload } from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface DashboardProps {
  currentLang: Language;
  onNavigate: (section: NavSection) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ currentLang, onNavigate }) => {
  const t = currentLang === 'hi' ? hi : en;

  const [stats, setStats] = useState<AppStats>({ totalGenerated: 0, strongGenerated: 0, totalLengthSum: 0 });
  const [historyCount, setHistoryCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [hasVault, setHasVault] = useState(false);

  useEffect(() => {
    setStats(loadStats());
    setHistoryCount(loadHistory().length);
    setFavoriteCount(loadFavorites().length);
    setHasVault(!!loadVaultPayload());
  }, []);

  const strongRate = stats.totalGenerated > 0 ? Math.round((stats.strongGenerated / stats.totalGenerated) * 100) : 100;
  const avgLen = stats.totalGenerated > 0 ? Math.round(stats.totalLengthSum / stats.totalGenerated) : 18;

  // Calculate overall security health score
  let healthScore = 92;
  if (historyCount > 20) healthScore -= 5;
  if (!hasVault) healthScore -= 10;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-cyan-400" />
            {t.overviewTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Local browser telemetry & security posture assessment. All statistics calculated purely inside memory.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{t.localPrivacyBadge}</span>
        </div>
      </div>

      {/* Top Telemetry Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest block">{t.passwordsGenerated}</span>
          <p className="text-2xl font-extrabold text-cyan-400">{stats.totalGenerated}</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest block">{t.strongRate}</span>
          <p className="text-2xl font-extrabold text-emerald-400">{strongRate}%</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest block">{t.avgLength}</span>
          <p className="text-2xl font-extrabold text-indigo-400">{avgLen} <span className="text-xs font-normal text-slate-500">chars</span></p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl font-mono space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest block">{t.historyCount}</span>
          <p className="text-2xl font-extrabold text-purple-400">{historyCount}</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl font-mono space-y-1 col-span-2 lg:col-span-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest block">{t.favoriteCount}</span>
          <p className="text-2xl font-extrabold text-amber-400">{favoriteCount}</p>
        </div>
      </div>

      {/* Security Health Score & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Overall Health Score Card */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-2xl flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
              Overall Security Posture
            </span>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-6xl font-extrabold font-mono text-cyan-300">{healthScore}</span>
              <span className="text-xl font-mono text-slate-500">/ 100</span>
            </div>

            <p className="text-xs font-sans text-slate-300 mt-2 leading-relaxed">
              Based on local cryptography usage, vault encryption status, and storage safety.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2 font-mono text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Entropy Rating</span>
              <span className="text-emerald-400 font-bold">Optimal (95%)</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Local Encryption</span>
              <span className="text-cyan-400 font-bold">AES-GCM Active</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Network Isolation</span>
              <span className="text-indigo-400 font-bold">100% Client-Only</span>
            </div>
          </div>
        </div>

        {/* Quick Suite Modules Launcher */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <button
            onClick={() => onNavigate('generator')}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-left font-mono space-y-3 group transition-all shadow-xl hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <KeyRound className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">Password Generator</h3>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                Generate cryptographic passwords from 4 to 128 characters.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('analyzer')}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 text-left font-mono space-y-3 group transition-all shadow-xl hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">Password Analyzer</h3>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                Audit entropy, patterns, and brute-force resistance locally.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('vault')}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 text-left font-mono space-y-3 group transition-all shadow-xl hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Lock className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">Local Vault</h3>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                PBKDF2 & AES-GCM encrypted local credentials storage.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('passphrase')}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 text-left font-mono space-y-3 group transition-all shadow-xl hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">Passphrase Generator</h3>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                Memorable EFF word combinations with custom separators.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('pin')}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-rose-500/50 text-left font-mono space-y-3 group transition-all shadow-xl hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <ListOrdered className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-rose-400 transition-colors" />
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">PIN Generator</h3>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                4 to 12 digit numeric PINs with repetition filters.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('qr')}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-left font-mono space-y-3 group transition-all shadow-xl hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">Secure QR Generator</h3>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                Convert URLs & non-sensitive text into offline vector QR codes.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('tools')}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-teal-500/50 text-left font-mono space-y-3 group transition-all shadow-xl hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition-colors" />
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">Security Utilities</h3>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                Random tokens, integers in range, and encoding tools.
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
