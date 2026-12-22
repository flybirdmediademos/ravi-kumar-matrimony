import React, { useState } from 'react';
import {
  Bell,
  Bookmark,
  Check,
  Crown,
  Heart,
  Home,
  Lock,
  LogOut,
  MessageCircle,
  Search,
  Shield,
  SlidersHorizontal,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { matrimonyService } from '../../services/matrimonyService';
import type { AppView } from '../../types/matrimony';
import { FilterPanelContent } from '../desktop/DesktopSearch';
import { MessagingInterface } from '../desktop/DesktopMessages';
import { ProfileCard } from '../profiles/ProfileCard';
import { SwipeDeck } from '../profiles/SwipeDeck';
import { CategoryBadge, DemoTag } from '../ui/Badge';
import { BottomSheet } from '../ui/BottomSheet';
import { SectionSwitcher } from '../ui/SectionSwitcher';
import { ProfileCardSkeleton } from '../ui/Skeleton';

export const MobileAppShell: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const {
    view,
    navigate,
    activeCategory,
    switchCategory,
    sectionProfiles,
    allProfiles,
    blockedIds,
    activeFilters,
    updateFilters,
    resetFilters,
    isLoadingSection,
    userSession,
    shortlistIds,
    interests,
    respondToInterest,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    unreadMessageCount,
    unreadNotificationCount,
    setShowLoginModal,
    logout,
    userPrivacy,
    updateUserPrivacy,
  } = useApp();

  const [filterOpen, setFilterOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [interestTab, setInterestTab] = useState<'received' | 'sent' | 'accepted' | 'shortlist'>('received');

  const meta = matrimonyService.getCategoryMeta(activeCategory);
  const searchResults = matrimonyService.searchProfiles(allProfiles, activeCategory, activeFilters, blockedIds);

  const myId = userSession?.userId ?? (activeCategory === 'never-married' ? 'demo-user-nm' : 'demo-user-sm');
  const sectionInterests = interests.filter((i) => i.category === activeCategory);
  const received = sectionInterests.filter((i) => i.toProfileId === myId && i.status === 'pending');
  const sent = sectionInterests.filter((i) => i.fromProfileId === myId);
  const accepted = sectionInterests.filter((i) => i.status === 'accepted');
  const shortlistedProfiles = sectionProfiles.filter((p) => shortlistIds.includes(p.id));
  const sectionNotifs = notifications.filter((n) => n.category === activeCategory);

  const tabs: Array<{ id: AppView; label: string; icon: React.ElementType; badge?: number }> = [
    { id: 'section-home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'interests', label: 'Interests', icon: Heart, badge: received.length },
    { id: 'messages', label: 'Messages', icon: MessageCircle, badge: unreadMessageCount },
    { id: 'my-profile', label: 'My Profile', icon: User },
  ];

  const getProfileById = (id: string) =>
    allProfiles.find((p) => p.id === id && p.category === activeCategory);

  return (
    <div className="min-h-[100dvh] bg-[#FFFAF4] md:hidden">
      {/* Compact Native-Style Mobile Header */}
      <header className="sticky top-0 z-30 border-b border-[#E9DEC9] bg-[#FFFAF4]/95 px-4 pb-2.5 pt-safe pt-2.5 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('my-profile')}
            className="flex cursor-pointer items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C9A66B] bg-[#800020] text-[#FFFAF4]">
              {userSession?.avatar ? (
                <img src={userSession.avatar} alt={userSession.firstName} className="h-full w-full object-cover object-top" />
              ) : (
                <span className="font-serif text-lg font-semibold">M</span>
              )}
            </div>
            <div className="text-left leading-tight">
              <p className="font-serif text-lg font-semibold text-[#800020]">Mangalya</p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9B783D]">
                {meta.shortLabel}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label="Notifications"
              className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E9DEC9] bg-white text-[#231F20]"
            >
              <Bell className="h-4 w-4" />
              {unreadNotificationCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#800020]" />
              )}
            </button>
          </div>
        </div>

        {/* Dedicated Section Switcher (guests only — locked single section when profile is signed in) */}
        {userSession ? (
          <div className="mt-2 flex items-center justify-between rounded-full border border-[#E9DEC9] bg-[#FBF6EC] px-3 py-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#800020]">
              <Lock className="h-3 w-3 text-[#9B783D]" />
              {meta.label} Section
            </span>
            <span className="text-[10px] font-medium text-[#7A6F6D]">Dedicated Account</span>
          </div>
        ) : (
          <div className="mt-2.5">
            <SectionSwitcher
              active={activeCategory}
              onChange={(cat) => switchCategory(cat, false)}
              size="sm"
              fullWidth
            />
          </div>
        )}
      </header>

      {/* Main Content Area (no large footer inside logged-in mobile app!) */}
      <main className="pb-24">
        {children ? (
          children
        ) : view === 'section-home' ? (
          <div className="space-y-6 px-4 pt-4">
            {/* Compact Hero Card */}
            <div className="relative overflow-hidden rounded-3xl bg-[#3A0C18] p-5 text-[#FFFAF4] shadow-luxury">
              <img
                src={meta.heroImage}
                alt={meta.label}
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="relative">
                <CategoryBadge category={activeCategory} inverted />
                <h1 className="mt-2.5 font-serif text-2xl font-semibold leading-snug">
                  {activeCategory === 'never-married'
                    ? 'Begin Your Forever'
                    : 'Every new beginning deserves a beautiful story.'}
                </h1>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('search')}
                    className="cursor-pointer rounded-full bg-[#C9A66B] px-4 py-1.5 text-xs font-bold text-[#231F20]"
                  >
                    Filter Matches
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('memberships')}
                    className="cursor-pointer rounded-full border border-[#FFFAF4]/40 bg-[#FFFAF4]/10 px-4 py-1.5 text-xs font-semibold text-[#FFFAF4]"
                  >
                    Plans
                  </button>
                </div>
              </div>
            </div>

            {/* Swipeable Discovery Deck */}
            <section>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Discover Matches</h2>
                  <p className="text-[11px] text-[#655C5B]">Swipe right to send interest, left for next</p>
                </div>
                <DemoTag label="Demo" />
              </div>
              {isLoadingSection ? <ProfileCardSkeleton /> : <SwipeDeck profiles={sectionProfiles} />}
            </section>

            {/* Horizontal Verified Strip */}
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Recently Joined</h2>
                <button
                  type="button"
                  onClick={() => navigate('search')}
                  className="cursor-pointer text-xs font-semibold text-[#800020]"
                >
                  See all
                </button>
              </div>
              <div className="flex gap-3.5 overflow-x-auto pb-2 no-scrollbar">
                {sectionProfiles.map((p) => (
                  <div key={p.id} className="w-[240px] shrink-0">
                    <ProfileCard profile={p} compact />
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : view === 'search' ? (
          <div className="space-y-4 px-4 pt-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8482]" />
                <input
                  type="text"
                  value={activeFilters.query}
                  onChange={(e) => updateFilters({ query: e.target.value })}
                  placeholder={`Search ${meta.shortLabel}...`}
                  className="w-full rounded-full border border-[#D8CBB8] bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#800020] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#800020] px-4 text-xs font-semibold text-white"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#655C5B]">
              <span>
                <strong className="text-[#800020]">{searchResults.length}</strong> {meta.shortLabel} profiles
              </span>
              <button
                type="button"
                onClick={() => updateFilters({ verifiedOnly: !activeFilters.verifiedOnly })}
                className={`cursor-pointer rounded-full border px-3 py-1 font-semibold ${
                  activeFilters.verifiedOnly
                    ? 'border-[#1C5C43] bg-[#F2F9F5] text-[#1C5C43]'
                    : 'border-[#D8CBB8] bg-white text-[#5C5352]'
                }`}
              >
                Verified Only
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {searchResults.map((p) => (
                <ProfileCard key={p.id} profile={p} />
              ))}
              {searchResults.length === 0 && (
                <div className="rounded-3xl border border-[#E9DEC9] bg-white p-8 text-center">
                  <p className="font-serif text-xl text-[#231F20]">No matching profiles</p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-3 cursor-pointer rounded-full bg-[#800020] px-5 py-2 text-xs font-semibold text-white"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : view === 'interests' ? (
          <div className="space-y-4 px-4 pt-4">
            <h1 className="font-serif text-3xl font-semibold text-[#231F20]">Interests</h1>
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {(
                [
                  { id: 'received', label: `Received (${received.length})` },
                  { id: 'accepted', label: `Mutual (${accepted.length})` },
                  { id: 'sent', label: `Sent (${sent.length})` },
                  { id: 'shortlist', label: `Saved (${shortlistedProfiles.length})` },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setInterestTab(t.id)}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    interestTab === t.id
                      ? 'bg-[#800020] text-white'
                      : 'border border-[#E9DEC9] bg-white text-[#5C5352]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {interestTab === 'received' && (
              <div className="space-y-3">
                {received.length === 0 ? (
                  <p className="rounded-2xl border border-[#E9DEC9] bg-white p-6 text-center text-sm text-[#655C5B]">
                    No pending received interests.
                  </p>
                ) : (
                  received.map((item) => {
                    const other = getProfileById(item.fromProfileId);
                    if (!other) return null;
                    return (
                      <div key={item.id} className="rounded-2xl border border-[#E9DEC9] bg-white p-4 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 overflow-hidden rounded-full bg-[#F5EEE4]">
                            {other.photos[0] ? (
                              <img src={other.photos[0]} alt={other.firstName} className="h-full w-full object-cover object-top" />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center font-serif text-xl text-[#800020]">{other.firstName[0]}</div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-[#231F20]">{other.firstName}, {other.age}</p>
                            <p className="text-xs text-[#655C5B]">{other.occupation} • {other.city}</p>
                          </div>
                        </div>
                        {item.note && <p className="mt-2 text-xs italic text-[#5C5352]">“{item.note}”</p>}
                        <div className="mt-3 flex gap-2">
                          <button
                            type="button"
                            onClick={() => respondToInterest(item.id, 'accepted')}
                            className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-full bg-[#1C5C43] py-2 text-xs font-semibold text-white"
                          >
                            <Check className="h-3.5 w-3.5" /> Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => respondToInterest(item.id, 'declined')}
                            className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-full border border-[#D8CBB8] py-2 text-xs font-semibold text-[#5C5352]"
                          >
                            <X className="h-3.5 w-3.5" /> Decline
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {interestTab === 'accepted' && (
              <div className="space-y-3">
                {accepted.map((item) => {
                  const otherId = item.fromProfileId === myId ? item.toProfileId : item.fromProfileId;
                  const other = getProfileById(otherId);
                  if (!other) return null;
                  return (
                    <div key={item.id} className="flex items-center justify-between rounded-2xl border border-[#1C5C43]/25 bg-[#F2F9F5] p-4">
                      <div>
                        <p className="font-semibold text-[#231F20]">{other.firstName}, {other.age}</p>
                        <p className="text-xs text-[#4E4645]">{other.city} • Mutual Match</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('messages', { chatWith: other.id })}
                        className="cursor-pointer rounded-full bg-[#1C5C43] px-4 py-1.5 text-xs font-semibold text-white"
                      >
                        Chat
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {interestTab === 'sent' && (
              <div className="space-y-2.5">
                {sent.map((item) => {
                  const other = getProfileById(item.toProfileId);
                  if (!other) return null;
                  return (
                    <div key={item.id} className="flex items-center justify-between rounded-2xl border border-[#E9DEC9] bg-white p-3.5">
                      <div>
                        <p className="text-sm font-semibold text-[#231F20]">{other.firstName}</p>
                        <p className="text-xs text-[#655C5B]">{other.city}</p>
                      </div>
                      <span className="rounded-full bg-[#FBF6EC] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#7D5E29]">
                        {item.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {interestTab === 'shortlist' && (
              <div className="grid grid-cols-1 gap-4">
                {shortlistedProfiles.map((p) => (
                  <ProfileCard key={p.id} profile={p} compact />
                ))}
                {shortlistedProfiles.length === 0 && (
                  <div className="rounded-2xl border border-[#E9DEC9] bg-white p-6 text-center text-sm text-[#655C5B]">
                    <Bookmark className="mx-auto mb-2 h-6 w-6 text-[#C9A66B]" />
                    No shortlisted profiles yet.
                  </div>
                )}
              </div>
            )}
          </div>
        ) : view === 'messages' ? (
          <MessagingInterface mobileFullScreen />
        ) : (
          /* MY PROFILE TAB */
          <div className="space-y-4 px-4 pt-4">
            <div className="rounded-3xl bg-[#5C0017] p-5 text-[#FFFAF4]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#C9A66B] bg-[#FFFAF4]/15">
                  {userSession?.avatar ? (
                    <img src={userSession.avatar} alt={userSession.firstName} className="h-full w-full object-cover object-top" />
                  ) : (
                    <User className="h-7 w-7 text-[#E8D4AE]" />
                  )}
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold">
                    {userSession?.name ?? 'Guest Preview'}
                  </h2>
                  <p className="text-xs text-[#E8D4AE]">
                    {userSession?.profileCode ?? 'Demo Visitor'} • {meta.label}
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-[11px] text-[#F2E0BE]">
                  <span>Profile Completion</span>
                  <span>{userSession?.completionPercent ?? 82}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#FFFAF4]/20">
                  <div className="h-full rounded-full bg-[#C9A66B]" style={{ width: `${userSession?.completionPercent ?? 82}%` }} />
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#F2E9DB] overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white">
              <button
                type="button"
                onClick={() => navigate('memberships')}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-[#231F20]">
                  <Crown className="h-4 w-4 text-[#C9A66B]" /> {meta.shortLabel} Memberships
                </span>
                <span className="text-[11px] font-semibold text-[#800020]">Coming Soon</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('register')}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-[#231F20]">
                  <UserPlus className="h-4 w-4 text-[#800020]" /> Register New Profile
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('landing')}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-[#231F20]">
                  <Home className="h-4 w-4 text-[#800020]" /> Public Landing Page
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-[#231F20]">
                  <Shield className="h-4 w-4 text-[#9B783D]" /> Admin Portal (Desktop-First)
                </span>
              </button>
            </div>

            {/* Quick Privacy Controls */}
            <div className="space-y-3 rounded-3xl border border-[#E9DEC9] bg-white p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A6F6D]">
                <Lock className="h-3.5 w-3.5 text-[#800020]" /> Quick Privacy Controls
              </p>
              <div className="flex items-center justify-between text-sm">
                <span>Photo Visibility</span>
                <select
                  value={userPrivacy.photoVisibility}
                  onChange={(e) => updateUserPrivacy({ photoVisibility: e.target.value as typeof userPrivacy.photoVisibility })}
                  className="rounded-lg border border-[#D8CBB8] bg-[#FFFAF4] px-2.5 py-1 text-xs"
                >
                  <option value="registered">Section Members</option>
                  <option value="accepted">Accepted Only</option>
                  <option value="shortlisted">Shortlisted Only</option>
                </select>
              </div>
              <label className="flex cursor-pointer items-center justify-between text-sm">
                <span>Pause Profile Visibility</span>
                <input
                  type="checkbox"
                  checked={userPrivacy.profilePaused}
                  onChange={(e) => updateUserPrivacy({ profilePaused: e.target.checked })}
                  className="h-4 w-4 accent-[#800020]"
                />
              </label>
            </div>

            {userSession ? (
              <button
                type="button"
                onClick={logout}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#800020]/40 bg-white py-3 text-sm font-semibold text-[#800020]"
              >
                <LogOut className="h-4 w-4" /> Sign Out Demo Session
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowLoginModal(true)}
                className="w-full cursor-pointer rounded-full bg-[#800020] py-3 text-sm font-semibold text-white"
              >
                Login / Switch Demo Account
              </button>
            )}
          </div>
        )}
      </main>

      {/* Fixed Native Bottom Navigation (5 Tabs) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E9DEC9] bg-[#FFFAF4]/98 px-2 pb-safe pt-1.5 backdrop-blur-md"
        aria-label="Mobile App Navigation"
      >
        <div className="grid grid-cols-5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              view === tab.id || (tab.id === 'my-profile' && view === 'dashboard');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigate(tab.id)}
                className={`relative flex cursor-pointer flex-col items-center justify-center py-1.5 transition ${
                  isActive ? 'text-[#800020]' : 'text-[#7A6F6D]'
                }`}
              >
                <span className="relative">
                  <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4px]' : 'stroke-[1.8px]'}`} />
                  {Boolean(tab.badge) && (
                    <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#800020] px-1 text-[9.5px] font-bold text-white">
                      {tab.badge}
                    </span>
                  )}
                </span>
                <span className={`mt-1 text-[10.5px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {tab.label}
                </span>
                {isActive && (
                  <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#800020]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Native Filter Drawer Bottom Sheet */}
      <BottomSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title={`${meta.shortLabel} Filters`}
        subtitle="Filters apply strictly to the selected matrimonial section."
        footer={
          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            className="w-full cursor-pointer rounded-full bg-[#800020] py-3 text-sm font-semibold text-white"
          >
            Show {searchResults.length} Profiles
          </button>
        }
      >
        <FilterPanelContent />
      </BottomSheet>

      {/* Notifications Bottom Sheet */}
      <BottomSheet
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        title="Notifications"
        subtitle={`${meta.label} updates`}
        footer={
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="w-full cursor-pointer rounded-full border border-[#D8CBB8] py-2.5 text-xs font-semibold text-[#800020]"
          >
            Mark All Read
          </button>
        }
      >
        <div className="divide-y divide-[#F2E9DB]">
          {sectionNotifs.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                markNotificationRead(n.id);
                setNotifOpen(false);
              }}
              className={`block w-full cursor-pointer py-3 text-left ${n.read ? 'opacity-65' : ''}`}
            >
              <p className="text-sm font-semibold text-[#231F20]">{n.title}</p>
              <p className="mt-0.5 text-xs text-[#655C5B]">{n.body}</p>
              <p className="mt-1 text-[10px] text-[#8E8482]">{n.timestamp}</p>
            </button>
          ))}
        </div>
      </BottomSheet>
    </div>
  );
};
