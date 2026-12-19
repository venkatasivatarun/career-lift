import React, { useState } from 'react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ExternalLink, Globe, Lock, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { db, OperationType, handleFirestoreError, sanitizeExternalUrl } from '../../lib/firebase';

export function PortfolioView() {
  const { user, profile, submissions, isDemoMode, saveProfile } = useApp();
  const [name, setName] = useState(profile?.name || '');
  const [college, setCollege] = useState(profile?.college || '');
  const [degree, setDegree] = useState(profile?.degree || '');
  const [careerGoal, setCareerGoal] = useState(profile?.careerGoal || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [skillsText, setSkillsText] = useState((profile?.existingSkills || []).join(', '));
  const [certsText, setCertsText] = useState((profile?.certifications || []).join('\n'));
  const [achieveText, setAchieveText] = useState((profile?.achievements || []).join('\n'));
  const [githubUrl, setGithubUrl] = useState(profile?.githubUrl || '');
  const [linkedinUrl, setLinkedinUrl] = useState(profile?.linkedinUrl || '');
  const [isPublic, setIsPublic] = useState(Boolean(profile?.portfolioPublic));
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  const skills = skillsText.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 25);
  const certifications = certsText.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 15);
  const achievements = achieveText.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 15);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice('');
    try {
      const cleanGithub = githubUrl.trim() ? sanitizeExternalUrl(githubUrl.trim()) : '';
      const cleanLinkedin = linkedinUrl.trim() ? sanitizeExternalUrl(linkedinUrl.trim()) : '';
      await saveProfile({
        name: name.trim(),
        college: college.trim(),
        degree: degree.trim(),
        careerGoal: careerGoal.trim(),
        bio: bio.trim(),
        existingSkills: skills,
        certifications,
        achievements,
        githubUrl: cleanGithub,
        linkedinUrl: cleanLinkedin,
        portfolioPublic: isPublic,
      });

      if (!isDemoMode && user) {
        try {
          await setDoc(doc(db, 'publicPortfolios', user.uid), {
            uid: user.uid,
            name: name.trim().slice(0, 120),
            college: college.trim().slice(0, 160),
            degree: degree.trim().slice(0, 120),
            careerGoal: careerGoal.trim().slice(0, 120),
            headline: `Aspiring ${careerGoal.trim()}`.slice(0, 240),
            bio: bio.trim().slice(0, 1000),
            skills,
            projects: submissions.slice(0, 12).map((s) => ({
              title: s.projectTitle.slice(0, 120),
              description: s.description.slice(0, 300),
              url: s.githubUrl || '',
            })),
            certifications,
            achievements,
            githubUrl: cleanGithub,
            linkedinUrl: cleanLinkedin,
            isPublic,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `publicPortfolios/${user.uid}`);
        }
      }

      setSavedNotice(
        isPublic
          ? 'Portfolio saved and marked public (private email is excluded).'
          : 'Portfolio saved as private.',
      );
    } finally {
      setSaving(false);
    }
  };

  const safeGithub = sanitizeExternalUrl(githubUrl);
  const safeLinkedin = sanitizeExternalUrl(linkedinUrl);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200">
        <p className="text-xs font-medium text-[#7057E8] mb-1">Digital Career Portfolio</p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Build & preview your shareable profile</h2>
        <p className="text-sm text-slate-600 mt-1">
          Private contact information (email) is never included in the public portfolio record.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Editor */}
        <form onSubmit={handleSave} className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[#111827]">Edit Portfolio</h3>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="accent-[#7057E8]"
              />
              {isPublic ? (
                <span className="inline-flex items-center gap-1 text-[#10B981]"><Globe className="w-3.5 h-3.5" /> Public</span>
              ) : (
                <span className="inline-flex items-center gap-1 text-slate-500"><Lock className="w-3.5 h-3.5" /> Private</span>
              )}
            </label>
          </div>

          {savedNotice && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{savedNotice}</span>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Display Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Career Objective Role</label>
              <input value={careerGoal} onChange={(e) => setCareerGoal(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">College</label>
              <input value={college} onChange={(e) => setCollege(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Degree</label>
              <input value={degree} onChange={(e) => setDegree(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Short Introduction & Objective</label>
            <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Skills (comma separated)</label>
            <input value={skillsText} onChange={(e) => setSkillsText(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">GitHub URL</label>
              <input type="url" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} placeholder="https://github.com/..." className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">LinkedIn URL</label>
              <input type="url" value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} placeholder="https://linkedin.com/in/..." className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Certifications (one per line)</label>
            <textarea rows={2} value={certsText} onChange={(e) => setCertsText(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Achievements (one per line)</label>
            <textarea rows={2} value={achieveText} onChange={(e) => setAchieveText(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {saving ? 'Saving Portfolio...' : 'Save Portfolio'}
          </button>
        </form>

        {/* Live Preview */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="bg-[#111827] text-white p-7">
            <p className="text-xs text-[#4299F5] mb-1">
              {isPublic ? 'Public Portfolio Preview' : 'Private Draft Preview'}
            </p>
            <h3 className="text-2xl font-bold">{name || 'Your Name'}</h3>
            <p className="text-sm text-slate-300 mt-1">
              Aspiring {careerGoal || 'Software Developer'}
              {degree || college ? ` · ${[degree, college].filter(Boolean).join(', ')}` : ''}
            </p>
            <div className="flex flex-wrap gap-4 mt-4 text-xs text-slate-300">
              {safeGithub && (
                <a href={safeGithub} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white underline underline-offset-4">
                  GitHub <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {safeLinkedin && (
                <a href={safeLinkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white underline underline-offset-4">
                  LinkedIn <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          <div className="p-7 space-y-6">
            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-1.5">About</h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {bio || 'Add a short introduction explaining what you are learning and what problems you love solving.'}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-1.5">Core Skills</h4>
              <p className="text-sm text-[#111827]">
                {skills.length > 0 ? skills.join(' · ') : 'Add skills in the editor on the left.'}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-2">Submitted Projects</h4>
              {submissions.length === 0 ? (
                <p className="text-xs text-slate-500">Projects you submit in Practice & Project Lab appear here automatically.</p>
              ) : (
                <ul className="space-y-3">
                  {submissions.map((s) => (
                    <li key={s.id} className="pt-3 border-t border-slate-100 first:pt-0 first:border-t-0">
                      <p className="text-sm font-semibold text-[#111827]">{s.projectTitle}</p>
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-3">{s.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {(certifications.length > 0 || achievements.length > 0) && (
              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                {certifications.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 mb-1">Certifications</h4>
                    <ul className="list-disc pl-4 text-xs text-slate-700 space-y-0.5">
                      {certifications.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                )}
                {achievements.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 mb-1">Achievements</h4>
                    <ul className="list-disc pl-4 text-xs text-slate-700 space-y-0.5">
                      {achievements.map((a) => <li key={a}>{a}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
