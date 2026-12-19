import React, { useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { OnboardingModal } from './components/OnboardingModal';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/views/DashboardView';
import { SmartResourceHubView } from './components/views/SmartResourceHubView';
import { CareerCompassView } from './components/views/CareerCompassView';
import { SkillGapView } from './components/views/SkillGapView';
import { RoadmapView } from './components/views/RoadmapView';
import { ProjectLabView } from './components/views/ProjectLabView';
import { OpportunityRadarView } from './components/views/OpportunityRadarView';
import { PortfolioView } from './components/views/PortfolioView';
import { MentorView } from './components/views/MentorView';
import { CommunityView } from './components/views/CommunityView';
import { ProfileView } from './components/views/ProfileView';
import { AdminView } from './components/views/AdminView';

function CareerLiftWorkspace() {
  const {
    authReady,
    user,
    isDemoMode,
    profile,
    showLanding,
    activeView,
    setActiveView,
    setShowLanding,
    enterDemoMode,
  } = useApp();

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [dismissedOnboarding, setDismissedOnboarding] = useState(false);

  const openAuth = (mode: 'login' | 'signup' = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleJumpToFeature = (view: 'careers' | 'resources' | 'opportunities') => {
    if (user || isDemoMode) {
      setShowLanding(false);
      setActiveView(view);
    } else {
      enterDemoMode();
      setActiveView(view);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F3FF]">
        <div className="text-center space-y-2">
          <div className="w-7 h-7 border-2 border-[#7057E8] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-medium text-slate-600">Loading CareerLift...</p>
        </div>
      </div>
    );
  }

  const isInsideWorkspace = !showLanding && Boolean(user || isDemoMode);

  if (!isInsideWorkspace) {
    return (
      <>
        <LandingPage onOpenAuth={openAuth} onJumpToFeature={handleJumpToFeature} />
        <AuthModal
          open={authModalOpen}
          initialMode={authMode}
          onClose={() => setAuthModalOpen(false)}
        />
      </>
    );
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'resources':
        return <SmartResourceHubView />;
      case 'careers':
        return <CareerCompassView />;
      case 'skill-gap':
        return <SkillGapView />;
      case 'roadmap':
        return <RoadmapView />;
      case 'projects':
        return <ProjectLabView />;
      case 'opportunities':
        return <OpportunityRadarView />;
      case 'portfolio':
        return <PortfolioView />;
      case 'mentor':
        return <MentorView />;
      case 'community':
        return <CommunityView />;
      case 'profile':
        return <ProfileView />;
      case 'admin':
        return <AdminView />;
      default:
        return <DashboardView />;
    }
  };

  const showOnboarding = Boolean(user && profile && !profile.onboarded && !dismissedOnboarding);

  return (
    <AppShell>
      {renderView()}
      {showOnboarding && <OnboardingModal onComplete={() => setDismissedOnboarding(true)} />}
    </AppShell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <CareerLiftWorkspace />
      </AppProvider>
    </ErrorBoundary>
  );
}
