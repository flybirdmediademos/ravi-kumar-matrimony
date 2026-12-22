import React, { useRef, useState } from 'react';
import { Bookmark, Heart, MapPin, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { MatrimonialProfile } from '../../types/matrimony';
import { ProfilePhoto } from '../ui/ProfilePhoto';

interface SwipeDeckProps {
  profiles: MatrimonialProfile[];
}

export const SwipeDeck: React.FC<SwipeDeckProps> = ({ profiles }) => {
  const { sendInterest, toggleShortlist, shortlistIds, openProfile } = useApp();
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);

  const current = profiles[index];

  const advance = () => {
    setDragX(0);
    setIsDragging(false);
    setIndex((prev) => prev + 1);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    startXRef.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || startXRef.current === null) return;
    setDragX(e.clientX - startXRef.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    if (dragX > 90 && current) {
      sendInterest(current.id);
      advance();
    } else if (dragX < -90) {
      advance();
    } else {
      setDragX(0);
      setIsDragging(false);
    }
    startXRef.current = null;
  };

  if (!current) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#E5DCD0] bg-white px-6 py-10 text-center">
        <p className="font-serif text-xl font-semibold text-[#1F1B1C]">
          You’ve seen all featured matches
        </p>
        <p className="mt-1 text-xs text-[#665D5C]">
          Use Search to explore with filters, or start again.
        </p>
        <button
          type="button"
          onClick={() => setIndex(0)}
          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#800020] px-5 py-2 text-xs font-semibold text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" /> View Again
        </button>
      </div>
    );
  }

  const isShortlisted = shortlistIds.includes(current.id);

  return (
    <div className="mx-auto w-full max-w-sm">
      {/* Clean native card: unobstructed photo above, crisp info below */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translateX(${dragX}px) rotate(${dragX * 0.025}deg)`,
          transition: isDragging ? 'none' : 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="cursor-grab select-none touch-pan-y overflow-hidden rounded-xl border border-[#E5DCD0] bg-white shadow-[0_6px_20px_-10px_rgba(36,32,33,0.16)] active:cursor-grabbing"
      >
        <div
          className="relative aspect-[4/4.2] w-full bg-[#EFEAE3]"
          onClick={() => Math.abs(dragX) < 8 && openProfile(current.id)}
        >
          <ProfilePhoto profile={current} className="h-full w-full" />

          <span className="absolute right-2.5 top-2.5 rounded-md bg-black/50 px-2 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-sm tabular-nums">
            {index + 1} of {profiles.length}
          </span>

          {dragX > 45 && (
            <div className="absolute left-4 top-4 rounded-md bg-[#1B5E42] px-3 py-1 text-xs font-semibold text-white">
              Send Interest
            </div>
          )}
          {dragX < -45 && (
            <div className="absolute right-4 top-12 rounded-md bg-[#242021] px-3 py-1 text-xs font-semibold text-white">
              Skip
            </div>
          )}
        </div>

        <div
          className="p-4"
          onClick={() => Math.abs(dragX) < 8 && openProfile(current.id)}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-serif text-xl font-semibold text-[#1F1B1C]">
                  {current.firstName}, {current.age}
                </h3>
                {current.verification.isVerifiedProfile && (
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#1B5E42]" />
                )}
              </div>
              <p className="mt-0.5 text-xs font-medium text-[#5C5452]">
                {current.heightLabel} • {current.maritalStatus} • {current.occupation}
              </p>
            </div>
            <span className="shrink-0 rounded bg-[#F5F0EA] px-1.5 py-0.5 text-[10px] font-semibold text-[#665D5C] tabular-nums">
              {current.profileCode}
            </span>
          </div>
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#665D5C]">
            <MapPin className="h-3.5 w-3.5 text-[#9B783D]" />
            {current.city}, {current.state} • {current.motherTongue}
          </p>
        </div>
      </div>

      {/* Tactile action controls */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={advance}
          aria-label="Skip profile"
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#D8CFC3] bg-white py-2.5 text-xs font-semibold text-[#4A4241] active:scale-[0.98]"
        >
          <X className="h-4 w-4" /> Next
        </button>
        <button
          type="button"
          onClick={() => toggleShortlist(current.id)}
          aria-label="Shortlist profile"
          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border py-2.5 text-xs font-semibold active:scale-[0.98] ${
            isShortlisted
              ? 'border-[#800020]/30 bg-[#F8EFF1] text-[#800020]'
              : 'border-[#D8CFC3] bg-white text-[#4A4241]'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`} />
          {isShortlisted ? 'Saved' : 'Shortlist'}
        </button>
        <button
          type="button"
          onClick={() => {
            sendInterest(current.id);
            advance();
          }}
          aria-label="Send interest"
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#800020] py-2.5 text-xs font-semibold text-white active:scale-[0.98]"
        >
          <Heart className="h-4 w-4" /> Interest
        </button>
      </div>
    </div>
  );
};
