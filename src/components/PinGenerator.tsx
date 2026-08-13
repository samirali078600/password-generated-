import React, { useState, useEffect, useCallback } from 'react';
import { Hash, Copy, RefreshCw, Star } from 'lucide-react';
import { Language } from '../types';
import { generatePin } from '../utils/crypto';
import { addHistoryItem, toggleFavoriteItem, isPasswordFavorite } from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface PinGeneratorProps {
  currentLang: Language;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export const PinGenerator: React.FC<PinGeneratorProps> = ({ currentLang, onToast }) => {
  const t = currentLang === 'hi' ? hi : en;

  const [digits, setDigits] = useState(6);
  const [avoidRepeated, setAvoidRepeated] = useState(false);
  const [avoidSequential, setAvoidSequential] = useState(true);

  const [pin, setPin] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  const handleGenerate = useCallback(() => {
    const newPin = generatePin(digits, avoidRepeated, avoidSequential);
    setPin(newPin);

    addHistoryItem({
      password: newPin,
      type: 'pin',
      score: digits >= 8 ? 80 : 60,
      rating: digits >= 8 ? 'Strong' : 'Fair',
    });

    setIsFavorite(isPasswordFavorite(newPin));
  }, [digits, avoidRepeated, avoidSequential]);

  useEffect(() => {
    handleGenerate();
  }, []);

  const handleCopy = () => {
    if (!pin) return;
    navigator.clipboard.writeText(pin);
    onToast(t.copied, 'success');
  };

  const handleToggleFav = () => {
    if (!pin) return;
    const isNowFav = toggleFavoriteItem({
      password: pin,
      type: 'pin',
      score: digits >= 8 ? 80 : 60,
      rating: digits >= 8 ? 'Strong' : 'Fair',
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
            <Hash className="w-6 h-6 text-cyan-400" />
            {t.pinTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Generates high-security numeric PINs with anti-sequential and repetition filtering.
          </p>
        </div>
      </div>

      {/* Main Glass Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
        
        {/* PIN Display */}
        <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 shadow-inner">
          <span className="font-mono text-3xl sm:text-5xl font-extrabold text-cyan-400 tracking-[0.3em]">
            {pin || '----'}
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

        {/* Controls */}
        <div className="space-y-4 pt-2 font-mono text-xs">
          
          {/* Digits length buttons */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-bold">{t.pinDigits}</label>
            <div className="grid grid-cols-5 gap-2">
              {[4, 6, 8, 10, 12].map((len) => (
                <button
                  key={len}
                  onClick={() => setDigits(len)}
                  className={`py-2.5 rounded-xl border font-bold transition-all ${
                    digits === len
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {len} Digits
                </button>
              ))}
            </div>
          </div>

          {/* Checkbox Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={avoidRepeated}
                onChange={(e) => setAvoidRepeated(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
              />
              <span className="text-slate-200">{t.avoidRepeatedDigits}</span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={avoidSequential}
                onChange={(e) => setAvoidSequential(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
              />
              <span className="text-slate-200">{t.avoidSequentialDigits}</span>
            </label>
          </div>

          <button
            onClick={handleGenerate}
            id="btn-generate-pin"
            className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Generate Cryptographic PIN</span>
          </button>
        </div>
      </div>
    </div>
  );
};
