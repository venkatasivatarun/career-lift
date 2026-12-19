import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CAREER_TRACKS } from '../data/careers';
import { LANGUAGES } from '../data/i18n';
import type { AcademicYear, LanguageCode } from '../types/careerlift';

const YEARS: AcademicYear[] = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate',
  'Recent Graduate',
];

export function OnboardingModal({ onComplete }: { onComplete: () => void }) {
  const { profile, saveProfile } = useApp();
  const [name, setName] = useState(profile?.name || '');
  const [college, setCollege] = useState(profile?.college || '');
  const [degree, setDegree] = useState(profile?.degree || 'B.Tech');
  const [branch, setBranch] = useState(profile?.branch || '');
  const [academicYear, setAcademicYear] = useState<AcademicYear>(profile?.academicYear || '2nd Year');
  const [careerGoal, setCareerGoal] = useState(profile?.careerGoal || CAREER_TRACKS[0].title);
  const [careerInterests, setCareerInterests] = useState<string[]>(profile?.careerInterests || ['Software Developer']);
  const [skillsText, setSkillsText] = useState((profile?.existingSkills || []).join(', '));
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>(profile?.preferredLanguage || 'en');
  const [dailyMinutes, setDailyMinutes] = useState(profile?.dailyMinutes || 60);
  const [saving, setSaving] = useState(false);

  const toggleInterest = (title: string) => {
    setCareerInterests((prev) =>
      prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title].slice(0, 5),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const existingSkills = skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 25);

      await saveProfile({
        name: name.trim() || 'Student',
        college: college.trim(),
        degree: degree.trim(),
        branch: branch.trim(),
        academicYear,
        careerGoal,
        careerInterests: careerInterests.length > 0 ? careerInterests : [careerGoal],
        existingSkills,
        preferredLanguage,
        dailyMinutes: Math.min(480, Math.max(15, Number(dailyMinutes) || 60)),
        onboarded: true,
      });
      onComplete();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/55 backdrop-blur-xs p-4 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-7 shadow-xl my-8"
      >
        <p className="text-xs font-medium text-[#7057E8] mb-1">Student Onboarding</p>
        <h2 className="text-2xl font-bold text-[#111827] mb-2">Personalize your CareerLift path</h2>
        <p className="text-sm text-slate-600 mb-6">
          Share your academic background and daily study time so roadmaps and AI resource guides match your real schedule. You can edit this anytime.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">College / University</label>
            <input
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="Your institution"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Degree</label>
            <input
              type="text"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              placeholder="B.Tech / BCA / B.Sc"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Branch / Major</label>
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              placeholder="Computer Science / ECE"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Academic Year</label>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value as AcademicYear)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Primary Career Goal</label>
            <select
              value={careerGoal}
              onChange={(e) => setCareerGoal(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            >
              {CAREER_TRACKS.map((c) => (
                <option key={c.id} value={c.title}>{c.title}</option>
              ))}
              <option value="Undecided / Exploring">Undecided / Exploring</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Preferred Language</label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as LanguageCode)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.label} ({l.native})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Daily Study Time (minutes)</label>
            <input
              type="number"
              min={15}
              max={480}
              step={15}
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
            />
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-xs font-medium text-slate-700 mb-2">Career Interests (select up to 5)</label>
          <div className="flex flex-wrap gap-2">
            {CAREER_TRACKS.map((c) => {
              const active = careerInterests.includes(c.title);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleInterest(c.title)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#7057E8] text-white border-[#7057E8]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {c.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-medium text-slate-700 mb-1">Existing Skills (comma separated)</label>
          <input
            type="text"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            placeholder="Python, SQL, HTML, Communication"
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-lg bg-[#111827] hover:bg-slate-800 text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save and Enter Workspace'}
          </button>
        </div>
      </form>
    </div>
  );
}
