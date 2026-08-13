import React, { useState } from 'react';
import {
  ListOrdered,
  Copy,
  Download,
  Trash2,
  RefreshCw,
  AlertTriangle,
  FileText,
  FileSpreadsheet,
} from 'lucide-react';
import { GeneratorOptions, Language } from '../types';
import { generateSecurePassword } from '../utils/crypto';
import { analyzePassword } from '../utils/analyzer';
import { exportPasswordsToTxt, exportPasswordsToCsv } from '../utils/export';
import { DEFAULT_SETTINGS } from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface BulkGeneratorProps {
  currentLang: Language;
  defaultOptions?: GeneratorOptions;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  maxBulkLimit?: number;
}

export const BulkGenerator: React.FC<BulkGeneratorProps> = ({
  currentLang,
  defaultOptions = DEFAULT_SETTINGS.defaultOptions,
  onToast,
  maxBulkLimit = 100,
}) => {
  const t = currentLang === 'hi' ? hi : en;

  const [quantity, setQuantity] = useState(10);
  const [length, setLength] = useState(defaultOptions.length);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [pendingDownloadType, setPendingDownloadType] = useState<'txt' | 'csv' | null>(null);

  const handleGenerateBulk = () => {
    const list: string[] = [];
    const opts: GeneratorOptions = { ...defaultOptions, length };

    for (let i = 0; i < quantity; i++) {
      list.push(generateSecurePassword(opts));
    }
    setPasswords(list);
    onToast(`Generated ${quantity} passwords successfully`, 'success');
  };

  const handleCopyItem = (pwd: string) => {
    navigator.clipboard.writeText(pwd);
    onToast(t.copied, 'success');
  };

  const handleDeleteItem = (index: number) => {
    setPasswords((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCopyAll = () => {
    if (passwords.length === 0) return;
    navigator.clipboard.writeText(passwords.join('\n'));
    onToast(`Copied all ${passwords.length} passwords to clipboard`, 'success');
  };

  const handleRequestDownload = (type: 'txt' | 'csv') => {
    if (passwords.length === 0) return;
    setPendingDownloadType(type);
    setShowWarningModal(true);
  };

  const handleConfirmDownload = () => {
    if (!pendingDownloadType) return;
    if (pendingDownloadType === 'txt') {
      exportPasswordsToTxt(passwords);
    } else {
      const items = passwords.map((p) => {
        const a = analyzePassword(p);
        return { password: p, type: 'bulk', score: a.score };
      });
      exportPasswordsToCsv(items);
    }
    setShowWarningModal(false);
    onToast('Export completed successfully', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <ListOrdered className="w-6 h-6 text-cyan-400" />
            {t.bulkTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Generate multiple cryptographic passwords simultaneously for batch deployments.
          </p>
        </div>
      </div>

      {/* Control Card */}
      <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          
          <div className="space-y-1.5">
            <label className="text-slate-300 font-bold">{t.bulkQuantity} (1 - {maxBulkLimit})</label>
            <input
              type="number"
              min={1}
              max={maxBulkLimit}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(maxBulkLimit, parseInt(e.target.value, 10) || 1)))}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-bold focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-bold">{t.length}</label>
            <input
              type="number"
              min={4}
              max={128}
              value={length}
              onChange={(e) => setLength(Math.max(4, Math.min(128, parseInt(e.target.value, 10) || 16)))}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-bold focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <button
          onClick={handleGenerateBulk}
          id="btn-generate-bulk"
          className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Generate {quantity} Passwords</span>
        </button>
      </div>

      {/* Results Section */}
      {passwords.length > 0 && (
        <div className="space-y-3 animate-fade-in">
          
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
            <span className="text-slate-400 font-bold">Generated: {passwords.length} Items</span>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyAll}
                id="btn-copy-all-bulk"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                {t.copyAll}
              </button>

              <button
                onClick={() => handleRequestDownload('txt')}
                id="btn-export-txt"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                {t.downloadTxt}
              </button>

              <button
                onClick={() => handleRequestDownload('csv')}
                id="btn-export-csv"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                {t.downloadCsv}
              </button>

              <button
                onClick={() => setPasswords([])}
                id="btn-clear-bulk"
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-400 transition-colors"
                title={t.clear}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable List */}
          <div className="max-h-96 overflow-y-auto p-2 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1.5">
            {passwords.map((pwd, idx) => {
              const a = analyzePassword(pwd);
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800/60 font-mono text-xs hover:border-cyan-500/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500 w-6">#{idx + 1}</span>
                    <span className="text-cyan-300 font-bold select-all">{pwd}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {a.rating} ({a.entropy} bits)
                    </span>

                    <button
                      onClick={() => handleCopyItem(pwd)}
                      className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                      title={t.copy}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDeleteItem(idx)}
                      className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
                      title={t.delete}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Security Download Warning Modal */}
      {showWarningModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="font-mono font-bold text-sm">Security Warning: Plaintext Export</h3>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {t.downloadWarning}
            </p>

            <div className="flex justify-end gap-3 pt-2 font-mono text-xs">
              <button
                onClick={() => setShowWarningModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleConfirmDownload}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
              >
                Proceed & Export
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
