export interface CareerSkillSpec {
  name: string;
  requiredLevel: number;
  priority: 'Core' | 'Important' | 'Growth';
  recommendedResource: string;
  exercise: string;
  quizQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
  };
}

export interface CareerTrack {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  prerequisites: string[];
  technicalSkills: CareerSkillSpec[];
  softSkills: string[];
  tools: string[];
  learningSequence: string[];
  projects: string[];
  industryExpectations: string[];
  interviewPrep: string[];
  progression: string[];
}

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    tagline: 'Design, build, test, and maintain reliable software systems across backend and client layers.',
    overview:
      'Software developers translate real user problems into clean, maintainable code. Strong fundamentals in data structures, databases, APIs, and debugging matter more than memorizing dozens of frameworks.',
    prerequisites: ['Basic programming logic', 'High-school algebra', 'Comfort using a terminal and editor'],
    technicalSkills: [
      {
        name: 'Programming Fundamentals',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Official Language Documentation + CS50x',
        exercise: 'Build a CLI contact manager supporting add, search, edit, and JSON persistence.',
        quizQuestion: {
          prompt: 'Which data structure gives O(1) average-time lookup by key?',
          options: ['Linked List', 'Hash Map', 'Binary Tree', 'Queue'],
          correctIndex: 1,
        },
      },
      {
        name: 'Data Structures & Algorithms',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'NeetCode Roadmap / Striver A2Z Sheet',
        exercise: 'Solve 10 array and hash-map problems and write time/space complexity notes for each.',
        quizQuestion: {
          prompt: 'What is the time complexity of binary search on a sorted array of n items?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          correctIndex: 1,
        },
      },
      {
        name: 'Git & Version Control',
        requiredLevel: 3,
        priority: 'Core',
        recommendedResource: 'Pro Git Book (Official Docs)',
        exercise: 'Create a feature branch, open a pull request, resolve a merge conflict, and tag a release.',
        quizQuestion: {
          prompt: 'Which command downloads commits from remote without merging them into your branch?',
          options: ['git pull', 'git fetch', 'git push', 'git clone'],
          correctIndex: 1,
        },
      },
      {
        name: 'SQL & Databases',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'PostgreSQL Tutorial & SQLBolt',
        exercise: 'Design a normalized 3-table schema for student courses and enrollments and write JOIN queries.',
        quizQuestion: {
          prompt: 'Which SQL clause filters grouped aggregate results?',
          options: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'],
          correctIndex: 2,
        },
      },
      {
        name: 'REST APIs & System Basics',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'MDN HTTP & REST Guides',
        exercise: 'Build a CRUD API with proper status codes (200, 201, 400, 404) and input validation.',
        quizQuestion: {
          prompt: 'Which HTTP status code indicates a resource was successfully created?',
          options: ['200 OK', '201 Created', '204 No Content', '409 Conflict'],
          correctIndex: 1,
        },
      },
      {
        name: 'Testing & Debugging',
        requiredLevel: 3,
        priority: 'Growth',
        recommendedResource: 'Vitest / Jest Documentation',
        exercise: 'Write 6 unit tests covering edge cases for a date parser or cart calculator.',
        quizQuestion: {
          prompt: 'What is the primary goal of a unit test?',
          options: ['Style CSS layouts', 'Verify a small isolated piece of logic', 'Deploy servers', 'Benchmark DNS'],
          correctIndex: 1,
        },
      },
    ],
    softSkills: ['Structured problem breakdown', 'Clear written PR descriptions', 'Debugging under calm focus', 'Receptive code reviews'],
    tools: ['VS Code', 'Git & GitHub', 'PostgreSQL', 'Postman / Thunder Client', 'Docker (basics)'],
    learningSequence: [
      'Master one primary language (Python, Java, or TypeScript)',
      'Build fluency with Git, command line, and debugging',
      'Practice core Data Structures & Algorithms daily',
      'Learn relational databases and REST API construction',
      'Ship 2 full-stack projects with automated tests',
    ],
    projects: ['Student Management System', 'Expense Tracker with REST API', 'Issue Tracker with Role Access'],
    industryExpectations: ['Clean readable code', 'Able to explain design trade-offs', 'Consistent Git commit hygiene', 'Comfortable reading documentation'],
    interviewPrep: ['Core DSA patterns (two pointers, sliding window, BFS/DFS)', 'Explain one shipped project end-to-end', 'SQL joins & indexing basics', 'Behavioral STAR stories'],
    progression: ['Software Engineering Intern', 'Junior Software Developer', 'Software Engineer', 'Senior Engineer / Tech Lead'],
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    tagline: 'Build applied machine learning and LLM-powered products that solve measurable problems.',
    overview:
      'AI engineers bridge core machine learning intuition with software engineering discipline—building reliable pipelines for evaluation, retrieval, model inference, and production monitoring.',
    prerequisites: ['Basic Python syntax', 'Linear algebra & probability exposure', 'Curiosity about data & evaluation'],
    technicalSkills: [
      {
        name: 'Python',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Official Python Docs & Automate the Boring Stuff',
        exercise: 'Write a clean data loader script using type hints, pathlib, and CSV validation.',
        quizQuestion: {
          prompt: 'Which built-in Python construct handles closing files automatically even on errors?',
          options: ['for loop', 'with context manager', 'lambda', 'assert'],
          correctIndex: 1,
        },
      },
      {
        name: 'Mathematics',
        requiredLevel: 3,
        priority: 'Core',
        recommendedResource: '3Blue1Brown Essence of Linear Algebra',
        exercise: 'Implement dot product, cosine similarity, and matrix multiplication without NumPy first.',
        quizQuestion: {
          prompt: 'Cosine similarity measures the angle between two what?',
          options: ['Matrices', 'Vectors', 'Integers', 'Strings'],
          correctIndex: 1,
        },
      },
      {
        name: 'Statistics',
        requiredLevel: 3,
        priority: 'Core',
        recommendedResource: 'StatQuest with Josh Starmer',
        exercise: 'Compute mean, variance, precision, recall, and F1 score on a small confusion matrix.',
        quizQuestion: {
          prompt: 'Which metric penalizes false positives heavily?',
          options: ['Recall', 'Precision', 'Accuracy', 'R-squared'],
          correctIndex: 1,
        },
      },
      {
        name: 'Machine Learning',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'scikit-learn User Guide & Hands-On ML',
        exercise: 'Train and compare logistic regression vs random forest using stratified cross-validation.',
        quizQuestion: {
          prompt: 'Why should you always split data into train and test sets before scaling?',
          options: ['Saves disk space', 'Prevents data leakage', 'Makes training slower', 'Removes null values'],
          correctIndex: 1,
        },
      },
      {
        name: 'Deep Learning',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'PyTorch Tutorials & Fast.ai',
        exercise: 'Train a simple image or text classifier in PyTorch and plot train vs validation loss.',
        quizQuestion: {
          prompt: 'What symptom strongly signals overfitting during training?',
          options: ['Both losses drop together', 'Train loss drops while validation loss rises', 'Validation accuracy hits 100% on epoch 1', 'Zero gradients'],
          correctIndex: 1,
        },
      },
      {
        name: 'Data Structures & Problem Solving',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'NeetCode Core Patterns',
        exercise: 'Build a lightweight inverted index in Python to retrieve top-k matching notes.',
        quizQuestion: {
          prompt: 'Why is a min-heap useful for finding the top-k highest scores?',
          options: ['Avoids sorting the entire dataset', 'Uses O(n^2) memory', 'Only works on strings', 'Compresses images'],
          correctIndex: 0,
        },
      },
    ],
    softSkills: ['Hypothesis-driven experimentation', 'Clear communication of model limits', 'Critical evaluation of outputs', 'Responsible AI awareness'],
    tools: ['Python', 'NumPy & Pandas', 'scikit-learn', 'PyTorch', 'Jupyter / Colab', 'Git'],
    learningSequence: [
      'Solidify Python, NumPy, and clean scripting habits',
      'Build visual intuition for linear algebra and statistics',
      'Train classic ML models with strict evaluation metrics',
      'Learn neural network fundamentals and LLM prompting/RAG patterns',
      'Deploy an evaluated AI project with transparent limitations',
    ],
    projects: ['AI-powered Study Chatbot with Grounded Notes', 'Student Performance Risk Predictor', 'Resume Skill Matcher'],
    industryExpectations: ['Strong evaluation rigor (baselines before complex models)', 'Clean reproducible notebooks & APIs', 'Understanding hallucinations and latency costs'],
    interviewPrep: ['Bias-variance tradeoff', 'Precision vs recall scenarios', 'How embeddings & vector search work', 'Walk through an end-to-end ML pipeline'],
    progression: ['ML/AI Intern', 'Junior AI Engineer', 'Applied AI Engineer', 'Senior ML Architect'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    tagline: 'Turn raw business and campus datasets into clear dashboards and actionable decisions.',
    overview:
      'Data analysts clean messy spreadsheets and databases, investigate trends, test hypotheses, and communicate recommendations that non-technical stakeholders immediately understand.',
    prerequisites: ['Basic spreadsheet familiarity', 'Comfort with percentages & ratios', 'Curiosity to ask "why?"'],
    technicalSkills: [
      {
        name: 'SQL Querying',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'SQLBolt & Mode SQL Tutorial',
        exercise: 'Analyze monthly retention and top-performing categories using CTEs and window functions.',
        quizQuestion: {
          prompt: 'Which window function assigns ranks without skipping numbers after ties?',
          options: ['ROW_NUMBER()', 'RANK()', 'DENSE_RANK()', 'NTILE()'],
          correctIndex: 2,
        },
      },
      {
        name: 'Excel & Spreadsheets',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Microsoft Excel Training & Pivot Table Labs',
        exercise: 'Clean a messy sales export with XLOOKUP, conditional formatting, and PivotTables.',
        quizQuestion: {
          prompt: 'Why is XLOOKUP generally preferred over VLOOKUP?',
          options: ['It works only with numbers', 'It can look left and defaults to exact match', 'It removes duplicates automatically', 'It creates charts'],
          correctIndex: 1,
        },
      },
      {
        name: 'Data Visualization',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Storytelling with Data (concepts) & Power BI Docs',
        exercise: 'Build a 1-page executive dashboard highlighting 3 KPIs and 2 trend charts with clear titles.',
        quizQuestion: {
          prompt: 'Which chart best shows a continuous trend over 12 months?',
          options: ['Pie chart', 'Line chart', 'Stacked radar chart', 'Scatter plot'],
          correctIndex: 1,
        },
      },
      {
        name: 'Python / Pandas',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'Pandas Getting Started Guide',
        exercise: 'Load a CSV, handle missing values, compute group summaries, and export a clean report.',
        quizQuestion: {
          prompt: 'Which Pandas method displays column types and non-null counts?',
          options: ['df.head()', 'df.info()', 'df.plot()', 'df.merge()'],
          correctIndex: 1,
        },
      },
      {
        name: 'Statistics Basics',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'Khan Academy Statistics',
        exercise: 'Compare mean vs median revenue for skewed data and explain which summarizes better.',
        quizQuestion: {
          prompt: 'Which measure of center is less distorted by extreme outliers?',
          options: ['Mean', 'Median', 'Range', 'Variance'],
          correctIndex: 1,
        },
      },
    ],
    softSkills: ['Data storytelling', 'Stakeholder questioning', 'Attention to data quality', 'Executive brevity'],
    tools: ['SQL', 'Excel / Google Sheets', 'Power BI / Tableau', 'Python (Pandas)', 'Jupyter'],
    learningSequence: ['Master spreadsheet modeling & cleaning', 'Learn SQL joins, CTEs, and window functions', 'Build dashboard design principles', 'Add Python/Pandas for automation', 'Publish 3 case-study dashboards'],
    projects: ['Sales Dashboard with Regional Drilldown', 'College Placement Trend Study', 'Expense Leakage Analyzer'],
    industryExpectations: ['Verify numbers before sharing', 'Translate metrics into concrete business recommendations', 'Document assumptions clearly'],
    interviewPrep: ['Live SQL problem solving', 'Diagnose a sudden drop in a KPI', 'Present a dashboard insight in 60 seconds'],
    progression: ['Data Analyst Intern', 'Junior Data Analyst', 'Senior Analyst', 'Analytics Manager'],
  },
  {
    id: 'web-developer',
    title: 'Web Developer',
    tagline: 'Craft fast, accessible, responsive web applications used by real people every day.',
    overview:
      'Web developers combine interface precision with solid engineering—handling semantic HTML, modern CSS, TypeScript state management, APIs, authentication, and web performance.',
    prerequisites: ['Basic computer literacy', 'Interest in both visual polish and logic'],
    technicalSkills: [
      {
        name: 'HTML & Accessibility',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'MDN HTML & ARIA Guides',
        exercise: 'Build a keyboard-accessible signup form with proper labels, focus states, and validation.',
        quizQuestion: {
          prompt: 'Which element should be used for an action that submits a form without navigating?',
          options: ['<div onClick>', '<span>', '<button type="submit">', '<p>'],
          correctIndex: 2,
        },
      },
      {
        name: 'CSS & Responsive Layouts',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'MDN CSS Grid & Flexbox + Tailwind Docs',
        exercise: 'Recreate a responsive 2-column dashboard layout that adapts cleanly down to 360px.',
        quizQuestion: {
          prompt: 'Which CSS layout system excels at two-dimensional row-and-column grids?',
          options: ['CSS Grid', 'Float', 'Inline-block', 'Position sticky'],
          correctIndex: 0,
        },
      },
      {
        name: 'JavaScript & TypeScript',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'javascript.info & TypeScript Handbook',
        exercise: 'Build an async search component with debouncing, error handling, and strict types.',
        quizQuestion: {
          prompt: 'What does async/await simplify in JavaScript?',
          options: ['CSS animations', 'Handling Promises cleanly', 'SQL indexing', 'Image compression'],
          correctIndex: 1,
        },
      },
      {
        name: 'React & State Management',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'react.dev Official Learn Guide',
        exercise: 'Create a filterable task workspace with URL-safe links, local persistence, and optimistic updates.',
        quizQuestion: {
          prompt: 'Why should React list items receive a stable unique key prop?',
          options: ['Adds drop shadows', 'Helps React reconcile updates accurately', 'Changes font weight', 'Encrypts state'],
          correctIndex: 1,
        },
      },
      {
        name: 'Backend APIs & Auth',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'Express / Firebase Auth Official Docs',
        exercise: 'Connect a React frontend to a validated REST endpoint with error and loading states.',
        quizQuestion: {
          prompt: 'Where should private API secrets always be stored?',
          options: ['Frontend localStorage', 'React component props', 'Server environment variables', 'Git README'],
          correctIndex: 2,
        },
      },
    ],
    softSkills: ['Empathy for end users', 'Visual attention to spacing & contrast', 'Fast iteration from feedback'],
    tools: ['VS Code', 'Chrome DevTools', 'React & TypeScript', 'Tailwind CSS', 'Vite', 'Git'],
    learningSequence: ['Semantic HTML and responsive CSS layouts', 'Modern JavaScript and async patterns', 'TypeScript and React component architecture', 'APIs, forms, auth, and deployment', 'Build 3 polished portfolio apps'],
    projects: ['Personal Portfolio Website', 'Expense Tracker SPA', 'Event Registration Platform'],
    industryExpectations: ['Mobile responsiveness', 'Accessible contrast and keyboard navigation', 'Clean error and loading states'],
    interviewPrep: ['DOM/event loop basics', 'React hooks & state pitfalls', 'Debug a broken CSS layout live', 'Web security basics (XSS, CSRF)'],
    progression: ['Frontend Intern', 'Web Developer', 'Full-Stack Engineer', 'Staff Frontend Architect'],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    tagline: 'Combine statistics, experimentation, and machine learning to discover deep patterns.',
    overview:
      'Data scientists design experiments (A/B tests), build predictive models, interpret uncertainty, and partner with product and research teams to steer high-stakes decisions.',
    prerequisites: ['Strong curiosity in math and statistics', 'Basic Python programming'],
    technicalSkills: [
      {
        name: 'Python & Scientific Stack',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Python Data Science Handbook',
        exercise: 'Perform exploratory data analysis and plot distributions on an open dataset.',
        quizQuestion: {
          prompt: 'Why is vectorization in NumPy much faster than Python for-loops?',
          options: ['Uses compiled C array operations', 'Skips calculations', 'Uses less disk space', 'Avoids floats'],
          correctIndex: 0,
        },
      },
      {
        name: 'Probability & Statistics',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'StatQuest & OpenIntro Statistics',
        exercise: 'Simulate an A/B test in Python and interpret p-value and confidence intervals.',
        quizQuestion: {
          prompt: 'What does a 95% confidence interval primarily communicate?',
          options: ['Precision/uncertainty around an estimate', '100% guarantee of outcome', 'Database speed', 'Model size'],
          correctIndex: 0,
        },
      },
      {
        name: 'Machine Learning Modeling',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'ISLR / scikit-learn Guide',
        exercise: 'Build a regression model with feature engineering and residual diagnostics.',
        quizQuestion: {
          prompt: 'What does cross-validation help evaluate?',
          options: ['CSS styling', 'Generalization across unseen splits', 'Network latency', 'Git history'],
          correctIndex: 1,
        },
      },
      {
        name: 'SQL & Feature Extraction',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'Mode SQL Analytics Guide',
        exercise: 'Write SQL queries to build a customer-level feature table for modeling.',
        quizQuestion: {
          prompt: 'Which join retains all rows from the left table even without matches?',
          options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'NATURAL JOIN'],
          correctIndex: 1,
        },
      },
    ],
    softSkills: ['Skepticism toward spurious correlations', 'Clear executive synthesis', 'Experimental rigor'],
    tools: ['Python', 'SQL', 'Jupyter', 'scikit-learn', 'Matplotlib / Seaborn', 'Git'],
    learningSequence: ['Probability & exploratory analysis', 'SQL data extraction', 'Supervised & unsupervised ML', 'Experimentation & A/B testing', 'Publish documented research notebooks'],
    projects: ['Churn Prediction Case Study', 'A/B Test Simulation Framework', 'Forecasting Campus Demand'],
    industryExpectations: ['Reproducible analysis', 'Honest error analysis', 'Business-first framing before algorithms'],
    interviewPrep: ['Experiment design questions', 'Explain overfitting to a non-engineer', 'SQL aggregation tasks'],
    progression: ['Data Science Intern', 'Junior Data Scientist', 'Senior Data Scientist', 'Lead Data Scientist'],
  },
  {
    id: 'cybersecurity-specialist',
    title: 'Cybersecurity Specialist',
    tagline: 'Protect systems, networks, and user trust through proactive defense and ethical testing.',
    overview:
      'Cybersecurity specialists understand how networks, operating systems, and web apps behave under failure—detecting vulnerabilities, hardening infrastructure, and responding to incidents.',
    prerequisites: ['Interest in how computers and networks communicate', 'Ethical mindset and patience for investigation'],
    technicalSkills: [
      {
        name: 'Networking Fundamentals',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Professor Messer Network+ / Cisco Skills for All',
        exercise: 'Trace HTTP, DNS, and TCP handshake behavior using harmless local diagnostics.',
        quizQuestion: {
          prompt: 'Which port is standard for HTTPS encrypted web traffic?',
          options: ['22', '80', '443', '3306'],
          correctIndex: 2,
        },
      },
      {
        name: 'Linux & CLI Security',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'OverTheWire Bandit / Linux Journey',
        exercise: 'Practice file permissions, SSH key auth, and log inspection inside a local sandbox.',
        quizQuestion: {
          prompt: 'What does permission 600 on a file mean in Linux?',
          options: ['World readable', 'Owner read/write only', 'Executable by all', 'Deleted file'],
          correctIndex: 1,
        },
      },
      {
        name: 'Web App Security (OWASP)',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'OWASP Top 10 & PortSwigger Web Security Academy',
        exercise: 'Document mitigations for XSS, SQL injection, and broken access control in a sample app.',
        quizQuestion: {
          prompt: 'What is the most effective primary defense against SQL injection?',
          options: ['Hiding the URL bar', 'Parameterized queries', 'Base64 encoding', 'Longer variable names'],
          correctIndex: 1,
        },
      },
      {
        name: 'Python / Bash Scripting',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'Automate the Boring Stuff',
        exercise: 'Write a log parser that counts repeated failed authentication attempts.',
        quizQuestion: {
          prompt: 'Why should security teams never hardcode secrets in source repos?',
          options: ['Slows compilation', 'Leaks credentials in version history', 'Breaks CSS', 'Increases RAM'],
          correctIndex: 1,
        },
      },
    ],
    softSkills: ['Calm incident triage', 'Clear risk documentation', 'Strict ethical boundaries'],
    tools: ['Linux', 'Wireshark', 'Nmap (authorized labs only)', 'Burp Suite Community', 'Git'],
    learningSequence: ['Networking & OSI model', 'Linux administration & permissions', 'Web security & OWASP Top 10', 'Log analysis & threat modeling', 'Build home-lab security writeups'],
    projects: ['Secure Auth Checklist & Demo App', 'SSH Log Anomaly Reporter', 'Threat Model for a Student Portal'],
    industryExpectations: ['Strong ethics & authorization discipline', 'Clear written remediation advice', 'Foundational IT knowledge'],
    interviewPrep: ['Walk through what happens when you type a URL', 'Explain SQLi vs XSS mitigation', 'Incident response lifecycle'],
    progression: ['SOC Analyst Intern', 'Security Analyst', 'Application Security Engineer', 'Security Architect'],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    tagline: 'Design clear, accessible, human-centered digital products backed by research.',
    overview:
      'UI/UX designers simplify complex workflows through user research, information architecture, wireframing, prototyping, typography, and usability testing.',
    prerequisites: ['Curiosity about human behavior', 'Eye for visual clarity and hierarchy'],
    technicalSkills: [
      {
        name: 'User Research & Flows',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'NN/g Free UX Articles',
        exercise: 'Interview 3 peers about a campus workflow and map their friction points into a user flow.',
        quizQuestion: {
          prompt: 'What is the main purpose of a usability test?',
          options: ['Prove designers are right', 'Observe where real users struggle', 'Pick brand colors', 'Write backend SQL'],
          correctIndex: 1,
        },
      },
      {
        name: 'Wireframing & Prototyping',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Figma Official Learn Tutorials',
        exercise: 'Create low-fidelity wireframes and a clickable mobile flow with empty and error states.',
        quizQuestion: {
          prompt: 'Why start with low-fidelity wireframes before visual polish?',
          options: ['Saves ink', 'Tests structure quickly without getting distracted by color', 'Increases file size', 'Bypasses user testing'],
          correctIndex: 1,
        },
      },
      {
        name: 'Visual Hierarchy & Typography',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Refactoring UI Principles',
        exercise: 'Design a clean pricing or dashboard screen using a 2-font scale and strict 8px spacing grid.',
        quizQuestion: {
          prompt: 'What contrast ratio is recommended for normal body text (WCAG AA)?',
          options: ['1.5:1', '2.5:1', '4.5:1', '10:1 minimum'],
          correctIndex: 2,
        },
      },
      {
        name: 'Design Systems & Handoff',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'Figma Variables & Auto Layout Docs',
        exercise: 'Build reusable Button, Input, and Card components with focus, hover, and disabled states.',
        quizQuestion: {
          prompt: 'What makes a design system easier for engineers to implement?',
          options: ['Unique colors per screen', 'Consistent naming tokens and component states', 'Random spacing values', 'Unlabeled layers'],
          correctIndex: 1,
        },
      },
    ],
    softSkills: ['Active listening', 'Defending decisions with user evidence', 'Tight collaboration with developers'],
    tools: ['Figma', 'FigJam', 'Maze / Google Forms', 'Notion', 'Chrome DevTools'],
    learningSequence: ['UX research & task flows', 'Information architecture & wireframes', 'Typography, color contrast & layout systems', 'Interactive prototyping & usability testing', 'Write 2 end-to-end case studies'],
    projects: ['Campus Bus Tracker Redesign', 'Expense Split Mobile Prototype', 'Accessibility Audit Case Study'],
    industryExpectations: ['Show thinking process, not just polished dribbble shots', 'Design edge/empty/error states', 'Understand basic HTML/CSS constraints'],
    interviewPrep: ['Walk through a case study problem-to-outcome', 'Critique an existing app screen live', 'How you measure UX success'],
    progression: ['Product Design Intern', 'Junior UI/UX Designer', 'Product Designer', 'Staff Designer'],
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    tagline: 'Deploy, automate, scale, and observe reliable modern cloud infrastructure.',
    overview:
      'Cloud engineers keep software running smoothly in production using Linux, containers, networking, Infrastructure as Code, CI/CD pipelines, and cost/security monitoring.',
    prerequisites: ['Basic Linux command line', 'Understanding of how web apps connect to databases'],
    technicalSkills: [
      {
        name: 'Linux & Networking',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Linux Journey & Cloud Networking Basics',
        exercise: 'Configure a reverse proxy locally and inspect listening ports and service logs.',
        quizQuestion: {
          prompt: 'What does DNS primarily translate?',
          options: ['SQL into JSON', 'Domain names into IP addresses', 'CSS into HTML', 'Git tags into commits'],
          correctIndex: 1,
        },
      },
      {
        name: 'Containers & Docker',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Docker Official Get Started Guide',
        exercise: 'Write a multi-stage Dockerfile for a Node.js or Python app and run it cleanly.',
        quizQuestion: {
          prompt: 'Why use a multi-stage Docker build?',
          options: ['Creates smaller, safer production images', 'Adds debug secrets', 'Disables caching', 'Removes ports'],
          correctIndex: 0,
        },
      },
      {
        name: 'Cloud Fundamentals (IAM, Compute, Storage)',
        requiredLevel: 4,
        priority: 'Core',
        recommendedResource: 'Google Cloud Skills Boost / AWS Cloud Quest',
        exercise: 'Deploy a containerized app with least-privilege IAM roles and environment secrets.',
        quizQuestion: {
          prompt: 'What does the Principle of Least Privilege state?',
          options: ['Give everyone admin access', 'Grant only the minimum permissions required', 'Share passwords in chat', 'Disable logging'],
          correctIndex: 1,
        },
      },
      {
        name: 'CI/CD & Automation',
        requiredLevel: 3,
        priority: 'Important',
        recommendedResource: 'GitHub Actions Official Docs',
        exercise: 'Create a pipeline that runs lint, tests, and build automatically on every pull request.',
        quizQuestion: {
          prompt: 'What is the main benefit of Continuous Integration (CI)?',
          options: ['Replaces engineers', 'Catches integration errors early on every change', 'Eliminates documentation', 'Removes version control'],
          correctIndex: 1,
        },
      },
    ],
    softSkills: ['Reliability mindset', 'Clear incident runbooks', 'Cost awareness'],
    tools: ['Linux', 'Docker', 'GitHub Actions', 'Terraform', 'Google Cloud / AWS'],
    learningSequence: ['Linux & networking essentials', 'Containerization with Docker', 'Core cloud compute, IAM, and storage', 'CI/CD automation', 'Infrastructure as Code & observability'],
    projects: ['Containerized Full-Stack Deployment', 'Automated CI/CD Testing Pipeline', 'Static Site + CDN Cost Blueprint'],
    industryExpectations: ['Automate repeatable tasks', 'Never commit cloud keys', 'Monitor uptime, latency, and spend'],
    interviewPrep: ['Walk through deploying a web app securely', 'Explain containers vs virtual machines', 'How to debug a 502 error'],
    progression: ['Cloud Support Intern', 'Junior Cloud Engineer', 'DevOps / SRE', 'Cloud Architect'],
  },
];

export const DEFAULT_CAREER_ID = 'software-developer';

export function getCareerByTitleOrId(value: string): CareerTrack {
  const lower = value.toLowerCase();
  return (
    CAREER_TRACKS.find(
      (c) => c.id === lower || c.title.toLowerCase() === lower,
    ) || CAREER_TRACKS[0]
  );
}
