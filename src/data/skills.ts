export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: Array<{ name: string; highlight: boolean }>;
  coreHighlight: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "backend-apis",
    title: "Backend & APIs",
    description: "High-throughput asynchronous services, microservices, and protocol-level integrations.",
    icon: "Server",
    skills: [
      { name: "Python", highlight: true },
      { name: "FastAPI", highlight: true },
      { name: "Django", highlight: true },
      { name: "SQLAlchemy", highlight: true },
      { name: "WebSockets", highlight: true },
      { name: "REST APIs", highlight: true },
      { name: "C#", highlight: false },
      { name: ".NET / ASP.NET", highlight: false }
    ],
    coreHighlight: "Production async FastAPI microservices with real-time WebSocket distribution"
  },
  {
    id: "frontend-motion",
    title: "Frontend & Motion",
    description: "High-contrast, interactive interfaces with fluid micro-interactions and modular architecture.",
    icon: "Layout",
    skills: [
      { name: "React.js", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "Vite", highlight: true },
      { name: "Tailwind CSS", highlight: true },
      { name: "JavaScript (ES6+)", highlight: true },
      { name: "HTML5/CSS3", highlight: false },
      { name: "Motion", highlight: true }
    ],
    coreHighlight: "Interactive component-driven SPAs with Tailwind and 60fps Framer Motion transitions"
  },
  {
    id: "databases-tools",
    title: "Databases & Tools",
    description: "Robust relational data architecture, connection pooling, and distributed devops workflows.",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "Git / GitHub", highlight: true },
      { name: "ANTLR4", highlight: true },
      { name: "Vercel", highlight: true },
      { name: "Linux", highlight: false }
    ],
    coreHighlight: "PostgreSQL connection pooling, ANTLR4 language ASTs, and automated CI deployments"
  }
];

export interface TimelineItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
}

export const timelineData: TimelineItem[] = [
  {
    id: 'startup-dev',
    role: 'Software Developer (Passive Engineer)',
    organization: 'Startup Software Engineering Role (PALMDIGITALZ)',
    period: 'July 2025 – Present',
    type: 'Full-Time Production Role',
    description:
      'Architecting legacy modernization pipelines (PALMALL platform) converting legacy enterprise codebases into scalable modern microservices.',
    highlights: [
      'Engineered backend parsing services using ANTLR4 to generate Abstract Syntax Trees (ASTs) for automated code analysis.',
      'Modeled complex program dependency graphs using Neo4j and PostgreSQL pooled query layers.',
      'Developed automated logic extraction engines generating business rules and technical specifications.'
    ]
  },
  {
    id: 'freelance-dev',
    role: 'Independent Full-Stack Software Developer',
    organization: 'Custom Web Apps & Operational Systems',
    period: '2024 – Present',
    type: 'Freelance & Contract',
    description:
      'Building production web applications, WhatsApp Business API workflows, and inventory management tools for local businesses and startups.',
    highlights: [
      'Designed and deployed Sri Lakshmi PG platform serving real-time bed tracking and automated overdue billing.',
      'Integrated Meta WhatsApp Business API for zero-cost automated tenant notification dispatch.',
      'Delivered bespoke billing portals, inventory dashboards, and responsive commercial storefronts.'
    ]
  }
];
