import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function cleanList(val: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((item): item is string => typeof item === 'string')
    .map((s) => s.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function languageLabel(code: string): string {
  if (code === 'te') return 'Telugu (with simple English technical terms where helpful)';
  if (code === 'hi') return 'Hindi (with simple English technical terms where helpful)';
  return 'clear, simple English';
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
    return {
      status: 502,
      message: 'The Gemini API key appears invalid or lacks permission. Check Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'AI usage quota reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: 'AI request failed. Please try again shortly.',
  };
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '256kb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(getGeminiClient()),
  });
});

// 1. AI Resource Utilization Assistant (Signature Feature)
app.post('/api/ai/resource-guide', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Add your API key in Settings > Secrets to generate live AI utilization guides.',
      code: 'AI_NOT_CONFIGURED',
    });
    return;
  }

  const title = cleanStr(req.body?.title, 200);
  const url = cleanStr(req.body?.url, 500);
  const resourceType = cleanStr(req.body?.resourceType, 60);
  const skill = cleanStr(req.body?.skill, 100);
  const description = cleanStr(req.body?.description, 1200);
  const difficulty = cleanStr(req.body?.difficulty, 40) || 'Beginner';
  const careerGoal = cleanStr(req.body?.careerGoal, 120) || 'Software Developer';
  const existingKnowledge = cleanStr(req.body?.existingKnowledge, 400);
  const dailyMinutes = Math.min(480, Math.max(15, Number(req.body?.dailyMinutes) || 60));
  const language = cleanStr(req.body?.language, 10) || 'en';

  if (!title || !resourceType) {
    res.status(400).json({ error: 'Resource title and type are required.' });
    return;
  }

  try {
    const prompt = [
      `Create a practical, personalized Resource Utilization Guide for a college student.`,
      `Resource Title: ${title}`,
      `Resource Type: ${resourceType}`,
      `Related Skill: ${skill || 'General Tech'}`,
      `Difficulty Level: ${difficulty}`,
      `URL (metadata only — NOT fetched or watched): ${url || 'Not provided'}`,
      `Student-provided Description: ${description || 'None provided'}`,
      `Student Career Goal: ${careerGoal}`,
      `Student Existing Knowledge: ${existingKnowledge || 'Foundational / Beginner'}`,
      `Daily Available Study Time: ${dailyMinutes} minutes/day`,
      `Respond in: ${languageLabel(language)}.`,
      ``,
      `STRICT HONESTY RULE: You have NOT fetched, watched, read, or analyzed the external URL, video, PDF, or repository content. Base your plan strictly on the title, type, skill, difficulty, and description provided. Make every recommendation actionable and clearly framed as a preliminary recommendation.`,
      `Structure the plan around: RESOURCE -> LEARNING OBJECTIVES -> ACTION PLAN -> PRACTICE -> PROJECT -> SKILL OUTCOME.`,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'You are CareerLift Smart Resource Engine, a pragmatic senior engineering mentor for college students. Output strictly valid JSON matching the requested schema. Never claim you watched a video, opened a link, or read a PDF.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            whyUseful: { type: 'string' },
            whatYouWillLearn: { type: 'array', items: { type: 'string' } },
            prerequisites: { type: 'array', items: { type: 'string' } },
            learningSequence: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  step: { type: 'string' },
                  duration: { type: 'string' },
                  action: { type: 'string' },
                },
                required: ['step', 'duration', 'action'],
              },
            },
            focusTopics: { type: 'array', items: { type: 'string' } },
            skipTopics: { type: 'array', items: { type: 'string' } },
            noteTakingStrategy: { type: 'string' },
            practicalExercises: { type: 'array', items: { type: 'string' } },
            miniProject: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                brief: { type: 'string' },
                deliverable: { type: 'string' },
              },
              required: ['title', 'brief', 'deliverable'],
            },
            demonstrateSkill: { type: 'string' },
          },
          required: [
            'whyUseful',
            'whatYouWillLearn',
            'prerequisites',
            'learningSequence',
            'focusTopics',
            'skipTopics',
            'noteTakingStrategy',
            'practicalExercises',
            'miniProject',
            'demonstrateSkill',
          ],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'Model returned an empty response.' });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({
      guide: {
        ...parsed,
        isPreliminary: true,
        disclaimer:
          'Preliminary recommendation based on the title, type, and description you provided. External video, PDF, or webpage content was not fetched or analyzed.',
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// 2. Personalized Learning Roadmap Generator
app.post('/api/ai/roadmap', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Add your API key in Settings > Secrets to generate AI roadmaps.',
      code: 'AI_NOT_CONFIGURED',
    });
    return;
  }

  const careerGoal = cleanStr(req.body?.careerGoal, 120) || 'Software Developer';
  const currentSkills = cleanList(req.body?.currentSkills, 20, 60);
  const skillGaps = cleanList(req.body?.skillGaps, 15, 60);
  const savedResources = cleanList(req.body?.savedResources, 12, 120);
  const dailyMinutes = Math.min(480, Math.max(15, Number(req.body?.dailyMinutes) || 60));
  const language = cleanStr(req.body?.language, 10) || 'en';

  try {
    const prompt = [
      `Design a realistic 4-week learning roadmap for a college student targeting: ${careerGoal}.`,
      `Current Skills: ${currentSkills.join(', ') || 'Beginner / starting out'}`,
      `Priority Skill Gaps: ${skillGaps.join(', ') || 'Core foundations'}`,
      `Saved Student Resources (incorporate where helpful): ${savedResources.join(', ') || 'None saved yet'}`,
      `Daily Availability: ${dailyMinutes} minutes/day.`,
      `Respond in: ${languageLabel(language)}.`,
      `Generate 8 concrete milestones (2 milestones per week for Weeks 1 to 4). Each milestone should be practical, project-oriented, and realistically sized for the student's daily study budget.`,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'You are CareerLift Curriculum Planner. Return strictly valid JSON containing an array of 8 weekly milestones with realistic durations and clear deliverables. Do not invent fake paid URLs.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            milestones: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  weekNumber: { type: 'integer' },
                  title: { type: 'string' },
                  objective: { type: 'string' },
                  resourceTitle: { type: 'string' },
                  durationMinutes: { type: 'integer' },
                  activity: { type: 'string' },
                  outcome: { type: 'string' },
                },
                required: [
                  'weekNumber',
                  'title',
                  'objective',
                  'resourceTitle',
                  'durationMinutes',
                  'activity',
                  'outcome',
                ],
              },
            },
          },
          required: ['milestones'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'Model returned an empty roadmap response.' });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({ milestones: Array.isArray(parsed.milestones) ? parsed.milestones.slice(0, 12) : [] });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// 3. Project Lab Submission Review
