/**
 * Projects, AI topics and career stages.
 *
 * Every project is marked "Planned" or "In Progress" until it is actually built
 * and verified. There are deliberately no demo, screenshot or repository links —
 * add them here only once they exist (see `links` on the Project type).
 */

export type ProjectStatus = "Planned" | "In Progress";

export type Project = {
  slug: string;
  title: string;
  status: ProjectStatus;
  tagline: string;
  summary: string;
  problem: string;
  plannedFeatures: string[];
  stack: string[];
  learningGoals: string[];
  accent: string;
  /** Add real URLs only once the project is live and verified. */
  links?: { demo?: string; repo?: string };
};

export const projects: Project[] = [
  {
    slug: "inventory-management",
    title: "Inventory Management System",
    status: "In Progress",
    tagline: "Stock, suppliers and orders in one clear dashboard.",
    summary:
      "A full-stack inventory app that builds on my PHP and MySQL background while moving the interface to React and TypeScript.",
    problem:
      "Small businesses often track stock in spreadsheets, which makes low-stock items, supplier details and order history easy to lose track of.",
    plannedFeatures: [
      "Product catalogue with categories, SKUs and stock levels",
      "Low-stock alerts and reorder thresholds",
      "Supplier and purchase-order management",
      "Role-based access for admins and staff",
      "REST API with validation and pagination",
    ],
    stack: ["PHP", "MySQL", "REST API", "React", "TypeScript", "Tailwind CSS"],
    learningGoals: [
      "Connect a PHP REST backend to a typed React frontend",
      "Design a normalised schema for products, suppliers and orders",
    ],
    accent: "#8B5CF6",
  },
  {
    slug: "ai-knowledge-base-assistant",
    title: "AI Knowledge Base Assistant",
    status: "Planned",
    tagline: "Ask questions about your own documents and get cited answers.",
    summary:
      "A retrieval-augmented generation (RAG) assistant that answers questions from uploaded documents and shows which passages it used.",
    problem:
      "Teams keep knowledge in scattered PDFs and docs, so finding a specific answer usually means searching and reading manually.",
    plannedFeatures: [
      "Document upload with text extraction and chunking",
      "Embeddings stored in a vector database for semantic search",
      "Chat interface with answers grounded in retrieved passages",
      "Source citations for every answer",
      "Conversation history per user",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "LLM APIs", "Embeddings", "Vector DB"],
    learningGoals: [
      "Build an end-to-end RAG pipeline",
      "Evaluate retrieval quality and reduce unsupported answers",
    ],
    accent: "#3B82F6",
  },
  {
    slug: "ai-business-automation",
    title: "AI Business Automation",
    status: "Planned",
    tagline: "Turn repetitive business tasks into reviewable AI workflows.",
    summary:
      "A workflow tool that uses LLMs to classify, summarise and route incoming requests such as emails or form submissions, with a human review step.",
    problem:
      "Routine tasks like sorting enquiries and drafting replies take up time that could go to higher-value work.",
    plannedFeatures: [
      "Configurable workflow steps (trigger → AI step → action)",
      "LLM-based classification and summarisation",
      "Human-in-the-loop approval before any action runs",
      "Run history and error logging",
      "Webhook and API integrations",
    ],
    stack: ["Python", "Node.js", "LLM APIs", "Prompt Engineering", "Webhooks"],
    learningGoals: [
      "Design reliable prompts with structured outputs",
      "Build safe automations with review and logging",
    ],
    accent: "#22D3EE",
  },
  {
    slug: "smart-pantry-restock",
    title: "Smart Pantry & Grocery Restock",
    status: "Planned",
    tagline: "Know what's in the pantry and what to buy next.",
    summary:
      "A household app that tracks pantry items and expiry dates and suggests a grocery list based on usage.",
    problem:
      "It's easy to forget what's already at home, leading to duplicate purchases and food going to waste.",
    plannedFeatures: [
      "Pantry inventory with quantities and expiry dates",
      "Expiry reminders",
      "Automatic restock suggestions from usage patterns",
      "Shareable grocery list",
      "Optional AI recipe ideas from what's on hand",
    ],
    stack: ["React", "TypeScript", "Node.js", "MySQL", "LLM APIs"],
    learningGoals: [
      "Model simple usage-based predictions",
      "Build a mobile-friendly, offline-tolerant UI",
    ],
    accent: "#A78BFA",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export type AITopicIcon = "brain" | "database" | "search" | "bot" | "workflow" | "terminal";

export type AITopic = {
  key: string;
  title: string;
  icon: AITopicIcon;
  description: string;
};

export const aiTopics: AITopic[] = [
  {
    key: "llms",
    title: "Large Language Models",
    icon: "brain",
    description: "Understanding how LLMs generate text and how to use them effectively inside applications.",
  },
  {
    key: "rag",
    title: "Retrieval-Augmented Generation",
    icon: "database",
    description: "Grounding model answers in your own data by retrieving relevant context before generating.",
  },
  {
    key: "vector-search",
    title: "Vector Search",
    icon: "search",
    description: "Using embeddings and vector databases to find content by meaning, not just keywords.",
  },
  {
    key: "agents",
    title: "AI Agents",
    icon: "bot",
    description: "Exploring models that plan steps and call tools to complete multi-step tasks.",
  },
  {
    key: "automation",
    title: "Workflow Automation",
    icon: "workflow",
    description: "Connecting AI steps to triggers and actions, with human review where it matters.",
  },
  {
    key: "prompting",
    title: "Prompt Engineering & APIs",
    icon: "terminal",
    description: "Writing clear prompts, requesting structured output and integrating model APIs into backends.",
  },
];

export type CareerStage = {
  key: string;
  title: string;
  label: string;
  description: string;
  highlights: string[];
  status: "done" | "current" | "next";
};

export const careerStages: CareerStage[] = [
  {
    key: "php",
    title: "PHP Development",
    label: "Foundation",
    description:
      "Over four years building and maintaining web applications professionally with PHP, Laravel, MySQL and JavaScript.",
    highlights: ["Server-side development", "Database design and queries", "Maintaining production code"],
    status: "done",
  },
  {
    key: "upgrade",
    title: "Technology Upgrade",
    label: "Upskilling",
    description:
      "Deliberately expanding my toolkit with modern frontend tooling, TypeScript and component-based UI.",
    highlights: ["TypeScript", "Tailwind CSS", "Modern tooling"],
    status: "current",
  },
  {
    key: "fullstack",
    title: "Full-Stack Development",
    label: "Professional",
    description:
      "Building complete applications end to end with React, Node.js and REST APIs on top of a PHP backend foundation.",
    highlights: ["React", "Node.js", "REST APIs"],
    status: "done",
  },
  {
    key: "ai",
    title: "AI Application Development",
    label: "Next",
    description:
      "Applying LLMs, retrieval and automation to practical, useful products.",
    highlights: ["RAG pipelines", "Vector search", "AI-powered workflows"],
    status: "next",
  },
];
