// portfolio.js — single source of truth for all personal content.
// Ported from the original ppw portfolio/content.jsx and updated from cv.pdf.
// Update this file (and only this file) when content changes.

export const PORTFOLIO = {
  name: "Malshan Shalinda",
  role: "Backend Software Engineer",
  // Sub-role used on hero / nav meta. Matches CV title.
  trainee: "Trainee Software Developer",
  location: "Colombo, Sri Lanka",
  email: "malshanshalinda114@gmail.com",
  phone: "+94 75 335 0970",
  github: "https://github.com/MalshanD",
  linkedin: "#", // TODO: paste LinkedIn URL when ready
  // CV PDF source. Currently points to the SharePoint share link; the local
  // mirror at /assets/cv.pdf is still bundled and is recommended as the
  // primary source since SharePoint share tokens can expire / be revoked.
  // To switch back: cvPdf: "/assets/cv.pdf"
  cvPdf:
    "https://mysliit-my.sharepoint.com/:b:/g/personal/it22317308_my_sliit_lk/IQDFvanxlGEvR4hyPNkoMldhAe0nnaiZEXFplbd1wStkrIQ?e=FSktiV",
  degree: "BSc (Hons) in Information Technology",
  spec: "Specialising in Information Technology",
  year: "Year 4",
  uni: "Sri Lanka Institute of Information Technology (SLIIT)",
  bio: `Passionate and driven Backend Software Engineer with strong hands-on experience building scalable backend systems in Java and Spring Boot. Adept in REST API development, database design, and performance tuning. Skilled in leveraging modern technologies including Docker and Redis. Recently completed a Trainee Software Engineer position at Zerocode Software, contributing to enterprise-grade development.`,
  bio2: `Currently in my final year at SLIIT, I'm sharpening my craft with microservice patterns, JWT/Spring Security, JUnit 5 + Mockito testing, and AWS — while completing a final-year research project (MANO) at the intersection of machine learning and software engineering. I value clean code, honest documentation, and shipping things end-to-end — from the first migration to the last deployment.`,
  values: [
    "Backend rigour",
    "End-to-end ownership",
    "Honest documentation",
    "Calm systems",
  ],
};

// Real work-experience entries — sourced from cv.pdf.
export const EXPERIENCE = [
  {
    when: "Jan 2025 — July 2025",
    role: "Trainee Software Engineer",
    org: "Zerocode Software (Pvt) Ltd",
    stack: "Java · Spring Boot · Spring Security · Docker · JUnit 5",
    bullets: [
      "Developed scalable backend features using Java and Spring Boot.",
      "Built RESTful APIs with input validation and centralised exception handling.",
      "Secured endpoints with JWT authentication via Spring Security and implemented role-based access control.",
      "Used Docker for containerisation and Git for version control.",
      "Wrote unit and integration tests with JUnit 5 and Mockito to ensure code quality.",
    ],
  },
];

