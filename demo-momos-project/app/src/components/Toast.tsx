import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (!toasts || toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-600 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
  };

  const bgStyles = {
    success: 'border-emerald-300 bg-white shadow-emerald-500/15',
    error: 'border-red-300 bg-white shadow-red-500/15',
    info: 'border-blue-300 bg-white shadow-blue-500/15',
    warning: 'border-amber-300 bg-white shadow-amber-500/15'
  };

  return (
    <div className="fixed top-12 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-start gap-3 p-3.5 rounded-2xl border shadow-xl transition-all duration-300 pointer-events-auto animate-slide-left ${bgStyles[t.type]}`}
        >
          {icons[t.type]}
          <div className="flex-1">
            <h4 className="text-xs font-black text-stone-900 leading-tight">
              {t.title}
            </h4>
            {t.message && (
              <p className="text-[11px] text-stone-600 mt-0.5 leading-snug">
                {t.message}
              </p>
            )}
          </div>
          <button
            onClick={() => removeToast(t.id)}
            className="text-stone-400 hover:text-stone-600 p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
