import React, { useMemo, useState } from 'react';
import {
  Heart,
  ExternalLink,
  Flag,
  Trash2,
  Plus,
  Search,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { sanitizeExternalUrl } from '../../lib/firebase';
import type { CommunityCategory } from '../../types/careerlift';

const POST_CATEGORIES: CommunityCategory[] = [
  'Resource',
  'Project',
  'Question',
  'Experience',
  'Tool',
];

export function CommunityView() {
  const {
    user,
    isAdmin,
    posts,
    likedPostIds,
    createCommunityPost,
    togglePostLike,
    reportCommunityPost,
    deleteCommunityPost,
    isDemoMode,
  } = useApp();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [composeOpen, setComposeOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CommunityCategory>('Resource');
  const [content, setContent] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [reportingPostId, setReportingPostId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = categoryFilter === 'All' || p.category === categoryFilter;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [categoryFilter, posts, search]);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3 || content.trim().length < 10) return;
    const cleanUrl = linkUrl.trim() ? sanitizeExternalUrl(linkUrl.trim()) : '';
    setBusy(true);
    try {
      await createCommunityPost({
        category,
        title: title.trim(),
        content: content.trim(),
        linkUrl: cleanUrl,
      });
      setTitle('');
      setContent('');
      setLinkUrl('');
      setComposeOpen(false);
      setNotice('Post published to the student feed.');
    } finally {
      setBusy(false);
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingPostId || reportReason.trim().length < 3) return;
    await reportCommunityPost(reportingPostId, reportReason.trim());
    setReportingPostId(null);
    setReportReason('');
    setNotice(isDemoMode ? 'Report recorded locally (demo mode).' : 'Report submitted for admin review.');
  };

  const myUid = isDemoMode ? 'demo-student' : user?.uid;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#7057E8] mb-1">Student Community</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Learn alongside other college builders</h2>
          <p className="text-sm text-slate-600 mt-1">
            Share helpful resources, project writeups, questions, and honest study lessons.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setComposeOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-medium whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Post
        </button>
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />{notice}</span>
          <button type="button" onClick={() => setNotice('')} className="cursor-pointer"><X className="w-3.5 h-3.5" /></button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts, resources, or authors..."
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg"
          />
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
          {['All', ...POST_CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                categoryFilter === c ? 'bg-white text-[#111827] shadow-xs' : 'text-slate-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center text-sm text-slate-500">
          No community posts yet. Share your favorite free resource or ask a study question.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((post) => {
            const liked = likedPostIds.includes(post.id);
            const canDelete = isAdmin || post.ownerId === myUid;
            const safeUrl = post.linkUrl ? sanitizeExternalUrl(post.linkUrl) : '';

            return (
              <article key={post.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">
                      {post.category} · {post.authorName}
                      {post.authorCollege ? ` · ${post.authorCollege}` : ''}
                    </p>
                    <h3 className="text-base font-semibold text-[#111827]">{post.title}</h3>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {!canDelete && (
                      <button
                        type="button"
                        aria-label="Report post"
                        onClick={() => setReportingPostId(post.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 cursor-pointer"
                      >
                        <Flag className="w-4 h-4" />
                      </button>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        aria-label="Delete post"
                        onClick={() => void deleteCommunityPost(post.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{post.content}</p>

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

                <div className="pt-3 border-t border-slate-100 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => void togglePostLike(post.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      liked ? 'text-rose-600' : 'text-slate-500 hover:text-[#111827]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                    <span className="tabular-nums">{post.likesCount}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Compose modal */}
      {composeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/50 p-4">
          <form onSubmit={handlePublish} className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 shadow-xl relative space-y-4">
            <button
              type="button"
              onClick={() => setComposeOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-[#111827]">Share with the Community</h3>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CommunityCategory)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                {POST_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Title</label>
              <input
                type="text"
                required
                minLength={3}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Concise, helpful headline"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Details</label>
              <textarea
                rows={4}
                required
                minLength={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share what worked, what you built, or ask your question clearly..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Optional link</label>
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setComposeOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm cursor-pointer">Cancel</button>
              <button type="submit" disabled={busy} className="px-5 py-2 rounded-lg bg-[#7057E8] text-white text-sm font-semibold cursor-pointer">
                {busy ? 'Publishing...' : 'Publish'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Report modal */}
      {reportingPostId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/50 p-4">
          <form onSubmit={handleReportSubmit} className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-[#111827]">Report Content</h3>
            <p className="text-xs text-slate-600">Briefly explain why this post should be reviewed by moderators.</p>
            <textarea
              rows={3}
              required
              minLength={3}
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Spam, broken/unsafe link, misleading claim..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setReportingPostId(null)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm cursor-pointer">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#111827] text-white text-sm font-medium cursor-pointer">Submit Report</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
