/**
 * Featured Projects Data
 * Full-Stack Software Engineering Case Studies.
 * Fully modular: easily add, edit, or remove entries.
 */

export const projects = [
  {
    id: "sri-lakshmi-pg",
    featured: true,
    badge: "LIVE PRODUCTION",
    title: "Sri Lakshmi PG & Property Management System",
    subtitle: "Enterprise-grade property operations and real-time tenant management platform",
    description:
      "Full-stack property operations platform featuring real-time room & bed inventory tracking, automated overdue payment reminders via Meta WhatsApp Business API, live WebSocket admin notifications, and optimized PostgreSQL connection pooling.",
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

  /* ========================================================
   * [MODULAR ENTRY - EASILY REMOVABLE]
   * ChronoLuxe E-Commerce Storefront
   * ======================================================== */
  {
    id: "chronoluxe-ecommerce",
    featured: false,
    badge: "FEATURED STOREFRONT",
    title: "ChronoLuxe — E-Commerce Watch Storefront",
    subtitle: "High-performance digital storefront for luxury and everyday timepieces",
    description:
      "Responsive modern e-commerce web application for watches featuring dynamic product filtering, interactive cart state management, and streamlined checkout UI.",
    liveUrl: null, // Set to live URL when deployed
    githubUrl: "https://github.com/Naveenkumar113/watch-shop",
    metrics: [
      { label: "Catalog Engine", value: "Dynamic Multi-Attribute Filtering" },
      { label: "Cart State", value: "Optimistic UI Transitions" },
      { label: "Checkout Flow", value: "Zero-Distraction Checkout" },
      { label: "Client Layer", value: "Responsive Component System" }
    ],
    techStack: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "REST API"
    ]
  }
];
