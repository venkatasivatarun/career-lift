import type { LanguageCode, ResourceAiGuide, ResourceType, DifficultyLevel } from '../types/careerlift';

export interface GuideRequestPayload {
  title: string;
  url: string;
  resourceType: ResourceType;
  skill: string;
  description: string;
  difficulty: DifficultyLevel;
  careerGoal: string;
  existingKnowledge: string;
  dailyMinutes: number;
  language: LanguageCode;
}

export async function generateResourceGuide(
  payload: GuideRequestPayload,
): Promise<ResourceAiGuide> {
  const res = await fetch('/api/ai/resource-guide', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not generate utilization guide.');
  }
  return data.guide as ResourceAiGuide;
}

export interface RoadmapMilestoneDraft {
  weekNumber: number;
  title: string;
  objective: string;
  resourceTitle: string;
  durationMinutes: number;
  activity: string;
  outcome: string;
}

export async function generateAiRoadmap(payload: {
  careerGoal: string;
  currentSkills: string[];
  skillGaps: string[];
  savedResources: string[];
  dailyMinutes: number;
  language: LanguageCode;
}): Promise<RoadmapMilestoneDraft[]> {
  const res = await fetch('/api/ai/roadmap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not generate roadmap.');
  }
  return (data.milestones || []) as RoadmapMilestoneDraft[];
}

export async function generateProjectFeedback(payload: {
  projectTitle: string;
  problemStatement: string;
  evaluationCriteria: string[];
  description: string;
  githubUrl: string;
  language: LanguageCode;
}): Promise<string> {
  const res = await fetch('/api/ai/project-feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not generate project feedback.');
  }
  return data.feedback as string;
}

export async function sendMentorMessage(payload: {
  message: string;
  careerGoal: string;
  existingSkills: string[];
  language: LanguageCode;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<string> {
  const res = await fetch('/api/ai/mentor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not reach CareerLift Mentor.');
  }
  return data.reply as string;
}

export async function generateCareerAdvice(payload: {
  interests: string;
  skills: string[];
  language: LanguageCode;
}): Promise<string> {
  const res = await fetch('/api/ai/career-advice', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not generate career advice.');
  }
  return data.advice as string;
}
