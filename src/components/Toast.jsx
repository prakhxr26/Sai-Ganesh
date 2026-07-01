import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertOctagon, Info, AlertTriangle, X } from 'lucide-react';
import { useStudents } from '../context/StudentContext';

const toastStyles = {
  success: {
    bg: 'bg-white border-green-100',
    icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    text: 'text-slate-800',
    progress: 'bg-green-500'
  },
  danger: {
    bg: 'bg-white border-red-100',
    icon: <AlertOctagon className="w-5 h-5 text-red-500" />,
    text: 'text-slate-800',
    progress: 'bg-red-500'
  },
  warning: {
    bg: 'bg-white border-yellow-100',
    icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
    text: 'text-slate-800',
    progress: 'bg-yellow-500'
  },
  info: {
    bg: 'bg-white border-blue-100',
    icon: <Info className="w-5 h-5 text-blue-500" />,
    text: 'text-slate-800',
    progress: 'bg-blue-500'
  }
};

const Toast = () => {
  const { toasts, removeToast } = useStudents();

  return (
    <div className="fixed bottom-6 right-6 z-55 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = toastStyles[toast.type] || toastStyles.info;
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              className={`
                pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-premium ${style.bg}
                relative overflow-hidden
              `}
            >
              {/* Icon */}
              <div className="shrink-0 mt-0.5">{style.icon}</div>

              {/* Message */}
              <div className="flex-1">
                <p className={`text-sm font-medium leading-normal ${style.text}`}>
                  {toast.message}
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded-lg hover:bg-slate-50"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Progress Bar Animation (approx 4s) */}
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: 0 }}
                transition={{ duration: 4, ease: 'linear' }}
                className={`absolute bottom-0 left-0 h-1 ${style.progress}`}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
