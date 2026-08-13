import React from 'react';
import { Info, ShieldCheck, Cpu, Lock, Globe, CheckCircle2, AlertCircle } from 'lucide-react';
import { Language } from '../types';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface AboutViewProps {
  currentLang: Language;
}

export const AboutView: React.FC<AboutViewProps> = ({ currentLang }) => {
  const t = currentLang === 'hi' ? hi : en;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <Info className="w-6 h-6 text-cyan-400" />
            {t.aboutTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Architecture overview, cryptographic foundation, and privacy philosophy.
          </p>
        </div>
      </div>

      {/* Main Philosophy Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-5 font-mono text-xs">
        
        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 space-y-1">
          <span className="font-bold block text-sm">SecureGen X Architecture</span>
          <p className="font-sans text-xs text-slate-300 leading-relaxed">
            {t.disclaimerText}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h4 className="font-bold text-white text-sm">Web Crypto API</h4>
            <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
              Utilizes native browser entropy pools via <code className="text-cyan-300">crypto.getRandomValues()</code> for unbiased, CSPRNG random generation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <Lock className="w-5 h-5 text-indigo-400" />
            <h4 className="font-bold text-white text-sm">PBKDF2 & AES-GCM</h4>
            <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
              Vault entries are encrypted with 256-bit AES-GCM keys derived through 100,000 iterations of PBKDF2 SHA-256.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <Globe className="w-5 h-5 text-emerald-400" />
            <h4 className="font-bold text-white text-sm">Offline First</h4>
            <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
              Fully operational offline via Service Worker static asset caching with zero network dependencies.
            </p>
          </div>
        </div>

        {/* Mandated Disclaimer Notice */}
        <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 text-slate-300 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold">
            <AlertCircle className="w-4 h-4" />
            <span>Important Security Limitation & Disclaimer</span>
          </div>
          <p className="font-sans text-xs text-slate-300 leading-relaxed">
            {t.disclaimerNotice}
          </p>
        </div>
      </div>
    </div>
  );
};
