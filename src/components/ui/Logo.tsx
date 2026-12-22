import React from 'react';

interface LogoProps {
  variant?: 'default' | 'light' | 'compact';
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'default', onClick }) => {
  const isLight = variant === 'light';
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
      aria-label="Mangalya Matrimony Home"
    >
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-[1.03] ${
          isLight ? 'bg-[#FFFAF4]/15 ring-1 ring-[#E8D4AE]/50' : 'bg-[#800020] shadow-sm'
        }`}
      >
        <svg viewBox="0 0 48 48" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M24 9C19 15 16 20 16 26C16 32 19.6 36 24 38.5C28.4 36 32 32 32 26C32 20 29 15 24 9Z"
            stroke="#E8D4AE"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 25C12.5 20.2 16.5 16.8 24 16.8C31.5 16.8 35.5 20.2 35.5 25C35.5 29.8 31 35 24 38.5C17 35 12.5 29.8 12.5 25Z"
            stroke="#C9A66B"
            strokeWidth="1.2"
            strokeOpacity="0.7"
          />
          <circle cx="24" cy="25.5" r="2.8" fill="#C9A66B" />
          <circle cx="24" cy="6.5" r="1.4" fill="#E8D4AE" />
        </svg>
      </span>
      {variant !== 'compact' && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-[22px] font-semibold tracking-wide ${
              isLight ? 'text-[#FFFAF4]' : 'text-[#800020]'
            }`}
          >
            Mangalya
          </span>
          <span
            className={`mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] ${
              isLight ? 'text-[#E8D4AE]/90' : 'text-[#9B783D]'
            }`}
          >
            Heritage Matrimony
          </span>
        </span>
      )}
    </button>
  );
};
