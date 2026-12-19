import React, { useMemo } from 'react';
import {
  ArrowRight,
  CheckSquare,
  Square,
  BookOpen,
  Compass,
  FolderGit2,
  Map as MapIcon,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/i18n';

export function DashboardView() {
  const {
    profile,
    language,
    resources,
    roadmap,
    assessments,
    submissions,
    opportunities,
    bookmarks,
    setActiveView,
    updateRoadmapStatus,
  } = useApp();

  const completedTasks = roadmap.filter((m) => m.status === 'completed').length;
  const roadmapPct = roadmap.length > 0 ? Math.round((completedTasks / roadmap.length) * 100) : 0;

  const resourceStats = useMemo(() => {
    const planned = resources.filter((r) => r.status === 'planned').length;
    const inProgress = resources.filter((r) => r.status === 'in_progress').length;
    const completed = resources.filter((r) => r.status === 'completed').length;
    return [
      { stage: 'Planned', count: planned },
      { stage: 'In Progress', count: inProgress },
      { stage: 'Completed', count: completed },
    ];
  }, [resources]);

  const weeklyProgressData = useMemo(() => {
    const byWeek = new Map<number, { week: string; done: number; remaining: number }>();
    roadmap.forEach((task) => {
      const existing = byWeek.get(task.weekNumber) || {
        week: `Wk ${task.weekNumber}`,
        done: 0,
        remaining: 0,
      };
      if (task.status === 'completed') existing.done += 1;
      else existing.remaining += 1;
      byWeek.set(task.weekNumber, existing);
    });
    return Array.from(byWeek.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, val]) => val);
  }, [roadmap]);

  const todaysTasks = roadmap.slice(0, 5);
  const firstName = (profile?.name || 'Student').split(' ')[0];

  const avgSkillReadiness = useMemo(() => {
    if (assessments.length === 0) return 0;
    const ratio =
      assessments.reduce((sum, a) => sum + Math.min(1, a.currentLevel / Math.max(1, a.requiredLevel)), 0) /
      assessments.length;
    return Math.round(ratio * 100);
  }, [assessments]);

  return (
    <div className="space-y-8">
      {/* Header Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#7057E8] mb-1">
            {profile?.college || 'Student Workspace'}
            {profile?.academicYear ? ` · ${profile.academicYear}` : ''}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            {t(language, 'welcomeBack')}, {firstName}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Target goal: <span className="font-medium text-[#111827]">{profile?.careerGoal || 'Exploring careers'}</span>
            {' · '}
            Daily budget: <span className="tabular-nums font-medium text-[#111827]">{profile?.dailyMinutes || 60} min</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveView('resources')}
            className="px-4 py-2 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Smart Resource Hub
          </button>
          <button
            type="button"
            onClick={() => setActiveView('roadmap')}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            My Roadmap
          </button>
        </div>
      </div>

      {/* KPI Strip — real computed metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Roadmap Completion', value: `${roadmapPct}%`, detail: `${completedTasks} of ${roadmap.length} tasks done` },
          { label: 'Saved Resources', value: String(resources.length), detail: `${resources.filter((r) => r.hasGuide).length} with AI guide` },
          { label: 'Skill Readiness', value: `${avgSkillReadiness}%`, detail: `${assessments.filter((a) => a.verificationType === 'quiz_verified').length} quiz-verified` },
          { label: 'Projects Submitted', value: String(submissions.length), detail: `${bookmarks.length} tracked opportunities` },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500 mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-[#111827] tabular-nums">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">{stat.detail}</p>
          </div>
        ))}
      </div>

      {/* Main Two-Column Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Today's Action Plan */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="text-lg font-semibold text-[#111827]">{t(language, 'todaysPlan')}</h3>
              <p className="text-xs text-slate-500">Check off milestones as you complete them — progress updates automatically.</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('roadmap')}
              className="text-xs font-medium text-[#7057E8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Manage all
            </button>
          </div>

          {todaysTasks.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-slate-200 rounded-lg">
              <MapIcon className="w-6 h-6 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-700 mb-1">No roadmap tasks yet</p>
              <p className="text-xs text-slate-500 mb-4">Generate a weekly roadmap tailored to your career goal and daily availability.</p>
              <button
                type="button"
                onClick={() => setActiveView('roadmap')}
                className="px-4 py-2 rounded-lg bg-[#111827] text-white text-xs font-medium cursor-pointer"
              >
                Create My Roadmap
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {todaysTasks.map((task) => {
                const done = task.status === 'completed';
                return (
                  <li key={task.id} className="py-3.5 flex items-start gap-3">
                    <button
                      type="button"
                      aria-label={done ? `Mark ${task.title} pending` : `Mark ${task.title} completed`}
                      onClick={() =>
                        void updateRoadmapStatus(task.id, done ? 'pending' : 'completed')
                      }
                      className="mt-0.5 text-slate-400 hover:text-[#7057E8] transition-colors cursor-pointer"
                    >
                      {done ? (
                        <CheckSquare className="w-5 h-5 text-[#10B981]" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-medium ${done ? 'line-through text-slate-400' : 'text-[#111827]'}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{task.objective}</p>
                      <p className="text-xs text-slate-400 mt-1 tabular-nums">
                        Week {task.weekNumber} · {task.durationMinutes} min
                        {task.resourceTitle ? ` · ${task.resourceTitle}` : ''}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Progress Overview Chart */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-[#111827]">{t(language, 'progressOverview')}</h3>
            <p className="text-xs text-slate-500">Live counts from your saved resources and weekly roadmap.</p>
          </div>

          <div className="h-48 w-full mb-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weeklyProgressData.length > 0 ? weeklyProgressData : resourceStats.map((s) => ({ week: s.stage, done: s.count, remaining: 0 }))}
                margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="done" name="Completed" fill="#7057E8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="remaining" name="Remaining" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-auto pt-4 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Roadmap completion</span>
              <span className="font-mono font-medium text-[#111827] tabular-nums">{roadmapPct}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#10B981] transition-all duration-300"
                style={{ width: `${roadmapPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-1 text-slate-500 tabular-nums">
              <span>Planned: {resourceStats[0].count}</span>
              <span>In Progress: {resourceStats[1].count}</span>
              <span>Completed: {resourceStats[2].count}</span>
            </div>
          </div>
        </section>
      </div>

      {/* Secondary Row: Saved Resources & Opportunities */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-[#111827]">Saved Learning Resources</h3>
            <button
              type="button"
              onClick={() => setActiveView('resources')}
              className="text-xs font-medium text-[#7057E8] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              View hub <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          {resources.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              No resources saved yet. Add a YouTube course, documentation link, or PDF to generate a step-by-step guide.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {resources.slice(0, 4).map((r) => (
                <li key={r.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#111827] truncate">{r.title}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {r.resourceType} · {r.skill} · {r.status.replace('_', ' ')}
                    </p>
                  </div>
                  <span className={`text-xs shrink-0 ${r.hasGuide ? 'text-[#10B981] font-medium' : 'text-slate-400'}`}>
                    {r.hasGuide ? 'Guide ready' : 'No guide'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-[#111827]">Opportunities on Radar</h3>
            <button
              type="button"
              onClick={() => setActiveView('opportunities')}
              className="text-xs font-medium text-[#7057E8] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Explore all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <ul className="divide-y divide-slate-100">
            {opportunities.slice(0, 4).map((opp) => (
              <li key={opp.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#111827] truncate">{opp.title}</p>
                  <p className="text-xs text-slate-500 truncate">
                    {opp.category} · {opp.location}
                  </p>
                </div>
                <span className="text-xs text-slate-400 shrink-0">
                  {opp.isDemo ? 'Demo' : 'Portal'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setActiveView('careers')}
          className="text-left p-5 bg-white border border-slate-200 hover:border-[#7057E8] rounded-xl transition-colors cursor-pointer"
        >
          <Compass className="w-5 h-5 text-[#7057E8] mb-2" />
          <p className="text-sm font-semibold text-[#111827]">Explore Career Compass</p>
          <p className="text-xs text-slate-500 mt-0.5">Compare 8 roles, tools, and interview checklists.</p>
        </button>
        <button
          type="button"
          onClick={() => setActiveView('resources')}
          className="text-left p-5 bg-white border border-slate-200 hover:border-[#7057E8] rounded-xl transition-colors cursor-pointer"
        >
          <BookOpen className="w-5 h-5 text-[#4299F5] mb-2" />
          <p className="text-sm font-semibold text-[#111827]">Analyze a Saved Resource</p>
          <p className="text-xs text-slate-500 mt-0.5">Get focus topics, exercises, and a mini-project.</p>
        </button>
        <button
          type="button"
          onClick={() => setActiveView('projects')}
          className="text-left p-5 bg-white border border-slate-200 hover:border-[#7057E8] rounded-xl transition-colors cursor-pointer"
        >
          <FolderGit2 className="w-5 h-5 text-[#111827] mb-2" />
          <p className="text-sm font-semibold text-[#111827]">Submit a Practice Project</p>
          <p className="text-xs text-slate-500 mt-0.5">Turn coursework into portfolio-ready proof.</p>
        </button>
      </div>
    </div>
  );
}
