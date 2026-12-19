import type { LearningResource, OpportunityItem } from '../types/careerlift';

export interface LabProject {
  id: string;
  title: string;
  category: 'Web App' | 'Data & Analytics' | 'AI Application' | 'Systems' | 'Communication';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  problemStatement: string;
  objectives: string[];
  requiredSkills: string[];
  instructions: string[];
  deliverables: string[];
  evaluationCriteria: string[];
}

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Web App',
    difficulty: 'Beginner',
    duration: '1 week',
    problemStatement:
      'Recruiters spend less than 60 seconds reviewing a student profile. A clean, mobile-friendly portfolio turns coursework and side projects into concrete proof.',
    objectives: [
      'Present your career goal, top 3 projects, and core skills clearly',
      'Pass mobile responsiveness checks from 360px to 1440px',
      'Ensure keyboard accessibility and readable color contrast',
    ],
    requiredSkills: ['HTML', 'CSS / Tailwind', 'Responsive Design', 'Git'],
    instructions: [
      'Write a 2-sentence headline explaining what you build and what role you seek.',
      'Add a project grid with problem, stack, outcome, and live/repo links.',
      'Include a clear contact section without exposing private phone/address.',
      'Deploy to a static host and verify every link works.',
    ],
    deliverables: ['Public repository link', 'Live deployed URL', 'README with screenshots'],
    evaluationCriteria: [
      'Clarity of value proposition in the first viewport',
      'Mobile layout integrity without horizontal scroll',
      'Project descriptions focus on outcomes and decisions',
    ],
  },
  {
    id: 'expense-tracker',
    title: 'Student Expense Tracker',
    category: 'Web App',
    difficulty: 'Beginner',
    duration: '1–2 weeks',
    problemStatement:
      'College students often lose track of small hostel, food, and subscription expenses by month-end. Build a fast tracker that shows category totals and monthly budgets.',
    objectives: [
      'Implement full create, edit, filter, and delete transactions',
      'Show monthly spending breakdown with clear charts',
      'Persist records reliably across refreshes',
    ],
    requiredSkills: ['TypeScript / JavaScript', 'React', 'State Management', 'Data Visualization'],
    instructions: [
      'Define a clean transaction schema (amount, category, date, note).',
      'Add a monthly budget target and show remaining allowance.',
      'Support filtering by category and search by note.',
      'Add CSV export so users can inspect their data in Excel.',
    ],
    deliverables: ['Source code repository', 'Working demo or screenshots', 'Sample dataset instructions'],
    evaluationCriteria: [
      'Form validation prevents invalid/negative amounts',
      'Accurate aggregation calculations across filters',
      'Clean empty and error states',
    ],
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Systems',
    difficulty: 'Intermediate',
    duration: '2 weeks',
    problemStatement:
      'Small departments track attendance, assignments, and grades in scattered spreadsheets. Build a structured web app with clean schemas and validation.',
    objectives: [
      'Model relational entities: students, courses, enrollments, grades',
      'Add search, pagination, and role-safe actions',
      'Handle form errors gracefully with clear user messages',
    ],
    requiredSkills: ['SQL / Firestore', 'REST APIs', 'Validation', 'Authentication'],
    instructions: [
      'Design your data model on paper before writing UI.',
      'Build CRUD endpoints/queries with strict server-side input validation.',
      'Create summary metrics (attendance %, course count, average grade).',
      'Write unit tests for grade calculation and validation helpers.',
    ],
    deliverables: ['Repository with schema diagram', 'Automated test output', 'Short architecture walkthrough'],
    evaluationCriteria: [
      'Normalized or well-structured data modeling',
      'Proper input validation and error handling',
      'Clear separation of UI and data layer',
    ],
  },
  {
    id: 'sales-dashboard',
    title: 'Regional Sales Dashboard',
    category: 'Data & Analytics',
    difficulty: 'Intermediate',
    duration: '1–2 weeks',
    problemStatement:
      'A retail manager wants to know which products drive profit, which regions are slipping, and what seasonal patterns matter before next quarter.',
    objectives: [
      'Clean raw sales data with missing values and duplicates documented',
      'Highlight 3 business insights backed by numbers',
      'Build an interactive dashboard with region and date filters',
    ],
    requiredSkills: ['SQL', 'Excel / Pandas', 'Data Visualization', 'Storytelling'],
    instructions: [
      'Audit dataset quality first and document every cleaning rule.',
      'Compute revenue, profit margin, MoM growth, and top-5 SKUs.',
      'Design one uncluttered dashboard view with clear chart titles.',
      'Write a 1-page memo summarizing 3 actionable recommendations.',
    ],
    deliverables: ['Cleaned dataset or SQL scripts', 'Dashboard link/screenshots', 'Executive insight memo'],
    evaluationCriteria: [
      'Accuracy of calculations and aggregations',
      'Charts directly support the stated takeaway',
      'Honesty about data limitations',
    ],
  },
  {
    id: 'ai-study-chatbot',
    title: 'AI-Powered Study Assistant',
    category: 'AI Application',
    difficulty: 'Intermediate',
    duration: '2 weeks',
    problemStatement:
      'Students paste dense syllabus notes and need concise quizzes, flashcards, and plain-language explanations without risking fabricated answers.',
    objectives: [
      'Route AI calls strictly through a secure backend endpoint',
      'Design structured JSON output for flashcards and quiz items',
      'Include clear disclaimers and error handling for API failures',
    ],
    requiredSkills: ['REST APIs', 'Prompt Engineering', 'TypeScript / Python', 'UX States'],
    instructions: [
      'Keep your LLM API key exclusively on the server side.',
      'Ask the user to paste their own study notes as grounding context.',
      'Parse structured JSON quiz items and score user answers.',
      'Show helpful fallback error messages on rate limits or missing keys.',
    ],
    deliverables: ['GitHub repo without secrets committed', 'Architecture diagram', 'Prompt evaluation notes'],
    evaluationCriteria: [
      'No secrets exposed in client code or Git history',
      'Grounded outputs tied to user-supplied text',
      'Smooth loading and error handling states',
    ],
  },
  {
    id: 'communication-pitch',
    title: '90-Second Project Pitch & Case Study',
    category: 'Communication',
    difficulty: 'Beginner',
    duration: '3 days',
    problemStatement:
      'Even strong builders struggle in interviews when they jump into code details before explaining the problem, user impact, and trade-offs.',
    objectives: [
      'Structure a crisp STAR-format project story',
      'Write a clear README explaining motivation, architecture, and learnings',
      'Practice answering 3 tough follow-up questions',
    ],
    requiredSkills: ['Technical Writing', 'Presentation', 'Reflection'],
    instructions: [
      'Draft a 4-part script: Problem → Constraints → Solution → Outcome.',
      'List 2 trade-offs you made and what you would change next time.',
      'Peer-review your pitch with a classmate and time it to under 90 seconds.',
    ],
    deliverables: ['Written pitch script', 'Updated GitHub README', 'Self-reflection checklist'],
    evaluationCriteria: [
      'Clear non-jargon opening sentence',
      'Concrete personal contribution stated',
      'Honest reflection on lessons learned',
    ],
  },
];

