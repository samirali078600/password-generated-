import React from 'react';
import { Shield, KeyRound, Wrench, Lock, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { Language, NavSection } from '../types';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface HeroSectionProps {
  currentLang: Language;
  onNavigate: (section: NavSection) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLang, onNavigate }) => {
  const t = currentLang === 'hi' ? hi : en;

  return (
    <section className="relative overflow-hidden py-8 md:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Headline & Action Buttons */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs shadow-lg shadow-cyan-950/40">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>{t.badgePrivate}</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t.heroHeading}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl">
            {t.heroSubtitle}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('generator')}
              id="hero-btn-generate"
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-mono font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              <KeyRound className="w-4 h-4" />
              <span>{t.heroBtnGenerate}</span>
            </button>

            <button
              onClick={() => onNavigate('tools')}
              id="hero-btn-tools"
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-white font-mono text-sm shadow-md hover:bg-slate-850 transition-all duration-200"
            >
              <Wrench className="w-4 h-4 text-cyan-400" />
              <span>{t.heroBtnTools}</span>
            </button>
          </div>

          {/* Floating Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <p className="text-xs font-mono font-bold text-cyan-400">{t.stat256Bit}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">AES-GCM Web Crypto</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <p className="text-xs font-mono font-bold text-emerald-400">{t.statLocal}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Zero network output</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <p className="text-xs font-mono font-bold text-indigo-400">{t.statNoAccount}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Instant browser launch</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <p className="text-xs font-mono font-bold text-purple-400">{t.statNoApi}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Pure client-side</p>
            </div>
          </div>
        </div>

        {/* Right Column: Animated Cyber Lock Illustration */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            
            {/* Outer Glowing Rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin-slow" />
            <div className="absolute inset-4 rounded-full border border-dashed border-indigo-500/30 animate-reverse-spin" />
            <div className="absolute inset-10 rounded-full bg-cyan-500/5 blur-xl" />

            {/* Cyber Lock Card */}
            <div className="relative z-10 w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-slate-900/90 border border-cyan-500/40 p-6 flex flex-col items-center justify-center shadow-2xl shadow-cyan-950/80 backdrop-blur-md group hover:border-cyan-400 transition-colors duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/30 mb-3">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Lock className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>

              <span className="font-mono text-xs font-bold text-white tracking-widest uppercase">
                Crypto Engine
              </span>
              <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                <CheckCircle2 className="w-3 h-3" /> Isolated Memory
              </span>
            </div>

            {/* Orbital Floating Badges */}
            <div className="absolute -top-2 left-0 px-2.5 py-1 rounded-lg bg-slate-900 border border-cyan-500/30 text-[10px] font-mono text-cyan-300 shadow-md">
              crypto.getRandomValues()
            </div>

            <div className="absolute -bottom-2 right-0 px-2.5 py-1 rounded-lg bg-slate-900 border border-indigo-500/30 text-[10px] font-mono text-indigo-300 shadow-md">
              PBKDF2 SHA-256
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
