import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import type { MatrimonialCategory } from '../../types/matrimony';

export const VerifiedBadge: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <span
    className="inline-flex items-center gap-1 rounded-full bg-[#1C5C43]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFAF4] shadow-sm backdrop-blur-sm"
    title="Demo verification completed"
  >
    <ShieldCheck className="h-3.5 w-3.5 text-[#D8F3E5]" />
    {!compact && <span>Verified</span>}
  </span>
);

export const DemoTag: React.FC<{ label?: string; subtle?: boolean }> = ({
  label = 'Demo Profile',
  subtle = false,
}) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
      subtle
        ? 'bg-[#231F20]/55 text-[#FFFAF4] backdrop-blur-sm'
        : 'border border-[#C9A66B]/50 bg-[#FBF6EC] text-[#7D5E29]'
    }`}
  >
    {label}
  </span>
);

export const CategoryBadge: React.FC<{ category: MatrimonialCategory; inverted?: boolean }> = ({
  category,
  inverted = false,
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
      inverted
        ? 'border border-[#E8D4AE]/40 bg-[#FFFAF4]/15 text-[#FFFAF4]'
        : category === 'never-married'
        ? 'border border-[#800020]/15 bg-[#F7ECEF] text-[#800020]'
        : 'border border-[#C9A66B]/45 bg-[#FBF6EC] text-[#7D5E29]'
    }`}
  >
    <Sparkles className="h-3 w-3" />
    {category === 'never-married' ? 'Never Married' : 'Second Marriage'}
  </span>
);
