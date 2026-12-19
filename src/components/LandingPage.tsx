import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Layers,
  Menu,
  Rocket,
  Target,
  Wrench,
  X,
  Check,
  Briefcase,
  Users,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES, t } from '../data/i18n';

interface LandingPageProps {
  onOpenAuth: (mode?: 'login' | 'signup') => void;
  onJumpToFeature: (view: 'careers' | 'resources' | 'opportunities') => void;
}

export function LandingPage({ onOpenAuth, onJumpToFeature }: LandingPageProps) {
  const { language, setLanguage, enterDemoMode } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const problems = [
    {
      index: '01',
      title: 'Resource overload without direction',
      body: 'Hundreds of bookmarked playlists, PDFs, and websites sit unopened because there is no clear starting order.',
    },
    {
      index: '02',
      title: 'Passive watching instead of building',
      body: 'Students finish long tutorials yet freeze during interviews because theory never turns into exercises or projects.',
    },
    {
      index: '03',
      title: 'Unclear skill gaps and deadlines',
      body: 'Knowing which skills a target role actually expects—and when internships open—requires stitching together ten different sites.',
    },
  ];

  const stages = [
    {
      num: '01',
      name: 'Discover',
      summary: 'Explore realistic tech career paths and uncover exact skill expectations before committing months of effort.',
    },
    {
      num: '02',
      name: 'Plan',
      summary: 'Measure self-reported vs quiz-verified skill gaps and build a weekly roadmap matched to your daily study minutes.',
    },
    {
      num: '03',
      name: 'Apply',
      summary: 'Turn any saved course, video, or PDF into a focused action sequence, practice exercise, and portfolio mini-project.',
    },
    {
      num: '04',
      name: 'Achieve',
      summary: 'Ship reviewed projects, publish a clean shareable portfolio, and track internships, hackathons, and certifications.',
    },
  ];

  const resourceSteps = [
    'Resource',
    'Objectives',
    'Action Plan',
    'Practice',
    'Project',
    'Skill Outcome',
  ];

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      {/* Sticky top bar: clean single row */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0 flex items-center gap-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect width="24" height="24" rx="6" fill="#111827" />
              <path d="M6.5 16.5L11.5 11.5L14.2 14.2L17.8 8.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14.2 8.8H17.8V12.4" stroke="#4299F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            CareerLift
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#home" className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0">Home</a>
            <a href="#features" onClick={(e) => { e.preventDefault(); onJumpToFeature('careers'); }} className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0">Explore Careers</a>
            <a href="#smart-resources" onClick={(e) => { e.preventDefault(); onJumpToFeature('resources'); }} className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0">Smart Resources</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); onJumpToFeature('opportunities'); }} className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0">Opportunities</a>
            <a href="#about" className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0">About</a>
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="text-sm font-medium text-slate-700 hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#7057E8] hover:bg-[#5B43D6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-3">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700">Home</a>
            <button type="button" onClick={() => { setMobileMenuOpen(false); onJumpToFeature('careers'); }} className="block py-2 text-sm font-medium text-slate-700 w-full text-left">Explore Careers</button>
            <button type="button" onClick={() => { setMobileMenuOpen(false); onJumpToFeature('resources'); }} className="block py-2 text-sm font-medium text-slate-700 w-full text-left">Smart Resources</button>
            <button type="button" onClick={() => { setMobileMenuOpen(false); onJumpToFeature('opportunities'); }} className="block py-2 text-sm font-medium text-slate-700 w-full text-left">Opportunities</button>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700">About</a>
            <div className="pt-3 border-t border-slate-200 flex items-center gap-3">
              <button type="button" onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }} className="flex-1 py-2.5 text-sm font-medium text-slate-800 border border-slate-300 rounded-lg">Login</button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); onOpenAuth('signup'); }} className="flex-1 py-2.5 text-sm font-medium text-white bg-[#7057E8] rounded-lg">Get Started</button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-[#F5F3FF]/60 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#7057E8] mb-4">
                Lift Your Career · Elevate Your Future
              </p>
              <h1 className="text-[clamp(2.25rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-[#111827] mb-6">
                {t(language, 'heroTitle')}
              </h1>
              <p className="text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                {t(language, 'heroSubtitle')}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#111827] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t(language, 'startJourney')}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111827] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {t(language, 'exploreFeatures')}
                </a>
                <button
                  type="button"
                  onClick={enterDemoMode}
                  className="text-sm font-medium text-[#7057E8] hover:text-[#5B43D6] underline underline-offset-4 px-2 py-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Try Demo Workspace
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span>Built for college students</span>
                <span aria-hidden="true">·</span>
                <div className="flex items-center gap-1" role="group" aria-label="Language selector">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLanguage(l.code)}
                      className={`px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                        language === l.code
                          ? 'bg-[#111827] text-white'
                          : 'text-slate-600 hover:bg-slate-200/70'
                      }`}
                    >
                      {l.native}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-[#F5F3FF] flex items-center justify-center">
                <img
                  src="/src/assets/images/hero_student_journey_1797672564733.jpg"
                  alt="Illustration of a college student turning scattered tutorials, books, and code into a structured ascending career path"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Journey Strip */}
          <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
            {['Discover', 'Plan', 'Learn', 'Practice', 'Build', 'Grow'].map((step, i) => (
              <div key={step} className="text-sm font-medium text-slate-700">
                <span className="font-mono text-xs text-[#7057E8] mr-1.5 tabular-nums">0{i + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: Problems students face */}
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#7057E8] mb-2">The student bottleneck</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] mb-3">
            Access to free learning is no longer the problem. Direction is.
          </h2>
          <p className="text-slate-600">
            College students already have thousands of tutorials, docs, and government portals. CareerLift closes the gap between saving links and earning career-ready skills.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p) => (
            <div key={p.index} className="pt-6 border-t border-slate-200">
              <p className="font-mono text-xs text-slate-500 mb-3 tabular-nums">{p.index}</p>
              <h3 className="text-lg font-semibold text-[#111827] mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Smart Resource Utilization Showcase */}
      <section id="smart-resources" className="bg-[#111827] text-white py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#4299F5] mb-3">Signature capability</p>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
                Smart Resource Utilization Engine
              </h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                Most platforms stop at listing links. CareerLift turns any YouTube course, documentation page, PDF, GitHub repo, or SWAYAM portal into a personalized study blueprint matched to your target career and daily schedule.
              </p>

              <ul className="space-y-3 text-sm text-slate-200 mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Identifies what to focus on — and what beginners can skip</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Prescribes note-taking strategy, exercises, and a concrete mini-project</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Transparently marks guides as preliminary when external content is not fetched</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={enterDemoMode}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Open Smart Resource Hub
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                <img
                  src="/src/assets/images/smart_resource_engine_1797672564969.jpg"
                  alt="Diagram showing scattered video, PDF, and documentation cards transformed into a structured checklist, timeline, and finished project"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs text-slate-300">
                {resourceSteps.map((s, idx) => (
                  <div key={s} className="py-2 px-1 bg-slate-800/70 rounded-lg border border-slate-700">
                    <span className="text-[#4299F5] font-mono mr-1 tabular-nums">{idx + 1}.</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Asymmetric Feature Bento */}
      <section id="features" className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#7057E8] mb-2">One connected platform</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] mb-3">
            Everything from career exploration to shipped proof
          </h2>
          <p className="text-slate-600">
            Every module reads from the same student goal, skills, and daily availability so progress stays unified.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-[#F5F3FF]/70 border border-slate-200 rounded-xl p-7 grid sm:grid-cols-2 gap-6 items-center">
            <div>
              <Compass className="w-6 h-6 text-[#7057E8] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-2">Career Compass & Skill Gap Analyzer</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Compare 8 technical career tracks, assess your current level, and clearly separate self-reported confidence from quick quiz-verified checks.
              </p>
              <button
                type="button"
                onClick={enterDemoMode}
                className="text-sm font-medium text-[#7057E8] hover:text-[#5B43D6] inline-flex items-center gap-1 cursor-pointer"
              >
                Explore careers <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="rounded-lg overflow-hidden border border-slate-200 bg-white">
              <img
                src="/src/assets/images/career_compass_visual_1797672564137.jpg"
                alt="Minimalist career compass connecting four branching engineering, analytics, security, and cloud paths"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between">
            <div>
              <Layers className="w-6 h-6 text-[#4299F5] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-2">Personalized Roadmap</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Weekly milestones shaped by your daily study time, saved resources, and priority gaps. Complete, reschedule, pause, or regenerate any time.
              </p>
            </div>
            <p className="mt-6 text-xs text-slate-500">Auto-updates dashboard progress</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <BookOpen className="w-6 h-6 text-[#7057E8] mb-4" />
            <h3 className="text-lg font-semibold text-[#111827] mb-2">Smart Resource Hub</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Manage videos, courses, PDFs, GitHub repos, coding sites, AI tools, and government portals with personal notes and status tracking.
            </p>
          </div>

          <div className="md:col-span-2 bg-white border border-slate-200 rounded-xl p-7 grid sm:grid-cols-2 gap-6 items-center">
            <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-50 order-2 sm:order-1">
              <img
                src="/src/assets/images/project_lab_workspace_1797672568325.jpg"
                alt="Focused student workspace with laptop dashboard and project wireframe notebook"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="order-1 sm:order-2">
              <Wrench className="w-6 h-6 text-[#111827] mb-4" />
              <h3 className="text-xl font-semibold text-[#111827] mb-2">Practice & Project Lab</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Structured briefs, aptitude drills, communication pitches, and candid AI feedback based on your submitted project description.
              </p>
              <button
                type="button"
                onClick={enterDemoMode}
                className="text-sm font-medium text-[#111827] hover:text-[#7057E8] inline-flex items-center gap-1 cursor-pointer"
              >
                Inspect projects <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <Briefcase className="w-6 h-6 text-[#4299F5] mb-3" />
            <h3 className="text-lg font-semibold text-[#111827] mb-1.5">Opportunity Radar</h3>
            <p className="text-sm text-slate-600">
              Filter internships, hackathons, scholarships, and certifications with bookmark tracking. Demo listings are clearly labeled.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <MessageSquare className="w-6 h-6 text-[#7057E8] mb-3" />
            <h3 className="text-lg font-semibold text-[#111827] mb-1.5">CareerLift AI Mentor</h3>
            <p className="text-sm text-slate-600">
              Practical guidance in English, Telugu, or Hindi for study blocks, resume improvements, project ideas, and interviews.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <Users className="w-6 h-6 text-[#10B981] mb-3" />
            <h3 className="text-lg font-semibold text-[#111827] mb-1.5">Portfolio & Community</h3>
            <p className="text-sm text-slate-600">
              Publish a privacy-controlled career portfolio and swap resources, questions, and project demos with fellow students.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Four Main Stages */}
      <section className="bg-[#F5F3FF]/50 border-y border-slate-200 py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#7057E8] mb-2">How it works</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827]">
              Four clear stages from curiosity to career readiness
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((s) => (
              <div key={s.num} className="bg-white border border-slate-200 rounded-xl p-6">
                <p className="font-mono text-xs text-[#7057E8] mb-3 tabular-nums">Stage {s.num}</p>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">{s.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Benefits for college students + About */}
      <section id="about" className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#7057E8] mb-2">Why students stick with CareerLift</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] mb-4">
              Designed for real college schedules, regional backgrounds, and low bandwidth
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Whether you have 30 minutes between lab records or a full weekend sprint, CareerLift keeps every task small, practical, and tied to a visible skill outcome.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {[
              { title: 'Multilingual clarity', desc: 'Switch interface and AI mentoring between English, Telugu, and Hindi anytime.' },
              { title: 'Honest AI boundaries', desc: 'Guides never pretend to watch videos or scrape private links. Missing verification is always labeled.' },
              { title: 'Privacy-first portfolios', desc: 'Keep personal contact details private while choosing exactly when to share your public career page.' },
              { title: 'Structured for action', desc: 'Every saved resource links directly to focus topics, exercises, and portfolio deliverables.' },
            ].map((b) => (
              <div key={b.title} className="pt-5 border-t border-slate-200">
                <h3 className="text-base font-semibold text-[#111827] mb-1.5">{b.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1200px] mx-auto px-6 pb-20">
        <div className="bg-[#111827] text-white rounded-2xl p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <Target className="w-6 h-6 text-[#4299F5] mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
              Stop collecting links. Start building proof of your skills.
            </h2>
            <p className="text-slate-300 text-sm md:text-base">
              Create your student workspace in seconds or explore the interactive demo right away.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-6 py-3 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started Free
            </button>
            <button
              type="button"
              onClick={enterDemoMode}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-600 text-white hover:bg-slate-800 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Rocket className="w-4 h-4" />
              Try Demo
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500">
          <div>
            <span className="font-semibold text-[#111827]">CareerLift</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Lift Your Career. Elevate Your Future.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#features" className="hover:text-[#111827]">Features</a>
            <a href="#smart-resources" className="hover:text-[#111827]">Smart Resources</a>
            <a href="#about" className="hover:text-[#111827]">About</a>
            <button type="button" onClick={() => onOpenAuth('login')} className="hover:text-[#111827] cursor-pointer">Login</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
