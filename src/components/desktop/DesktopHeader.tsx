import React from 'react';
import { Bell, Shield, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../ui/Logo';
import { SectionSwitcher } from '../ui/SectionSwitcher';

export const DesktopHeader: React.FC = () => {
  const {
    view,
    activeCategory,
    switchCategory,
    navigate,
    userSession,
    setShowLoginModal,
    unreadMessageCount,
    unreadNotificationCount,
  } = useApp();

  const isPublicLanding = view === 'landing';

  const navItems: Array<{ label: string; target: Parameters<typeof navigate>[0] }> = isPublicLanding
    ? [
        { label: 'Never Married', target: 'section-home' },
        { label: 'Second Marriage', target: 'section-home' },
        { label: 'Memberships', target: 'memberships' },
        { label: 'Admin Demo', target: 'admin' },
      ]
    : [
        { label: 'Home', target: 'section-home' },
        { label: 'Search', target: 'search' },
        { label: 'Memberships', target: 'memberships' },
        { label: userSession ? 'Dashboard' : 'Interests', target: userSession ? 'dashboard' : 'interests' },
        { label: 'Messages', target: 'messages' },
      ];

  return (
    <header className="sticky top-0 z-40 hidden border-b border-[#E9DEC9]/90 bg-[#FFFAF4]/95 backdrop-blur-md md:block">
      {/* Subtle Demo Mode Announcement Strip */}
      <div className="border-b border-[#E8D4AE]/30 bg-[#5C0017] px-6 py-1.5 text-center text-[11px] font-medium tracking-wide text-[#F5E8CE]">
        Interactive Frontend Preview — Fictional demo profiles & simulated actions. No live payments or real OTP charges.
        <button
          type="button"
          onClick={() => navigate('admin')}
          className="ml-3 cursor-pointer underline decoration-[#C9A66B] underline-offset-2 transition hover:text-white"
        >
          Open Admin Portal
        </button>
      </div>

      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-6 lg:px-8">
        <Logo onClick={() => navigate('landing')} />

        {/* Central Section Selector */}
        {!isPublicLanding && (
          <div className="hidden lg:block">
            <SectionSwitcher active={activeCategory} onChange={(cat) => switchCategory(cat, false)} />
          </div>
        )}

        {/* Primary Links */}
        <nav className="flex items-center gap-1 lg:gap-2" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive =
              (item.label === 'Never Married' && view === 'section-home' && activeCategory === 'never-married') ||
              (item.label === 'Second Marriage' && view === 'section-home' && activeCategory === 'second-marriage') ||
              (item.target === view && item.label !== 'Never Married' && item.label !== 'Second Marriage');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.label === 'Never Married') switchCategory('never-married', true);
                  else if (item.label === 'Second Marriage') switchCategory('second-marriage', true);
                  else navigate(item.target);
                }}
                className={`relative cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
                  isActive
                    ? 'bg-[#F7ECEF] text-[#800020]'
                    : 'text-[#453D3E] hover:bg-[#F5EEE4] hover:text-[#800020]'
                }`}
              >
                {item.label}
                {item.target === 'messages' && unreadMessageCount > 0 && (
                  <span className="ml-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#800020] px-1 text-[10px] font-bold text-white">
                    {unreadMessageCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {!isPublicLanding && (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="hidden cursor-pointer items-center gap-1 rounded-full border border-[#E9DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#5C5352] transition hover:border-[#C9A66B] hover:text-[#800020] xl:inline-flex"
            >
              <Shield className="h-3.5 w-3.5 text-[#9B783D]" /> Admin
            </button>
          )}

          {userSession ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                aria-label="Notifications"
                className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E9DEC9] bg-white text-[#231F20] transition hover:border-[#800020]"
              >
                <Bell className="h-4 w-4" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#800020]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E9DEC9] bg-white py-1 pl-1 pr-3.5 text-xs font-semibold text-[#231F20] transition hover:border-[#C9A66B]"
              >
                {userSession.avatar ? (
                  <img
                    src={userSession.avatar}
                    alt={userSession.firstName}
                    className="h-7 w-7 rounded-full object-cover object-top"
                  />
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#800020] text-[#FFFAF4]">
                    <User className="h-3.5 w-3.5" />
                  </span>
                )}
                <span>{userSession.firstName}</span>
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowLoginModal(true)}
                className="cursor-pointer rounded-full border border-[#D8CBB8] px-4 py-2 text-[13px] font-semibold text-[#231F20] transition hover:border-[#800020] hover:text-[#800020]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => navigate('register')}
                className="cursor-pointer rounded-full bg-[#800020] px-5 py-2 text-[13px] font-semibold text-[#FFFAF4] shadow-sm transition hover:bg-[#5C0017]"
              >
                Register Free
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