export const APTITUDE_CHALLENGES = [
  {
    id: 'apt-1',
    title: 'Time & Work Ratio',
    prompt: 'A can finish a module in 12 days and B in 18 days. Working together, how many days will they need?',
    options: ['6.5 days', '7.2 days', '8 days', '15 days'],
    correctIndex: 1,
    explanation: 'Combined rate = 1/12 + 1/18 = 5/36 per day, so time = 36/5 = 7.2 days.',
  },
  {
    id: 'apt-2',
    title: 'Percentage Change',
    prompt: 'A dataset latency drops from 400 ms to 300 ms. What is the percentage reduction?',
    options: ['20%', '25%', '30%', '33.3%'],
    correctIndex: 1,
    explanation: '(400 - 300) / 400 × 100 = 25% reduction.',
  },
  {
    id: 'apt-3',
    title: 'Logical Sequencing',
    prompt: 'Find the next number in the sequence: 3, 7, 15, 31, 63, ?',
    options: ['95', '126', '127', '129'],
    correctIndex: 2,
    explanation: 'Each term is previous × 2 + 1. So 63 × 2 + 1 = 127.',
  },
];

export const STARTER_RESOURCES: Array<Omit<LearningResource, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>> = [
  {
    title: 'MDN Web Docs — JavaScript & HTTP Guide',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    resourceType: 'Documentation',
    skill: 'JavaScript',
    description: 'Authoritative reference for modern JavaScript, browser APIs, accessibility, and HTTP.',
    difficulty: 'Beginner',
    cost: 'Free',
    status: 'in_progress',
    notes: 'Bookmark async/await and Fetch API sections for quick lookup.',
    hasGuide: false,
  },
  {
    title: 'Harvard CS50x — Introduction to Computer Science',
    url: 'https://cs50.harvard.edu/x/',
    resourceType: 'Course',
    skill: 'Computer Science',
    description: 'Structured foundational course covering problem solving, C, Python, SQL, and web fundamentals.',
    difficulty: 'Beginner',
    cost: 'Free',
    status: 'planned',
    notes: 'Focus on Weeks 0–5 and SQL week before jumping into frameworks.',
    hasGuide: false,
  },
  {
    title: 'SWAYAM / NPTEL — National Learning Portal',
    url: 'https://swayam.gov.in/',
    resourceType: 'Government Portal',
    skill: 'Core Engineering',
    description: 'Government of India learning portal offering free university-grade engineering and CS courses.',
    difficulty: 'Intermediate',
    cost: 'Free',
    status: 'planned',
    notes: 'Check semester calendar if aiming for optional proctored certificate.',
    hasGuide: false,
  },
  {
    title: 'SQLBolt — Interactive SQL Lessons',
    url: 'https://sqlbolt.com/',
    resourceType: 'Coding Platform',
    skill: 'SQL',
    description: 'Hands-on browser exercises practicing SELECT, JOIN, GROUP BY, and aggregation queries.',
    difficulty: 'Beginner',
    cost: 'Free',
    status: 'completed',
    notes: 'Complete lessons 1–12 in one weekend session.',
    hasGuide: false,
  },
];

