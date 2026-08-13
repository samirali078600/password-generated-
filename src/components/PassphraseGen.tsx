import React, { useState, useEffect, useCallback } from 'react';
import { BookOpenCheck, Copy, RefreshCw, Star, Trash2 } from 'lucide-react';
import { Language } from '../types';
import { generatePassphrase } from '../utils/crypto';
import { analyzePassword } from '../utils/analyzer';
import { addHistoryItem, toggleFavoriteItem, isPasswordFavorite } from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface PassphraseGenProps {
  currentLang: Language;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export const PassphraseGen: React.FC<PassphraseGenProps> = ({ currentLang, onToast }) => {
  const t = currentLang === 'hi' ? hi : en;

  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState('-');
  const [capitalize, setCapitalize] = useState(true);
  const [addNumber, setAddNumber] = useState(true);
  const [addSymbol, setAddSymbol] = useState(true);

  const [passphrase, setPassphrase] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  const handleGenerate = useCallback(() => {
    const newPhrase = generatePassphrase(wordCount, separator, capitalize, addNumber, addSymbol);
    setPassphrase(newPhrase);

    const a = analyzePassword(newPhrase);
    addHistoryItem({
      password: newPhrase,
      type: 'passphrase',
      score: a.score,
      rating: a.rating,
    });

    setIsFavorite(isPasswordFavorite(newPhrase));
  }, [wordCount, separator, capitalize, addNumber, addSymbol]);

  useEffect(() => {
    handleGenerate();
  }, []);

  const analysis = analyzePassword(passphrase);

  const handleCopy = () => {
    if (!passphrase) return;
    navigator.clipboard.writeText(passphrase);
    onToast(t.copied, 'success');
  };

  const handleToggleFav = () => {
    if (!passphrase) return;
    const isNowFav = toggleFavoriteItem({
      password: passphrase,
      type: 'passphrase',
      score: analysis.score,
      rating: analysis.rating,
    });
    setIsFavorite(isNowFav);
    onToast(isNowFav ? t.favorite : t.unfavorite, 'info');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <BookOpenCheck className="w-6 h-6 text-cyan-400" />
            {t.passphraseTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Generates memorable, high-entropy word combinations using localized EFF dictionaries.
          </p>
        </div>
      </div>

      {/* Main Glass Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
        
        {/* Passphrase Display */}
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 shadow-inner">
          <span className="font-mono text-lg sm:text-2xl font-bold text-cyan-300 break-all">
            {passphrase || 'Click Generate'}
          </span>

          <div className="flex items-center gap-1.5 shrink-0 bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button
              onClick={handleCopy}
              className="p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
              title={t.copy}
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={handleToggleFav}
              className={`p-2 rounded hover:bg-slate-800 transition-colors ${
                isFavorite ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'
              }`}
              title={t.favorite}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
            </button>
            <button
              onClick={handleGenerate}
              className="p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
              title={t.regenerate}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Strength stats */}
        {passphrase && (
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Strength Rating: <code className="text-emerald-400 font-bold">{analysis.rating} ({analysis.score}/100)</code></span>
            <span className="text-slate-400">Entropy: <code className="text-cyan-300">{analysis.entropy} bits</code></span>
          </div>
        )}

        {/* Controls */}
        <div className="space-y-4 pt-2 font-mono text-xs">
          
          {/* Word Count Slider */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-slate-300 font-bold">{t.wordCount}</label>
              <span className="text-cyan-400 font-bold">{wordCount} words</span>
            </div>
            <input
              type="range"
              min={3}
              max={12}
              value={wordCount}
              onChange={(e) => setWordCount(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Separator Selector */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-bold">{t.separator}</label>
            <div className="flex gap-2">
              {[
                { label: 'Hyphen (-)', val: '-' },
                { label: 'Underscore (_)', val: '_' },
                { label: 'Period (.)', val: '.' },
                { label: 'Space ( )', val: ' ' },
              ].map((sep) => (
                <button
                  key={sep.val}
                  onClick={() => setSeparator(sep.val)}
                  className={`flex-1 py-2 rounded-xl border text-xs transition-all ${
                    separator === sep.val
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {sep.label}
                </button>
              ))}
            </div>
          </div>

          {/* Checkbox Options */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={capitalize}
                onChange={(e) => setCapitalize(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
              />
              <span className="text-slate-200">{t.capitalize}</span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={addNumber}
                onChange={(e) => setAddNumber(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
              />
              <span className="text-slate-200">{t.addNumber}</span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={addSymbol}
                onChange={(e) => setAddSymbol(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
              />
              <span className="text-slate-200">{t.addSymbol}</span>
            </label>
          </div>

          <button
            onClick={handleGenerate}
            id="btn-generate-passphrase"
            className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Generate Passphrase</span>
          </button>
        </div>
      </div>
    </div>
  );
};
