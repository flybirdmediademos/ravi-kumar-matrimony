import React, { useState } from 'react';
import { Lock, UserRound } from 'lucide-react';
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

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={`${profile.firstName}, ${profile.age} — ${profile.city}`}
        loading="lazy"
        onError={() => setImgError(true)}
        className={`${className} photo-natural object-cover object-top transition-transform duration-500`}
      />
    );
  }

  // Grounded, realistic privacy-protected photo state (like real Indian matrimony portals)
  const visibilityText =
    profile.privacy.photoVisibility === 'accepted'
      ? 'Visible after interest acceptance'
      : profile.privacy.photoVisibility === 'shortlisted'
      ? 'Visible to shortlisted members'
      : 'Photo under review';

  return (
    <div
      className={`${className} relative flex flex-col items-center justify-center bg-[#EFEAE3] px-4 text-center`}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#8B7D72] shadow-sm ring-1 ring-[#E2D8CC]">
        <UserRound className="h-8 w-8 stroke-[1.5]" />
      </div>
      {showPrivacyHint && (
        <div className="mt-3 max-w-[180px]">
          <span className="inline-flex items-center gap-1 rounded-md bg-white/90 px-2 py-0.5 text-[10.5px] font-semibold text-[#5C524E] ring-1 ring-[#E2D8CC]">
            <Lock className="h-3 w-3 text-[#800020]" />
            Photo Protected
          </span>
          <p className="mt-1.5 text-[11px] leading-snug text-[#6E6460]">{visibilityText}</p>
        </div>
      )}
    </div>
  );
};