export const REFLECTIONS = [
  {
    n: "01",
    activity: "Workshop · CV & Personal Branding",
    title: "Re-writing my CV in the language of impact",
    desc: "In Week 3 I attended a structured CV-building workshop where each section was critiqued live. I rewrote my work experience using action verbs and quantified outcomes for the first time.",
    feel: "Surprised at how soft my original wording was — and how much sharper a single edit pass made it sound.",
    learn:
      "Recruiters skim. Strong verbs and concrete metrics survive a six-second scan; adjectives don't.",
    apply:
      "I now draft every bullet with the formula 'verb + scope + outcome', and re-read each line aloud before committing it.",
  },
  {
    n: "02",
    activity: "Group Presentation · Software Ethics",
    title: "Talking to a room and not the slides",
    desc: "I co-led a 12-minute group presentation on ethical AI deployment. I owned the architecture portion and the closing argument.",
    feel: "Nervous about the closing — but rehearsing the transitions out loud (not just the content) calmed the delivery.",
    learn:
      "Transitions are where presentations break. The hand-off sentences carry more weight than the bullet points.",
    apply:
      "I now build a 'transitions deck' before any talk — one slide per hand-off — and rehearse those first.",
  },
  {
    n: "03",
    activity: "Mock Interview · Technical Round",
    title: "Thinking out loud as a habit",
    desc: "During the mock technical interview I solved a system-design prompt about a URL shortener. The interviewer asked me to verbalise every assumption.",
    feel: "Initially uncomfortable — I default to silent thinking. By minute 8 it felt natural and the conversation got better.",
    learn:
      "Interviewers grade your reasoning, not just your answer. Silence reads as uncertainty even when it's just focus.",
    apply:
      "I practise narrated coding for 20 minutes a week — solving a problem while screen-recording myself thinking aloud.",
  },
  {
    n: "04",
    activity: "LinkedIn Optimisation Session",
    title: "A profile that does the work for me",
    desc: "In the LinkedIn optimisation session I rebuilt my headline, About section, and featured projects, then asked two peers to review.",
    feel: "A bit exposed — the headline used to be 'Undergraduate' which felt safe. Replacing it with a real positioning was awkward but right.",
    learn:
      "A headline is not a job title — it is a positioning statement. Specificity (Java · Spring Boot · Microservices) opens search visibility.",
    apply:
      "I review my LinkedIn quarterly and treat it as a living artefact, not a one-time setup.",
  },
  {
    n: "05",
    activity: "Career-Goal Setting Workshop",
    title: "Trading wishes for SMART goals",
    desc: "We translated career hopes into SMART goals on a shared template. I converted 'get better at backend' into a concrete 90-day plan.",
    feel: "Slightly humbled — most of my old goals were unmeasurable. The exercise quietly forced honesty.",
    learn:
      "A goal without a date is a daydream. A date without a metric is a deadline you can fail invisibly.",
    apply:
      "My CDP now lists three SMART goals with calendar deadlines, and I review them on the 1st of each month.",
  },
  {
    n: "06",
    activity: "Portfolio Build & Peer Review",
    title: "Designing the artefact, not just filling slots",
    desc: "For the final PPW deliverable I designed and built this portfolio end-to-end, then submitted it for two rounds of peer review.",
    feel: "Protective at first — design feedback feels personal. The second round was easier; I'd separated identity from artefact.",
    learn:
      "A portfolio is a product. It has users (markers, recruiters), goals (clarity, evidence), and tradeoffs (depth vs. scan-ability).",
    apply:
      "I'll keep this portfolio versioned in Git and treat each submission cycle as a release with a changelog.",
  },
];

export const PROJECTS = [
  {
    n: "01",
    year: "2025",
    name: "MANO",
    role: "Lead / Research",
    stack: "Python · ML · Research",
    blurb:
      "Final-year research project investigating an applied ML approach. The system pairs a research codebase with a public-facing site that explains the methodology to non-academic readers.",
    repo: "https://github.com/MalshanD/mano-research-project.git",
    site: "https://mano-website.vercel.app/",
    tags: ["Final-year research", "Machine Learning", "Full-stack delivery"],
  },
  {
    n: "02",
    year: "2025",
    name: "Online Learning Platform",
    role: "Backend / Architecture",
    stack: "Spring Boot · Microservices · Docker",
    blurb:
      "A microservices-based online learning platform with independently deployable services for auth, courses, and content delivery. Each service owns its database and communicates via REST.",
    repo: "https://github.com/MalshanD/online-learning-platform-microservice-.git",
    tags: ["Spring Boot", "Microservices", "Docker", "REST"],
  },
  {
    n: "03",
    year: "2026",
    name: "Project Three",
    role: "Coming soon",
    stack: "Java · Spring Boot · Redis",
    blurb:
      "Reserved slot — this card will be populated with the next published project. The portfolio is versioned, so adding a new entry is a single commit.",
    repo: "#",
    tags: ["Placeholder"],
    placeholder: true,
  },
  {
    n: "04",
    year: "2026",
    name: "Project Four",
    role: "Coming soon",
    stack: "React · TypeScript",
    blurb: "Reserved slot for an upcoming front-end engineering project.",
    repo: "#",
    tags: ["Placeholder"],
    placeholder: true,
  },
];

export const CERTS = [
  {
    cat: "Technical",
    title: "Replace with technical certificate",
    issuer: "Coursera / AWS / Oracle",
    year: "YYYY",
    placeholder: true,
  },
  {
    cat: "Technical",
    title: "Replace with technical certificate",
    issuer: "Microsoft / Google / Udemy",
    year: "YYYY",
    placeholder: true,
  },
  {
    cat: "Technical",
    title: "Replace with technical certificate",
    issuer: "LinkedIn Learning / edX",
    year: "YYYY",
    placeholder: true,
  },
  {
    cat: "Soft Skills",
    title: "Replace with soft-skill certificate",
    issuer: "Communication / Leadership",
    year: "YYYY",
    placeholder: true,
  },
  {
    cat: "PPW Activity",
    title: "Replace with PPW activity evidence",
    issuer: "SLIIT — PPW Module",
    year: "2025",
    placeholder: true,
  },
  {
    cat: "Hackathon",
    title: "Replace with competition certificate",
    issuer: "University / Industry event",
    year: "YYYY",
    placeholder: true,
  },
];

