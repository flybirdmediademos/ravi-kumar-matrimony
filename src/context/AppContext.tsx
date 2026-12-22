import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ADMIN_ROLES,
  INITIAL_BANNERS,
  INITIAL_ENQUIRIES,
  INITIAL_INTERESTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  SUCCESS_STORIES,
} from '../data/content';
import { INITIAL_MEMBERSHIP_PLANS } from '../data/memberships';
import { NEVER_MARRIED_PROFILES } from '../data/neverMarriedProfiles';
import { SECOND_MARRIAGE_PROFILES } from '../data/secondMarriageProfiles';
import { DEFAULT_FILTERS, loadFromStorage, saveToStorage } from '../services/storage';
import type {
  AdminUserRole,
  AppView,
  BannerItem,
  ContactRequest,
  DemoUserSession,
  InterestRecord,
  MatrimonialCategory,
  MatrimonialProfile,
  MembershipEnquiry,
  MembershipPlan,
  MessageItem,
  NotificationItem,
  PrivacySettings,
  ReportRecord,
  SavedSearch,
  SearchFilters,
  SuccessStory,
} from '../types/matrimony';

const STORAGE_KEY = 'mangalya_demo_state_v1';

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'success' | 'info' | 'warning';
}

interface PersistedSlice {
  shortlistIds: string[];
  blockedIds: string[];
  recentlyViewedIds: string[];
  interests: InterestRecord[];
  messages: MessageItem[];
  contactRequests: ContactRequest[];
  notifications: NotificationItem[];
  savedSearches: SavedSearch[];
  enquiries: MembershipEnquiry[];
  reports: ReportRecord[];
  membershipPlans: MembershipPlan[];
  successStories: SuccessStory[];
  banners: BannerItem[];
  adminRoles: AdminUserRole[];
  userPrivacy: PrivacySettings;
  userSession: DemoUserSession | null;
}

const DEFAULT_USER_PRIVACY: PrivacySettings = {
  photoVisibility: 'registered',
  contactVisibility: 'accepted',
  horoscopeVisibility: 'registered',
  showIncome: true,
  showLastActive: true,
  profilePaused: false,
};

const DEMO_USERS: Record<MatrimonialCategory, DemoUserSession> = {
  'never-married': {
    isLoggedIn: true,
    userId: 'demo-user-nm',
    name: 'Siddharth Rao',
    firstName: 'Siddharth',
    profileCode: 'MG-NM-1099',
    category: 'never-married',
    gender: 'Male',
    avatar: '',
    membershipTier: 'gold',
    completionPercent: 86,
    isDemo: true,
  },
  'second-marriage': {
    isLoggedIn: true,
    userId: 'demo-user-sm',
    name: 'Sandeep Iyer',
    firstName: 'Sandeep',
    profileCode: 'MG-SM-2099',
    category: 'second-marriage',
    gender: 'Male',
    avatar: '',
    membershipTier: 'gold',
    completionPercent: 90,
    isDemo: true,
  },
};

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isMobile;
}

interface AppContextValue {
  isMobile: boolean;
  view: AppView;
  activeCategory: MatrimonialCategory;
  selectedProfileId: string | null;
  activeChatProfileId: string | null;
  isLoadingSection: boolean;
  showLoginModal: boolean;
  showEnquiryModal: MembershipPlan | null;
  mobileWelcomeSeen: boolean;
  toast: ToastMessage | null;

  // Data
  allProfiles: MatrimonialProfile[];
  sectionProfiles: MatrimonialProfile[];
  membershipPlans: MembershipPlan[];
  sectionPlans: MembershipPlan[];
  shortlistIds: string[];
  blockedIds: string[];
  recentlyViewedIds: string[];
  interests: InterestRecord[];
  messages: MessageItem[];
  contactRequests: ContactRequest[];
  notifications: NotificationItem[];
  savedSearches: SavedSearch[];
  enquiries: MembershipEnquiry[];
  reports: ReportRecord[];
  successStories: SuccessStory[];
  banners: BannerItem[];
  adminRoles: AdminUserRole[];
  userSession: DemoUserSession | null;
  userPrivacy: PrivacySettings;
  nmFilters: SearchFilters;
  smFilters: SearchFilters;
  activeFilters: SearchFilters;
  unreadMessageCount: number;
  unreadNotificationCount: number;

