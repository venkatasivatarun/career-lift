import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  ExternalLink,
  Trash2,
  Edit3,
  BookOpen,
  AlertCircle,
  X,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/i18n';
import { generateResourceGuide } from '../../lib/aiClient';
import { sanitizeExternalUrl } from '../../lib/firebase';
import type {
  DifficultyLevel,
  LearningResource,
  ResourceCost,
  ResourceStatus,
  ResourceType,
} from '../../types/careerlift';

const RESOURCE_TYPES: ResourceType[] = [
  'YouTube',
  'Course',
  'PDF',
  'Website',
  'Documentation',
  'GitHub',
  'Coding Platform',
  'AI Tool',
  'Government Portal',
];

const DIFFICULTIES: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const COSTS: ResourceCost[] = ['Free', 'Paid', 'Freemium'];

export function SmartResourceHubView() {
  const {
    profile,
    language,
    resources,
    addResource,
    updateResource,
    deleteResource,
    seedStarterResources,
  } = useApp();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string | null>(resources[0]?.id || null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [resourceType, setResourceType] = useState<ResourceType>('YouTube');
  const [skill, setSkill] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Beginner');
  const [cost, setCost] = useState<ResourceCost>('Free');
  const [status, setStatus] = useState<ResourceStatus>('planned');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  // Customization for AI Guide
  const [guideGoal, setGuideGoal] = useState(profile?.careerGoal || 'Software Developer');
  const [guideKnowledge, setGuideKnowledge] = useState((profile?.existingSkills || []).join(', '));
  const [guideMinutes, setGuideMinutes] = useState(profile?.dailyMinutes || 60);
  const [generating, setGenerating] = useState(false);
  const [guideError, setGuideError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return resources.filter((r) => {
      const matchesType = typeFilter === 'All' || r.resourceType === typeFilter;
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.skill.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      return matchesType && matchesStatus && matchesQuery;
    });
  }, [resources, search, statusFilter, typeFilter]);

  const selected = useMemo(
    () => resources.find((r) => r.id === selectedId) || filtered[0] || null,
    [filtered, resources, selectedId],
  );

  const openNewForm = () => {
    setEditingId(null);
    setTitle('');
    setUrl('');
    setResourceType('YouTube');
    setSkill('');
    setDescription('');
    setDifficulty('Beginner');
    setCost('Free');
    setStatus('planned');
    setNotes('');
    setFormError('');
    setFormOpen(true);
  };

  const openEditForm = (res: LearningResource) => {
    setEditingId(res.id);
    setTitle(res.title);
    setUrl(res.url);
    setResourceType(res.resourceType);
    setSkill(res.skill);
    setDescription(res.description);
    setDifficulty(res.difficulty);
    setCost(res.cost);
    setStatus(res.status);
    setNotes(res.notes);
    setFormError('');
    setFormOpen(true);
  };

  const handleSaveResource = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!title.trim() || !skill.trim()) {
      setFormError('Title and related skill are required.');
      return;
    }
    const cleanUrl = url.trim() ? sanitizeExternalUrl(url.trim()) : '';
    if (url.trim() && !cleanUrl) {
      setFormError('Please enter a valid http:// or https:// URL.');
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await updateResource(editingId, {
          title: title.trim(),
          url: cleanUrl,
          resourceType,
          skill: skill.trim(),
          description: description.trim(),
          difficulty,
          cost,
          status,
          notes: notes.trim(),
        });
      } else {
        const newId = await addResource({
          title: title.trim(),
          url: cleanUrl,
          resourceType,
          skill: skill.trim(),
          description: description.trim(),
          difficulty,
          cost,
          status,
          notes: notes.trim(),
          hasGuide: false,
        });
        setSelectedId(newId);
      }
      setFormOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to save resource.');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateGuide = async () => {
    if (!selected) return;
    setGuideError('');
    setGenerating(true);
    try {
      const guide = await generateResourceGuide({
        title: selected.title,
        url: selected.url,
        resourceType: selected.resourceType,
        skill: selected.skill,
        description: selected.description,
        difficulty: selected.difficulty,
        careerGoal: guideGoal,
        existingKnowledge: guideKnowledge,
        dailyMinutes: guideMinutes,
        language,
      });
      await updateResource(selected.id, { hasGuide: true, aiGuide: guide });
    } catch (err) {
      setGuideError(err instanceof Error ? err.message : 'Could not generate guide.');
    } finally {
      setGenerating(false);
    }
  };

  const safeHref = selected?.url ? sanitizeExternalUrl(selected.url) : '';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#7057E8] mb-1">Signature CareerLift Engine</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#111827]">{t(language, 'smartHubTitle')}</h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{t(language, 'smartHubSubtitle')}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {resources.length === 0 && (
            <button
              type="button"
              onClick={() => void seedStarterResources()}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer whitespace-nowrap"
            >
              Load Starter Links
            </button>
          )}
          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-medium cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {t(language, 'addResource')}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, skill, or description..."
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg"
          />
        </div>
        <select
          aria-label="Filter by resource type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
        >
          <option value="All">All types</option>
          {RESOURCE_TYPES.map((rt) => (
            <option key={rt} value={rt}>{rt}</option>
          ))}
        </select>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          {(['All', 'planned', 'in_progress', 'completed'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === st
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-slate-600 hover:text-[#111827]'
              }`}
            >
              {st === 'All' ? 'All' : st === 'in_progress' ? 'In progress' : st[0].toUpperCase() + st.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split View: Resource Library + AI Utilization Assistant */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Library List */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Personal library</span>
            <span className="tabular-nums">{filtered.length} items</span>
          </div>

          {filtered.length === 0 ? (
            <div className="p-8 text-center">
              <BookOpen className="w-6 h-6 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-700">No matching resources</p>
              <p className="text-xs text-slate-500 mt-1 mb-4">Add a video, course, PDF, GitHub repo, or government portal.</p>
              <button
                type="button"
                onClick={openNewForm}
                className="px-4 py-2 rounded-lg bg-[#111827] text-white text-xs font-medium cursor-pointer"
              >
                Add First Resource
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-[680px] overflow-y-auto">
              {filtered.map((res) => {
                const isActive = selected?.id === res.id;
                return (
                  <li key={res.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(res.id);
                        setGuideError('');
                      }}
                      className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                        isActive ? 'bg-[#F5F3FF]/80' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`text-sm font-semibold leading-snug ${isActive ? 'text-[#7057E8]' : 'text-[#111827]'}`}>
                          {res.title}
                        </h3>
                        {res.hasGuide && (
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-label="AI guide generated" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mb-2">
                        {res.resourceType} · {res.skill} · {res.difficulty} · {res.cost}
                      </p>
                      <p className="text-xs font-medium text-slate-600">
                        Status: {res.status === 'in_progress' ? 'In progress' : res.status === 'completed' ? 'Completed' : 'Planned'}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* AI Resource Utilization Engine */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          {!selected ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Select a resource on the left to inspect notes or generate an AI Utilization Guide.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 mb-1">
                    {selected.resourceType} · {selected.skill} · {selected.difficulty} · {selected.cost}
                  </p>
                  <h3 className="text-xl font-bold text-[#111827] break-words">{selected.title}</h3>
                  {selected.description && (
                    <p className="text-sm text-slate-600 mt-1.5">{selected.description}</p>
                  )}
                  {safeHref && (
                    <a
                      href={safeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4299F5] hover:underline mt-2"
                    >
                      Open external resource <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label="Update resource status"
                    value={selected.status}
                    onChange={(e) =>
                      void updateResource(selected.id, { status: e.target.value as ResourceStatus })
                    }
                    className="px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="planned">Planned</option>
                    <option value="in_progress">In progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button
                    type="button"
                    aria-label="Edit resource"
                    onClick={() => openEditForm(selected)}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete resource"
                    onClick={() => {
                      void deleteResource(selected.id);
                      setSelectedId(null);
                    }}
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Personal notes */}
              {selected.notes && (
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-1">Your personal notes</p>
                  <p className="text-sm text-slate-600 whitespace-pre-line">{selected.notes}</p>
                </div>
              )}

              {/* Customization bar for AI Utilization Assistant */}
              <div className="bg-[#F5F3FF]/70 border border-slate-200 rounded-xl p-5 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#111827]">AI Resource Utilization Assistant</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Structure: Resource → Learning Objectives → Action Plan → Practice → Project → Skill Outcome
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Target Career</label>
                    <input
                      type="text"
                      value={guideGoal}
                      onChange={(e) => setGuideGoal(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Current Knowledge</label>
                    <input
                      type="text"
                      value={guideKnowledge}
                      onChange={(e) => setGuideKnowledge(e.target.value)}
                      placeholder="e.g. Basic Python"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Daily Time (min)</label>
                    <input
                      type="number"
                      min={15}
                      max={480}
                      value={guideMinutes}
                      onChange={(e) => setGuideMinutes(Number(e.target.value))}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                </div>

                {guideError && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{guideError}</span>
                  </div>
                )}

                <button
                  type="button"
                  disabled={generating}
                  onClick={() => void handleGenerateGuide()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111827] hover:bg-slate-800 text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {generating && <Loader2 className="w-4 h-4 animate-spin" />}
                  {generating
                    ? 'Building utilization guide...'
                    : selected.hasGuide
                    ? 'Regenerate AI Guide'
                    : t(language, 'generateGuide')}
                </button>
              </div>

              {/* Rendered 10-point Guide */}
              {selected.aiGuide && (
                <div className="space-y-6 pt-2">
                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <strong>Preliminary recommendation:</strong> {selected.aiGuide.disclaimer}
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#111827] mb-1.5">1. Why this resource is useful</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{selected.aiGuide.whyUseful}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-[#111827] mb-1.5">2. What you will learn</h4>
                      <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                        {selected.aiGuide.whatYouWillLearn.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#111827] mb-1.5">3. Prerequisites</h4>
                      <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                        {selected.aiGuide.prerequisites.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#111827] mb-2">4. Recommended learning sequence</h4>
                    <ol className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                      {selected.aiGuide.learningSequence.map((s, i) => (
                        <li key={i} className="px-4 py-3 text-sm">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <span className="font-medium text-[#111827]">
                              <span className="font-mono text-xs text-[#7057E8] mr-1.5 tabular-nums">0{i + 1}.</span>
                              {s.step}
                            </span>
                            <span className="text-xs text-slate-500 tabular-nums shrink-0">{s.duration}</span>
                          </div>
                          <p className="text-xs text-slate-600">{s.action}</p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-[#10B981] mb-1.5">5. Topics to focus on</h4>
                      <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                        {selected.aiGuide.focusTopics.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-600 mb-1.5">6. Topics you can skip for now</h4>
                      <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                        {selected.aiGuide.skipTopics.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#111827] mb-1.5">7. Effective note-taking strategy</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{selected.aiGuide.noteTakingStrategy}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#111827] mb-1.5">8. Practical exercises</h4>
                    <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                      {selected.aiGuide.practicalExercises.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="text-sm font-semibold text-[#111827] mb-1">
                      9. Mini-project: {selected.aiGuide.miniProject.title}
                    </h4>
                    <p className="text-sm text-slate-700 mb-1.5">{selected.aiGuide.miniProject.brief}</p>
                    <p className="text-xs text-slate-500">
                      Deliverable: <span className="text-slate-700 font-medium">{selected.aiGuide.miniProject.deliverable}</span>
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#111827] mb-1.5">10. How to demonstrate this skill</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{selected.aiGuide.demonstrateSkill}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/50 p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveResource}
            className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 shadow-xl my-8 relative space-y-4"
          >
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close form"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-[#111827]">
              {editingId ? 'Edit resource' : 'Add learning resource'}
            </h3>

            {formError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">{formError}</div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Resource title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Fast.ai Practical Deep Learning"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">URL (optional)</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Resource type</label>
                <select
                  value={resourceType}
                  onChange={(e) => setResourceType(e.target.value as ResourceType)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {RESOURCE_TYPES.map((rt) => (
                    <option key={rt} value={rt}>{rt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Related skill</label>
                <input
                  type="text"
                  required
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                  placeholder="e.g. Python, SQL, React"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Cost</label>
                <select
                  value={cost}
                  onChange={(e) => setCost(e.target.value as ResourceCost)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {COSTS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What topics does this cover? (Helps AI build a better study guide)"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Personal notes</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Timestamps, chapters to review, doubts..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Resource'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
