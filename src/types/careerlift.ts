export type LanguageCode = 'en' | 'te' | 'hi';

export type AcademicYear =
  | '1st Year'
  | '2nd Year'
  | '3rd Year'
  | '4th Year'
  | 'Postgraduate'
  | 'Recent Graduate';

export type ResourceType =
  | 'YouTube'
  | 'Course'
  | 'PDF'
  | 'Website'
  | 'Documentation'
  | 'GitHub'
  | 'Coding Platform'
  | 'AI Tool'
  | 'Government Portal';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type ResourceCost = 'Free' | 'Paid' | 'Freemium';
export type ResourceStatus = 'planned' | 'in_progress' | 'completed';

export type RoadmapStatus = 'pending' | 'completed' | 'paused';
export type VerificationType = 'self_reported' | 'quiz_verified';

export type OpportunityCategory =
  | 'Internship'
  | 'Scholarship'
  | 'Hackathon'
  | 'Competition'
  | 'Workshop'
  | 'Certification'
  | 'Fellowship'
  | 'Entry-level Job';

export type BookmarkStatus =
  | 'bookmarked'
  | 'applied'
  | 'interviewing'
  | 'accepted'
  | 'rejected';

export type CommunityCategory =
  | 'Resource'
  | 'Project'
  | 'Question'
  | 'Experience'
  | 'Tool';

export type AppView =
  | 'dashboard'
  | 'resources'
  | 'careers'
  | 'skill-gap'
  | 'roadmap'
  | 'projects'
  | 'opportunities'
  | 'portfolio'
  | 'mentor'
  | 'community'
  | 'profile'
  | 'admin';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  college: string;
  degree: string;
  branch: string;
  academicYear: AcademicYear;
  careerGoal: string;
  careerInterests: string[];
  existingSkills: string[];
  preferredLanguage: LanguageCode;
  dailyMinutes: number;
  onboarded: boolean;
  bio: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioPublic: boolean;
  certifications: string[];
  achievements: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ResourceGuideSequenceStep {
  step: string;
  duration: string;
  action: string;
}

export interface ResourceAiGuide {
  whyUseful: string;
  whatYouWillLearn: string[];
  prerequisites: string[];
  learningSequence: ResourceGuideSequenceStep[];
  focusTopics: string[];
  skipTopics: string[];
  noteTakingStrategy: string;
  practicalExercises: string[];
  miniProject: {
    title: string;
    brief: string;
    deliverable: string;
  };
  demonstrateSkill: string;
  isPreliminary: boolean;
  disclaimer: string;
  generatedAt: string;
}

export interface LearningResource {
  id: string;
  ownerId: string;
  title: string;
  url: string;
  resourceType: ResourceType;
  skill: string;
  description: string;
  difficulty: DifficultyLevel;
  cost: ResourceCost;
  status: ResourceStatus;
  notes: string;
  hasGuide: boolean;
  aiGuide?: ResourceAiGuide;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RoadmapTask {
  id: string;
  ownerId: string;
  careerGoal: string;
  weekNumber: number;
  title: string;
  objective: string;
  resourceTitle: string;
  durationMinutes: number;
  activity: string;
  outcome: string;
  status: RoadmapStatus;
  scheduledDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SkillAssessment {
  id: string;
  ownerId: string;
  careerId: string;
  skillName: string;
  currentLevel: number;
  requiredLevel: number;
  verificationType: VerificationType;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectSubmission {
  id: string;
  ownerId: string;
  projectId: string;
  projectTitle: string;
  githubUrl: string;
  description: string;
  aiFeedback: string;
  status: 'submitted' | 'reviewed';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface OpportunityItem {
  id: string;
  title: string;
  organization: string;
  category: OpportunityCategory;
  eligibility: string;
  location: string;
  deadline: string;
  cost: string;
  url: string;
  isDemo: boolean;
  published: boolean;
}

export interface OpportunityBookmark {
  id: string;
  ownerId: string;
  opportunityId: string;
  title: string;
  organization: string;
  category: string;
  status: BookmarkStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CommunityPost {
  id: string;
  ownerId: string;
  authorName: string;
  authorCollege: string;
  category: CommunityCategory;
  title: string;
  content: string;
  linkUrl: string;
  likesCount: number;
  visibility: 'public' | 'hidden';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CommunityComment {
  id: string;
  ownerId: string;
  authorName: string;
  content: string;
  createdAt?: unknown;
}

export interface ContentReport {
  id: string;
  reporterId: string;
  postId: string;
  reason: string;
  status: 'open' | 'resolved' | 'dismissed';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MentorMessage {
  id: string;
  ownerId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt?: unknown;
}

export interface PublicPortfolio {
  uid: string;
  name: string;
  college: string;
  degree: string;
  careerGoal: string;
  headline: string;
  bio: string;
  skills: string[];
  projects: Array<{ title: string; description: string; url: string }>;
  certifications: string[];
  achievements: string[];
  githubUrl: string;
  linkedinUrl: string;
  isPublic: boolean;
  updatedAt?: unknown;
}
