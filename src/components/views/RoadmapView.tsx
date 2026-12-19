import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  Square,
  Pause,
  Play,
  Trash2,
  Loader2,
  AlertCircle,
  Calendar,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateAiRoadmap } from '../../lib/aiClient';
import { getCareerByTitleOrId } from '../../data/careers';

export function RoadmapView() {
  const {
    profile,
    language,
    roadmap,
    resources,
    assessments,
    saveRoadmapMilestones,
    updateRoadmapStatus,
    rescheduleRoadmapTask,
    deleteRoadmapTask,
  } = useApp();

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  const weeks = useMemo(() => {
    const map = new Map<number, typeof roadmap>();
    roadmap.forEach((item) => {
      const list = map.get(item.weekNumber) || [];
      list.push(item);
      map.set(item.weekNumber, list);
    });
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [roadmap]);

  const completed = roadmap.filter((m) => m.status === 'completed').length;
  const pct = roadmap.length > 0 ? Math.round((completed / roadmap.length) * 100) : 0;

  const handleGenerate = async () => {
    setError('');
    setGenerating(true);
    try {
      const goal = profile?.careerGoal || 'Software Developer';
      const career = getCareerByTitleOrId(goal);
      const gaps = career.technicalSkills
        .filter((spec) => {
          const saved = assessments.find(
            (a) => a.careerId === career.id && a.skillName.toLowerCase() === spec.name.toLowerCase(),
          );
          return (saved?.currentLevel ?? 0) < spec.requiredLevel;
        })
        .map((s) => s.name);

      const milestones = await generateAiRoadmap({
        careerGoal: goal,
        currentSkills: profile?.existingSkills || [],
        skillGaps: gaps,
        savedResources: resources.map((r) => r.title),
        dailyMinutes: profile?.dailyMinutes || 60,
        language,
      });

      const today = new Date();
      await saveRoadmapMilestones(
        milestones.map((m, idx) => {
          const dt = new Date(today);
          dt.setDate(today.getDate() + (m.weekNumber - 1) * 7 + (idx % 2) * 3);
          return {
            careerGoal: goal,
            weekNumber: Math.max(1, Number(m.weekNumber) || 1),
            title: m.title,
            objective: m.objective,
            resourceTitle: m.resourceTitle || '',
            durationMinutes: Math.max(15, Number(m.durationMinutes) || 45),
            activity: m.activity || '',
            outcome: m.outcome || '',
            status: 'pending',
            scheduledDate: dt.toISOString().slice(0, 10),
          };
        }),
        true,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not generate AI roadmap.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#7057E8] mb-1">My Roadmap</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#111827]">
            Weekly plan for {profile?.careerGoal || 'your career goal'}
          </h2>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            {completed} of {roadmap.length} milestones completed ({pct}%) · {profile?.dailyMinutes || 60} min/day budget
          </p>
        </div>

        <button
          type="button"
          disabled={generating}
          onClick={() => void handleGenerate()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-semibold disabled:opacity-60 whitespace-nowrap cursor-pointer"
        >
          {generating && <Loader2 className="w-4 h-4 animate-spin" />}
          {generating
            ? 'Generating 4-week plan...'
            : roadmap.length > 0
            ? 'Regenerate AI Roadmap'
            : 'Generate AI Roadmap'}
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Overall progress bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-medium text-slate-700">Overall Roadmap Progress</span>
          <span className="font-mono text-[#111827] tabular-nums">{pct}%</span>
        </div>
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#10B981] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {weeks.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center">
          <h3 className="text-base font-semibold text-[#111827] mb-1">No roadmap milestones yet</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto mb-5">
            Click Generate AI Roadmap to build a 4-week plan combining your career goal, skill gaps, saved resources, and daily availability.
          </p>
          <button
            type="button"
            disabled={generating}
            onClick={() => void handleGenerate()}
            className="px-5 py-2.5 rounded-lg bg-[#111827] text-white text-sm font-medium cursor-pointer"
          >
            Generate My First Roadmap
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {weeks.map(([weekNum, tasks]) => (
            <section key={weekNum} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827] tabular-nums">Week {weekNum}</h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  {tasks.filter((t) => t.status === 'completed').length} / {tasks.length} completed
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {tasks.map((task) => {
                  const isDone = task.status === 'completed';
                  const isPaused = task.status === 'paused';
                  return (
                    <div key={task.id} className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-start gap-4">
                      <button
                        type="button"
                        aria-label={isDone ? 'Mark pending' : 'Mark completed'}
                        onClick={() =>
                          void updateRoadmapStatus(task.id, isDone ? 'pending' : 'completed')
                        }
                        className="mt-0.5 text-slate-400 hover:text-[#7057E8] shrink-0 cursor-pointer"
                      >
                        {isDone ? (
                          <CheckSquare className="w-5 h-5 text-[#10B981]" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className={`text-sm font-semibold ${isDone ? 'line-through text-slate-400' : 'text-[#111827]'}`}>
                            {task.title}
                          </h4>
                          {isPaused && (
                            <span className="text-xs font-medium text-amber-700">· Paused</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-700">{task.objective}</p>
                        <div className="text-xs text-slate-500 space-y-0.5 pt-1">
                          {task.resourceTitle && <p>Resource: <span className="text-slate-700">{task.resourceTitle}</span></p>}
                          {task.activity && <p>Practice: {task.activity}</p>}
                          {task.outcome && <p>Outcome: {task.outcome}</p>}
                          <p className="tabular-nums">Estimated time: {task.durationMinutes} min</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 rounded-lg px-2.5 py-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <input
                            type="date"
                            aria-label="Reschedule milestone"
                            value={task.scheduledDate || ''}
                            onChange={(e) => void rescheduleRoadmapTask(task.id, e.target.value)}
                            className="bg-transparent text-xs"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            void updateRoadmapStatus(task.id, isPaused ? 'pending' : 'paused')
                          }
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          title={isPaused ? 'Resume milestone' : 'Pause milestone'}
                          aria-label={isPaused ? 'Resume milestone' : 'Pause milestone'}
                        >
                          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteRoadmapTask(task.id)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                          aria-label="Delete milestone"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
