import React from 'react';
import { ArrowRight, Crown, ShieldCheck, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { matrimonyService } from '../../services/matrimonyService';
import { ProfileCard } from '../profiles/ProfileCard';
import { CategoryBadge } from '../ui/Badge';
import { ProfileCardSkeleton } from '../ui/Skeleton';
import { DesktopFooter } from './DesktopFooter';

export const DesktopHome: React.FC = () => {
  const { activeCategory, sectionProfiles, isLoadingSection, navigate, sectionPlans, openProfile } = useApp();
  const meta = matrimonyService.getCategoryMeta(activeCategory);

  const recommended = [...sectionProfiles].sort((a, b) => b.matchScore - a.matchScore);
  const recent = [...sectionProfiles].sort((a, b) => b.joinedAt.localeCompare(a.joinedAt));
  const verified = sectionProfiles.filter((p) => p.verification.isVerifiedProfile);

  return (
    <div className="min-h-screen bg-[#FFFAF4]">
      {/* Dedicated Section Hero Banner */}
      <section className="relative overflow-hidden bg-[#2D0E16]">
        <img
          src={meta.heroImage}
          alt={meta.heroTitle}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#260911]/95 via-[#3A0C18]/75 to-[#260911]/35" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <CategoryBadge category={activeCategory} inverted />
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.08] text-[#FFFAF4] lg:text-[56px]">
              {meta.heroTitle}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F2E0BE]/90">
              {meta.heroSubtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('search')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C9A66B] px-6 py-3 text-sm font-bold text-[#231F20] transition hover:bg-[#D8BA85]"
              >
                <SlidersHorizontal className="h-4 w-4" /> Advanced {meta.shortLabel} Search
              </button>
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFFAF4]/45 bg-[#FFFAF4]/10 px-6 py-3 text-sm font-semibold text-[#FFFAF4] backdrop-blur-sm transition hover:bg-[#FFFAF4]/20"
              >
                <Crown className="h-4 w-4 text-[#E8D4AE]" /> View Section Memberships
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
                    <h2 className="font-serif text-3xl font-semibold text-[#231F20]">
                      Verified {meta.shortLabel} Profiles
                    </h2>
                    <p className="text-xs text-[#655C5B]">Profiles with completed demo verification checks</p>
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
          <aside className="space-y-6 lg:col-span-4 xl:col-span-3">
            <div className="rounded-3xl border border-[#E9DEC9] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#C9A66B]" />
                <h3 className="font-serif text-2xl font-semibold text-[#231F20]">Quick Matches</h3>
              </div>
              <p className="mt-1 text-xs text-[#655C5B]">
                Curated strictly inside {meta.label}.
              </p>
              <div className="mt-4 space-y-3">
                {recommended.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openProfile(p.id)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[#F2E9DB] p-2.5 text-left transition hover:border-[#C9A66B] hover:bg-[#FBF6EC]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5EEE4]">
                      {p.photos[0] ? (
                        <img src={p.photos[0]} alt={p.firstName} className="h-full w-full object-cover object-top" />
                      ) : (
                        <span className="font-serif text-xl font-semibold text-[#800020]">{p.firstName[0]}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#231F20]">
                        {p.firstName}, {p.age}
                      </p>
                      <p className="truncate text-xs text-[#655C5B]">
                        {p.city} • {p.maritalStatus}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-[#800020]">{p.matchScore}%</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#C9A66B]/60 bg-[#3A0C18] p-5 text-[#FFFAF4]">
              <Crown className="h-6 w-6 text-[#E8D4AE]" />
              <h3 className="mt-3 font-serif text-2xl font-semibold">
                {meta.shortLabel} Memberships
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F2E0BE]/85">
                {sectionPlans.length} independent plans (Silver, Gold & Premium) dedicated exclusively to {meta.label}. Pricing Coming Soon.
              </p>
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#C9A66B] py-2.5 text-xs font-bold text-[#231F20] transition hover:bg-[#D8BA85]"
              >
                Compare Plans & Enquire
              </button>
            </div>
          </aside>
        </div>
      </div>

      <DesktopFooter />
    </div>
  );
};
