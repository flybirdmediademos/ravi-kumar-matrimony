import React, { useRef, useState } from 'react';
import { Bookmark, Heart, MapPin, RotateCcw, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { MatrimonialProfile } from '../../types/matrimony';
import { DemoTag, VerifiedBadge } from '../ui/Badge';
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
    if (dragX > 95 && current) {
      sendInterest(current.id);
      advance();
    } else if (dragX < -95) {
      advance();
    } else {
      setDragX(0);
      setIsDragging(false);
    }
    startXRef.current = null;
  };

  if (!current) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-[#E9DEC9] bg-white px-6 py-12 text-center shadow-sm">
        <p className="font-serif text-2xl font-semibold text-[#231F20]">You’ve viewed all highlighted profiles</p>
        <p className="mt-1.5 text-sm text-[#655C5B]">
          Explore more matches in Search or replay the curated deck.
        </p>
        <button
          type="button"
          onClick={() => setIndex(0)}
          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#800020] px-5 py-2.5 text-xs font-semibold text-[#FFFAF4]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Replay Deck
        </button>
      </div>
    );
  }

  const next = profiles[index + 1];
  const isShortlisted = shortlistIds.includes(current.id);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative h-[430px] w-full">
        {/* Stacked card behind */}
        {next && (
          <div className="pointer-events-none absolute inset-x-3 bottom-0 top-3 overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white opacity-70 shadow-sm">
            <ProfilePhoto profile={next} className="h-full w-full" />
          </div>
        )}

        {/* Active swipeable card */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translateX(${dragX}px) rotate(${dragX * 0.04}deg)`,
            transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="absolute inset-0 cursor-grab select-none touch-pan-y overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white shadow-luxury-lg active:cursor-grabbing"
        >
          <div className="relative h-full w-full" onClick={() => Math.abs(dragX) < 8 && openProfile(current.id)}>
            <ProfilePhoto profile={current} className="h-full w-full" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1C1214]/90 via-[#1C1214]/45 to-transparent" />

            <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {current.verification.isVerifiedProfile && <VerifiedBadge />}
                <DemoTag subtle label="Demo" />
              </div>
              <span className="rounded-full bg-[#231F20]/55 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFAF4] backdrop-blur-sm">
                {index + 1} / {profiles.length}
              </span>
            </div>

            {dragX > 45 && (
              <div className="absolute left-5 top-16 -rotate-12 rounded-xl border-2 border-[#D8F3E5] bg-[#1C5C43]/90 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                Send Interest
              </div>
            )}
            {dragX < -45 && (
              <div className="absolute right-5 top-16 rotate-12 rounded-xl border-2 border-[#FFFAF4] bg-[#800020]/90 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                Next
              </div>
            )}

            <div className="absolute bottom-5 left-5 right-5 text-[#FFFAF4]">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl font-semibold">
                  {current.firstName}, <span className="text-2xl font-normal">{current.age}</span>
                </h3>
                <span className="text-xs font-semibold text-[#E8D4AE]">{current.matchScore}% match</span>
              </div>
              <p className="mt-1 text-xs text-[#FFFAF4]/90">
                {current.heightLabel} • {current.maritalStatus} • {current.occupation}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#FFFAF4]/80">
                <MapPin className="h-3.5 w-3.5 text-[#E8D4AE]" />
                {current.city}, {current.state} • {current.motherTongue}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={advance}
          aria-label="Skip profile"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#E9DEC9] bg-white text-[#655C5B] shadow-sm transition active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => toggleShortlist(current.id)}
          aria-label="Shortlist profile"
          className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
            isShortlisted
              ? 'border-[#C9A66B] bg-[#FBF6EC] text-[#800020]'
              : 'border-[#E9DEC9] bg-white text-[#9B783D]'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`} />
        </button>
        <button
          type="button"
          onClick={() => {
            sendInterest(current.id);
            advance();
          }}
          aria-label="Send interest"
          className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#800020] text-[#FFFAF4] shadow-luxury transition active:scale-95"
        >
          <Heart className="h-6 w-6 fill-current" />
        </button>
      </div>
    </div>
  );
};
