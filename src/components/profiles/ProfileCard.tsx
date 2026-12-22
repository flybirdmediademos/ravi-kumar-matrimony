import React from 'react';
import {
  Bookmark,
  Briefcase,
  Check,
  GraduationCap,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { MatrimonialProfile } from '../../types/matrimony';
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
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5DCD0] bg-white shadow-[0_1px_3px_rgba(36,32,33,0.05)] transition-all duration-200 hover:border-[#C9A66B]/80 hover:shadow-[0_10px_24px_-12px_rgba(36,32,33,0.14)]">
      {/* Clean Unobstructed Photograph */}
      <div
        className="relative aspect-[4/4.2] w-full cursor-pointer overflow-hidden bg-[#EFEAE3]"
        onClick={() => openProfile(profile.id)}
      >
        <ProfilePhoto
          profile={profile}
          className="h-full w-full group-hover:scale-[1.02]"
        />

        {/* Single discreet shortlist button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleShortlist(profile.id);
          }}
          aria-label={isShortlisted ? 'Remove from shortlist' : 'Shortlist profile'}
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full shadow-sm transition ${
            isShortlisted
              ? 'bg-[#800020] text-white'
              : 'bg-white/92 text-[#3B3534] hover:bg-white'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isShortlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Crisp Structured Info Below Photo (real matrimony layout) */}
      <div className={`flex flex-1 flex-col ${compact ? 'p-3.5' : 'p-4'}`}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3
                onClick={() => openProfile(profile.id)}
                className="cursor-pointer truncate font-serif text-[19px] font-semibold leading-tight text-[#242021] hover:text-[#800020]"
              >
                {profile.firstName}
              </h3>
              {profile.verification.isVerifiedProfile && (
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#1B5E42]"
                  aria-label="Verified Profile"
                />
              )}
            </div>
            <p className="mt-0.5 text-xs font-medium text-[#665D5C] tabular-nums">
              {profile.age} yrs, {profile.heightLabel} • {profile.maritalStatus}
            </p>
          </div>
          <span className="shrink-0 rounded bg-[#F5F0EA] px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#665D5C] tabular-nums">
            {profile.profileCode}
          </span>
        </div>

        <div className="mt-3 space-y-1.5 border-t border-[#F0EAE2] pt-3 text-[12.5px] text-[#4A4241]">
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
          <p className="mt-2.5 truncate text-[11.5px] text-[#756C6A]">
            {profile.motherTongue} • {profile.community}
          </p>
        )}

        {/* Crisp Action Row */}
        <div className="mt-auto flex items-center gap-2 pt-3.5">
          <button
            type="button"
            onClick={() => openProfile(profile.id)}
            className="flex-1 cursor-pointer rounded-lg border border-[#D8CFC3] bg-white px-3 py-2 text-xs font-semibold text-[#2C2627] transition hover:border-[#800020] hover:text-[#800020]"
          >
            View Profile
          </button>

          {interest?.status === 'accepted' ? (
            <button
              type="button"
              onClick={() => navigate('messages', { chatWith: profile.id })}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1B5E42] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#154A34]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Message
            </button>
          ) : interest ? (
            <button
              type="button"
              onClick={() => openProfile(profile.id)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#F8EFF1] px-3 py-2 text-xs font-semibold text-[#800020]"
            >
              <Check className="h-3.5 w-3.5" />
              {interest.status === 'pending' ? 'Sent' : 'Responded'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => sendInterest(profile.id)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#800020] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#5E0018]"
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