app.post('/api/ai/project-feedback', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Add your API key in Settings > Secrets for live project feedback.',
      code: 'AI_NOT_CONFIGURED',
    });
    return;
  }

  const projectTitle = cleanStr(req.body?.projectTitle, 160);
  const problemStatement = cleanStr(req.body?.problemStatement, 800);
  const evaluationCriteria = cleanList(req.body?.evaluationCriteria, 10, 200);
  const description = cleanStr(req.body?.description, 2000);
  const githubUrl = cleanStr(req.body?.githubUrl, 400);
  const language = cleanStr(req.body?.language, 10) || 'en';

  if (!projectTitle || description.length < 10) {
    res.status(400).json({ error: 'Project title and a meaningful description are required.' });
    return;
  }

  try {
    const prompt = [
      `Review this student project submission using ONLY the information the student submitted below.`,
      `Project: ${projectTitle}`,
      `Problem Statement: ${problemStatement}`,
      `Evaluation Criteria: ${evaluationCriteria.join('; ')}`,
      `Student Description: ${description}`,
      `Submitted Link (NOT fetched or cloned): ${githubUrl || 'None provided'}`,
      `Respond in: ${languageLabel(language)}.`,
      ``,
      `IMPORTANT: Clearly state that feedback is based solely on the written description provided (you did not inspect or clone the linked repository). Give: (1) Strengths shown in description, (2) Gaps vs evaluation criteria, (3) 3 concrete improvements to make it portfolio-ready, (4) 2 interview questions a recruiter might ask about this project.`,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'You are a supportive senior software engineer reviewing college student projects. Be candid, specific, and practical. Never claim to have read external GitHub code.',
      store: false,
    });

    const feedback = interaction.output_text?.trim();
    if (!feedback) {
      res.status(502).json({ error: 'Model returned empty feedback.' });
      return;
    }
    res.json({ feedback });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// 4. CareerLift AI Mentor (Stateless multi-turn replay)
