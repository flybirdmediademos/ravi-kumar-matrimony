import React, { useState } from 'react';
import {
  Bell,
  Bookmark,
  Check,
  Crown,
  Heart,
  HelpCircle,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  Settings,
  ShieldCheck,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { matrimonyService } from '../../services/matrimonyService';
import { ProfileCard } from '../profiles/ProfileCard';
import { CategoryBadge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

type DashTab =
  | 'overview'
  | 'shortlisted'
  | 'interests'
  | 'notifications'
  | 'privacy'
  | 'help';

export const DesktopDashboard: React.FC<{ initialTab?: DashTab }> = ({ initialTab = 'overview' }) => {
  const {
    userSession,
    activeCategory,
    sectionProfiles,
    allProfiles,
    shortlistIds,
    recentlyViewedIds,
    interests,
    notifications,
    unreadMessageCount,
    unreadNotificationCount,
    respondToInterest,
    markNotificationRead,
    markAllNotificationsRead,
    userPrivacy,
    updateUserPrivacy,
    blockedIds,
    unblockProfile,
    navigate,
    logout,
    setShowLoginModal,
    showToast,
  } = useApp();

  const [tab, setTab] = useState<DashTab>(initialTab);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const meta = matrimonyService.getCategoryMeta(activeCategory);

  const recommendedProfiles = [...sectionProfiles]
    .filter((p) => (userSession ? p.gender !== userSession.gender : true))
    .sort((a, b) => {
      const aHas = a.photos.length > 0 ? 1 : 0;
      const bHas = b.photos.length > 0 ? 1 : 0;
      if (aHas !== bHas) return bHas - aHas;
      return b.matchScore - a.matchScore;
    });

  const sectionInterests = interests.filter((i) => i.category === activeCategory);
  const myId = userSession?.userId ?? (activeCategory === 'never-married' ? 'demo-user-nm' : 'demo-user-sm');
  const received = sectionInterests.filter((i) => i.toProfileId === myId && i.status === 'pending');
  const sent = sectionInterests.filter((i) => i.fromProfileId === myId);
  const accepted = sectionInterests.filter((i) => i.status === 'accepted');

  const shortlistedProfiles = sectionProfiles.filter((p) => shortlistIds.includes(p.id));
  const recentViewedProfiles = recentlyViewedIds
    .map((id) => sectionProfiles.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const sectionNotifs = notifications.filter((n) => n.category === activeCategory);

  const getProfileById = (id: string) =>
    allProfiles.find((p) => p.id === id && p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FFFAF4]">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* SIDEBAR */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 overflow-hidden rounded-xl border border-[#E5DCD0] bg-white shadow-[0_1px_3px_rgba(36,32,33,0.04)]">
              <div className="bg-[#5C0017] p-5 text-[#FFFAF4]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E8D4AE]/60 bg-[#FFFAF4]/15">
                    {userSession?.avatar ? (
                      <img src={userSession.avatar} alt={userSession.firstName} className="photo-natural h-full w-full object-cover object-top" />
                    ) : (
                      <span className="font-sans text-base font-semibold text-[#FAF7F3]">
                        {(userSession?.firstName ?? 'G').slice(0, 1).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-sans text-base font-semibold text-white">
                      {userSession?.name ?? 'Guest Member'}
                    </p>
                    <p className="text-[11px] font-medium text-[#E8D4AE] tabular-nums">
                      {userSession?.profileCode ?? 'Member Account'}
                    </p>
                  </div>
                </div>
                <div className="mt-4">
                  <CategoryBadge category={activeCategory} inverted />
                </div>
              </div>

              <nav className="space-y-1 p-3">
                {[
                  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
                  { id: 'interests', label: 'Interests', icon: Heart, badge: received.length },
                  { id: 'shortlisted', label: 'Shortlisted', icon: Bookmark, badge: shortlistedProfiles.length },
                  { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationCount },
                  { id: 'privacy', label: 'Privacy & Settings', icon: Lock },
                  { id: 'help', label: 'Help & Support', icon: HelpCircle },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id as DashTab)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      tab === item.id
                        ? 'bg-[#F7ECEF] text-[#800020]'
                        : 'text-[#4E4645] hover:bg-[#F5EEE4]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {Boolean(item.badge) && (
                      <span className="rounded-full bg-[#800020] px-2 py-0.5 text-[10.5px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => navigate('messages')}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#4E4645] transition hover:bg-[#F5EEE4]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" /> Messages
                  </span>
                  {unreadMessageCount > 0 && (
                    <span className="rounded-full bg-[#1C5C43] px-2 py-0.5 text-[10.5px] font-bold text-white">
                      {unreadMessageCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate('memberships')}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#7D5E29] transition hover:bg-[#FBF6EC]"
                >
                  <Crown className="h-4 w-4 text-[#C9A66B]" /> Membership Plans
                </button>

                <div className="my-2 border-t border-[#EFE6D8]" />

                {userSession ? (
                  <button
                    type="button"
                    onClick={logout}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#7A6F6D] hover:bg-[#F5EEE4] hover:text-[#800020]"
                  >
                    <LogOut className="h-4 w-4" /> Sign Out
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowLoginModal(true)}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl bg-[#800020] px-3.5 py-2.5 text-sm font-semibold text-[#FFFAF4]"
                  >
                    <User className="h-4 w-4" /> Sign In
                  </button>
                )}
              </nav>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <main className="space-y-6 lg:col-span-9">
            {tab === 'overview' && (
              <>
                {/* Welcome Card */}
                <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#E5DCD0] bg-white p-6 shadow-[0_1px_3px_rgba(36,32,33,0.04)] sm:flex-row sm:items-center">
                  <div>
                    <h1 className="font-serif text-3xl font-semibold text-[#242021]">
                      Welcome back, {userSession?.firstName ?? 'Guest'}
                    </h1>
                    <p className="mt-1 text-sm text-[#665D5C]">
                      Here are your latest updates, interests, and suggested matches.
                    </p>
                  </div>
                  <div className="w-full max-w-[230px] rounded-lg border border-[#E8E0D6] bg-[#FAF7F3] p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#5C5352]">
                      <span>Profile Completion</span>
                      <span className="font-sans font-bold text-[#800020] tabular-nums">
                        {userSession?.completionPercent ?? 82}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8E0D6]">
                      <div
                        className="h-full rounded-full bg-[#800020]"
                        style={{ width: `${userSession?.completionPercent ?? 82}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('privacy')}
                      className="mt-2 cursor-pointer text-[11px] font-semibold text-[#800020] hover:underline"
                    >
                      Complete profile settings →
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { label: 'Received Interests', value: received.length, onClick: () => setTab('interests') },
                    { label: 'Accepted Mutual', value: accepted.length, onClick: () => setTab('interests') },
                    { label: 'Shortlisted', value: shortlistedProfiles.length, onClick: () => setTab('shortlisted') },
                    { label: 'Membership', value: userSession?.membershipTier ? userSession.membershipTier.charAt(0).toUpperCase() + userSession.membershipTier.slice(1) : 'Free', onClick: () => navigate('memberships') },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={s.onClick}
                      className="cursor-pointer rounded-xl border border-[#E5DCD0] bg-white p-4 text-left shadow-[0_1px_2px_rgba(36,32,33,0.03)] transition hover:border-[#C9A66B]"
                    >
                      <p className="text-xs font-medium text-[#756C6A]">{s.label}</p>
                      <p className="mt-1.5 font-sans text-2xl font-bold tracking-tight text-[#800020] tabular-nums">
                        {s.value}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Recommended */}
                <section>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#242021]">
                      Recommended {meta.shortLabel} Matches
                    </h2>
                    <button
                      type="button"
                      onClick={() => navigate('search')}
                      className="cursor-pointer text-xs font-semibold text-[#800020] hover:underline"
                    >
                      Browse all →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {recommendedProfiles.slice(0, 3).map((p) => (
                      <ProfileCard key={p.id} profile={p} compact />
                    ))}
                  </div>
                </section>

                {/* Recently Viewed */}
                {recentViewedProfiles.length > 0 && (
                  <section>
                    <h2 className="mb-4 font-serif text-2xl font-semibold text-[#231F20]">Recently Viewed</h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {recentViewedProfiles.slice(0, 3).map((p) => (
                        <ProfileCard key={p.id} profile={p} compact />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}

            {tab === 'interests' && (
              <div className="space-y-6">
                <h1 className="font-serif text-4xl font-semibold text-[#231F20]">
                  Interests — {meta.label}
                </h1>

                {/* Received */}
                <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6">
                  <h2 className="font-serif text-2xl font-semibold text-[#231F20]">
                    Pending Received ({received.length})
                  </h2>
                  {received.length === 0 ? (
                    <p className="mt-2 text-sm text-[#655C5B]">No pending received interests right now.</p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {received.map((item) => {
                        const other = getProfileById(item.fromProfileId);
                        if (!other) return null;
                        return (
                          <div
                            key={item.id}
                            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#EFE6D8] bg-[#FFFAF4] p-4 sm:flex-row sm:items-center"
                          >
                            <div className="flex items-center gap-3">
                              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#F5EEE4]">
                                {other.photos[0] ? (
                                  <img src={other.photos[0]} alt={other.firstName} className="h-full w-full object-cover object-top" />
                                ) : (
                                  <div className="flex h-full w-full items-center justify-center font-serif text-2xl text-[#800020]">{other.firstName[0]}</div>
                                )}
                              </div>
                              <div>
                                <p className="font-serif text-xl font-semibold text-[#231F20]">
                                  {other.firstName}, {other.age} <span className="font-sans text-xs font-normal text-[#7A6F6D]">({other.profileCode})</span>
                                </p>
                                <p className="text-xs text-[#655C5B]">{other.occupation} • {other.city}</p>
                                {item.note && <p className="mt-1 text-xs italic text-[#5C5352]">“{item.note}”</p>}
                              </div>
                            </div>
                            <div className="flex shrink-0 gap-2">
                              <button
                                type="button"
                                onClick={() => respondToInterest(item.id, 'accepted')}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1C5C43] px-4 py-2 text-xs font-semibold text-white"
                              >
                                <Check className="h-3.5 w-3.5" /> Accept
                              </button>
                              <button
                                type="button"
                                onClick={() => respondToInterest(item.id, 'declined')}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D8CBB8] px-4 py-2 text-xs font-semibold text-[#5C5352]"
                              >
                                <X className="h-3.5 w-3.5" /> Decline
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Accepted / Mutual */}
                <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6">
                  <h2 className="font-serif text-2xl font-semibold text-[#231F20]">
                    Mutual / Accepted ({accepted.length})
                  </h2>
                  <div className="mt-4 space-y-3">
                    {accepted.map((item) => {
                      const otherId = item.fromProfileId === myId ? item.toProfileId : item.fromProfileId;
                      const other = getProfileById(otherId);
                      if (!other) return null;
                      return (
                        <div key={item.id} className="flex items-center justify-between gap-4 rounded-2xl border border-[#1C5C43]/25 bg-[#F2F9F5] p-4">
                          <div>
                            <p className="font-serif text-xl font-semibold text-[#231F20]">{other.firstName}, {other.age}</p>
                            <p className="text-xs text-[#4E4645]">{other.city} • Mutual interest accepted</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => navigate('messages', { chatWith: other.id })}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1C5C43] px-4 py-2 text-xs font-semibold text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5" /> Message
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Sent */}
                <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6">
                  <h2 className="font-serif text-2xl font-semibold text-[#231F20]">
                    Sent Interests ({sent.length})
                  </h2>
                  <div className="mt-4 space-y-2.5">
                    {sent.map((item) => {
                      const other = getProfileById(item.toProfileId);
                      if (!other) return null;
                      return (
                        <div key={item.id} className="flex items-center justify-between rounded-2xl border border-[#EFE6D8] p-3.5">
                          <div>
                            <p className="text-sm font-semibold text-[#231F20]">{other.firstName} ({other.profileCode})</p>
                            <p className="text-xs text-[#655C5B]">{other.city} • {other.occupation}</p>
                          </div>
                          <span className="rounded-full bg-[#FBF6EC] px-3 py-1 text-xs font-semibold capitalize text-[#7D5E29]">
                            {item.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {tab === 'shortlisted' && (
              <div>
                <h1 className="mb-5 font-serif text-4xl font-semibold text-[#231F20]">
                  Shortlisted {meta.shortLabel} Profiles
                </h1>
                {shortlistedProfiles.length === 0 ? (
                  <div className="rounded-3xl border border-[#E9DEC9] bg-white p-12 text-center">
                    <Bookmark className="mx-auto h-9 w-9 text-[#C9A66B]" />
                    <p className="mt-3 font-serif text-2xl text-[#231F20]">No profiles shortlisted yet</p>
                    <button
                      type="button"
                      onClick={() => navigate('search')}
                      className="mt-4 cursor-pointer rounded-full bg-[#800020] px-6 py-2.5 text-sm font-semibold text-[#FFFAF4]"
                    >
                      Explore Matches
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {shortlistedProfiles.map((p) => <ProfileCard key={p.id} profile={p} />)}
                  </div>
                )}
              </div>
            )}

            {tab === 'notifications' && (
              <div className="rounded-3xl border border-[#E9DEC9] bg-white p-6">
                <div className="flex items-center justify-between">
                  <h1 className="font-serif text-3xl font-semibold text-[#231F20]">Notifications</h1>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="cursor-pointer text-xs font-semibold text-[#800020] hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="mt-5 divide-y divide-[#F2E9DB]">
                  {sectionNotifs.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className={`flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left ${
                        n.read ? 'opacity-70' : ''
                      }`}
                    >
                      <div>
                        <p className="flex items-center gap-2 text-sm font-semibold text-[#231F20]">
                          {!n.read && <span className="h-2 w-2 rounded-full bg-[#800020]" />}
                          {n.title}
                        </p>
                        <p className="mt-1 text-xs text-[#655C5B]">{n.body}</p>
                      </div>
                      <span className="shrink-0 text-[11px] text-[#8E8482]">{n.timestamp}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === 'privacy' && (
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#E9DEC9] bg-white p-6">
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#800020]" />
                    <h1 className="font-serif text-3xl font-semibold text-[#231F20]">Privacy & Visibility Settings</h1>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#655C5B]">Photo Visibility</label>
                      <select
                        value={userPrivacy.photoVisibility}
                        onChange={(e) => updateUserPrivacy({ photoVisibility: e.target.value as typeof userPrivacy.photoVisibility })}
                        className="mt-1.5 w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3.5 py-2.5 text-sm"
                      >
                        <option value="registered">All {meta.label} members</option>
                        <option value="accepted">Only accepted interests</option>
                        <option value="shortlisted">Only profiles I shortlist</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#655C5B]">Contact Details</label>
                      <select
                        value={userPrivacy.contactVisibility}
                        onChange={(e) => updateUserPrivacy({ contactVisibility: e.target.value as typeof userPrivacy.contactVisibility })}
                        className="mt-1.5 w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3.5 py-2.5 text-sm"
                      >
                        <option value="accepted">Show to accepted matches</option>
                        <option value="request_only">Only on manual approval</option>
                        <option value="hidden">Keep hidden</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#655C5B]">Horoscope Visibility</label>
                      <select
                        value={userPrivacy.horoscopeVisibility}
                        onChange={(e) => updateUserPrivacy({ horoscopeVisibility: e.target.value as typeof userPrivacy.horoscopeVisibility })}
                        className="mt-1.5 w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3.5 py-2.5 text-sm"
                      >
                        <option value="registered">All {meta.label} members</option>
                        <option value="accepted">Accepted matches only</option>
                        <option value="hidden">Private</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3 border-t border-[#EFE6D8] pt-4 text-sm">
                    <label className="flex cursor-pointer items-center justify-between">
                      <span>Display Annual Income Band</span>
                      <input
                        type="checkbox"
                        checked={userPrivacy.showIncome}
                        onChange={(e) => updateUserPrivacy({ showIncome: e.target.checked })}
                        className="h-4 w-4 accent-[#800020]"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center justify-between">
                      <span>Pause Profile Temporarily</span>
                      <input
                        type="checkbox"
                        checked={userPrivacy.profilePaused}
                        onChange={(e) => updateUserPrivacy({ profilePaused: e.target.checked })}
                        className="h-4 w-4 accent-[#800020]"
                      />
                    </label>
                  </div>
                </div>

                {blockedIds.length > 0 && (
                  <div className="rounded-3xl border border-[#E9DEC9] bg-white p-6">
                    <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Blocked Profiles</h2>
                    <div className="mt-3 space-y-2">
                      {blockedIds.map((id) => {
                        const p = allProfiles.find((x) => x.id === id);
                        return (
                          <div key={id} className="flex items-center justify-between rounded-xl border border-[#EFE6D8] px-4 py-2.5">
                            <span className="text-sm font-medium">{p ? `${p.firstName} (${p.profileCode})` : id}</span>
                            <button
                              type="button"
                              onClick={() => unblockProfile(id)}
                              className="cursor-pointer text-xs font-semibold text-[#800020] hover:underline"
                            >
                              Unblock
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="rounded-3xl border border-[#800020]/20 bg-[#F7ECEF] p-6">
                  <h2 className="font-serif text-2xl font-semibold text-[#5C0017]">Account Deletion (Privacy Control)</h2>
                  <p className="mt-1 text-xs text-[#5C5352]">
                    In live Supabase mode, deleting your account permanently removes your profile, private photographs, interests, and messages.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDeleteOpen(true)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#800020] px-5 py-2 text-xs font-semibold text-[#800020]"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Request Account Deletion
                  </button>
                </div>
              </div>
            )}

            {tab === 'help' && (
              <div className="rounded-xl border border-[#E5DCD0] bg-white p-6">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#1B5E42]" />
                  <h1 className="font-serif text-2xl font-semibold text-[#1F1B1C]">Help &amp; Family Support</h1>
                </div>
                <p className="mt-2 text-sm text-[#5C5452]">
                  Need discreet assistance? Reach out to our family support desk for help with profiles, privacy, or memberships.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#E5DCD0] bg-[#FAF7F3] p-4">
                    <h3 className="font-semibold text-[#242021]">Safety &amp; Privacy Team</h3>
                    <p className="mt-1 text-xs text-[#665D5C]">support@mangalya.demo • Confidential review</p>
                  </div>
                  <div className="rounded-lg border border-[#E5DCD0] bg-[#FAF7F3] p-4">
                    <Crown className="h-5 w-5 text-[#9B783D]" />
                    <h3 className="mt-2 font-semibold text-[#242021]">Membership Enquiries</h3>
                    <p className="mt-1 text-xs text-[#665D5C]">Pricing Coming Soon • Submit via Membership page</p>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Confirm Account Deletion"
        subtitle="Your profile, photographs, interests, and messages will be removed."
      >
        <p className="text-sm text-[#5C5452]">
          Clicking confirm will sign you out and submit the account deletion request for your session.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setDeleteOpen(false)}
            className="cursor-pointer rounded-md border border-[#D4C9BC] px-5 py-2 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              setDeleteOpen(false);
              logout();
              showToast('Account deletion request completed and session cleared.', 'info');
            }}
            className="cursor-pointer rounded-md bg-[#800020] px-5 py-2 text-xs font-semibold text-white"
          >
            Confirm Deletion
          </button>
        </div>
      </Modal>
    </div>
  );
};
