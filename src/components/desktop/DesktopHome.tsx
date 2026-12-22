import React from 'react';
import { ArrowRight, Crown, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { matrimonyService } from '../../services/matrimonyService';
import { ProfileCard } from '../profiles/ProfileCard';
import { CategoryBadge } from '../ui/Badge';
import { ProfileCardSkeleton } from '../ui/Skeleton';
import { DesktopFooter } from './DesktopFooter';

export const DesktopHome: React.FC = () => {
  const {
    activeCategory,
    sectionProfiles,
    isLoadingSection,
    navigate,
    sectionPlans,
    openProfile,
    userSession,
  } = useApp();
  const meta = matrimonyService.getCategoryMeta(activeCategory);

  const matchPool = userSession
    ? sectionProfiles.filter((p) => p.gender !== userSession.gender)
    : sectionProfiles;

  const recommended = [...matchPool].sort((a, b) => {
    const aHas = a.photos.length > 0 ? 1 : 0;
    const bHas = b.photos.length > 0 ? 1 : 0;
    if (aHas !== bHas) return bHas - aHas;
    return b.matchScore - a.matchScore;
  });
  const recent = [...matchPool].sort((a, b) => b.joinedAt.localeCompare(a.joinedAt));
  const verified = matchPool.filter((p) => p.verification.isVerifiedProfile);

  return (
    <div className="min-h-screen bg-[#FFFAF4]">
      {/* Dedicated Section Hero Banner */}
      <section className="relative overflow-hidden bg-[#2D0E16]">
        <img
          src={meta.heroImage}
          alt={meta.heroTitle}
          className="photo-natural absolute inset-0 h-full w-full object-cover object-[center_18%] opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#240910]/88 via-[#2F0B15]/55 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <CategoryBadge category={activeCategory} inverted />
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] text-white lg:text-5xl">
              {meta.heroTitle}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-white/90">
              {meta.heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('search')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#800020] transition hover:bg-[#FAF7F3]"
              >
                <SlidersHorizontal className="h-4 w-4" /> Search {meta.shortLabel}
              </button>
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/50 bg-black/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                View Memberships
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* MAIN COLUMN */}
          <div className="space-y-12 lg:col-span-8 xl:col-span-9">
            {/* Recommended Matches */}
            <section>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B783D]">
                    {meta.label} Only
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-[#231F20] sm:text-4xl">
                    Recommended Matches
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('search')}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#800020] hover:underline"
                >
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {isLoadingSection
                  ? [1, 2, 3].map((i) => <ProfileCardSkeleton key={i} />)
                  : recommended.slice(0, 3).map((p) => <ProfileCard key={p.id} profile={p} />)}
              </div>
            </section>

            {/* Verified Profiles */}
            <section>
              <div className="flex items-end justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-6 w-6 text-[#1C5C43]" />
                  <div>
                    <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">
                      Verified {meta.shortLabel} Profiles
                    </h2>
                    <p className="text-xs text-[#665D5C]">Profiles that have completed identity and contact verification</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {verified.slice(0, 3).map((p) => (
                  <ProfileCard key={p.id} profile={p} />
                ))}
              </div>
            </section>

            {/* Recently Joined */}
            <section>
              <h2 className="font-serif text-3xl font-semibold text-[#231F20]">Recently Joined</h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {recent.slice(0, 3).map((p) => (
                  <ProfileCard key={p.id} profile={p} compact />
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT RECOMMENDED PANEL */}
          <aside className="space-y-5 lg:col-span-4 xl:col-span-3">
            <div className="rounded-xl border border-[#E5DCD0] bg-white p-5">
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl font-semibold text-[#1F1B1C]">Quick Matches</h3>
              </div>
              <p className="mt-1 text-xs text-[#665D5C]">
                Selected within {meta.label}.
              </p>
              <div className="mt-4 divide-y divide-[#F0EAE2]">
                {recommended.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openProfile(p.id)}
                    className="flex w-full cursor-pointer items-center gap-3 py-2.5 text-left transition hover:bg-[#FAF7F3]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EFEAE3]">
                      {p.photos[0] ? (
                        <img src={p.photos[0]} alt={p.firstName} className="photo-natural h-full w-full object-cover object-top" />
                      ) : (
                        <span className="font-sans text-sm font-semibold text-[#7A6F6A]">{p.firstName[0]}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#242021]">
                        {p.firstName}, {p.age}
                      </p>
                      <p className="truncate text-xs text-[#665D5C]">
                        {p.city}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#800020] tabular-nums">{p.matchScore}%</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5DCD0] bg-white p-5">
              <Crown className="h-5 w-5 text-[#9B783D]" />
              <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#1F1B1C]">
                {meta.shortLabel} Memberships
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#615856]">
                {sectionPlans.length} independent plans (Silver, Gold &amp; Premium) for {meta.label}. Pricing Coming Soon.
              </p>
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="mt-4 w-full cursor-pointer rounded-md border border-[#800020] bg-white py-2 text-xs font-semibold text-[#800020] transition hover:bg-[#F8EFF1]"
              >
                Compare Plans &amp; Enquire
              </button>
            </div>
          </aside>
        </div>
      </div>

      <DesktopFooter />
    </div>
  );
};
