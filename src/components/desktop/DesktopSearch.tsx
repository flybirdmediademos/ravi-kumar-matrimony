import React, { useState } from 'react';
import { BookmarkPlus, RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FILTER_OPTIONS } from '../../data/content';
import { matrimonyService } from '../../services/matrimonyService';
import type { Gender, SearchFilters, SecondMarriageStatus } from '../../types/matrimony';
import { ProfileCard } from '../profiles/ProfileCard';
import { CategoryBadge } from '../ui/Badge';
import { ProfileCardSkeleton } from '../ui/Skeleton';
import { DesktopFooter } from './DesktopFooter';

export const FilterPanelContent: React.FC = () => {
  const {
    activeCategory,
    activeFilters,
    updateFilters,
    resetFilters,
    savedSearches,
    saveCurrentSearch,
    applySavedSearch,
  } = useApp();

  const [saveName, setSaveName] = useState('');
  const sectionSaved = savedSearches.filter((s) => s.category === activeCategory);

  const labelCls = 'mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#7A6F6D]';
  const selectCls =
    'w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3 py-2 text-xs font-medium text-[#231F20] focus:border-[#800020] focus:outline-none';

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#231F20]">
          <SlidersHorizontal className="h-4 w-4 text-[#800020]" />
          Filters
        </span>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#800020] hover:underline"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Quick Keyword */}
      <div>
        <label className={labelCls}>Keyword / Profile ID</label>
        <input
          type="text"
          value={activeFilters.query}
          onChange={(e) => updateFilters({ query: e.target.value })}
          placeholder="Name, ID, city, profession..."
          className={selectCls}
        />
      </div>

      {/* Gender */}
      <div>
        <label className={labelCls}>Looking For</label>
        <div className="grid grid-cols-3 gap-1.5">
          {(['All', 'Female', 'Male'] as Array<Gender | 'All'>).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => updateFilters({ gender: g })}
              className={`cursor-pointer rounded-xl border py-1.5 text-xs font-semibold transition ${
                activeFilters.gender === g
                  ? 'border-[#800020] bg-[#800020] text-[#FFFAF4]'
                  : 'border-[#D8CBB8] bg-[#FFFAF4] text-[#5C5352]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Age Range */}
      <div>
        <label className={labelCls}>
          Age Range ({activeFilters.ageMin} – {activeFilters.ageMax} yrs)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={18}
            max={70}
            value={activeFilters.ageMin}
            onChange={(e) => updateFilters({ ageMin: Number(e.target.value) || 18 })}
            className={selectCls}
          />
          <input
            type="number"
            min={18}
            max={75}
            value={activeFilters.ageMax}
            onChange={(e) => updateFilters({ ageMax: Number(e.target.value) || 60 })}
            className={selectCls}
          />
        </div>
      </div>

      {/* Second Marriage EXCLUSIVE filters */}
      {activeCategory === 'second-marriage' && (
        <div className="space-y-3 rounded-2xl border border-[#C9A66B]/60 bg-[#FBF6EC] p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#800020]">
            Second Marriage Filters
          </p>
          <div>
            <label className={labelCls}>Marital Status</label>
            <select
              value={activeFilters.maritalStatusFilter}
              onChange={(e) =>
                updateFilters({ maritalStatusFilter: e.target.value as SecondMarriageStatus | 'All' })
              }
              className={selectCls}
            >
              <option value="All">All (Divorced, Widow, Widower, Separated)</option>
              <option value="Divorced">Divorced</option>
              <option value="Widow">Widow</option>
              <option value="Widower">Widower</option>
              <option value="Separated">Separated</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Children</label>
            <select
              value={activeFilters.childrenFilter}
              onChange={(e) =>
                updateFilters({ childrenFilter: e.target.value as SearchFilters['childrenFilter'] })
              }
              className={selectCls}
            >
              <option value="All">Any</option>
              <option value="No Children">No Children</option>
              <option value="Has Children">Has Children</option>
            </select>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#4E4645]">
            <input
              type="checkbox"
              checked={activeFilters.acceptWithChildrenOnly}
              onChange={(e) => updateFilters({ acceptWithChildrenOnly: e.target.checked })}
              className="accent-[#800020]"
            />
            Open to partner with children
          </label>
        </div>
      )}

      {/* Religion & Community */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className={labelCls}>Religion</label>
          <select
            value={activeFilters.religion}
            onChange={(e) => updateFilters({ religion: e.target.value })}
            className={selectCls}
          >
            <option value="All">All</option>
            {FILTER_OPTIONS.religions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Mother Tongue</label>
          <select
            value={activeFilters.motherTongue}
            onChange={(e) => updateFilters({ motherTongue: e.target.value })}
            className={selectCls}
          >
            <option value="All">All</option>
            {FILTER_OPTIONS.motherTongues.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls}>Community</label>
        <select
          value={activeFilters.community}
          onChange={(e) => updateFilters({ community: e.target.value })}
          className={selectCls}
        >
          <option value="All">All Communities</option>
          {FILTER_OPTIONS.communities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Location */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className={labelCls}>State</label>
          <select
            value={activeFilters.state}
            onChange={(e) => updateFilters({ state: e.target.value })}
            className={selectCls}
          >
            <option value="All">All States</option>
            {FILTER_OPTIONS.states.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>City</label>
          <select
            value={activeFilters.city}
            onChange={(e) => updateFilters({ city: e.target.value })}
            className={selectCls}
          >
            <option value="All">All Cities</option>
            {FILTER_OPTIONS.cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Education, Occupation, Income */}
      <div>
        <label className={labelCls}>Education</label>
        <select
          value={activeFilters.education}
          onChange={(e) => updateFilters({ education: e.target.value })}
          className={selectCls}
        >
          <option value="All">All Levels</option>
          {FILTER_OPTIONS.educations.map((ed) => (
            <option key={ed} value={ed}>{ed}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelCls}>Occupation Sector</label>
        <select
          value={activeFilters.occupation}
          onChange={(e) => updateFilters({ occupation: e.target.value })}
          className={selectCls}
        >
          <option value="All">All Sectors</option>
          {FILTER_OPTIONS.occupations.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelCls}>Annual Income</label>
        <select
          value={activeFilters.incomeBand}
          onChange={(e) => updateFilters({ incomeBand: e.target.value })}
          className={selectCls}
        >
          <option value="All">Any Income</option>
          {FILTER_OPTIONS.incomeBands.map((inc) => (
            <option key={inc} value={inc}>{inc}</option>
          ))}
        </select>
      </div>

      {/* Toggles */}
      <div className="space-y-2 border-t border-[#EFE6D8] pt-3">
        <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#4E4645]">
          <input
            type="checkbox"
            checked={activeFilters.verifiedOnly}
            onChange={(e) => updateFilters({ verifiedOnly: e.target.checked })}
            className="accent-[#800020]"
          />
          Verified profiles only
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#4E4645]">
          <input
            type="checkbox"
            checked={activeFilters.withPhotosOnly}
            onChange={(e) => updateFilters({ withPhotosOnly: e.target.checked })}
            className="accent-[#800020]"
          />
          Profiles with photographs only
        </label>
      </div>

      {/* Save Search */}
      <div className="border-t border-[#EFE6D8] pt-3">
        <label className={labelCls}>Save This Search</label>
        <div className="flex gap-1.5">
          <input
            type="text"
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            placeholder="e.g. Chennai Verified"
            className={`${selectCls} flex-1`}
          />
          <button
            type="button"
            onClick={() => {
              saveCurrentSearch(saveName);
              setSaveName('');
            }}
            className="cursor-pointer rounded-xl bg-[#800020] px-3 text-white transition hover:bg-[#5C0017]"
            aria-label="Save search"
          >
            <BookmarkPlus className="h-4 w-4" />
          </button>
        </div>

        {sectionSaved.length > 0 && (
          <div className="mt-3 space-y-1.5">
            {sectionSaved.map((sav) => (
              <button
                key={sav.id}
                type="button"
                onClick={() => applySavedSearch(sav)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#E9DEC9] bg-[#FBF6EC] px-3 py-1.5 text-left text-xs font-medium text-[#5C5352] transition hover:border-[#C9A66B]"
              >
                <span className="truncate">{sav.name}</span>
                <Sparkles className="h-3 w-3 shrink-0 text-[#9B783D]" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const DesktopSearch: React.FC = () => {
  const { allProfiles, activeCategory, activeFilters, updateFilters, resetFilters, blockedIds, isLoadingSection } = useApp();
  const meta = matrimonyService.getCategoryMeta(activeCategory);

  const results = matrimonyService.searchProfiles(allProfiles, activeCategory, activeFilters, blockedIds);

  return (
    <div className="min-h-screen bg-[#FFFAF4]">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        {/* Header Bar */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E9DEC9] pb-6 md:flex-row md:items-end">
          <div>
            <CategoryBadge category={activeCategory} />
            <h1 className="mt-3 font-serif text-4xl font-semibold text-[#231F20]">
              {meta.label} Search
            </h1>
            <p className="mt-1 text-sm text-[#655C5B]">
              Results are strictly restricted to {meta.label} profiles. Cross-section profiles are never displayed.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#655C5B]">
              Showing <strong className="text-[#800020]">{results.length}</strong> profile{results.length === 1 ? '' : 's'}
            </span>
            <select
              value={activeFilters.sortBy}
              onChange={(e) => updateFilters({ sortBy: e.target.value as SearchFilters['sortBy'] })}
              className="rounded-full border border-[#D8CBB8] bg-white px-4 py-2 text-xs font-semibold text-[#231F20] focus:border-[#800020] focus:outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="recent">Sort: Recently Joined</option>
              <option value="age-asc">Sort: Age (Low to High)</option>
              <option value="age-desc">Sort: Age (High to Low)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Advanced Filters Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 rounded-3xl border border-[#E9DEC9] bg-white p-5 shadow-sm">
              <FilterPanelContent />
            </div>
          </aside>

          {/* Results Grid */}
          <div className="lg:col-span-9">
            {isLoadingSection ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3].map((i) => <ProfileCardSkeleton key={i} />)}
              </div>
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-[#E9DEC9] bg-white px-6 py-20 text-center">
                <Search className="h-10 w-10 text-[#C9A66B]" />
                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#231F20]">
                  No matching {meta.shortLabel} profiles
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#655C5B]">
                  Try widening your age range, location, or clearing a specific filter to discover more profiles in this section.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 cursor-pointer rounded-full bg-[#800020] px-6 py-2.5 text-sm font-semibold text-[#FFFAF4]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <DesktopFooter />
    </div>
  );
};