  // Actions
  navigate: (view: AppView, opts?: { category?: MatrimonialCategory; profileId?: string; chatWith?: string }) => void;
  switchCategory: (category: MatrimonialCategory, goToSectionHome?: boolean) => void;
  openProfile: (profileId: string) => void;
  setActiveChatProfileId: (id: string | null) => void;
  setShowLoginModal: (show: boolean) => void;
  setShowEnquiryModal: (plan: MembershipPlan | null) => void;
  completeMobileWelcome: () => void;
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
  loginAsDemo: (category: MatrimonialCategory) => void;
  logout: () => void;
  registerDemoProfile: (profile: MatrimonialProfile) => void;

  toggleShortlist: (profileId: string) => void;
  sendInterest: (profileId: string, note?: string) => void;
  respondToInterest: (interestId: string, status: 'accepted' | 'declined') => void;
  getInterestWith: (profileId: string) => InterestRecord | undefined;
  sendMessage: (profileId: string, text: string) => void;
  markThreadRead: (profileId: string) => void;
  requestContact: (profileId: string) => void;
  blockProfile: (profileId: string) => void;
  unblockProfile: (profileId: string) => void;
  reportProfile: (profileId: string, reason: string, details: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateFilters: (patch: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  saveCurrentSearch: (name: string) => void;
  applySavedSearch: (search: SavedSearch) => void;
  submitEnquiry: (plan: MembershipPlan, payload: { fullName: string; mobile: string; email: string; notes: string }) => void;
  updateUserPrivacy: (patch: Partial<PrivacySettings>) => void;

  // Admin actions
  adminUpdateProfileApproval: (profileId: string, status: MatrimonialProfile['approvalStatus']) => void;
  adminToggleVerification: (profileId: string) => void;
  adminToggleFeatured: (profileId: string) => void;
  adminModeratePhoto: (profileId: string, status: 'approved' | 'rejected') => void;
  adminUpdatePlan: (planId: string, patch: Partial<MembershipPlan>) => void;
  adminUpdateReportStatus: (reportId: string, status: ReportRecord['status']) => void;
  adminUpdateEnquiryStatus: (enquiryId: string, status: MembershipEnquiry['status']) => void;
  adminToggleStoryPublished: (storyId: string) => void;
  adminToggleBannerActive: (bannerId: string) => void;
  adminBroadcastNotification: (category: MatrimonialCategory, title: string, body: string) => void;
  adminResetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isMobile = useIsMobileViewport();

  const persisted = useMemo(
    () =>
      loadFromStorage<Partial<PersistedSlice>>(STORAGE_KEY, {}),
    []
  );

  const [allProfiles, setAllProfiles] = useState<MatrimonialProfile[]>(() => [
    ...NEVER_MARRIED_PROFILES,
    ...SECOND_MARRIAGE_PROFILES,
  ]);
  const [activeCategory, setActiveCategory] = useState<MatrimonialCategory>(
    () => persisted.userSession?.category ?? 'never-married'
  );
  const [view, setView] = useState<AppView>(() => {
    if (persisted.userSession?.isLoggedIn) {
      return typeof window !== 'undefined' && window.innerWidth < 768
        ? 'section-home'
        : 'dashboard';
    }
    return 'landing';
  });
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  const [activeChatProfileId, setActiveChatProfileId] = useState<string | null>(null);
  const [isLoadingSection, setIsLoadingSection] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showEnquiryModal, setShowEnquiryModal] = useState<MembershipPlan | null>(null);
  const [mobileWelcomeSeen, setMobileWelcomeSeen] = useState<boolean>(() =>
    loadFromStorage<boolean>('mangalya_welcome_seen', false)
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [shortlistIds, setShortlistIds] = useState<string[]>(persisted.shortlistIds ?? ['nm-p1', 'sm-p1']);
  const [blockedIds, setBlockedIds] = useState<string[]>(persisted.blockedIds ?? []);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(
    persisted.recentlyViewedIds ?? ['nm-p1', 'nm-p4', 'sm-p1']
  );
  const [interests, setInterests] = useState<InterestRecord[]>(persisted.interests ?? INITIAL_INTERESTS);
  const [messages, setMessages] = useState<MessageItem[]>(persisted.messages ?? INITIAL_MESSAGES);
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>(persisted.contactRequests ?? []);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    persisted.notifications ?? INITIAL_NOTIFICATIONS
  );
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(
    persisted.savedSearches ?? [
      {
        id: 'sav-1',
        category: 'never-married',
        name: 'Chennai & Bengaluru Verified',
        filters: { ...DEFAULT_FILTERS('never-married'), verifiedOnly: true, motherTongue: 'Tamil' },
        createdAt: '2026-12-19',
      },
      {
        id: 'sav-2',
        category: 'second-marriage',
        name: 'Open & Welcoming Families',
        filters: { ...DEFAULT_FILTERS('second-marriage'), acceptWithChildrenOnly: true },
        createdAt: '2026-12-20',
      },
    ]
  );
  const [enquiries, setEnquiries] = useState<MembershipEnquiry[]>(persisted.enquiries ?? INITIAL_ENQUIRIES);
  const [reports, setReports] = useState<ReportRecord[]>(persisted.reports ?? INITIAL_REPORTS);
  const [membershipPlans, setMembershipPlans] = useState<MembershipPlan[]>(
    persisted.membershipPlans ?? INITIAL_MEMBERSHIP_PLANS
  );
  const [successStories, setSuccessStories] = useState<SuccessStory[]>(
    persisted.successStories ?? SUCCESS_STORIES
  );
  const [banners, setBanners] = useState<BannerItem[]>(persisted.banners ?? INITIAL_BANNERS);
  const [adminRoles, setAdminRoles] = useState<AdminUserRole[]>(persisted.adminRoles ?? INITIAL_ADMIN_ROLES);
  const [userPrivacy, setUserPrivacy] = useState<PrivacySettings>(persisted.userPrivacy ?? DEFAULT_USER_PRIVACY);
  const [userSession, setUserSession] = useState<DemoUserSession | null>(persisted.userSession ?? null);

  // Completely independent search filters per matrimonial section
  const [nmFilters, setNmFilters] = useState<SearchFilters>(() => DEFAULT_FILTERS('never-married'));
  const [smFilters, setSmFilters] = useState<SearchFilters>(() => DEFAULT_FILTERS('second-marriage'));

  useEffect(() => {
    const slice: PersistedSlice = {
      shortlistIds,
      blockedIds,
      recentlyViewedIds,
      interests,
      messages,
      contactRequests,
      notifications,
      savedSearches,
      enquiries,
      reports,
      membershipPlans,
      successStories,
      banners,
      adminRoles,
      userPrivacy,
      userSession,
    };
    saveToStorage(STORAGE_KEY, slice);
  }, [
    shortlistIds,
    blockedIds,
    recentlyViewedIds,
    interests,
    messages,
    contactRequests,
    notifications,
    savedSearches,
    enquiries,
    reports,
    membershipPlans,
    successStories,
    banners,
    adminRoles,
    userPrivacy,
    userSession,
  ]);

  const showToast = (text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3200);
  };

