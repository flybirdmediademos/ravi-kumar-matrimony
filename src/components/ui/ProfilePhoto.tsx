import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import type { MatrimonialProfile } from '../../types/matrimony';

interface ProfilePhotoProps {
  profile: MatrimonialProfile;
  className?: string;
  showPrivacyHint?: boolean;
}

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  profile,
  className = 'h-full w-full',
  showPrivacyHint = true,
}) => {
  const [imgError, setImgError] = useState(false);
  const src = profile.photos[0];
  const initials = profile.firstName.slice(0, 1).toUpperCase();

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={`${profile.firstName} — ${profile.category === 'never-married' ? 'Never Married' : 'Second Marriage'} Demo Profile`}
        loading="lazy"
        onError={() => setImgError(true)}
        className={`${className} object-cover object-top transition-transform duration-500`}
      />
    );
  }

  // Bespoke privacy-protected photo frame when member hides photos until consent
  const visibilityText =
    profile.privacy.photoVisibility === 'accepted'
      ? 'Shared on Mutual Acceptance'
      : profile.privacy.photoVisibility === 'shortlisted'
      ? 'Shared With Shortlisted Matches'
      : 'Photo Pending Approval';

  return (
    <div
      className={`${className} relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5ECE0] via-[#FBF6EE] to-[#EFE2D0] px-4 text-center`}
    >
      <div className="pointer-events-none absolute inset-3 rounded-t-[999px] rounded-b-xl border border-[#C9A66B]/40" />
      <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A66B]/60 bg-[#FFFAF4] shadow-sm">
        <span className="font-serif text-4xl font-semibold text-[#800020]">{initials}</span>
      </div>
      {showPrivacyHint && (
        <div className="relative z-10 mt-4 max-w-[180px]">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#C9A66B]/45 bg-[#FFFAF4]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#7D5E29]">
            <Lock className="h-2.5 w-2.5" />
            Photo Protected
          </span>
          <p className="mt-1.5 text-[11px] leading-snug text-[#655C5B]">{visibilityText}</p>
        </div>
      )}
    </div>
  );
};
