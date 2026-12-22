import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}) => {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <div
        className="absolute inset-0 bg-[#231F20]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      <div
        className="relative z-10 flex max-h-[88vh] w-full flex-col rounded-t-3xl bg-[#FFFAF4] shadow-luxury-lg animate-sheet-up md:max-w-lg md:rounded-3xl"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-[#D8CBB8] md:hidden" />
        <div className="flex items-start justify-between border-b border-[#E9DEC9] px-5 py-4">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#231F20]">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-[#655C5B]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F5EEE4] text-[#231F20] transition hover:bg-[#E9DEC9]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4 pb-safe">{children}</div>
        {footer && (
          <div className="border-t border-[#E9DEC9] bg-[#FFFAF4] px-5 py-3.5 pb-safe">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