export const CDP = [
  {
    when: "NOW — 6 months",
    label: "Short term",
    span: "Q4 2025 → Q2 2026",
    title: "Graduate with a deployable backend portfolio",
    body: "Finalise MANO, polish microservices project, ship two production-grade Spring Boot services with full CI and observability.",
    smart: [
      ["S", "Specific", "Complete the MANO research, deploy the OLP microservices to a managed cluster, and pass viva."],
      ["M", "Measurable", "≥ 95% feature checklist, three deployed services with green CI, viva grade ≥ B+."],
      ["A", "Achievable", "Carved time blocks already booked weekly; supervisor reviews scheduled monthly."],
      ["R", "Relevant", "Directly satisfies degree requirements and produces hireable artefacts."],
      ["T", "Time-bound", "Submission deadline 15 June 2026; portfolio frozen by 1 July 2026."],
    ],
  },
  {
    when: "6 months — 2 years",
    label: "Medium term",
    span: "2026 → 2028",
    title: "Land a backend role and ship at scale",
    body: "Join an engineering team building distributed Java/Spring systems. Earn one cloud certification and contribute to a system handling real production traffic.",
    smart: [
      ["S", "Specific", "Secure a backend role at a product company; complete AWS Solutions Architect Associate."],
      ["M", "Measurable", "Signed offer + AWS-SAA certification on file; first PR merged within 30 days."],
      ["A", "Achievable", "Portfolio + GitHub history + referrals support competitive applications."],
      ["R", "Relevant", "Reinforces backend specialisation and adds cloud depth — both stated targets."],
      ["T", "Time-bound", "Offer signed by Q4 2026; AWS-SAA passed by Q2 2027."],
    ],
  },
  {
    when: "5 — 10 years",
    label: "Long term",
    span: "2030 → 2035",
    title: "Senior engineer / Tech lead — distributed systems",
    body: "Grow into a senior engineer leading the design of resilient distributed systems. Mentor juniors, contribute to open source, optionally complete a Master's.",
    smart: [
      ["S", "Specific", "Senior/Staff title with ownership of a critical system + active OSS contributions."],
      ["M", "Measurable", "System ownership documented in design docs; ≥ 3 merged OSS contributions per year."],
      ["A", "Achievable", "Built on the foundation of mid-career delivery + steady writing/teaching habits."],
      ["R", "Relevant", "Long-term ambition is technical leadership in backend / distributed systems."],
      ["T", "Time-bound", "Senior title by 2030; OSS cadence sustained from 2027 onward."],
    ],
  },
];

// Skills mirror the real CV. Grouped categories are exposed via SKILL_GROUPS
// for the CV section; the flat SKILLS list is kept for the skill-cloud where
// grouping isn't useful.
export const SKILL_GROUPS = [
  { label: "Languages & Frameworks", items: ["Java", "Spring Boot", "Spring Security"] },
  { label: "Databases", items: ["MySQL", "PostgreSQL", "Flyway (migrations)"] },
  { label: "Testing", items: ["JUnit 5", "Mockito", "Unit & Integration testing"] },
  { label: "API & Docs", items: ["REST APIs", "Swagger / OpenAPI"] },
  { label: "DevOps & Cloud", items: ["Docker", "AWS", "Shell scripting", "Git / GitHub"] },
  { label: "Auth & Security", items: ["JWT", "Role-based access control"] },
];

export const SKILLS = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "REST APIs",
  "JWT",
  "MySQL",
  "PostgreSQL",
  "Flyway",
  "Docker",
  "AWS",
  "JUnit 5",
  "Mockito",
  "Swagger / OpenAPI",
  "Git / GitHub",
  "Shell Script",
  "Redis",
];

export const SOFT = [
  "Clear writing",
  "Async communication",
  "Mentoring",
  "Problem decomposition",
  "Calm under pressure",
  "Ownership",
];

// Multi-page IA — drives nav + prev/next + chapters grid.
export const PAGES = [
  { slug: "/", no: "00", title: "Home", label: "Home" },
  { slug: "/intro", no: "01", title: "Introduction", label: "Intro" },
  { slug: "/journal", no: "02", title: "Reflective Journal", label: "Journal" },
  { slug: "/career", no: "03", title: "Career Plan", label: "Career" },
  { slug: "/cv", no: "04", title: "Curriculum Vitae", label: "CV" },
  { slug: "/work", no: "05", title: "Selected Work", label: "Work" },
  { slug: "/certs", no: "06", title: "Certificates", label: "Evidence" },
  { slug: "/contact", no: "07", title: "Contact", label: "Contact" },
];
