import React, { useEffect, useState } from 'react';
import {
  collection,
  getDocs,
  query,
  limit,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { Shield, Trash2, CheckCircle2, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { db, OperationType, handleFirestoreError } from '../../lib/firebase';
import type { ContentReport, OpportunityCategory, UserProfile } from '../../types/careerlift';

export function AdminView() {
  const { isAdmin, posts } = useApp();
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [reports, setReports] = useState<ContentReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  // New opportunity form
  const [title, setTitle] = useState('');
  const [org, setOrg] = useState('');
  const [category, setCategory] = useState<OpportunityCategory>('Internship');
  const [eligibility, setEligibility] = useState('');
  const [location, setLocation] = useState('Remote');
  const [deadline, setDeadline] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (!isAdmin) return;
    const load = async () => {
      setLoading(true);
      try {
        const [uSnap, rSnap] = await Promise.all([
          getDocs(query(collection(db, 'users'), limit(50))).catch(() => null),
          getDocs(query(collection(db, 'reports'), limit(50))).catch(() => null),
        ]);
        if (uSnap) {
          setUsersList(uSnap.docs.slice(0, 50).map((d) => d.data() as UserProfile));
        }
        if (rSnap) {
          setReports(
            rSnap.docs.slice(0, 50).map((d) => ({ id: d.id, ...(d.data() as Omit<ContentReport, 'id'>) })),
          );
        }
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <Shield className="w-8 h-8 text-slate-400 mx-auto mb-3" />
        <h2 className="text-lg font-semibold text-[#111827] mb-1">Administrator Access Required</h2>
        <p className="text-sm text-slate-600">This panel is restricted to verified CareerLift administrators.</p>
      </div>
    );
  }

  const handlePublishOpportunity = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = `opp-${Date.now()}`;
    try {
      await setDoc(doc(db, 'opportunities', id), {
        title: title.trim().slice(0, 200),
        organization: org.trim().slice(0, 160),
        category,
        eligibility: eligibility.trim().slice(0, 200),
        location: location.trim().slice(0, 120),
        deadline: deadline.trim().slice(0, 80),
        cost: 'Free',
        url: url.trim().slice(0, 400),
        isDemo: false,
        published: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setOrg('');
      setEligibility('');
      setDeadline('');
      setUrl('');
      setNotice('Published verified opportunity listing.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `opportunities/${id}`);
    }
  };

  const handleResolveReport = async (repId: string, status: 'resolved' | 'dismissed') => {
    try {
      await updateDoc(doc(db, 'reports', repId), { status, updatedAt: serverTimestamp() });
      setReports((prev) => prev.map((r) => (r.id === repId ? { ...r, status } : r)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `reports/${repId}`);
    }
  };

  const handleHidePost = async (postId: string) => {
    try {
      await deleteDoc(doc(db, 'communityPosts', postId));
      setNotice('Removed post from community feed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `communityPosts/${postId}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200">
        <p className="text-xs font-medium text-[#7057E8] mb-1">Admin Console</p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Platform Moderation & Opportunities</h2>
        <p className="text-sm text-slate-600 mt-1">
          Protected by Firestore role-based security rules verifying your administrator credentials.
        </p>
      </div>

      {notice && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Registered Students</p>
          <p className="text-2xl font-bold text-[#111827] tabular-nums mt-1">{loading ? '—' : usersList.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Public Posts</p>
          <p className="text-2xl font-bold text-[#111827] tabular-nums mt-1">{posts.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Open Reports</p>
          <p className="text-2xl font-bold text-[#7057E8] tabular-nums mt-1">
            {reports.filter((r) => r.status === 'open').length}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Publish Opportunity */}
        <form onSubmit={handlePublishOpportunity} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-semibold text-[#111827] flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#7057E8]" /> Publish Verified Opportunity
          </h3>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Opportunity title" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <input required value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Organization" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <div className="grid grid-cols-2 gap-3">
            <select value={category} onChange={(e) => setCategory(e.target.value as OpportunityCategory)} className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white">
              <option value="Internship">Internship</option>
              <option value="Scholarship">Scholarship</option>
              <option value="Hackathon">Hackathon</option>
              <option value="Certification">Certification</option>
              <option value="Fellowship">Fellowship</option>
              <option value="Entry-level Job">Entry-level Job</option>
            </select>
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location / Remote" className="px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          </div>
          <input value={eligibility} onChange={(e) => setEligibility(e.target.value)} placeholder="Eligibility" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <input value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="Verified deadline" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Official application link (https://...)" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#111827] text-white text-sm font-medium cursor-pointer">
            Publish Listing
          </button>
        </form>

        {/* Moderation Reports */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h3 className="text-base font-semibold text-[#111827]">Moderation Queue</h3>
          {reports.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">No content reports to review.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {reports.map((rep) => (
                <li key={rep.id} className="py-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#111827]">Post: {rep.postId}</span>
                    <span className="text-slate-500">{rep.status}</span>
                  </div>
                  <p className="text-slate-600">{rep.reason}</p>
                  {rep.status === 'open' && (
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => void handleResolveReport(rep.id, 'resolved')} className="px-2.5 py-1 rounded bg-emerald-600 text-white cursor-pointer">Resolve</button>
                      <button type="button" onClick={() => void handleResolveReport(rep.id, 'dismissed')} className="px-2.5 py-1 rounded border border-slate-300 text-slate-700 cursor-pointer">Dismiss</button>
                      <button type="button" onClick={() => void handleHidePost(rep.postId)} className="px-2.5 py-1 rounded border border-red-200 text-red-700 inline-flex items-center gap-1 cursor-pointer">
                        <Trash2 className="w-3 h-3" /> Remove Post
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-[#111827]">Student Accounts</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">College</th>
                <th className="px-6 py-3 font-medium">Goal</th>
                <th className="px-6 py-3 font-medium">Language</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usersList.map((u) => (
                <tr key={u.uid}>
                  <td className="px-6 py-3 font-medium text-[#111827]">{u.name}</td>
                  <td className="px-6 py-3 text-slate-600">{u.college || '—'}</td>
                  <td className="px-6 py-3 text-slate-600">{u.careerGoal || '—'}</td>
                  <td className="px-6 py-3 text-slate-500">{u.preferredLanguage}</td>
                </tr>
              ))}
              {usersList.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-6 text-center text-slate-500">
                    {loading ? 'Loading students...' : 'No student records found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
