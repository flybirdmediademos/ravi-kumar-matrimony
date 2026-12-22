import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Toast: React.FC = () => {
  const { toast } = useApp();
  if (!toast) return null;

  const Icon =
    toast.tone === 'warning'
      ? AlertCircle
      : toast.tone === 'info'
      ? Info
      : CheckCircle2;

  const styles =
    toast.tone === 'warning'
      ? 'bg-[#5C0017] text-[#FFFAF4] border-[#C9A66B]/40'
      : toast.tone === 'info'
      ? 'bg-[#231F20] text-[#FFFAF4] border-[#C9A66B]/40'
      : 'bg-[#1D4B3A] text-[#FFFAF4] border-[#8ECAB1]/40';

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 md:bottom-8">
      <div
        className={`flex max-w-md items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium shadow-luxury-lg animate-fade-up ${styles}`}
        role="status"
        aria-live="polite"
      >
        <Icon className="h-4 w-4 shrink-0 text-[#E8D4AE]" />
        <span>{toast.text}</span>
      </div>
    </div>
  );
};
