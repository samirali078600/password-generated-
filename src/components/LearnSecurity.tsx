import React, { useState } from 'react';
import { GraduationCap, BookOpen, KeyRound, ShieldAlert, Cpu, Layers, Lock } from 'lucide-react';
import { Language } from '../types';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface LearnSecurityProps {
  currentLang: Language;
}

export const LearnSecurity: React.FC<LearnSecurityProps> = ({ currentLang }) => {
  const t = currentLang === 'hi' ? hi : en;

  const [calcLength, setCalcLength] = useState(16);
  const [calcPool, setCalcPool] = useState(94);

  const calcEntropy = Math.round(calcLength * Math.log2(calcPool) * 10) / 10;
  const combinations = Math.pow(calcPool, calcLength);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-cyan-400" />
            {t.learnTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Interactive guide to information theory, password entropy, and modern defense strategy.
          </p>
        </div>
      </div>

      {/* Interactive Entropy Calculator Box */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-2xl space-y-5 font-mono text-xs">
        <h3 className="font-bold text-cyan-300 text-sm flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          Interactive Entropy Simulator: <code className="text-white font-bold">{calcEntropy} bits</code>
        </h3>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="text-slate-400 font-bold block mb-1">Password Length: {calcLength} chars</span>
            <input
              type="range"
              min={4}
              max={64}
              value={calcLength}
              onChange={(e) => setCalcLength(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          <div>
            <span className="text-slate-400 font-bold block mb-1">Character Pool Size: {calcPool}</span>
            <input
              type="range"
              min={10}
              max={95}
              value={calcPool}
              onChange={(e) => setCalcPool(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
          <p className="text-slate-300 leading-relaxed">
            Formula: <code className="text-cyan-400 font-bold">E = L × log₂(N)</code>
          </p>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            A password with {calcLength} characters drawn from a pool of {calcPool} possible characters yields {calcEntropy} bits of entropy.
            This represents over <code className="text-emerald-400 font-bold">2^{calcEntropy}</code> possible guesses.
          </p>
        </div>
      </div>

      {/* Educational Modules Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 font-mono font-bold text-cyan-400 text-sm">
            <KeyRound className="w-4 h-4" />
            <span>Why Length Over Complexity?</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Adding a single extra character to a password increases brute-force search space exponentially (multiplying total possibilities by the pool size), whereas swapping a lowercase letter for a symbol only expands the pool linearly.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 font-mono font-bold text-rose-400 text-sm">
            <ShieldAlert className="w-4 h-4" />
            <span>The Danger of Password Reuse</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            When a single online service suffers a data breach, automated credential stuffing bots test breached email/password pairs across thousands of other platforms within minutes. Unique passwords isolate breach exposure.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 font-mono font-bold text-indigo-400 text-sm">
            <Layers className="w-4 h-4" />
            <span>What are Passphrases?</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Passphrases chain multiple random dictionary words together (e.g. <i>"Forest-Moon-River-82!"</i>). They achieve massive entropy while remaining human-memorable and resistant to keyloggers or dictionary attacks.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 font-mono font-bold text-emerald-400 text-sm">
            <Lock className="w-4 h-4" />
            <span>Why Multi-Factor Authentication (MFA)?</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            MFA introduces a second distinct factor (something you have, like a hardware security key or TOTP authenticator app), ensuring that even if a password is breached, an attacker cannot access your account.
          </p>
        </div>
      </div>
    </div>
  );
};
