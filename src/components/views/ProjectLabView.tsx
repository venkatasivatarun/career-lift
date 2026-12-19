import React, { useState } from 'react';
import { Loader2, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { APTITUDE_CHALLENGES, LAB_PROJECTS } from '../../data/projects';
import { useApp } from '../../context/AppContext';
import { generateProjectFeedback } from '../../lib/aiClient';
import { sanitizeExternalUrl } from '../../lib/firebase';

export function ProjectLabView() {
  const { language, submissions, addProjectSubmission } = useApp();
  const [tab, setTab] = useState<'projects' | 'aptitude' | 'submissions'>('projects');
  const [selectedId, setSelectedId] = useState(LAB_PROJECTS[0].id);

  const [githubUrl, setGithubUrl] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Aptitude state
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const project = LAB_PROJECTS.find((p) => p.id === selectedId) || LAB_PROJECTS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (description.trim().length < 15) {
      setError('Please write at least 15 characters describing what you built and how it works.');
      return;
    }
    const cleanUrl = githubUrl.trim() ? sanitizeExternalUrl(githubUrl.trim()) : '';
    if (githubUrl.trim() && !cleanUrl) {
      setError('Please enter a valid http:// or https:// repository URL.');
      return;
    }

    setSubmitting(true);
    try {
      let aiFeedback = '';
      try {
        aiFeedback = await generateProjectFeedback({
          projectTitle: project.title,
          problemStatement: project.problemStatement,
          evaluationCriteria: project.evaluationCriteria,
          description: description.trim(),
          githubUrl: cleanUrl,
          language,
        });
      } catch (aiErr) {
        aiFeedback = `Saved without automated review: ${aiErr instanceof Error ? aiErr.message : 'AI service unavailable.'}`;
      }

      await addProjectSubmission({
        projectId: project.id,
        projectTitle: project.title,
        githubUrl: cleanUrl,
        description: description.trim(),
        aiFeedback,
        status: aiFeedback.startsWith('Saved without') ? 'submitted' : 'reviewed',
      });

      setGithubUrl('');
      setDescription('');
      setNotice('Submission saved! Check the Submissions tab to view your feedback.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save submission.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#7057E8] mb-1">Practice & Project Lab</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Turn theory into portfolio proof</h2>
          <p className="text-sm text-slate-600 mt-1">
            Structured briefs, aptitude drills, communication practice, and grounded AI feedback on your written submission.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          {([
            { id: 'projects', label: 'Project Briefs' },
            { id: 'aptitude', label: 'Aptitude Drills' },
            { id: 'submissions', label: `Submissions (${submissions.length})` },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id ? 'bg-white text-[#111827] shadow-xs' : 'text-slate-600 hover:text-[#111827]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'projects' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
            {LAB_PROJECTS.map((p) => {
              const active = p.id === project.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(p.id);
                    setError('');
                    setNotice('');
                  }}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                    active ? 'bg-[#F5F3FF]/80' : 'hover:bg-slate-50'
                  }`}
                >
                  <p className={`text-sm font-semibold ${active ? 'text-[#7057E8]' : 'text-[#111827]'}`}>
                    {p.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {p.category} · {p.difficulty} · {p.duration}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="pb-5 border-b border-slate-100">
              <p className="text-xs text-slate-500 mb-1">
                {project.category} · {project.difficulty} · {project.duration}
              </p>
              <h3 className="text-2xl font-bold text-[#111827] mb-2">{project.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{project.problemStatement}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-[#111827] mb-2">Objectives</h4>
                <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                  {project.objectives.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#111827] mb-2">Expected Deliverables</h4>
                <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                  {project.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#111827] mb-2">Step-by-step Instructions</h4>
              <ol className="space-y-1.5 text-sm text-slate-700">
                {project.instructions.map((step, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#7057E8] pt-0.5 tabular-nums">0{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="text-xs font-semibold text-[#111827] mb-1">Required Skills</h4>
                <p className="text-slate-600">{project.requiredSkills.join(' · ')}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#111827] mb-1">Evaluation Criteria</h4>
                <ul className="list-disc pl-4 text-xs text-slate-600 space-y-0.5">
                  {project.evaluationCriteria.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            </div>

            {/* Submit for AI Feedback */}
            <form onSubmit={handleSubmit} className="pt-6 border-t border-slate-200 space-y-4">
              <div>
                <h4 className="text-base font-semibold text-[#111827]">Submit Your Project for Feedback</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  AI review evaluates strictly the written description you submit below (external GitHub code is not fetched or cloned).
                </p>
              </div>

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {notice && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{notice}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">GitHub / Demo URL (optional)</label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/username/project"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Project description, architecture & challenges</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain the stack you chose, core features implemented, edge cases handled, and what you learned..."
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111827] hover:bg-slate-800 text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? 'Submitting & Reviewing...' : 'Submit for AI Feedback'}
              </button>
            </form>
          </div>
        </div>
      )}

      {tab === 'aptitude' && (
        <div className="grid md:grid-cols-3 gap-6">
          {APTITUDE_CHALLENGES.map((q) => {
            const chosen = answers[q.id];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;
            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#7057E8] mb-1">{q.title}</p>
                  <p className="text-sm font-medium text-[#111827] leading-relaxed">{q.prompt}</p>
                </div>
                <div className="space-y-2">
                  {q.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        chosen === idx
                          ? idx === q.correctIndex
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                            : 'bg-red-50 border-red-300 text-red-900'
                          : 'bg-white border-slate-200 hover:border-slate-400 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {answered && (
                  <p className={`text-xs leading-relaxed ${correct ? 'text-emerald-700' : 'text-amber-800'}`}>
                    <strong>{correct ? 'Correct.' : 'Review:'}</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'submissions' && (
        <div className="space-y-4">
          {submissions.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center text-sm text-slate-500">
              No projects submitted yet. Choose a brief from Project Briefs and submit your solution for structured AI feedback.
            </div>
          ) : (
            submissions.map((sub) => {
              const safeUrl = sub.githubUrl ? sanitizeExternalUrl(sub.githubUrl) : '';
              return (
                <div key={sub.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#111827]">{sub.projectTitle}</h3>
                    <span className="text-xs font-medium text-[#10B981]">
                      Status: {sub.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 whitespace-pre-line">{sub.description}</p>
                  {safeUrl && (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4299F5] hover:underline"
                    >
                      {safeUrl} <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {sub.aiFeedback && (
                    <div className="mt-3 p-4 rounded-lg bg-[#F5F3FF]/70 border border-slate-200 text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                      <p className="font-semibold text-[#111827] mb-1">Mentor Feedback (based on submitted description)</p>
                      {sub.aiFeedback}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
