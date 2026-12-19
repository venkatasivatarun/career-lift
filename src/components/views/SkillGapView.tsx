import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';
import { CAREER_TRACKS } from '../../data/careers';
import { useApp } from '../../context/AppContext';

export function SkillGapView() {
  const { profile, assessments, saveSkillAssessment, setActiveView } = useApp();
  const [careerId, setCareerId] = useState(
    CAREER_TRACKS.find((c) => c.title === profile?.careerGoal)?.id || CAREER_TRACKS[0].id,
  );
  const [activeQuizSkill, setActiveQuizSkill] = useState<string | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<Record<string, { correct: boolean; message: string }>>({});

  const career = CAREER_TRACKS.find((c) => c.id === careerId) || CAREER_TRACKS[0];

  const rows = useMemo(() => {
    return career.technicalSkills.map((spec) => {
      const saved = assessments.find(
        (a) => a.careerId === career.id && a.skillName.toLowerCase() === spec.name.toLowerCase(),
      );
      const currentLevel = saved?.currentLevel ?? 0;
      const gap = Math.max(0, spec.requiredLevel - currentLevel);
      return {
        spec,
        currentLevel,
        gap,
        verificationType: saved?.verificationType ?? 'self_reported',
      };
    });
  }, [assessments, career]);

  const missingCount = rows.filter((r) => r.gap > 0).length;
  const verifiedCount = rows.filter((r) => r.verificationType === 'quiz_verified').length;

  const handleSelfLevelChange = async (skillName: string, requiredLevel: number, level: number) => {
    await saveSkillAssessment({
      careerId: career.id,
      skillName,
      currentLevel: level,
      requiredLevel,
      verificationType: 'self_reported',
    });
  };

  const handleQuizAnswer = async (
    skillName: string,
    requiredLevel: number,
    selectedIndex: number,
    correctIndex: number,
  ) => {
    const correct = selectedIndex === correctIndex;
    setQuizFeedback((prev) => ({
      ...prev,
      [skillName]: {
        correct,
        message: correct
          ? 'Correct! Skill marked as quiz-verified at baseline proficiency.'
          : 'Not quite. Review the recommended resource and try the practice exercise.',
      },
    }));

    const existing = assessments.find(
      (a) => a.careerId === career.id && a.skillName.toLowerCase() === skillName.toLowerCase(),
    );
    const nextLevel = correct ? Math.max(existing?.currentLevel ?? 0, Math.min(requiredLevel, 3)) : existing?.currentLevel ?? 1;

    await saveSkillAssessment({
      careerId: career.id,
      skillName,
      currentLevel: nextLevel,
      requiredLevel,
      verificationType: correct ? 'quiz_verified' : 'self_reported',
    });
    setActiveQuizSkill(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#7057E8] mb-1">Skill Gap Analyzer</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Measure what you know vs what the role expects</h2>
          <p className="text-sm text-slate-600 mt-1">
            Self-reported ratings are kept separate from quick assessment-verified checks so your readiness stays honest.
          </p>
        </div>

        <select
          aria-label="Target career for skill gap"
          value={careerId}
          onChange={(e) => setCareerId(e.target.value)}
          className="px-3.5 py-2 text-sm font-medium bg-white border border-slate-300 rounded-lg self-start"
        >
          {CAREER_TRACKS.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Skills tracked</p>
          <p className="text-2xl font-bold text-[#111827] tabular-nums">{rows.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Skills with gaps</p>
          <p className="text-2xl font-bold text-[#7057E8] tabular-nums">{missingCount}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Quiz-verified</p>
          <p className="text-2xl font-bold text-[#10B981] tabular-nums">{verifiedCount}</p>
        </div>
      </div>

      {/* Skill Rows */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
        {rows.map(({ spec, currentLevel, gap, verificationType }) => {
          const isQuizOpen = activeQuizSkill === spec.name;
          const fb = quizFeedback[spec.name];
          const pct = Math.round((Math.min(currentLevel, spec.requiredLevel) / spec.requiredLevel) * 100);

          return (
            <div key={spec.name} className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-base font-semibold text-[#111827]">{spec.name}</h3>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs text-slate-500">{spec.priority} priority</span>
                    <span className="text-xs text-slate-400">·</span>
                    {verificationType === 'quiz_verified' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Assessment verified
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">Self-reported</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600">
                    Recommended: <span className="font-medium text-slate-800">{spec.recommendedResource}</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Exercise: {spec.exercise}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1 tabular-nums">
                      Current: L{currentLevel} / Required: L{spec.requiredLevel}
                    </label>
                    <div className="flex items-center gap-1">
                      {[0, 1, 2, 3, 4, 5].map((lv) => (
                        <button
                          key={lv}
                          type="button"
                          onClick={() => void handleSelfLevelChange(spec.name, spec.requiredLevel, lv)}
                          className={`w-7 h-7 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${
                            currentLevel === lv
                              ? 'bg-[#111827] text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {lv}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveQuizSkill(isQuizOpen ? null : spec.name)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium text-[#111827] hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-[#7057E8]" />
                    Quick Check
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${gap === 0 ? 'bg-[#10B981]' : 'bg-[#7057E8]'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-slate-600 tabular-nums shrink-0">
                  {gap === 0 ? 'Target met' : `Gap: ${gap} level${gap > 1 ? 's' : ''}`}
                </span>
              </div>

              {fb && (
                <p className={`text-xs ${fb.correct ? 'text-emerald-700' : 'text-amber-800'}`}>
                  {fb.message}
                </p>
              )}

              {isQuizOpen && (
                <div className="p-4 rounded-lg bg-[#F5F3FF]/70 border border-slate-200 space-y-3">
                  <p className="text-sm font-medium text-[#111827]">{spec.quizQuestion.prompt}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {spec.quizQuestion.options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          void handleQuizAnswer(spec.name, spec.requiredLevel, idx, spec.quizQuestion.correctIndex)
                        }
                        className="text-left px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#7057E8] text-xs font-medium text-slate-800 cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setActiveView('roadmap')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-semibold cursor-pointer"
        >
          Turn Gaps into My Roadmap <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
