import React from 'react';
import { Keyboard, X } from 'lucide-react';
import { Language } from '../../types';
import { en } from '../../i18n/en';
import { hi } from '../../i18n/hi';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose, currentLang }) => {
  if (!isOpen) return null;

  const t = currentLang === 'hi' ? hi : en;

  const shortcuts = [
    { key: 'Ctrl + K', desc: 'Open Command Palette' },
    { key: 'Ctrl + G', desc: 'Generate New Password' },
    { key: 'Ctrl + C', desc: 'Copy Active Password (when focused)' },
    { key: 'Esc', desc: 'Close Modal or Command Palette' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4 font-mono text-xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
            <Keyboard className="w-4 h-4" />
            <span>Keyboard Shortcuts</span>
          </div>
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {shortcuts.map((sc, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-300">{sc.desc}</span>
              <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-bold">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
