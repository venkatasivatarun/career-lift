import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
  onSnapshot,
  increment,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isFirebaseConfigured,
} from '../lib/firebase';
import type {
  AcademicYear,
  AppView,
  CommunityCategory,
  CommunityPost,
  LanguageCode,
  LearningResource,
  MentorMessage,
  OpportunityBookmark,
  OpportunityItem,
  ProjectSubmission,
  RoadmapStatus,
  RoadmapTask,
  SkillAssessment,
  UserProfile,
  BookmarkStatus,
  VerificationType,
} from '../types/careerlift';
import { DEMO_OPPORTUNITIES, STARTER_RESOURCES } from '../data/projects';

const DEMO_STORAGE_KEY = 'careerlift_demo_state_v1';

interface DemoState {
  profile: UserProfile;
  resources: LearningResource[];
  roadmap: RoadmapTask[];
  assessments: SkillAssessment[];
  submissions: ProjectSubmission[];
  bookmarks: OpportunityBookmark[];
  posts: CommunityPost[];
  likedPostIds: string[];
  mentorMessages: MentorMessage[];
  opportunities: OpportunityItem[];
}

function makeDefaultProfile(uid: string, name: string, email: string): UserProfile {
  return {
    uid,
    name: name || 'Student',
    email: email || '',
    college: '',
    degree: 'B.Tech',
    branch: 'Computer Science',
    academicYear: '2nd Year',
    careerGoal: 'Software Developer',
    careerInterests: ['Software Developer', 'AI Engineer'],
    existingSkills: ['Python', 'Git'],
    preferredLanguage: 'en',
    dailyMinutes: 60,
    onboarded: false,
    bio: '',
    githubUrl: '',
    linkedinUrl: '',
    portfolioPublic: false,
    certifications: [],
    achievements: [],
  };
}

