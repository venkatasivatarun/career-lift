import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, ExternalLink, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { sanitizeExternalUrl } from '../../lib/firebase';
import type { BookmarkStatus } from '../../types/careerlift';

const CATEGORIES = [
  'All',
  'Internship',
  'Scholarship',
  'Hackathon',
  'Competition',
  'Workshop',
  'Certification',
  'Fellowship',
  'Entry-level Job',
];

export function OpportunityRadarView() {
  const { opportunities, bookmarks, toggleBookmark } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [onlySaved, setOnlySaved] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return opportunities.filter((o) => {
      const bm = bookmarks.find((b) => b.opportunityId === o.id);
      if (onlySaved && !bm) return false;
      const matchesCat = category === 'All' || o.category === category;
      const matchesQuery =
        !q ||
        o.title.toLowerCase().includes(q) ||
        o.organization.toLowerCase().includes(q) ||
        o.eligibility.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [bookmarks, category, onlySaved, opportunities, search]);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200">
        <p className="text-xs font-medium text-[#7057E8] mb-1">Opportunity Radar</p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Track internships, scholarships, hackathons & certifications</h2>
        <p className="text-sm text-slate-600 mt-1">
          Sample demonstration entries are explicitly labeled as Demo Listings with no fabricated deadlines or unverified links. Always verify on official portals.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search opportunities, eligibility, or organizations..."
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg"
          />
        </div>
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setOnlySaved((v) => !v)}
          className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
            onlySaved
              ? 'bg-[#7057E8] text-white border-[#7057E8]'
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
          }`}
        >
          Saved only ({bookmarks.length})
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center text-sm text-slate-500">
          No opportunities match your filter.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((opp) => {
            const bm = bookmarks.find((b) => b.opportunityId === opp.id);
            const safeUrl = opp.url ? sanitizeExternalUrl(opp.url) : '';
            return (
              <div key={opp.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 mb-1">
                        {opp.category} · {opp.location}
                        {opp.isDemo ? ' · Demo Listing' : ' · Official Portal'}
                      </p>
                      <h3 className="text-base font-semibold text-[#111827] leading-snug">{opp.title}</h3>
                      <p className="text-xs text-slate-600 mt-0.5">{opp.organization}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={bm ? 'Remove bookmark' : 'Bookmark opportunity'}
                      onClick={() => void toggleBookmark(opp, bm ? bm.status : 'bookmarked')}
                      className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-[#7057E8] hover:bg-[#F5F3FF] shrink-0 cursor-pointer"
                    >
                      {bm ? <BookmarkCheck className="w-4 h-4 text-[#7057E8]" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <dl className="mt-3 space-y-1 text-xs text-slate-600">
                    <div><dt className="inline font-medium text-slate-700">Eligibility: </dt><dd className="inline">{opp.eligibility}</dd></div>
                    <div><dt className="inline font-medium text-slate-700">Deadline: </dt><dd className="inline">{opp.deadline}</dd></div>
                    <div><dt className="inline font-medium text-slate-700">Cost: </dt><dd className="inline">{opp.cost}</dd></div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  {safeUrl ? (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4299F5] hover:underline"
                    >
                      Official Portal <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">Sample entry — verify on official site</span>
                  )}

                  <select
                    aria-label="Application status"
                    value={bm?.status || ''}
                    onChange={(e) => {
                      const val = e.target.value as BookmarkStatus;
                      if (val) void toggleBookmark(opp, val);
                    }}
                    className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-700"
                  >
                    <option value="">Track status...</option>
                    <option value="bookmarked">Bookmarked</option>
                    <option value="applied">Applied</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Not selected</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
