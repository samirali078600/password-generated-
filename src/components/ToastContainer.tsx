import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { Toast } from '../types';

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full px-4 pointer-events-none">
      {toasts.map((toast) => {
        let bgClass = 'bg-slate-900 border-cyan-500/40 text-cyan-300';
        let Icon = CheckCircle2;

        if (toast.type === 'error') {
          bgClass = 'bg-slate-900 border-rose-500/40 text-rose-300';
          Icon = AlertCircle;
        } else if (toast.type === 'warning') {
          bgClass = 'bg-slate-900 border-amber-500/40 text-amber-300';
          Icon = AlertTriangle;
        } else if (toast.type === 'info') {
          bgClass = 'bg-slate-900 border-indigo-500/40 text-indigo-300';
          Icon = Info;
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-xl border shadow-xl backdrop-blur-xl animate-slide-up font-mono text-xs ${bgClass}`}
          >
            <div className="flex items-center gap-2.5">
              <Icon className="w-4 h-4 shrink-0" />
              <p className="leading-tight">{toast.message}</p>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
