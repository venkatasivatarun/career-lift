import React, { useState } from 'react';
import { Check, Loader2, AlertCircle, ArrowRight } from 'lucide-react';
import { CAREER_TRACKS } from '../../data/careers';
import { useApp } from '../../context/AppContext';
import { generateCareerAdvice } from '../../lib/aiClient';

export function CareerCompassView() {
  const { profile, language, saveProfile, setActiveView } = useApp();
  const [selectedId, setSelectedId] = useState<string>(
    CAREER_TRACKS.find((c) => c.title === profile?.careerGoal)?.id || CAREER_TRACKS[0].id,
  );
  const [savingGoal, setSavingGoal] = useState(false);

  // AI Career Advisor for undecided students
  const [interestsInput, setInterestsInput] = useState('');
  const [advising, setAdvising] = useState(false);
  const [advice, setAdvice] = useState('');
  const [adviceError, setAdviceError] = useState('');

  const track = CAREER_TRACKS.find((c) => c.id === selectedId) || CAREER_TRACKS[0];
  const isCurrentGoal = profile?.careerGoal === track.title;

  const handleSetGoal = async () => {
    setSavingGoal(true);
    try {
      await saveProfile({ careerGoal: track.title });
    } finally {
      setSavingGoal(false);
    }
  };

  const handleGetAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interestsInput.trim()) return;
    setAdviceError('');
    setAdvising(true);
    try {
      const result = await generateCareerAdvice({
        interests: interestsInput.trim(),
        skills: profile?.existingSkills || [],
        language,
      });
      setAdvice(result);
    } catch (err) {
      setAdviceError(err instanceof Error ? err.message : 'Could not fetch career recommendations.');
    } finally {
      setAdvising(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-slate-200">
        <p className="text-xs font-medium text-[#7057E8] mb-1">Career Compass</p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Explore realistic technology career paths</h2>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Inspect required skills, beginner prerequisites, tools, projects, and interview expectations before committing months to a roadmap.
        </p>
      </div>

      {/* Career Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {CAREER_TRACKS.map((c) => {
          const active = c.id === track.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#111827] text-white border-[#111827]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {c.title}
            </button>
          );
        })}
      </div>

      {/* Selected Career Breakdown */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-[#111827] mb-2">{track.title}</h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">{track.tagline}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{track.overview}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={savingGoal || isCurrentGoal}
              onClick={() => void handleSetGoal()}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isCurrentGoal
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
                  : 'bg-[#7057E8] hover:bg-[#5B43D6] text-white'
              }`}
            >
              {isCurrentGoal && <Check className="w-4 h-4" />}
              {isCurrentGoal ? 'Active Career Goal' : savingGoal ? 'Saving...' : 'Set as My Goal'}
            </button>
            <button
              type="button"
              onClick={() => setActiveView('skill-gap')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#111827] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              Check Skill Gap <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-semibold text-[#111827] mb-3">Required Technical Skills</h4>
            <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {track.technicalSkills.map((sk) => (
                <li key={sk.name} className="px-4 py-3 flex items-center justify-between gap-2 text-sm">
                  <div>
                    <p className="font-medium text-[#111827]">{sk.name}</p>
                    <p className="text-xs text-slate-500">{sk.recommendedResource}</p>
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums shrink-0">
                    {sk.priority} · L{sk.requiredLevel}/5
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-[#111827] mb-2">Recommended Learning Sequence</h4>
              <ol className="space-y-2 text-sm text-slate-700">
                {track.learningSequence.map((step, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#7057E8] pt-0.5 tabular-nums">0{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#111827] mb-1.5">Beginner Prerequisites</h4>
              <p className="text-sm text-slate-600">{track.prerequisites.join(' · ')}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#111827] mb-1.5">Core Tools</h4>
              <p className="text-sm text-slate-600">{track.tools.join(' · ')}</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-slate-100">
          <div>
            <h4 className="text-xs font-semibold text-[#111827] mb-2">Soft Skills</h4>
            <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
              {track.softSkills.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#111827] mb-2">Practical Projects</h4>
            <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
              {track.projects.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#111827] mb-2">Interview Preparation</h4>
            <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
              {track.interviewPrep.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#111827] mb-2">Career Progression</h4>
            <ol className="space-y-1 text-xs text-slate-600">
              {track.progression.map((p, idx) => (
                <li key={p}>
                  <span className="font-mono text-slate-400 mr-1">{idx + 1}.</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* AI Helper for Undecided Students */}
      <form onSubmit={handleGetAdvice} className="bg-[#F5F3FF]/80 border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-[#111827]">Unsure which career fits best?</h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Describe what you enjoy (e.g., visual design, math puzzles, building websites, security, helping people) to get 7-day experiments for your top matches.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={interestsInput}
            onChange={(e) => setInterestsInput(e.target.value)}
            placeholder="e.g. I enjoy Python, working with spreadsheets, and finding patterns in real-world data"
            className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
          />
          <button
            type="submit"
            disabled={advising || !interestsInput.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#111827] hover:bg-slate-800 text-white text-sm font-semibold disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            {advising && <Loader2 className="w-4 h-4 animate-spin" />}
            Compare Fits
          </button>
        </div>

        {adviceError && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{adviceError}</span>
          </div>
        )}

        {advice && (
          <div className="p-4 rounded-lg bg-white border border-slate-200 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
            {advice}
          </div>
        )}
      </form>
    </div>
  );
}
