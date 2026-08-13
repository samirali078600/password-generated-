import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Trash2, CheckCircle2, AlertTriangle, Lock } from 'lucide-react';
import { Language } from '../types';
import { analyzePassword } from '../utils/analyzer';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface AnalyzerViewProps {
  currentLang: Language;
}

export const AnalyzerView: React.FC<AnalyzerViewProps> = ({ currentLang }) => {
  const t = currentLang === 'hi' ? hi : en;

  const [inputPassword, setInputPassword] = useState('');
  const [isRevealed, setIsRevealed] = useState(true);

  const analysis = analyzePassword(inputPassword);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            {t.navAnalyzer}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Cryptographic entropy evaluation & pattern recognition engine.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <Lock className="w-3 h-3" />
          <span>Local Engine</span>
        </div>
      </div>

      {/* Input Glass Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-4">
        
        <div className="relative">
          <label className="block text-xs font-mono font-bold text-slate-300 mb-2">
            Type or Paste Password to Analyze
          </label>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 focus-within:border-cyan-500 transition-colors">
            <input
              type={isRevealed ? 'text' : 'password'}
              value={inputPassword}
              onChange={(e) => setInputPassword(e.target.value)}
              placeholder="e.g. CorrectHorseBatteryStaple-2026!"
              className="flex-1 bg-transparent text-cyan-300 font-mono text-base sm:text-lg focus:outline-none placeholder-slate-600"
            />

            <button
              onClick={() => setIsRevealed(!isRevealed)}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title={isRevealed ? t.hide : t.reveal}
            >
              {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setInputPassword('')}
              disabled={!inputPassword}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-rose-400 disabled:opacity-30 transition-colors"
              title={t.clear}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Security Local Notice */}
        <p className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {t.localAnalysisNotice}
        </p>
      </div>

      {/* Results Section */}
      {inputPassword && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
          
          {/* Score & Breakdown Cards */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
                Overall Security Score
              </span>

              <div className="mt-3 flex items-baseline gap-3">
                <span
                  className={`text-5xl font-extrabold font-mono ${
                    analysis.score >= 90
                      ? 'text-emerald-400'
                      : analysis.score >= 70
                      ? 'text-cyan-400'
                      : analysis.score >= 50
                      ? 'text-amber-400'
                      : 'text-rose-400'
                  }`}
                >
                  {analysis.score}
                </span>
                <span className="text-xl font-mono text-slate-500">/ 100</span>
              </div>

              <span
                className={`inline-block mt-2 px-3 py-1 rounded-full font-mono text-xs font-bold ${
                  analysis.score >= 90
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : analysis.score >= 70
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : analysis.score >= 50
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}
              >
                {analysis.rating}
              </span>
            </div>

            {/* Score Component Meters */}
            <div className="space-y-3 font-mono text-xs pt-4 border-t border-slate-800">
              <div>
                <div className="flex justify-between mb-1 text-slate-300">
                  <span>Length Score</span>
                  <span>{analysis.breakdown.lengthScore}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-500"
                    style={{ width: `${analysis.breakdown.lengthScore}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1 text-slate-300">
                  <span>Complexity Score</span>
                  <span>{analysis.breakdown.complexityScore}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-indigo-400 transition-all duration-500"
                    style={{ width: `${analysis.breakdown.complexityScore}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1 text-slate-300">
                  <span>Uniqueness Score</span>
                  <span>{analysis.breakdown.uniquenessScore}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-500"
                    style={{ width: `${analysis.breakdown.uniquenessScore}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1 text-slate-300">
                  <span>Pattern Resistance</span>
                  <span>{analysis.breakdown.patternScore}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-purple-400 transition-all duration-500"
                    style={{ width: `${analysis.breakdown.patternScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Metrics & Recommendations */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Cryptographic Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Length</span>
                <p className="text-lg font-mono font-bold text-white mt-0.5">{analysis.length} chars</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Entropy</span>
                <p className="text-lg font-mono font-bold text-cyan-400 mt-0.5">{analysis.entropy} bits</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Pool Size</span>
                <p className="text-lg font-mono font-bold text-indigo-400 mt-0.5">{analysis.poolSize}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Variety</span>
                <p className="text-lg font-mono font-bold text-purple-400 mt-0.5">{analysis.diversityCount} / 4</p>
              </div>
            </div>

            {/* Recommendations & Warnings Box */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
              <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                Audit Recommendations
              </h3>

              <div className="space-y-2 font-mono text-xs">
                {analysis.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </div>
                ))}

                {analysis.warnings.map((warn, i) => (
                  <div key={i} className="flex items-start gap-2 text-amber-300 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/30">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{warn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
