import React, { useState } from 'react';
import {
  Wrench,
  Copy,
  Type,
  Binary,
} from 'lucide-react';
import { Language } from '../types';
import { generateRandomString, getCryptoRandomRange } from '../utils/crypto';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';
import { SecureQr } from './SecureQr';

interface SecurityToolsProps {
  currentLang: Language;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export const SecurityTools: React.FC<SecurityToolsProps> = ({ currentLang, onToast }) => {
  const t = currentLang === 'hi' ? hi : en;

  const [activeTab, setActiveTab] = useState<'string' | 'number' | 'qr'>('string');

  // Random String state
  const [strLen, setStrLen] = useState(32);
  const [useLetters, setUseLetters] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [generatedStr, setGeneratedStr] = useState('');

  // Random Number state
  const [minNum, setMinNum] = useState(1);
  const [maxNum, setMaxNum] = useState(1000000);
  const [generatedNum, setGeneratedNum] = useState<number | null>(null);

  // Generate String
  const handleGenString = () => {
    let charset = '';
    if (useLetters) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (useNumbers) charset += '0123456789';
    if (useSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?/';

    if (!charset) {
      onToast('Select at least one character type', 'warning');
      return;
    }

    const str = generateRandomString(strLen, charset);
    setGeneratedStr(str);
  };

  // Generate Number
  const handleGenNumber = () => {
    if (minNum >= maxNum) {
      onToast('Minimum value must be strictly less than maximum value', 'warning');
      return;
    }
    const num = getCryptoRandomRange(minNum, maxNum);
    setGeneratedNum(num);
  };

  const copyText = (txt: string) => {
    navigator.clipboard.writeText(txt);
    onToast(t.copied, 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <Wrench className="w-6 h-6 text-cyan-400" />
            {t.navTools}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Cryptographic utility suite for tokens, ranges, and offline QR codes.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveTab('string')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'string'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Random String
          </button>

          <button
            onClick={() => setActiveTab('number')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'number'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Random Number
          </button>

          <button
            onClick={() => setActiveTab('qr')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'qr'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Secure QR
          </button>
        </div>
      </div>

      {/* Tool 1: Random String Generator */}
      {activeTab === 'string' && (
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5 animate-fade-in font-mono text-xs">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Type className="w-4 h-4 text-cyan-400" />
            {t.randomString}
          </h3>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
            <span className="text-cyan-300 font-bold text-base break-all">
              {generatedStr || 'Click Generate to create string'}
            </span>
            {generatedStr && (
              <button
                onClick={() => copyText(generatedStr)}
                className="p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-cyan-400"
              >
                <Copy className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Length: {strLen} chars</label>
              <input
                type="range"
                min={8}
                max={256}
                value={strLen}
                onChange={(e) => setStrLen(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useLetters}
                  onChange={(e) => setUseLetters(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                />
                <span>Letters (A-Z)</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useNumbers}
                  onChange={(e) => setUseNumbers(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                />
                <span>Numbers (0-9)</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useSymbols}
                  onChange={(e) => setUseSymbols(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                />
                <span>Symbols</span>
              </label>
            </div>

            <button
              onClick={handleGenString}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold uppercase"
            >
              Generate Token String
            </button>
          </div>
        </div>
      )}

      {/* Tool 2: Random Number Generator */}
      {activeTab === 'number' && (
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5 animate-fade-in font-mono text-xs">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Binary className="w-4 h-4 text-cyan-400" />
            {t.randomNumber}
          </h3>

          <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span className="text-4xl font-extrabold text-cyan-400 font-mono tracking-widest">
              {generatedNum !== null ? generatedNum : '----'}
            </span>
            {generatedNum !== null && (
              <button
                onClick={() => copyText(generatedNum.toString())}
                className="ml-4 p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-cyan-400"
              >
                <Copy className="w-4 h-4 inline" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-300 font-bold">{t.minVal}</label>
              <input
                type="number"
                value={minNum}
                onChange={(e) => setMinNum(parseInt(e.target.value, 10) || 0)}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-bold">{t.maxVal}</label>
              <input
                type="number"
                value={maxNum}
                onChange={(e) => setMaxNum(parseInt(e.target.value, 10) || 1)}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
              />
            </div>
          </div>

          <button
            onClick={handleGenNumber}
            className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold uppercase"
          >
            Generate Secure Integer
          </button>
        </div>
      )}

      {/* Tool 3: Secure QR Code Generator */}
      {activeTab === 'qr' && (
        <SecureQr currentLang={currentLang} onToast={onToast} />
      )}
    </div>
  );
};