// Explicitly labeled demonstration listings — no invented fake company deadlines or unverified URLs
export const DEMO_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'demo-opp-1',
    title: 'Summer Software Engineering Internship (Sample)',
    organization: 'Example Product Studio [Demo Listing]',
    category: 'Internship',
    eligibility: '2nd–4th Year B.Tech / BCA / B.Sc CS students',
    location: 'Hybrid / Remote',
    deadline: 'Check official career portal (demo date)',
    cost: 'Free to apply (Stipend eligible)',
    url: '',
    isDemo: true,
    published: true,
  },
  {
    id: 'demo-opp-2',
    title: 'Campus AI Builder Hackathon (Sample)',
    organization: 'University Innovation Hub [Demo Listing]',
    category: 'Hackathon',
    eligibility: 'Open to college teams of 2–4 students',
    location: 'Online / Campus Edition',
    deadline: 'Sample cycle — verify locally',
    cost: 'Free',
    url: '',
    isDemo: true,
    published: true,
  },
  {
    id: 'demo-opp-3',
    title: 'National Merit Tech Scholarship (Sample)',
    organization: 'Education Trust Template [Demo Listing]',
    category: 'Scholarship',
    eligibility: 'Undergraduate STEM students meeting income/merit criteria',
    location: 'India — National',
    deadline: 'Annual window — verify official portal',
    cost: 'Free',
    url: '',
    isDemo: true,
    published: true,
  },
  {
    id: 'demo-opp-4',
    title: 'NPTEL / SWAYAM Verified Course Track',
    organization: 'Ministry of Education (Official Portal)',
    category: 'Certification',
    eligibility: 'Open to all students and learners',
    location: 'Online',
    deadline: 'Enrollment follows semester schedule',
    cost: 'Free to audit (exam fee optional)',
    url: 'https://swayam.gov.in/',
    isDemo: false,
    published: true,
  },
  {
    id: 'demo-opp-5',
    title: 'Data Analytics Apprenticeship (Sample)',
    organization: 'Regional FinTech Demo [Demo Listing]',
    category: 'Entry-level Job',
    eligibility: 'Final year & recent graduates with SQL + Excel portfolio',
    location: 'Hyderabad / Bengaluru (Sample)',
    deadline: 'Rolling sample listing',
    cost: 'Free',
    url: '',
    isDemo: true,
    published: true,
  },
  {
    id: 'demo-opp-6',
    title: 'Open Source Student Fellowship (Sample)',
    organization: 'Community OSS Collective [Demo Listing]',
    category: 'Fellowship',
    eligibility: 'Students with at least 1 merged pull request',
    location: 'Remote',
    deadline: 'Sample cohort window',
    cost: 'Free',
    url: '',
    isDemo: true,
    published: true,
  },
];
