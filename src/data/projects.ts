export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  featured: boolean;
  badge: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  metrics: ProjectMetric[];
  techStack: string[];
}

export const projects: Project[] = [
  {
    id: "sri-lakshmi-pg",
    featured: true,
    badge: "LIVE PRODUCTION",
    tag: "Featured Production System",
    title: "Sri Lakshmi PG & Property Management System",
    subtitle: "Enterprise property operations and real-time tenant management platform",
    description:
      "Full-stack property and paying-guest operations platform featuring granular room & bed inventory tracking, automated overdue rent reminders via Meta WhatsApp Business API, real-time WebSocket admin notifications, and PostgreSQL connection pooling.",
    liveUrl: "https://sri-lakshmi-pg-sigma.vercel.app/",
    githubUrl: "https://github.com/Naveenkumar113/sri-lakshmi-pg",
    metrics: [
      { label: "Inventory Sync", value: "Real-Time Room & Bed Tracking" },
      { label: "Alert Engine", value: "Meta WhatsApp Business API" },
      { label: "Admin Channel", value: "Low-Latency WebSockets" },
      { label: "Data Architecture", value: "PostgreSQL Async Pooling" }
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React.js",
      "PostgreSQL",
      "SQLAlchemy",
      "WebSockets",
      "Meta WhatsApp API",
      "Vite"
    ]
  },
  {
    id: "chronoluxe-ecommerce",
    featured: false,
    badge: "MODULAR SHOWCASE",
    tag: "Luxury E-Commerce & UI Architecture",
    title: "ChronoLuxe — Luxury Watch Storefront",
    subtitle: "High-contrast digital timepiece showcase and responsive shopping experience",
    description:
      "High-contrast luxury timepiece storefront and interactive product showcase engineered with modular component architecture, fluid micro-interactions, and responsive catalog filtering.",
    liveUrl: null,
    githubUrl: "https://github.com/Naveenkumar113/watch-shop",
    metrics: [
      { label: "Catalog Engine", value: "Dynamic Multi-Attribute Filtering" },
      { label: "Cart State", value: "Optimistic UI Transitions" },
      { label: "Checkout Flow", value: "Zero-Distraction Checkout" },
      { label: "Client Layer", value: "Responsive Component System" }
    ],
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion"
    ]
  },
  {
    id: "django-task-portal",
    featured: false,
    badge: "ENTERPRISE WORKFLOW",
    tag: "Role-Based Operations App",
    title: "Django Task & Employee Portal",
    subtitle: "Internal multi-role team productivity and approval management platform",
    description:
      "Internal team task management and employee portal featuring multi-tier role-based dashboards, admin registration approval workflows, and integrated task messaging.",
    liveUrl: null,
    githubUrl: "https://github.com/Naveenkumar113",
    metrics: [
      { label: "Access Control", value: "Multi-Tier RBAC Dashboard" },
      { label: "Workflow Engine", value: "Admin Registration Approvals" },
      { label: "Messaging Queue", value: "Integrated Task Activity Stream" },
      { label: "Data Engine", value: "PostgreSQL Relational Schema" }
    ],
    techStack: [
      "Python",
      "Django",
      "PostgreSQL",
      "Bootstrap"
    ]
  }
];
