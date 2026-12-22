import React from 'react';
import { ShieldCheck } from 'lucide-react';
import type { MatrimonialCategory } from '../../types/matrimony';

export const VerifiedBadge: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <span
    className="inline-flex items-center gap-1 rounded-md bg-[#ECF6F0] px-2 py-0.5 text-[11px] font-semibold text-[#1B5E42]"
    title="ID & contact verification completed"
  >
    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1B5E42]" />
    {!compact && <span>Verified</span>}
  </span>
);

export const DemoTag: React.FC<{ label?: string; subtle?: boolean }> = ({
  label = 'Sample',
  subtle = false,
}) => (
  <span
    className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10.5px] font-medium ${
      subtle
        ? 'bg-black/45 text-white/95 backdrop-blur-sm'
        : 'border border-[#E5DCD0] bg-[#FAF7F3] text-[#665D5C]'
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
        ? 'border border-white/30 bg-white/15 text-[#FAF7F3]'
        : category === 'never-married'
        ? 'border border-[#800020]/15 bg-[#F8EFF1] text-[#800020]'
        : 'border border-[#C9A66B]/45 bg-[#FAF4E8] text-[#7A5B2A]'
    }`}
  >
    <span
      className={`h-1.5 w-1.5 rounded-full ${
        inverted ? 'bg-[#E8D4AE]' : category === 'never-married' ? 'bg-[#800020]' : 'bg-[#B89352]'
      }`}
    />
    {category === 'never-married' ? 'Never Married' : 'Second Marriage'}
  </span>
);