function makeDemoState(): DemoState {
  const now = new Date().toISOString();
  const demoUid = 'demo-student';
  return {
    profile: {
      ...makeDefaultProfile(demoUid, 'Ananya Rao (Demo)', 'demo@careerlift.local'),
      college: 'Sample Engineering College',
      degree: 'B.Tech',
      branch: 'Computer Science & AI',
      academicYear: '3rd Year',
      careerGoal: 'AI Engineer',
      careerInterests: ['AI Engineer', 'Software Developer', 'Data Analyst'],
      existingSkills: ['Python', 'SQL', 'Git', 'HTML/CSS'],
      dailyMinutes: 90,
      onboarded: true,
      bio: 'Third-year student exploring applied machine learning and building practical web tools that help classmates learn faster.',
      certifications: ['Sample: Foundations of Python (Self-entered)'],
      achievements: ['Finalist — Campus Mini-Hackathon (Demo Entry)'],
    },
    resources: STARTER_RESOURCES.map((r, i) => ({
      ...r,
      id: `demo-res-${i + 1}`,
      ownerId: demoUid,
      createdAt: now,
      updatedAt: now,
    })),
    roadmap: [
      {
        id: 'demo-rm-1',
        ownerId: demoUid,
        careerGoal: 'AI Engineer',
        weekNumber: 1,
        title: 'Solidify Python Data Workflows',
        objective: 'Write clean modular Python scripts with CSV loading and error handling.',
        resourceTitle: 'Official Python Docs & Automate the Boring Stuff',
        durationMinutes: 60,
        activity: 'Build a script that parses and summarizes a student marks CSV.',
        outcome: 'Clean CLI utility committed to GitHub.',
        status: 'completed',
        scheduledDate: new Date().toISOString().slice(0, 10),
      },
      {
        id: 'demo-rm-2',
        ownerId: demoUid,
        careerGoal: 'AI Engineer',
        weekNumber: 1,
        title: 'Vector Math & Cosine Similarity',
        objective: 'Understand dot products and vector similarity visually.',
        resourceTitle: '3Blue1Brown Essence of Linear Algebra',
        durationMinutes: 45,
        activity: 'Implement cosine similarity in pure Python and test on 3 sample sentences.',
        outcome: 'Intuition for embeddings and retrieval.',
        status: 'pending',
        scheduledDate: new Date().toISOString().slice(0, 10),
      },
      {
        id: 'demo-rm-3',
        ownerId: demoUid,
        careerGoal: 'AI Engineer',
        weekNumber: 2,
        title: 'Baseline ML Evaluation Metrics',
        objective: 'Compare accuracy, precision, recall, and F1 without data leakage.',
        resourceTitle: 'scikit-learn User Guide',
        durationMinutes: 60,
        activity: 'Split a sample dataset and inspect a confusion matrix.',
        outcome: 'Reliable evaluation template notebook.',
        status: 'pending',
        scheduledDate: '',
      },
      {
        id: 'demo-rm-4',
        ownerId: demoUid,
        careerGoal: 'AI Engineer',
        weekNumber: 2,
        title: 'SQL Aggregation Practice',
        objective: 'Write GROUP BY, HAVING, and JOIN queries fluently.',
        resourceTitle: 'SQLBolt Interactive Lessons',
        durationMinutes: 45,
        activity: 'Complete lessons 6–12 and log tricky query patterns.',
        outcome: 'Ready for analyst/engineering SQL screens.',
        status: 'pending',
        scheduledDate: '',
      },
    ],
    assessments: [
      {
        id: 'demo-sk-1',
        ownerId: demoUid,
        careerId: 'ai-engineer',
        skillName: 'Python',
        currentLevel: 3,
        requiredLevel: 4,
        verificationType: 'quiz_verified',
      },
      {
        id: 'demo-sk-2',
        ownerId: demoUid,
        careerId: 'ai-engineer',
        skillName: 'Mathematics',
        currentLevel: 2,
        requiredLevel: 3,
        verificationType: 'self_reported',
      },
      {
        id: 'demo-sk-3',
        ownerId: demoUid,
        careerId: 'ai-engineer',
        skillName: 'Statistics',
        currentLevel: 2,
        requiredLevel: 3,
        verificationType: 'self_reported',
      },
      {
        id: 'demo-sk-4',
        ownerId: demoUid,
        careerId: 'ai-engineer',
        skillName: 'Machine Learning',
        currentLevel: 1,
        requiredLevel: 4,
        verificationType: 'self_reported',
      },
    ],
    submissions: [],
    bookmarks: [
      {
        id: 'demo-bm-1',
        ownerId: demoUid,
        opportunityId: 'demo-opp-4',
        title: 'NPTEL / SWAYAM Verified Course Track',
        organization: 'Ministry of Education (Official Portal)',
        category: 'Certification',
        status: 'bookmarked',
      },
    ],
    posts: [
      {
        id: 'demo-post-1',
        ownerId: 'demo-peer-1',
        authorName: 'Karthik Reddy (Sample)',
        authorCollege: 'Sample Institute of Technology',
        category: 'Resource',
        title: 'How I finished SQLBolt in one weekend instead of hoarding 5 playlists',
        content:
          'I stopped watching passive 6-hour SQL videos and focused only on typing out Lessons 1–12 on SQLBolt while taking 1-line notes for every JOIN pattern. Then I immediately built a small hostel expense table in SQLite.',
        linkUrl: 'https://sqlbolt.com/',
        likesCount: 14,
        visibility: 'public',
      },
      {
        id: 'demo-post-2',
        ownerId: 'demo-peer-2',
        authorName: 'Priya Sharma (Sample)',
        authorCollege: 'Sample Women’s Engineering College',
        category: 'Question',
        title: 'Should I learn React or deepen DSA first in 2nd year?',
        content:
          'I have about 60 minutes daily after labs. I know basic Python and HTML/CSS. How did you balance problem-solving practice with shipping portfolio projects?',
        linkUrl: '',
        likesCount: 9,
        visibility: 'public',
      },
    ],
    likedPostIds: [],
    mentorMessages: [
      {
        id: 'demo-msg-1',
        ownerId: demoUid,
        role: 'assistant',
        content:
          'Welcome to CareerLift Mentor! Tell me your target role, daily study time, or a topic you feel stuck on, and I will give you a simple, practical next step.',
      },
    ],
    opportunities: DEMO_OPPORTUNITIES,
  };
}

function loadDemoState(): DemoState {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as DemoState;
    }
  } catch {
    // ignore corrupt localStorage
  }
  return makeDemoState();
}