  // Strictly isolated section profiles & membership plans
  const sectionProfiles = useMemo(
    () =>
      allProfiles.filter(
        (p) =>
          p.category === activeCategory &&
          p.approvalStatus === 'approved' &&
          !blockedIds.includes(p.id)
      ),
    [allProfiles, activeCategory, blockedIds]
  );

  const sectionPlans = useMemo(
    () => membershipPlans.filter((p) => p.category === activeCategory && p.isActive),
    [membershipPlans, activeCategory]
  );

  const activeFilters = activeCategory === 'never-married' ? nmFilters : smFilters;

  const unreadMessageCount = useMemo(
    () => messages.filter((m) => m.category === activeCategory && m.senderId !== 'me' && !m.read).length,
    [messages, activeCategory]
  );

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => n.category === activeCategory && !n.read).length,
    [notifications, activeCategory]
  );

  const triggerBriefSkeleton = () => {
    setIsLoadingSection(true);
    window.setTimeout(() => setIsLoadingSection(false), 320);
  };

  const navigate: AppContextValue['navigate'] = (nextView, opts) => {
    if (opts?.category && opts.category !== activeCategory) {
      if (userSession?.isLoggedIn && opts.category !== userSession.category) {
        showToast(
          `Your profile belongs exclusively to ${
            userSession.category === 'never-married' ? 'Never Married' : 'Second Marriage'
          }. Sign out to view the other section.`,
          'warning'
        );
        return;
      }
      setActiveCategory(opts.category);
      setActiveChatProfileId(null);
      triggerBriefSkeleton();
    }
    if (opts?.profileId) {
      setSelectedProfileId(opts.profileId);
      setRecentlyViewedIds((prev) => [opts.profileId!, ...prev.filter((id) => id !== opts.profileId)].slice(0, 12));
    }
    if (opts?.chatWith) {
      setActiveChatProfileId(opts.chatWith);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchCategory = (category: MatrimonialCategory, goToSectionHome = false) => {
    // Strictly lock logged-in profiles to their own single section
    if (userSession?.isLoggedIn && category !== userSession.category) {
      showToast(
        `Your account belongs exclusively to ${
          userSession.category === 'never-married' ? 'Never Married' : 'Second Marriage'
        }. Sign out to switch sections.`,
        'warning'
      );
      return;
    }
    if (category === activeCategory && !goToSectionHome) return;
    setActiveCategory(category);
    setSelectedProfileId(null);
    setActiveChatProfileId(null);
    triggerBriefSkeleton();
    if (goToSectionHome) {
      setView('section-home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    showToast(
      category === 'never-married'
        ? 'Switched to Never Married section'
        : 'Switched to Second Marriage section',
      'info'
    );
  };

  const openProfile = (profileId: string) => {
    const profile = allProfiles.find((p) => p.id === profileId);
    if (!profile) return;
    if (profile.category !== activeCategory) {
      showToast('Profiles remain strictly separated by matrimonial section.', 'warning');
      return;
    }
    setSelectedProfileId(profileId);
    setRecentlyViewedIds((prev) => [profileId, ...prev.filter((id) => id !== profileId)].slice(0, 12));
    setView('profile-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeMobileWelcome = () => {
    setMobileWelcomeSeen(true);
    saveToStorage('mangalya_welcome_seen', true);
    setView('landing');
  };

  const loginAsDemo = (category: MatrimonialCategory) => {
    setActiveCategory(category);
    setUserSession(DEMO_USERS[category]);
    setShowLoginModal(false);
    setActiveChatProfileId(category === 'never-married' ? 'nm-p2' : 'sm-p1');
    setView(isMobile ? 'section-home' : 'dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      `Signed in to ${category === 'never-married' ? 'Never Married' : 'Second Marriage'} Demo Dashboard`,
      'success'
    );
  };

  const logout = () => {
    setUserSession(null);
    setActiveChatProfileId(null);
    setView('landing');
    showToast('Signed out of demo session', 'info');
  };

  const registerDemoProfile = (profile: MatrimonialProfile) => {
    setAllProfiles((prev) => [profile, ...prev]);
    setActiveCategory(profile.category);
    setUserSession({
      isLoggedIn: true,
      userId: profile.id,
      name: profile.fullName,
      firstName: profile.firstName,
      profileCode: profile.profileCode,
      category: profile.category,
      gender: profile.gender,
      avatar: profile.photos[0] || '',
      membershipTier: 'free',
      completionPercent: profile.completionPercent,
      isDemo: true,
    });
    setView(isMobile ? 'section-home' : 'dashboard');
    showToast('Demo profile submitted for review — welcome to Mangalya!', 'success');
  };

  const toggleShortlist = (profileId: string) => {
    const exists = shortlistIds.includes(profileId);
    setShortlistIds((prev) => (exists ? prev.filter((id) => id !== profileId) : [profileId, ...prev]));
    showToast(exists ? 'Removed from shortlist' : 'Added to shortlist', exists ? 'info' : 'success');
  };

  const getInterestWith = (profileId: string) =>
    interests.find(
      (i) =>
        i.category === activeCategory &&
        (i.fromProfileId === profileId || i.toProfileId === profileId)
    );

  const sendInterest = (profileId: string, note?: string) => {
    const target = allProfiles.find((p) => p.id === profileId);
    if (!target || target.category !== activeCategory) return;
    if (getInterestWith(profileId)) {
      showToast(`An interest already exists with ${target.firstName}`, 'info');
      return;
    }
    const myId = userSession?.userId ?? (activeCategory === 'never-married' ? 'demo-user-nm' : 'demo-user-sm');
    const now = new Date().toISOString();
    const record: InterestRecord = {
      id: `int-${Date.now()}`,
      category: activeCategory,
      fromProfileId: myId,
      toProfileId: profileId,
      status: 'pending',
      note: note ?? 'Interested in connecting thoughtfully with your family.',
      createdAt: now,
      updatedAt: now,
    };
    setInterests((prev) => [record, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: activeCategory,
        type: 'interest',
        title: `Interest sent to ${target.firstName}`,
        body: `Your interest (${target.profileCode}) is awaiting response.`,
        timestamp: 'Just now',
        read: false,
        relatedProfileId: profileId,
      },
      ...prev,
    ]);
    showToast(`Interest sent to ${target.firstName}`, 'success');
  };

  const respondToInterest = (interestId: string, status: 'accepted' | 'declined') => {
    const rec = interests.find((i) => i.id === interestId);
    setInterests((prev) =>
      prev.map((i) => (i.id === interestId ? { ...i, status, updatedAt: new Date().toISOString() } : i))
    );
    if (rec && status === 'accepted') {
      const other = allProfiles.find((p) => p.id === rec.fromProfileId);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          category: activeCategory,
          type: 'accept',
          title: `Interest accepted${other ? ` — ${other.firstName}` : ''}`,
          body: 'Mutual connection established. You can now exchange messages respectfully.',
          timestamp: 'Just now',
          read: false,
          relatedProfileId: rec.fromProfileId,
        },
        ...prev,
      ]);
      showToast('Interest accepted! Messaging is now unlocked.', 'success');
    } else {
      showToast('Interest politely declined.', 'info');
    }
  };

  const sendMessage = (profileId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const target = allProfiles.find((p) => p.id === profileId);
    if (!target || target.category !== activeCategory) return;

    const newMsg: MessageItem = {
      id: `msg-${Date.now()}`,
      category: activeCategory,
      conversationWithId: profileId,
      senderId: 'me',
      text: trimmed,
      createdAt: new Date().toISOString(),
      read: true,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const markThreadRead = (profileId: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.category === activeCategory && m.conversationWithId === profileId && m.senderId !== 'me'
          ? { ...m, read: true }
          : m
      )
    );
  };

  const requestContact = (profileId: string) => {
    const target = allProfiles.find((p) => p.id === profileId);
    if (!target || target.category !== activeCategory) return;
    if (contactRequests.some((r) => r.targetProfileId === profileId)) {
      showToast('Contact request is already pending.', 'info');
      return;
    }
    setContactRequests((prev) => [
      {
        id: `cr-${Date.now()}`,
        category: activeCategory,
        requesterId: userSession?.userId ?? 'demo-user',
        targetProfileId: profileId,
        status: 'pending',
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    showToast(`Contact request sent to ${target.firstName}`, 'success');
  };

  const blockProfile = (profileId: string) => {
    setBlockedIds((prev) => (prev.includes(profileId) ? prev : [...prev, profileId]));
    setShortlistIds((prev) => prev.filter((id) => id !== profileId));
    if (selectedProfileId === profileId) {
      setSelectedProfileId(null);
      setView('section-home');
    }
    showToast('Profile blocked and hidden from your section.', 'warning');
  };

  const unblockProfile = (profileId: string) => {
    setBlockedIds((prev) => prev.filter((id) => id !== profileId));
    showToast('Profile unblocked.', 'info');
  };

  const reportProfile = (profileId: string, reason: string, details: string) => {
    const target = allProfiles.find((p) => p.id === profileId);
    if (!target) return;
    setReports((prev) => [
      {
        id: `rep-${Date.now()}`,
        category: target.category,
        profileId,
        profileName: `${target.firstName} (${target.profileCode})`,
        reason,
        details,
        reportedBy: userSession?.profileCode ?? 'Demo Visitor',
        status: 'Open',
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    showToast('Report submitted confidentially for moderator review.', 'success');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => (n.category === activeCategory ? { ...n, read: true } : n))
    );
    showToast('All notifications marked read', 'info');
  };

  const updateFilters = (patch: Partial<SearchFilters>) => {
    if (activeCategory === 'never-married') {
      setNmFilters((prev) => ({ ...prev, ...patch }));
    } else {
      setSmFilters((prev) => ({ ...prev, ...patch }));
    }
  };

  const resetFilters = () => {
    if (activeCategory === 'never-married') {
      setNmFilters(DEFAULT_FILTERS('never-married'));
    } else {
      setSmFilters(DEFAULT_FILTERS('second-marriage'));
    }
    showToast('Search filters reset', 'info');
  };

  const saveCurrentSearch = (name: string) => {
    if (!name.trim()) return;
    setSavedSearches((prev) => [
      {
        id: `sav-${Date.now()}`,
        category: activeCategory,
        name: name.trim(),
        filters: { ...activeFilters },
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    showToast(`Saved search "${name.trim()}"`, 'success');
  };

  const applySavedSearch = (search: SavedSearch) => {
    if (search.category !== activeCategory) return;
    if (activeCategory === 'never-married') setNmFilters(search.filters);
    else setSmFilters(search.filters);
    showToast(`Applied "${search.name}"`, 'info');
  };

  const submitEnquiry: AppContextValue['submitEnquiry'] = (plan, payload) => {
    setEnquiries((prev) => [
      {
        id: `enq-${Date.now()}`,
        category: plan.category,
        planId: plan.id,
        planName: plan.name,
        fullName: payload.fullName,
        mobile: payload.mobile,
        email: payload.email,
        notes: payload.notes,
        status: 'New',
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setShowEnquiryModal(null);
    showToast(`Enquiry received for ${plan.name}. Our team will contact you once pricing is announced.`, 'success');
  };

  const updateUserPrivacy = (patch: Partial<PrivacySettings>) => {
    setUserPrivacy((prev) => ({ ...prev, ...patch }));
    showToast('Privacy settings updated', 'success');
  };

  // ==================== ADMIN MUTATIONS ====================
  const adminUpdateProfileApproval = (profileId: string, status: MatrimonialProfile['approvalStatus']) => {
    setAllProfiles((prev) => prev.map((p) => (p.id === profileId ? { ...p, approvalStatus: status } : p)));
    showToast(`Profile status updated to ${status}`, 'success');
  };

  const adminToggleVerification = (profileId: string) => {
    setAllProfiles((prev) =>
      prev.map((p) =>
        p.id === profileId
          ? {
              ...p,
              verification: {
                ...p.verification,
                idVerified: !p.verification.isVerifiedProfile,
                isVerifiedProfile: !p.verification.isVerifiedProfile,
              },
            }
          : p
      )
    );
    showToast('Profile verification status updated', 'success');
  };

  const adminToggleFeatured = (profileId: string) => {
    setAllProfiles((prev) =>
      prev.map((p) => (p.id === profileId ? { ...p, isFeatured: !p.isFeatured } : p))
    );
    showToast('Featured placement updated', 'info');
  };

  const adminModeratePhoto = (profileId: string, status: 'approved' | 'rejected') => {
    setAllProfiles((prev) =>
      prev.map((p) => (p.id === profileId ? { ...p, photoModerationStatus: status } : p))
    );
    showToast(`Photo marked ${status}`, 'success');
  };

  const adminUpdatePlan = (planId: string, patch: Partial<MembershipPlan>) => {
    setMembershipPlans((prev) => prev.map((p) => (p.id === planId ? { ...p, ...patch } : p)));
    showToast('Membership configuration saved', 'success');
  };

  const adminUpdateReportStatus = (reportId: string, status: ReportRecord['status']) => {
    setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
    showToast(`Report marked ${status}`, 'info');
  };

  const adminUpdateEnquiryStatus = (enquiryId: string, status: MembershipEnquiry['status']) => {
    setEnquiries((prev) => prev.map((e) => (e.id === enquiryId ? { ...e, status } : e)));
    showToast(`Enquiry marked ${status}`, 'info');
  };

  const adminToggleStoryPublished = (storyId: string) => {
    setSuccessStories((prev) =>
      prev.map((s) => (s.id === storyId ? { ...s, isPublished: !s.isPublished } : s))
    );
    showToast('Success story visibility toggled', 'info');
  };

  const adminToggleBannerActive = (bannerId: string) => {
    setBanners((prev) => prev.map((b) => (b.id === bannerId ? { ...b, active: !b.active } : b)));
    showToast('Banner status updated', 'info');
  };

  const adminBroadcastNotification = (category: MatrimonialCategory, title: string, body: string) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category,
        type: 'system',
        title,
        body,
        timestamp: 'Just now',
        read: false,
      },
      ...prev,
    ]);
    showToast(`Notification broadcast to ${category === 'never-married' ? 'Never Married' : 'Second Marriage'}`, 'success');
  };

  const adminResetDemoData = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setShortlistIds(['nm-p1', 'sm-p1']);
    setBlockedIds([]);
    setInterests(INITIAL_INTERESTS);
    setMessages(INITIAL_MESSAGES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setMembershipPlans(INITIAL_MEMBERSHIP_PLANS);
    setEnquiries(INITIAL_ENQUIRIES);
    setReports(INITIAL_REPORTS);
    setSuccessStories(SUCCESS_STORIES);
    setBanners(INITIAL_BANNERS);
    showToast('Demo data restored to defaults', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        isMobile,
        view,
        activeCategory,
        selectedProfileId,
        activeChatProfileId,
        isLoadingSection,
        showLoginModal,
        showEnquiryModal,
        mobileWelcomeSeen,
        toast,
        allProfiles,
        sectionProfiles,
        membershipPlans,
        sectionPlans,
        shortlistIds,
        blockedIds,
        recentlyViewedIds,
        interests,
        messages,
        contactRequests,
        notifications,
        savedSearches,
        enquiries,
        reports,
        successStories,
        banners,
        adminRoles,
        userSession,
        userPrivacy,
        nmFilters,
        smFilters,
        activeFilters,
        unreadMessageCount,
        unreadNotificationCount,
        navigate,
        switchCategory,
        openProfile,
        setActiveChatProfileId,
        setShowLoginModal,
        setShowEnquiryModal,
        completeMobileWelcome,
        showToast,
        loginAsDemo,
        logout,
        registerDemoProfile,
        toggleShortlist,
        sendInterest,
        respondToInterest,
        getInterestWith,
        sendMessage,
        markThreadRead,
        requestContact,
        blockProfile,
        unblockProfile,
        reportProfile,
        markNotificationRead,
        markAllNotificationsRead,
        updateFilters,
        resetFilters,
        saveCurrentSearch,
        applySavedSearch,
        submitEnquiry,
        updateUserPrivacy,
        adminUpdateProfileApproval,
        adminToggleVerification,
        adminToggleFeatured,
        adminModeratePhoto,
        adminUpdatePlan,
        adminUpdateReportStatus,
        adminUpdateEnquiryStatus,
        adminToggleStoryPublished,
        adminToggleBannerActive,
        adminBroadcastNotification,
        adminResetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
