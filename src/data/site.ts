/**
 * Central site configuration.
 *
 * Facts here come from Krishnaveni's resume. Anything wrapped in [ADD …] is
 * an editable placeholder: replace it and flip `isPlaceholder` to false — the
 * UI hides or disables placeholder links automatically so nothing broken ships.
 */

export const siteConfig = {
  name: "Krishnaveni Nimmala",
  shortName: "KRISHNAVENI",
  title: "Full-Stack & AI Application Developer",
  description:
    "Portfolio of Krishnaveni Nimmala — a software engineer with 4+ years of PHP, React and Node.js experience, now building AI-powered applications.",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is known.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  keywords: [
    "Krishnaveni Nimmala",
    "Full-Stack Developer",
    "PHP Developer",
    "React Developer",
    "Node.js Developer",
    "AI Application Developer",
    "Next.js",
    "Portfolio",
  ],
} as const;

export type NavLink = { id: string; label: string };

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "ai", label: "AI & Automation" },
  { id: "contact", label: "Contact" },
];

export type SocialKey = "email" | "linkedin" | "github";

export type SocialLink = {
  key: SocialKey;
  label: string;
  href: string;
  display: string;
  isPlaceholder: boolean;
};

export const socials: SocialLink[] = [
  {
    key: "email",
    label: "Email",
    href: "mailto:venicodes@gmail.com",
    display: "venicodes@gmail.com",
    isPlaceholder: false,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/venicodes/",
    display: "linkedin.com/in/venicodes",
    isPlaceholder: false,
  },
  {
    key: "github",
    label: "GitHub",
    href: "https://github.com/Venicodes",
    display: "github.com/Venicodes",
    isPlaceholder: false,
  },
];

/** Resume PDF served from /public/resume.pdf. */
export const resume = {
  href: "/resume.pdf",
  fileName: "Krishnaveni-Nimmala-Resume.pdf",
  isPlaceholder: false,
};

export const heroContent = {
  greeting: "HELLO, I'M",
  name: "Krishnaveni Nimmala",
  role: "Full-Stack & AI Application Developer",
  tagline: ["Building Digital Experiences.", "Engineering Intelligent Solutions."],
  intro:
    "I'm a software engineer with 4+ years of experience building SaaS and web applications with PHP, React and Node.js. Now I'm expanding into AI-powered applications — turning ideas into practical, scalable digital solutions.",
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export type AboutHighlight = {
  icon: "server" | "layers" | "sparkles" | "target";
  title: string;
  body: string;
};

export const aboutContent = {
  paragraphs: [
    "I graduated with a B.Tech in Computer Science from IIIT RK Valley in 2019 and spent the next four years at Invincible Tech Systems as a software development engineer, building SaaS products such as an applicant tracking system and a multi-channel notification platform.",
    "That work covered the whole stack: PHP and Laravel backends, REST APIs, MySQL, Redis and Elasticsearch, AWS infrastructure, and client websites in React and Next.js. I also led a team of backend developers and contributed open-source async PHP libraries.",
    "Now I'm combining that foundation with AI application development — large language models, retrieval and workflow automation — to build applications that solve real problems.",
  ],
  highlights: [
    {
      icon: "server",
      title: "Backend foundation",
      body: "4+ years with PHP, Laravel, REST APIs, MySQL, Redis and Elasticsearch on SaaS products.",
    },
    {
      icon: "layers",
      title: "Full-stack delivery",
      body: "Client websites in React JS and Next JS, Node JS services and AWS deployments.",
    },
    {
      icon: "sparkles",
      title: "Exploring AI",
      body: "Building toward AI-powered apps: LLM APIs, RAG, vector search and automation.",
    },
    {
      icon: "target",
      title: "Open to roles",
      body: "Full-Stack, PHP + React and AI Application Developer opportunities.",
    },
  ] satisfies AboutHighlight[],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type ExperienceEntry = {
  role: string;
  company: string;
  dates: string;
  /** True while company / dates are still [ADD …] placeholders. */
  isPlaceholder: boolean;
  summary: string;
  responsibilities: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Software Development Engineer",
    company: "Invincible Tech Systems",
    dates: "Mar 2019 – Jun 2023",
    isPlaceholder: false,
    summary:
      "Built and maintained SaaS products, including an applicant tracking system and a notification platform, and delivered client websites.",
    responsibilities: [
      "Developed an applicant tracking system with resume parsing, PDF filling, mass emails and Elasticsearch search",
      "Built a notification platform delivering SMS, email, voice, Facebook and other channels",
      "Implemented encryption, real-time sockets and third-party integrations",
      "Led a team of 6 backend developers",
      "Delivered 5 client websites in React JS, Next JS and WordPress with strong PageSpeed Insights scores",
      "Contributed open-source async PHP libraries built on Amphp",
    ],
    stack: ["PHP", "Laravel", "MySQL", "Redis", "Elasticsearch", "React", "Next.js", "Node.js", "AWS", "WordPress"],
  },
  {
    role: "SDE Intern",
    company: "Innovative Solutions",
    dates: "Aug 2018 – Mar 2019",
    isPlaceholder: false,
    summary: "Worked on an Immigration Petition Tracker, building its PHP REST APIs.",
    responsibilities: [
      "Designed PHP REST APIs and contracts, including complex queries and chunked file uploads",
      "Implemented JWT-based authentication and authorization",
      "Added SMS and email notifications",
    ],
    stack: ["PHP", "MySQL", "REST APIs", "JWT"],
  },
  {
    role: "Android Developer Intern",
    company: "Validus Health Care",
    dates: "May 2018 – Jul 2018",
    isPlaceholder: false,
    summary: "Built native Android UI for a hospital management application.",
    responsibilities: [
      "Developed hospital management screens in Java with Android Studio",
      "Tested features and ensured responsive layouts across devices",
      "Collaborated with designers, engineers and product managers",
    ],
    stack: ["Java", "Android Studio"],
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillGroupKey = "professional" | "working" | "learning";

export type SkillGroup = {
  key: SkillGroupKey;
  title: string;
  description: string;
  accent: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "professional",
    title: "Professional Experience",
    description: "Used day to day in a professional setting.",
    accent: "#8B5CF6",
    skills: [
      "PHP",
      "Laravel",
      "MySQL",
      "JavaScript (ES6)",
      "React",
      "Next.js",
      "Node.js",
      "REST APIs",
      "Redis",
      "Elasticsearch",
      "AWS",
      "WordPress",
    ],
  },
  {
    key: "working",
    title: "Working Knowledge",
    description: "Comfortable using and continuing to deepen.",
    accent: "#3B82F6",
    skills: ["MongoDB", "MariaDB", "Java", "Nginx", "C", "Spring (basic)", "Python (basics)"],
  },
  {
    key: "learning",
    title: "Learning & Building",
    description: "Currently learning through hands-on projects.",
    accent: "#22D3EE",
    skills: ["TypeScript", "LLM APIs", "RAG", "Vector databases", "AI automation"],
  },
];
