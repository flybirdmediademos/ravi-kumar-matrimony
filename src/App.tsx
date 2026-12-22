import React from 'react';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { DesktopDashboard } from './components/desktop/DesktopDashboard';
import { DesktopHeader } from './components/desktop/DesktopHeader';
import { DesktopHome } from './components/desktop/DesktopHome';
import { MessagingInterface } from './components/desktop/DesktopMessages';
import { DesktopSearch } from './components/desktop/DesktopSearch';
import { LandingPage } from './components/landing/LandingPage';
import { EnquiryModal } from './components/membership/EnquiryModal';
import { MembershipPage } from './components/membership/MembershipPage';
import { MobileAppShell } from './components/mobile/MobileAppShell';
import { MobileWelcome } from './components/mobile/MobileWelcome';
import { ProfileDetailView } from './components/profiles/ProfileDetailView';
import { LoginModal } from './components/registration/LoginModal';
import { RegistrationFlow } from './components/registration/RegistrationFlow';
import { Toast } from './components/ui/Toast';
import { AppProvider, useApp } from './context/AppContext';

const AppRouter: React.FC = () => {
  const { view, isMobile, mobileWelcomeSeen } = useApp();

  // Separate full-screen Admin Portal (desktop-first)
  if (view === 'admin') {
    return (
      <>
        <AdminDashboard />
        <Toast />
      </>
    );
  }

  // Mobile first-visit welcome onboarding
  if (isMobile && view === 'landing' && !mobileWelcomeSeen) {
    return (
      <>
        <MobileWelcome />
        <LoginModal />
        <EnquiryModal />
        <Toast />
      </>
    );
  }

  // Registration Flow (clean dedicated experience)
  if (view === 'register') {
    return (
      <>
        <DesktopHeader />
        <RegistrationFlow />
        <LoginModal />
        <EnquiryModal />
        <Toast />
      </>
    );
  }

  // Public Landing Page
  if (view === 'landing') {
    return (
      <>
        <DesktopHeader />
        <LandingPage />
        <LoginModal />
        <EnquiryModal />
        <Toast />
      </>
    );
  }

  // Mobile App-First Shell for all logged-in / section views
  if (isMobile) {
    return (
      <>
        <MobileAppShell>
          {view === 'profile-detail' ? (
            <ProfileDetailView />
          ) : view === 'memberships' ? (
            <MembershipPage />
          ) : undefined}
        </MobileAppShell>
        <LoginModal />
        <EnquiryModal />
        <Toast />
      </>
    );
  }

  // Desktop Website Experience
  return (
    <div className="min-h-screen bg-[#FFFAF4]">
      <DesktopHeader />
      <main>
        {view === 'section-home' && <DesktopHome />}
        {view === 'search' && <DesktopSearch />}
        {view === 'profile-detail' && <ProfileDetailView />}
        {view === 'dashboard' && <DesktopDashboard initialTab="overview" />}
        {view === 'interests' && <DesktopDashboard initialTab="interests" />}
        {view === 'my-profile' && <DesktopDashboard initialTab="privacy" />}
        {view === 'messages' && <MessagingInterface />}
        {view === 'memberships' && <MembershipPage />}
      </main>
      <LoginModal />
      <EnquiryModal />
      <Toast />
    </div>
  );
};

export const App: React.FC = () => (
  <AppProvider>
    <AppRouter />
  </AppProvider>
);

export default App;
