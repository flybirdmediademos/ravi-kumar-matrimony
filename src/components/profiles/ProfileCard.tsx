import React from 'react';
import {
  Bookmark,
  Briefcase,
  Check,
  GraduationCap,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { MatrimonialProfile } from '../../types/matrimony';
import { DemoTag, VerifiedBadge } from '../ui/Badge';
import { ProfilePhoto } from '../ui/ProfilePhoto';

interface ProfileCardProps {
  profile: MatrimonialProfile;
  compact?: boolean;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile, compact = false }) => {
  const { shortlistIds, toggleShortlist, sendInterest, getInterestWith, openProfile, navigate } = useApp();
  const isShortlisted = shortlistIds.includes(profile.id);
  const interest = getInterestWith(profile.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E9DEC9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A66B]/70 hover:shadow-luxury">
      {/* Photo Frame */}
      <div
        className="relative aspect-[4/4.6] w-full cursor-pointer overflow-hidden bg-[#F5EEE4]"
        onClick={() => openProfile(profile.id)}
      >
        <ProfilePhoto
          profile={profile}
          className="h-full w-full group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1F1618]/75 via-[#1F1618]/25 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {profile.verification.isVerifiedProfile && <VerifiedBadge />}
            {profile.isDemo && <DemoTag subtle label="Demo" />}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleShortlist(profile.id);
            }}
            aria-label={isShortlisted ? 'Remove from shortlist' : 'Shortlist profile'}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-sm transition ${
              isShortlisted
                ? 'border-[#C9A66B] bg-[#800020] text-[#FFFAF4]'
                : 'border-white/50 bg-white/85 text-[#231F20] hover:bg-white'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom photo identity overlay */}
        <div className="absolute bottom-3 left-3.5 right-3.5 text-[#FFFAF4]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-[25px] font-semibold leading-none tracking-tight">
              {profile.firstName}
            </h3>
            <span className="rounded-full bg-[#FFFAF4]/20 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wider backdrop-blur-sm">
              {profile.profileCode}
            </span>
          </div>
          <p className="mt-1.5 text-xs font-medium text-[#FFFAF4]/90">
            {profile.age} yrs • {profile.heightLabel} • {profile.maritalStatus}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className={`flex flex-1 flex-col ${compact ? 'p-3.5' : 'p-4'}`}>
        <div className="space-y-1.5 text-[13px] text-[#4E4645]">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#9B783D]" />
            <span className="truncate">{profile.education}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#9B783D]" />
            <span className="truncate">{profile.occupation}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9B783D]" />
            <span className="truncate">
              {profile.city}, {profile.state}
            </span>
          </div>
        </div>

        {!compact && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-[#F5EEE4] px-2.5 py-0.5 text-[11px] font-medium text-[#5C5352]">
              {profile.motherTongue}
            </span>
            <span className="rounded-full bg-[#F5EEE4] px-2.5 py-0.5 text-[11px] font-medium text-[#5C5352]">
              {profile.community}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-[#800020]">
              <Sparkles className="h-3 w-3 text-[#C9A66B]" />
              {profile.matchScore}% match
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <button
            type="button"
            onClick={() => openProfile(profile.id)}
            className="flex-1 cursor-pointer rounded-full border border-[#D8CBB8] bg-transparent px-3 py-2 text-xs font-semibold text-[#231F20] transition hover:border-[#800020] hover:text-[#800020]"
          >
            View Profile
          </button>

          {interest?.status === 'accepted' ? (
            <button
              type="button"
              onClick={() => navigate('messages', { chatWith: profile.id })}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1C5C43] px-3 py-2 text-xs font-semibold text-[#FFFAF4] transition hover:bg-[#164A35]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Message
            </button>
          ) : interest ? (
            <button
              type="button"
              onClick={() => openProfile(profile.id)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F7ECEF] px-3 py-2 text-xs font-semibold text-[#800020]"
            >
              <Check className="h-3.5 w-3.5" />
              {interest.status === 'pending' ? 'Interest Sent' : 'Responded'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => sendInterest(profile.id)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#800020] px-3 py-2 text-xs font-semibold text-[#FFFAF4] transition hover:bg-[#5C0017]"
            >
              <Heart className="h-3.5 w-3.5" />
              Send Interest
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
