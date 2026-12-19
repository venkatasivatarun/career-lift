import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CAREER_TRACKS } from '../../data/careers';
import { LANGUAGES } from '../../data/i18n';
import type { AcademicYear, LanguageCode } from '../../types/careerlift';

const YEARS: AcademicYear[] = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate',
  'Recent Graduate',
];

export function ProfileView() {
  const { profile, saveProfile, isDemoMode } = useApp();
  const [name, setName] = useState(profile?.name || '');
  const [college, setCollege] = useState(profile?.college || '');
  const [degree, setDegree] = useState(profile?.degree || '');
  const [branch, setBranch] = useState(profile?.branch || '');
  const [academicYear, setAcademicYear] = useState<AcademicYear>(profile?.academicYear || '2nd Year');
  const [careerGoal, setCareerGoal] = useState(profile?.careerGoal || CAREER_TRACKS[0].title);
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>(profile?.preferredLanguage || 'en');
  const [dailyMinutes, setDailyMinutes] = useState(profile?.dailyMinutes || 60);
  const [skillsText, setSkillsText] = useState((profile?.existingSkills || []).join(', '));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await saveProfile({
        name: name.trim() || 'Student',
        college: college.trim(),
        degree: degree.trim(),
        branch: branch.trim(),
        academicYear,
        careerGoal,
        preferredLanguage,
        dailyMinutes: Math.min(480, Math.max(15, Number(dailyMinutes) || 60)),
        existingSkills: skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 25),
      });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="pb-5 border-b border-slate-200">
        <p className="text-xs font-medium text-[#7057E8] mb-1">Student Profile</p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Account & Learning Preferences</h2>
        <p className="text-sm text-slate-600 mt-1">
          {isDemoMode
            ? 'You are currently in Demo Mode — edits are saved in local browser storage.'
            : `Signed in as ${profile?.email || ''}`}
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        {saved && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Profile preferences saved.</span>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">College / University</label>
            <input value={college} onChange={(e) => setCollege(e.target.value)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Degree</label>
            <input value={degree} onChange={(e) => setDegree(e.target.value)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Branch</label>
            <input value={branch} onChange={(e) => setBranch(e.target.value)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Academic Year</label>
            <select value={academicYear} onChange={(e) => setAcademicYear(e.target.value as AcademicYear)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white">
              {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Career Goal</label>
            <select value={careerGoal} onChange={(e) => setCareerGoal(e.target.value)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white">
              {CAREER_TRACKS.map((c) => <option key={c.id} value={c.title}>{c.title}</option>)}
              <option value="Undecided / Exploring">Undecided / Exploring</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Preferred Language</label>
            <select value={preferredLanguage} onChange={(e) => setPreferredLanguage(e.target.value as LanguageCode)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white">
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label} ({l.native})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Daily Study Time (minutes)</label>
            <input type="number" min={15} max={480} value={dailyMinutes} onChange={(e) => setDailyMinutes(Number(e.target.value))} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg tabular-nums" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Existing Skills (comma separated)</label>
          <input value={skillsText} onChange={(e) => setSkillsText(e.target.value)} className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg" />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
