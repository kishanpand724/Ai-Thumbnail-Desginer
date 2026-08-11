import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AndroidToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

const AndroidToast: React.FC<AndroidToastProps> = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onDismiss();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[200] w-[90%] max-w-md animate-in slide-in-from-bottom-5 duration-300 pointer-events-auto">
      <div className={`flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl border ${
        toast.type === 'success' 
          ? 'bg-zinc-900/95 border-emerald-500/40 text-emerald-300' 
          : toast.type === 'error'
          ? 'bg-zinc-900/95 border-red-500/40 text-red-300'
          : 'bg-zinc-900/95 border-blue-500/40 text-blue-300'
      }`}>
        <div className="flex items-center gap-3">
          {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />}
          {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />}
          {toast.type === 'info' && <Info className="w-5 h-5 text-blue-400 shrink-0" />}
          <span className="text-xs font-semibold text-white tracking-wide">{toast.message}</span>
        </div>
        <button 
          onClick={onDismiss}
          className="p-1 text-zinc-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AndroidToast;
