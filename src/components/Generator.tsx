import React, { useState, useEffect, useCallback } from 'react';
import {
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  Star,
  Trash2,
  Sliders,
  Sparkles,
  Check,
  ShieldCheck,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { GeneratorOptions, HistoryItem, Language } from '../types';
import { generateSecurePassword } from '../utils/crypto';
import { analyzePassword } from '../utils/analyzer';
import { recordGeneratedPasswordStat, addHistoryItem, toggleFavoriteItem, isPasswordFavorite, DEFAULT_SETTINGS } from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface GeneratorProps {
  currentLang: Language;
  defaultOptions?: GeneratorOptions;
  autoClearSec?: number;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  maxLen?: number;
}

export const Generator: React.FC<GeneratorProps> = ({
  currentLang,
  defaultOptions = DEFAULT_SETTINGS.defaultOptions,
  autoClearSec = 30,
  onToast,
  maxLen = 128,
}) => {
  const t = currentLang === 'hi' ? hi : en;

  const [options, setOptions] = useState<GeneratorOptions>(defaultOptions);
  const [password, setPassword] = useState('');
  const [isRevealed, setIsRevealed] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isGeneratingAnim, setIsGeneratingAnim] = useState(false);

  // Generate password action
  const handleGenerate = useCallback(() => {
    setIsGeneratingAnim(true);
    const newPass = generateSecurePassword(options);
    setPassword(newPass);

    // Analyze & record stats
    const analysis = analyzePassword(newPass);
    recordGeneratedPasswordStat(newPass.length, analysis.score);

    // Save to local history if enabled
    addHistoryItem({
      password: newPass,
      type: 'password',
      score: analysis.score,
      rating: analysis.rating,
    });

    setIsFavorite(isPasswordFavorite(newPass));

    setTimeout(() => {
      setIsGeneratingAnim(false);
    }, 200);
  }, [options]);

  // Initial generate on mount
  useEffect(() => {
    handleGenerate();
  }, []);

  const analysis = analyzePassword(password);

  // Copy password to clipboard with optional auto-clear
  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);

    if (autoClearSec > 0) {
      onToast(t.copiedWithTimeout.replace('{sec}', autoClearSec.toString()), 'success');
      setTimeout(() => {
        navigator.clipboard.writeText('');
      }, autoClearSec * 1000);
    } else {
      onToast(t.copied, 'success');
    }
  };

  // Favorite toggle
  const handleToggleFav = () => {
    if (!password) return;
    const isNowFav = toggleFavoriteItem({
      password,
      type: 'password',
      score: analysis.score,
      rating: analysis.rating,
    });
    setIsFavorite(isNowFav);
    onToast(isNowFav ? t.favorite : t.unfavorite, 'info');
  };

  // Clear / Delete
  const handleClear = () => {
    setPassword('');
    setIsFavorite(false);
  };

  // Option toggle helper
  const updateOption = <K extends keyof GeneratorOptions>(key: K, value: GeneratorOptions[K]) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            {t.navGenerator}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Cryptographically secure random password generation powered by <code className="text-cyan-400">crypto.getRandomValues()</code>.
          </p>
        </div>
      </div>

      {/* Main Generator Glass Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-2xl shadow-cyan-950/60 backdrop-blur-xl space-y-6">
        
        {/* Password Display Box */}
        <div className="relative group">
          <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 overflow-hidden shadow-inner">
            <div className="flex-1 font-mono text-lg sm:text-2xl font-bold tracking-wider break-all text-cyan-300">
              {password ? (
                isRevealed ? (
                  <span className={isGeneratingAnim ? 'opacity-50 animate-pulse' : ''}>{password}</span>
                ) : (
                  <span className="text-slate-600 font-sans tracking-widest">
                    {'•'.repeat(Math.min(password.length, 32))}
                  </span>
                )
              ) : (
                <span className="text-slate-600 font-sans text-sm italic">Click Generate to create password</span>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-1.5 shrink-0 bg-slate-900/90 p-1 rounded-lg border border-slate-800">
              <button
                onClick={handleCopy}
                disabled={!password}
                id="btn-copy-main"
                className="p-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-cyan-400 disabled:opacity-30 transition-colors"
                title={t.copy}
              >
                <Copy className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsRevealed(!isRevealed)}
                disabled={!password}
                id="btn-reveal-main"
                className="p-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-cyan-400 disabled:opacity-30 transition-colors"
                title={isRevealed ? t.hide : t.reveal}
              >
                {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>

              <button
                onClick={handleToggleFav}
                disabled={!password}
                id="btn-fav-main"
                className={`p-2 rounded-md hover:bg-slate-800 transition-colors ${
                  isFavorite ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'
                }`}
                title={t.favorite}
              >
                <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
              </button>

              <button
                onClick={handleGenerate}
                id="btn-regenerate-main"
                className="p-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
                title={t.regenerate}
              >
                <RefreshCw className={`w-4 h-4 ${isGeneratingAnim ? 'animate-spin text-cyan-400' : ''}`} />
              </button>

              <button
                onClick={handleClear}
                disabled={!password}
                id="btn-clear-main"
                className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-rose-400 disabled:opacity-30 transition-colors"
                title={t.clear}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Strength Bar under password */}
          {password && (
            <div className="mt-2 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Strength:</span>
                <span
                  className={`font-bold ${
                    analysis.score >= 90
                      ? 'text-emerald-400'
                      : analysis.score >= 70
                      ? 'text-cyan-400'
                      : analysis.score >= 50
                      ? 'text-amber-400'
                      : 'text-rose-400'
                  }`}
                >
                  {analysis.rating} ({analysis.score}/100)
                </span>
              </div>
              <span className="text-slate-400">Entropy: <code className="text-cyan-300">{analysis.entropy} bits</code></span>
            </div>
          )}
        </div>

        {/* Controls Section */}
        <div className="space-y-5 pt-2">
          
          {/* Length Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <label className="text-slate-300 font-bold">{t.length}</label>
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold text-sm">
                {options.length} chars
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={maxLen || 128}
              value={options.length}
              onChange={(e) => updateOption('length', parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>4</span>
              <span>16</span>
              <span>32</span>
              <span>64</span>
              <span>128</span>
            </div>
          </div>

          {/* Character Group Checkboxes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: 'uppercase', label: t.uppercase, key: 'uppercase' as const },
              { id: 'lowercase', label: t.lowercase, key: 'lowercase' as const },
              { id: 'numbers', label: t.numbers, key: 'numbers' as const },
              { id: 'symbols', label: t.symbols, key: 'symbols' as const },
            ].map((group) => (
              <label
                key={group.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-all select-none"
              >
                <input
                  type="checkbox"
                  checked={options[group.key]}
                  onChange={(e) => updateOption(group.key, e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="font-mono text-xs text-slate-200">{group.label}</span>
              </label>
            ))}
          </div>

          {/* Advanced Options Accordion */}
          <div className="border-t border-slate-800/80 pt-4">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              id="btn-toggle-advanced"
              className="flex items-center justify-between w-full font-mono text-xs text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <span className="flex items-center gap-2 font-bold">
                <Sliders className="w-3.5 h-3.5" />
                {t.advancedOptions}
              </span>
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showAdvanced && (
              <div className="mt-3 space-y-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 font-mono text-xs animate-fade-in">
                
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={options.avoidSimilar}
                    onChange={(e) => updateOption('avoidSimilar', e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
                  />
                  <span className="text-slate-300">{t.avoidSimilar}</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={options.avoidAmbiguous}
                    onChange={(e) => updateOption('avoidAmbiguous', e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
                  />
                  <span className="text-slate-300">{t.avoidAmbiguous}</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={options.requireEachGroup}
                    onChange={(e) => updateOption('requireEachGroup', e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
                  />
                  <span className="text-slate-300">{t.requireEachGroup}</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1">
                    <label className="text-slate-400">{t.excludeChars}</label>
                    <input
                      type="text"
                      value={options.excludeChars}
                      onChange={(e) => updateOption('excludeChars', e.target.value)}
                      placeholder="e.g. @#$"
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400">{t.customSymbols}</label>
                    <input
                      type="text"
                      value={options.customSymbols}
                      onChange={(e) => updateOption('customSymbols', e.target.value)}
                      placeholder="e.g. !@#$%"
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* GENERATE SECURE PASSWORD MAIN BUTTON */}
          <button
            onClick={handleGenerate}
            id="btn-generate-main-action"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:via-indigo-500 hover:to-purple-500 text-slate-950 font-mono font-extrabold text-sm tracking-wider uppercase shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-98 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-slate-950" />
            <span>{t.generate}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
