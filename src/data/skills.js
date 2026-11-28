/**
 * Core Technical Skills & Categorized Competencies
 * Software Engineering Proficiencies.
 */

export const skillCategories = [
  {
    id: "backend-apis",
    title: "Backend & APIs",
    description: "High-throughput asynchronous services, microservices, and protocol-level integrations.",
    icon: "Server",
    skills: [
      { name: "Python", highlight: true },
      { name: "FastAPI", highlight: true },
      { name: "Django", highlight: false },
      { name: "REST APIs", highlight: true },
      { name: "WebSockets", highlight: true },
      { name: "SQLAlchemy", highlight: true },
      { name: "C#", highlight: false },
      { name: "ANTLR4", highlight: false }
    ],
    coreHighlight: "Production async FastAPI microservices with WebSocket event distribution"
  },
  {
    id: "frontend-ui",
    title: "Frontend & UI",
    description: "Responsive, high-contrast, interactive interfaces with smooth 60fps micro-animations.",
    icon: "Layout",
    skills: [
      { name: "React.js", highlight: true },
      { name: "Vite", highlight: true },
      { name: "JavaScript (ES6+)", highlight: true },
      { name: "HTML5", highlight: false },
      { name: "CSS3", highlight: false },
      { name: "Tailwind CSS", highlight: true },
      { name: "Bootstrap", highlight: false }
    ],
    coreHighlight: "Modern component-driven SPAs with Tailwind and real-time state synchronization"
  },
  {
    id: "databases-systems",
    title: "Databases & Systems",
    description: "Robust relational data architecture, connection pooling, and low-latency query performance.",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "Relational Schema Design", highlight: true },
      { name: "Connection Pooling", highlight: true },
      { name: "Linux / Deployment", highlight: false },
      { name: "C++", highlight: false },
      { name: "Git", highlight: true }
    ],
    coreHighlight: "High-concurrency PostgreSQL schema optimization and pooled async queries"
  },
  {
    id: "automation-integration",
    title: "Automation & Integration",
    description: "Operational message automation, event-driven webhooks, and asynchronous background jobs.",
    icon: "Cpu",
    skills: [
      { name: "WhatsApp Business API", highlight: true },
      { name: "Webhooks Integration", highlight: true },
      { name: "Scheduled Cron Tasks", highlight: true },
      { name: "Event-Driven Workflows", highlight: true }
    ],
    coreHighlight: "Automated business operations via WhatsApp API & real-time web systems"
  }
];
