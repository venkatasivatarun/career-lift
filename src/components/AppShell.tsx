import React, { useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Compass,
  FolderGit2,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  MessageSquare,
  Shield,
  Target,
  UserCircle,
  Users,
  X,
  Globe,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES, t } from '../data/i18n';
import type { AppView, LanguageCode } from '../types/careerlift';

interface NavItem {
  id: AppView;
  labelKey: Parameters<typeof t>[1];
  icon: React.ComponentType<{ className?: string }>;
  group: 'core' | 'growth' | 'account';
  adminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', labelKey: 'navDashboard', icon: LayoutDashboard, group: 'core' },
  { id: 'resources', labelKey: 'navResources', icon: BookOpen, group: 'core' },
  { id: 'careers', labelKey: 'navCareers', icon: Compass, group: 'core' },
  { id: 'skill-gap', labelKey: 'navSkillGap', icon: Target, group: 'core' },
  { id: 'roadmap', labelKey: 'navRoadmap', icon: Map, group: 'core' },
  { id: 'projects', labelKey: 'navProjects', icon: FolderGit2, group: 'growth' },
  { id: 'opportunities', labelKey: 'navOpportunities', icon: Briefcase, group: 'growth' },
  { id: 'portfolio', labelKey: 'navPortfolio', icon: UserCircle, group: 'growth' },
  { id: 'mentor', labelKey: 'navMentor', icon: MessageSquare, group: 'growth' },
  { id: 'community', labelKey: 'navCommunity', icon: Users, group: 'growth' },
  { id: 'profile', labelKey: 'navProfile', icon: UserCircle, group: 'account' },
  { id: 'admin', labelKey: 'navAdmin', icon: Shield, group: 'account', adminOnly: true },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    profile,
    activeView,
    setActiveView,
    setShowLanding,
    language,
    setLanguage,
    isDemoMode,
    isAdmin,
    signOut,
  } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleItems = NAV_ITEMS.filter((i) => !i.adminOnly || isAdmin);
  const currentItem = visibleItems.find((i) => i.id === activeView) || visibleItems[0];

  const renderNavGroup = (group: NavItem['group'], heading: string) => {
    const items = visibleItems.filter((i) => i.group === group);
    if (items.length === 0) return null;
    return (
      <div className="mb-5">
        <p className="px-3 mb-1.5 text-[11px] font-medium text-slate-400">{heading}</p>
        <div className="space-y-0.5">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveView(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#F5F3FF] text-[#7057E8]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#111827]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#7057E8]' : 'text-slate-400'}`} />
                <span className="truncate">{t(language, item.labelKey)}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => setShowLanding(true)}
          className="text-lg font-bold tracking-tight text-[#111827] flex items-center gap-2 whitespace-nowrap cursor-pointer"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="#111827" />
            <path d="M6.5 16.5L11.5 11.5L14.2 14.2L17.8 8.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14.2 8.8H17.8V12.4" stroke="#4299F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          CareerLift
        </button>
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {renderNavGroup('core', 'Core Workspace')}
        {renderNavGroup('growth', 'Practice & Career')}
        {renderNavGroup('account', 'Account')}
      </nav>

      <div className="p-3 border-t border-slate-200 shrink-0">
        <div className="px-2 py-2 mb-2">
          <p className="text-sm font-medium text-[#111827] truncate">{profile?.name || 'Student'}</p>
          <p className="text-xs text-slate-500 truncate">{profile?.careerGoal || 'Exploring careers'}</p>
        </div>
        <button
          type="button"
          onClick={() => void signOut()}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-[#111827] transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-slate-400" />
          <span>{isDemoMode ? 'Exit Demo' : 'Sign Out'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#111827] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 bg-white border-r border-slate-200 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#111827]/40 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-[264px] max-w-[85vw] bg-white h-full border-r border-slate-200 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 hidden sm:inline">CareerLift</span>
              <span className="text-slate-300 hidden sm:inline" aria-hidden="true">/</span>
              <h1 className="font-semibold text-[#111827] truncate">
                {t(language, currentItem.labelKey)}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {isDemoMode && (
              <span className="hidden sm:inline text-xs font-medium text-amber-800">
                Demo Mode (local storage)
              </span>
            )}
            <label className="flex items-center gap-1.5 text-xs text-slate-600">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <select
                aria-label="Select language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-medium text-slate-700 py-1 pr-1 cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.native}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </header>

        {isDemoMode && (
          <div className="sm:hidden bg-amber-50 border-b border-amber-200 px-4 py-1.5 text-xs text-amber-900">
            Demo Mode — data is stored locally in your browser.
          </div>
        )}

        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