interface AppContextValue {
  authReady: boolean;
  user: User | null;
  isDemoMode: boolean;
  isAdmin: boolean;
  profile: UserProfile | null;
  language: LanguageCode;
  activeView: AppView;
  showLanding: boolean;
  resources: LearningResource[];
  roadmap: RoadmapTask[];
  assessments: SkillAssessment[];
  submissions: ProjectSubmission[];
  bookmarks: OpportunityBookmark[];
  opportunities: OpportunityItem[];
  posts: CommunityPost[];
  likedPostIds: string[];
  mentorMessages: MentorMessage[];
  setActiveView: (view: AppView) => void;
  setShowLanding: (show: boolean) => void;
  setLanguage: (lang: LanguageCode) => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  enterDemoMode: () => void;
  signOut: () => Promise<void>;
  saveProfile: (updates: Partial<UserProfile>) => Promise<void>;
  addResource: (input: Omit<LearningResource, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>) => Promise<string>;
  updateResource: (id: string, updates: Partial<LearningResource>) => Promise<void>;
  deleteResource: (id: string) => Promise<void>;
  saveRoadmapMilestones: (tasks: Array<Omit<RoadmapTask, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>>, replaceExisting?: boolean) => Promise<void>;
  updateRoadmapStatus: (id: string, status: RoadmapStatus) => Promise<void>;
  deleteRoadmapTask: (id: string) => Promise<void>;
  rescheduleRoadmapTask: (id: string, scheduledDate: string) => Promise<void>;
  saveSkillAssessment: (input: {
    careerId: string;
    skillName: string;
    currentLevel: number;
    requiredLevel: number;
    verificationType: VerificationType;
  }) => Promise<void>;
  addProjectSubmission: (input: Omit<ProjectSubmission, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  toggleBookmark: (opp: OpportunityItem, status?: BookmarkStatus) => Promise<void>;
  createCommunityPost: (input: { category: CommunityCategory; title: string; content: string; linkUrl: string }) => Promise<void>;
  togglePostLike: (postId: string) => Promise<void>;
  reportCommunityPost: (postId: string, reason: string) => Promise<void>;
  deleteCommunityPost: (postId: string) => Promise<void>;
  addMentorMessage: (role: 'user' | 'assistant', content: string) => Promise<void>;
  clearMentorHistory: () => Promise<void>;
  seedStarterResources: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [language, setLanguageState] = useState<LanguageCode>('en');
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [showLanding, setShowLanding] = useState(true);

  const [resources, setResources] = useState<LearningResource[]>([]);
  const [roadmap, setRoadmap] = useState<RoadmapTask[]>([]);
  const [assessments, setAssessments] = useState<SkillAssessment[]>([]);
  const [submissions, setSubmissions] = useState<ProjectSubmission[]>([]);
  const [bookmarks, setBookmarks] = useState<OpportunityBookmark[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(DEMO_OPPORTUNITIES);
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [mentorMessages, setMentorMessages] = useState<MentorMessage[]>([]);

  const persistDemo = useCallback(
    (updater: (prev: DemoState) => DemoState) => {
      const current = loadDemoState();
      const next = updater(current);
      try {
        localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      setProfile(next.profile);
      setResources(next.resources);
      setRoadmap(next.roadmap);
      setAssessments(next.assessments);
      setSubmissions(next.submissions);
      setBookmarks(next.bookmarks);
      setPosts(next.posts);
      setLikedPostIds(next.likedPostIds);
      setMentorMessages(next.mentorMessages);
      setOpportunities(next.opportunities);
    },
    [],
  );

  const loadCloudData = useCallback(async (uid: string) => {
    try {
      const [resSnap, rmSnap, skSnap, subSnap, bmSnap, oppSnap, msgSnap] = await Promise.all([
        getDocs(query(collection(db, 'resources'), where('ownerId', '==', uid), limit(60))),
        getDocs(query(collection(db, 'roadmaps'), where('ownerId', '==', uid), limit(60))),
        getDocs(query(collection(db, 'skillAssessments'), where('ownerId', '==', uid), limit(60))),
        getDocs(query(collection(db, 'projectSubmissions'), where('ownerId', '==', uid), limit(40))),
        getDocs(query(collection(db, 'opportunityBookmarks'), where('ownerId', '==', uid), limit(40))),
        getDocs(query(collection(db, 'opportunities'), where('published', '==', true), limit(40))).catch(() => null),
        getDocs(query(collection(db, 'mentorMessages'), where('ownerId', '==', uid), orderBy('createdAt', 'asc'), limit(60))).catch(() => null),
      ]);

      setResources(resSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<LearningResource, 'id'>) })));
      setRoadmap(rmSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RoadmapTask, 'id'>) })));
      setAssessments(skSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SkillAssessment, 'id'>) })));
      setSubmissions(subSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProjectSubmission, 'id'>) })));
      setBookmarks(bmSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OpportunityBookmark, 'id'>) })));

      if (oppSnap && oppSnap.docs.length > 0) {
        setOpportunities([
          ...oppSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OpportunityItem, 'id'>) })),
          ...DEMO_OPPORTUNITIES,
        ]);
      } else {
        setOpportunities(DEMO_OPPORTUNITIES);
      }

      if (msgSnap) {
        setMentorMessages(msgSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MentorMessage, 'id'>) })));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'user-workspace');
    }
  }, []);

  // Auth listener
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setAuthReady(true);
      return;
    }

    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setUser(fbUser);
      if (fbUser) {
        setIsDemoMode(false);
        setShowLanding(false);

        let adminFlag = Boolean(fbUser.emailVerified && fbUser.email === ADMIN_EMAIL);
        if (!adminFlag) {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', fbUser.uid));
            if (adminDoc.exists()) adminFlag = true;
          } catch {
            // non-admin user
          }
        }
        setIsAdmin(adminFlag);

        try {
          const userRef = doc(db, 'users', fbUser.uid);
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            const loaded = snap.data() as UserProfile;
            setProfile(loaded);
            setLanguageState(loaded.preferredLanguage || 'en');
          } else {
            const initial = makeDefaultProfile(
              fbUser.uid,
              fbUser.displayName || 'Student',
              fbUser.email || '',
            );
            await setDoc(userRef, {
              ...initial,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            setProfile(initial);
          }
        } catch (err) {
          // If unverified email prevents write, still keep usable in-memory profile
          setProfile(
            makeDefaultProfile(
              fbUser.uid,
              fbUser.displayName || 'Student',
              fbUser.email || '',
            ),
          );
          console.error('Profile load warning:', err);
        }

        await loadCloudData(fbUser.uid);
      } else {
        setIsAdmin(false);
        if (!isDemoMode) {
          setProfile(null);
          setResources([]);
          setRoadmap([]);
          setAssessments([]);
          setSubmissions([]);
          setBookmarks([]);
          setPosts([]);
          setMentorMessages([]);
        }
      }
      setAuthReady(true);
    });

    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadCloudData]);

  // Live listener for community posts when signed into Firebase
  const currentUid = user?.uid;
  useEffect(() => {
    if (!authReady || !currentUid || isDemoMode) return;
    const q = query(
      collection(db, 'communityPosts'),
      where('visibility', '==', 'public'),
      limit(30),
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        setPosts(
          snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<CommunityPost, 'id'>),
          })),
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'communityPosts');
      },
    );
    return () => unsub();
  }, [authReady, currentUid, isDemoMode]);

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      setLanguageState(lang);
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          profile: { ...prev.profile, preferredLanguage: lang },
        }));
      } else if (user && profile) {
        void updateDoc(doc(db, 'users', user.uid), {
          preferredLanguage: lang,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
        setProfile((p) => (p ? { ...p, preferredLanguage: lang } : p));
      }
    },
    [isDemoMode, persistDemo, profile, user],
  );

  const enterDemoMode = useCallback(() => {
    const state = loadDemoState();
    setIsDemoMode(true);
    setIsAdmin(false);
    setUser(null);
    setProfile(state.profile);
    setLanguageState(state.profile.preferredLanguage);
    setResources(state.resources);
    setRoadmap(state.roadmap);
    setAssessments(state.assessments);
    setSubmissions(state.submissions);
    setBookmarks(state.bookmarks);
    setPosts(state.posts);
    setLikedPostIds(state.likedPostIds);
    setMentorMessages(state.mentorMessages);
    setOpportunities(state.opportunities);
    setShowLanding(false);
    setActiveView('dashboard');
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  }, []);

  const signUpWithEmail = useCallback(async (name: string, email: string, password: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name.trim()) {
      await updateProfile(cred.user, { displayName: name.trim() });
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  }, []);

  const signOut = useCallback(async () => {
    if (isDemoMode) {
      setIsDemoMode(false);
      setProfile(null);
      setShowLanding(true);
      setActiveView('dashboard');
      return;
    }
    await firebaseSignOut(auth);
    setShowLanding(true);
    setActiveView('dashboard');
  }, [isDemoMode]);

  const saveProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          profile: { ...prev.profile, ...updates },
        }));
        return;
      }
      if (!user) return;
      const cleanUpdates: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      const allowed: Array<keyof UserProfile> = [
        'name',
        'college',
        'degree',
        'branch',
        'academicYear',
        'careerGoal',
        'careerInterests',
        'existingSkills',
        'preferredLanguage',
        'dailyMinutes',
        'onboarded',
        'bio',
        'githubUrl',
        'linkedinUrl',
        'portfolioPublic',
        'certifications',
        'achievements',
      ];
      for (const k of allowed) {
        if (updates[k] !== undefined) {
          cleanUpdates[k] = updates[k];
        }
      }
      try {
        await updateDoc(doc(db, 'users', user.uid), cleanUpdates);
        setProfile((prev) => (prev ? { ...prev, ...updates } : prev));
        if (updates.preferredLanguage) {
          setLanguageState(updates.preferredLanguage);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const addResource = useCallback(
    async (input: Omit<LearningResource, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>): Promise<string> => {
      const id = makeId('res');
      if (isDemoMode) {
        const now = new Date().toISOString();
        const item: LearningResource = { ...input, id, ownerId: 'demo-student', createdAt: now, updatedAt: now };
        persistDemo((prev) => ({ ...prev, resources: [item, ...prev.resources] }));
        return id;
      }
      if (!user) throw new Error('Please sign in first.');
      try {
        await setDoc(doc(db, 'resources', id), {
          ownerId: user.uid,
          title: input.title.slice(0, 200),
          url: input.url.slice(0, 500),
          resourceType: input.resourceType,
          skill: input.skill.slice(0, 100),
          description: (input.description || '').slice(0, 1200),
          difficulty: input.difficulty,
          cost: input.cost,
          status: input.status,
          notes: (input.notes || '').slice(0, 4000),
          hasGuide: Boolean(input.hasGuide),
          ...(input.aiGuide ? { aiGuide: input.aiGuide } : {}),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setResources((prev) => [{ ...input, id, ownerId: user.uid }, ...prev]);
        return id;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `resources/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const updateResource = useCallback(
    async (id: string, updates: Partial<LearningResource>) => {
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          resources: prev.resources.map((r) => (r.id === id ? { ...r, ...updates } : r)),
        }));
        return;
      }
      if (!user) return;
      try {
        const clean: Record<string, unknown> = { updatedAt: serverTimestamp() };
        const keys: Array<keyof LearningResource> = [
          'title', 'url', 'resourceType', 'skill', 'description',
          'difficulty', 'cost', 'status', 'notes', 'hasGuide', 'aiGuide',
        ];
        for (const k of keys) {
          if (updates[k] !== undefined) clean[k] = updates[k];
        }
        await updateDoc(doc(db, 'resources', id), clean);
        setResources((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `resources/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const deleteResource = useCallback(
    async (id: string) => {
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          resources: prev.resources.filter((r) => r.id !== id),
        }));
        return;
      }
      if (!user) return;
      try {
        await deleteDoc(doc(db, 'resources', id));
        setResources((prev) => prev.filter((r) => r.id !== id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `resources/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const seedStarterResources = useCallback(async () => {
    for (const r of STARTER_RESOURCES) {
      await addResource(r);
    }
  }, [addResource]);

  const saveRoadmapMilestones = useCallback(
    async (
      tasks: Array<Omit<RoadmapTask, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>>,
      replaceExisting = false,
    ) => {
      if (isDemoMode) {
        const created = tasks.map((t, i) => ({
          ...t,
          id: `${makeId('rm')}-${i}`,
          ownerId: 'demo-student',
        }));
        persistDemo((prev) => ({
          ...prev,
          roadmap: replaceExisting ? created : [...prev.roadmap, ...created],
        }));
        return;
      }
      if (!user) return;
      try {
        const batch = writeBatch(db);
        if (replaceExisting) {
          roadmap.forEach((existing) => batch.delete(doc(db, 'roadmaps', existing.id)));
        }
        const localCreated: RoadmapTask[] = [];
        tasks.forEach((task, i) => {
          const id = `${makeId('rm')}-${i}`;
          batch.set(doc(db, 'roadmaps', id), {
            ownerId: user.uid,
            careerGoal: task.careerGoal.slice(0, 120),
            weekNumber: Math.max(1, Math.min(52, task.weekNumber)),
            title: task.title.slice(0, 200),
            objective: task.objective.slice(0, 600),
            resourceTitle: (task.resourceTitle || '').slice(0, 200),
            durationMinutes: Math.max(5, Math.min(600, task.durationMinutes)),
            activity: (task.activity || '').slice(0, 600),
            outcome: (task.outcome || '').slice(0, 400),
            status: task.status,
            scheduledDate: (task.scheduledDate || '').slice(0, 32),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          localCreated.push({ ...task, id, ownerId: user.uid });
        });
        await batch.commit();
        setRoadmap((prev) => (replaceExisting ? localCreated : [...prev, ...localCreated]));
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'roadmaps');
      }
    },
    [isDemoMode, persistDemo, roadmap, user],
  );

  const updateRoadmapStatus = useCallback(
    async (id: string, status: RoadmapStatus) => {
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          roadmap: prev.roadmap.map((t) => (t.id === id ? { ...t, status } : t)),
        }));
        return;
      }
      if (!user) return;
      try {
        await updateDoc(doc(db, 'roadmaps', id), { status, updatedAt: serverTimestamp() });
        setRoadmap((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `roadmaps/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const rescheduleRoadmapTask = useCallback(
    async (id: string, scheduledDate: string) => {
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          roadmap: prev.roadmap.map((t) => (t.id === id ? { ...t, scheduledDate } : t)),
        }));
        return;
      }
      if (!user) return;
      try {
        await updateDoc(doc(db, 'roadmaps', id), {
          scheduledDate: scheduledDate.slice(0, 32),
          updatedAt: serverTimestamp(),
        });
        setRoadmap((prev) => prev.map((t) => (t.id === id ? { ...t, scheduledDate } : t)));
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `roadmaps/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const deleteRoadmapTask = useCallback(
    async (id: string) => {
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          roadmap: prev.roadmap.filter((t) => t.id !== id),
        }));
        return;
      }
      if (!user) return;
      try {
        await deleteDoc(doc(db, 'roadmaps', id));
        setRoadmap((prev) => prev.filter((t) => t.id !== id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `roadmaps/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const saveSkillAssessment = useCallback(
    async (input: {
      careerId: string;
      skillName: string;
      currentLevel: number;
      requiredLevel: number;
      verificationType: VerificationType;
    }) => {
      const slug = input.skillName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
      const id = `${input.careerId}-${slug}`;
      if (isDemoMode) {
        persistDemo((prev) => {
          const exists = prev.assessments.some((a) => a.id === id);
          const nextItem: SkillAssessment = { id, ownerId: 'demo-student', ...input };
          return {
            ...prev,
            assessments: exists
              ? prev.assessments.map((a) => (a.id === id ? nextItem : a))
              : [...prev.assessments, nextItem],
          };
        });
        return;
      }
      if (!user) return;
      const docId = `${user.uid.slice(0, 20)}-${id}`.slice(0, 120);
      const existing = assessments.find((a) => a.id === docId);
      try {
        if (existing) {
          await updateDoc(doc(db, 'skillAssessments', docId), {
            currentLevel: input.currentLevel,
            requiredLevel: input.requiredLevel,
            verificationType: input.verificationType,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, 'skillAssessments', docId), {
            ownerId: user.uid,
            ...input,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        setAssessments((prev) => {
          const item: SkillAssessment = { id: docId, ownerId: user.uid, ...input };
          return existing
            ? prev.map((a) => (a.id === docId ? item : a))
            : [...prev, item];
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `skillAssessments/${docId}`);
      }
    },
    [assessments, isDemoMode, persistDemo, user],
  );

  const addProjectSubmission = useCallback(
    async (input: Omit<ProjectSubmission, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>) => {
      const id = makeId('sub');
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          submissions: [{ ...input, id, ownerId: 'demo-student' }, ...prev.submissions],
        }));
        return;
      }
      if (!user) return;
      try {
        await setDoc(doc(db, 'projectSubmissions', id), {
          ownerId: user.uid,
          projectId: input.projectId,
          projectTitle: input.projectTitle.slice(0, 160),
          githubUrl: input.githubUrl.slice(0, 400),
          description: input.description.slice(0, 2000),
          aiFeedback: (input.aiFeedback || '').slice(0, 4000),
          status: input.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setSubmissions((prev) => [{ ...input, id, ownerId: user.uid }, ...prev]);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `projectSubmissions/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const toggleBookmark = useCallback(
    async (opp: OpportunityItem, status: BookmarkStatus = 'bookmarked') => {
      const existing = bookmarks.find((b) => b.opportunityId === opp.id);
      if (isDemoMode) {
        persistDemo((prev) => {
          if (existing && status === existing.status) {
            return { ...prev, bookmarks: prev.bookmarks.filter((b) => b.id !== existing.id) };
          }
          if (existing) {
            return {
              ...prev,
              bookmarks: prev.bookmarks.map((b) => (b.id === existing.id ? { ...b, status } : b)),
            };
          }
          return {
            ...prev,
            bookmarks: [
              ...prev.bookmarks,
              {
                id: makeId('bm'),
                ownerId: 'demo-student',
                opportunityId: opp.id,
                title: opp.title,
                organization: opp.organization,
                category: opp.category,
                status,
              },
            ],
          };
        });
        return;
      }
      if (!user) return;
      try {
        if (existing && status === existing.status) {
          await deleteDoc(doc(db, 'opportunityBookmarks', existing.id));
          setBookmarks((prev) => prev.filter((b) => b.id !== existing.id));
        } else if (existing) {
          await updateDoc(doc(db, 'opportunityBookmarks', existing.id), {
            status,
            updatedAt: serverTimestamp(),
          });
          setBookmarks((prev) =>
            prev.map((b) => (b.id === existing.id ? { ...b, status } : b)),
          );
        } else {
          const id = makeId('bm');
          await setDoc(doc(db, 'opportunityBookmarks', id), {
            ownerId: user.uid,
            opportunityId: opp.id,
            title: opp.title.slice(0, 200),
            organization: opp.organization.slice(0, 160),
            category: opp.category.slice(0, 64),
            status,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setBookmarks((prev) => [
            ...prev,
            {
              id,
              ownerId: user.uid,
              opportunityId: opp.id,
              title: opp.title,
              organization: opp.organization,
              category: opp.category,
              status,
            },
          ]);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'opportunityBookmarks');
      }
    },
    [bookmarks, isDemoMode, persistDemo, user],
  );

  const createCommunityPost = useCallback(
    async (input: {
      category: CommunityCategory;
      title: string;
      content: string;
      linkUrl: string;
    }) => {
      const id = makeId('post');
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          posts: [
            {
              id,
              ownerId: 'demo-student',
              authorName: prev.profile.name,
              authorCollege: prev.profile.college,
              ...input,
              likesCount: 0,
              visibility: 'public',
            },
            ...prev.posts,
          ],
        }));
        return;
      }
      if (!user || !profile) return;
      try {
        await setDoc(doc(db, 'communityPosts', id), {
          ownerId: user.uid,
          authorName: profile.name.slice(0, 120),
          authorCollege: (profile.college || '').slice(0, 160),
          category: input.category,
          title: input.title.slice(0, 180),
          content: input.content.slice(0, 2400),
          linkUrl: input.linkUrl.slice(0, 400),
          likesCount: 0,
          visibility: 'public',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `communityPosts/${id}`);
      }
    },
    [isDemoMode, persistDemo, profile, user],
  );

  const togglePostLike = useCallback(
    async (postId: string) => {
      const already = likedPostIds.includes(postId);
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          likedPostIds: already
            ? prev.likedPostIds.filter((i) => i !== postId)
            : [...prev.likedPostIds, postId],
          posts: prev.posts.map((p) =>
            p.id === postId ? { ...p, likesCount: Math.max(0, p.likesCount + (already ? -1 : 1)) } : p,
          ),
        }));
        return;
      }
      if (!user) return;
      try {
        const batch = writeBatch(db);
        const likeRef = doc(db, 'communityPosts', postId, 'likes', user.uid);
        const postRef = doc(db, 'communityPosts', postId);
        if (already) {
          batch.delete(likeRef);
          batch.update(postRef, { likesCount: increment(-1), updatedAt: serverTimestamp() });
        } else {
          batch.set(likeRef, { ownerId: user.uid, createdAt: serverTimestamp() });
          batch.update(postRef, { likesCount: increment(1), updatedAt: serverTimestamp() });
        }
        await batch.commit();
        setLikedPostIds((prev) => (already ? prev.filter((i) => i !== postId) : [...prev, postId]));
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `communityPosts/${postId}`);
      }
    },
    [isDemoMode, likedPostIds, persistDemo, user],
  );

  const reportCommunityPost = useCallback(
    async (postId: string, reason: string) => {
      if (isDemoMode) return;
      if (!user) return;
      const id = makeId('rep');
      try {
        await setDoc(doc(db, 'reports', id), {
          reporterId: user.uid,
          postId,
          reason: reason.slice(0, 500),
          status: 'open',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `reports/${id}`);
      }
    },
    [isDemoMode, user],
  );

  const deleteCommunityPost = useCallback(
    async (postId: string) => {
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          posts: prev.posts.filter((p) => p.id !== postId),
        }));
        return;
      }
      if (!user) return;
      try {
        await deleteDoc(doc(db, 'communityPosts', postId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `communityPosts/${postId}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const addMentorMessage = useCallback(
    async (role: 'user' | 'assistant', content: string) => {
      const id = makeId('msg');
      if (isDemoMode) {
        persistDemo((prev) => ({
          ...prev,
          mentorMessages: [...prev.mentorMessages, { id, ownerId: 'demo-student', role, content }],
        }));
        return;
      }
      if (!user) return;
      try {
        await setDoc(doc(db, 'mentorMessages', id), {
          ownerId: user.uid,
          role,
          content: content.slice(0, 6000),
          createdAt: serverTimestamp(),
        });
        setMentorMessages((prev) => [...prev, { id, ownerId: user.uid, role, content }]);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `mentorMessages/${id}`);
      }
    },
    [isDemoMode, persistDemo, user],
  );

  const clearMentorHistory = useCallback(async () => {
    if (isDemoMode) {
      persistDemo((prev) => ({ ...prev, mentorMessages: [] }));
      return;
    }
    if (!user) return;
    try {
      const batch = writeBatch(db);
      mentorMessages.forEach((m) => batch.delete(doc(db, 'mentorMessages', m.id)));
      await batch.commit();
      setMentorMessages([]);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'mentorMessages');
    }
  }, [isDemoMode, mentorMessages, persistDemo, user]);

  const value = useMemo<AppContextValue>(
    () => ({
      authReady,
      user,
      isDemoMode,
      isAdmin,
      profile,
      language,
      activeView,
      showLanding,
      resources,
      roadmap,
      assessments,
      submissions,
      bookmarks,
      opportunities,
      posts,
      likedPostIds,
      mentorMessages,
      setActiveView,
      setShowLanding,
      setLanguage,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      resetPassword,
      enterDemoMode,
      signOut,
      saveProfile,
      addResource,
      updateResource,
      deleteResource,
      saveRoadmapMilestones,
      updateRoadmapStatus,
      deleteRoadmapTask,
      rescheduleRoadmapTask,
      saveSkillAssessment,
      addProjectSubmission,
      toggleBookmark,
      createCommunityPost,
      togglePostLike,
      reportCommunityPost,
      deleteCommunityPost,
      addMentorMessage,
      clearMentorHistory,
      seedStarterResources,
    }),
    [
      addMentorMessage,
      addProjectSubmission,
      addResource,
      activeView,
      assessments,
      authReady,
      bookmarks,
      clearMentorHistory,
      createCommunityPost,
      deleteCommunityPost,
      deleteResource,
      deleteRoadmapTask,
      enterDemoMode,
      isAdmin,
      isDemoMode,
      language,
      likedPostIds,
      mentorMessages,
      opportunities,
      posts,
      profile,
      reportCommunityPost,
      rescheduleRoadmapTask,
      resetPassword,
      resources,
      roadmap,
      saveProfile,
      saveRoadmapMilestones,
      saveSkillAssessment,
      seedStarterResources,
      setLanguage,
      showLanding,
      signInWithEmail,
      signInWithGoogle,
      signOut,
      signUpWithEmail,
      submissions,
      toggleBookmark,
      togglePostLike,
      updateResource,
      updateRoadmapStatus,
      user,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
