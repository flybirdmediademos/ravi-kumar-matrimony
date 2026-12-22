import React from 'react';
import type { MatrimonialCategory } from '../../types/matrimony';

interface SectionSwitcherProps {
  active: MatrimonialCategory;
  onChange: (cat: MatrimonialCategory) => void;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
}

export const SectionSwitcher: React.FC<SectionSwitcherProps> = ({
  active,
  onChange,
  size = 'md',
  fullWidth = false,
}) => {
  return (
    <div
      className={`inline-flex rounded-full border border-[#E9DEC9] bg-[#F5EEE4] p-1 ${
        fullWidth ? 'w-full' : ''
      }`}
      role="tablist"
      aria-label="Matrimonial Section Selector"
    >
      {(
        [
          { id: 'never-married', label: 'Never Married' },
          { id: 'second-marriage', label: 'Second Marriage' },
        ] as const
      ).map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`${fullWidth ? 'flex-1' : ''} cursor-pointer whitespace-nowrap rounded-full font-semibold transition-all duration-200 ${
              size === 'sm' ? 'px-3 py-1 text-[11.5px]' : 'px-4 py-1.5 text-xs'
            } ${
              isActive
                ? 'bg-[#800020] text-[#FFFAF4] shadow-sm'
                : 'text-[#5C5352] hover:text-[#800020]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