app.post('/api/ai/mentor', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Add your API key in Settings > Secrets to chat with CareerLift Mentor.',
      code: 'AI_NOT_CONFIGURED',
    });
    return;
  }

  const message = cleanStr(req.body?.message, 2000);
  const careerGoal = cleanStr(req.body?.careerGoal, 120) || 'Undecided / Exploring';
  const existingSkills = cleanList(req.body?.existingSkills, 20, 60);
  const language = cleanStr(req.body?.language, 10) || 'en';
  const rawHistory = Array.isArray(req.body?.history) ? req.body.history.slice(-8) : [];

  if (!message) {
    res.status(400).json({ error: 'Message is required.' });
    return;
  }

  const historyLines = rawHistory
    .filter(
      (m: unknown): m is { role: string; content: string } =>
        Boolean(m && typeof m === 'object' && typeof (m as Record<string, unknown>).role === 'string' && typeof (m as Record<string, unknown>).content === 'string')
    )
    .map((m: { role: string; content: string }) => `${m.role === 'assistant' ? 'Mentor' : 'Student'}: ${cleanStr(m.content, 1200)}`)
    .join('\n');

  try {
    const input = [
      `Student context: Career goal = ${careerGoal}; Existing skills = ${existingSkills.join(', ') || 'Starting out'}.`,
      historyLines ? `Recent conversation:\n${historyLines}\n` : '',
      `Student asks: ${message}`,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: `You are CareerLift Mentor, a practical, encouraging career guide for college students. Respond in ${languageLabel(language)}. Keep answers structured, concise (under 250 words unless asked for more), and actionable with concrete next steps. Never invent fake real-world deadlines, company openings, or URLs.`,
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'Mentor returned an empty response.' });
      return;
    }
    res.json({ reply });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// 5. Career Compass recommendation helper
app.post('/api/ai/career-advice', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Add your API key in Settings > Secrets for personalized career comparisons.',
      code: 'AI_NOT_CONFIGURED',
    });
    return;
  }

  const interests = cleanStr(req.body?.interests, 500);
  const skills = cleanList(req.body?.skills, 20, 60);
  const language = cleanStr(req.body?.language, 10) || 'en';

  if (!interests) {
    res.status(400).json({ error: 'Please share a few interests or goals.' });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Student interests: ${interests}\nCurrent skills: ${skills.join(', ') || 'Beginner'}\nAvailable CareerLift tracks: Software Developer, AI Engineer, Data Analyst, Data Scientist, Cybersecurity Specialist, Web Developer, UI/UX Designer, Cloud Engineer.\nRecommend the top 2–3 best-fitting careers, explain why in simple language, and give one 7-day experiment for each so the student can test fit before committing. Respond in ${languageLabel(language)}.`,
      system_instruction:
        'You are CareerLift Career Compass advisor. Be honest, grounded, and practical for undergraduate students.',
      store: false,
    });

    const advice = interaction.output_text?.trim();
    if (!advice) {
      res.status(502).json({ error: 'Empty career advice response.' });
      return;
    }
    res.json({ advice });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerLift server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
