import { Item } from "../types";
import { daysAgo } from "../utils/format";

export const mockItems: Item[] = [
  {
    id: "1",
    title: "Production Server Monitoring",
    description:
      "Set up comprehensive monitoring for production servers including CPU, memory, and disk usage alerts.",
    status: "active",
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
    metadata: {
      tags: ["infrastructure", "monitoring"],
      category: "DevOps",
      priority: 1,
    },
  },
  {
    id: "2",
    title: "User Authentication Refactor",
    description:
      "Migrate from session-based to JWT authentication for better scalability.",
    status: "inactive",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
    metadata: {
      tags: ["security", "backend"],
      category: "Security",
      priority: 1,
    },
  },
  {
    id: "3",
    title: "Mobile App Beta Release",
    description:
      "Prepare and deploy beta version of the mobile application to TestFlight and Google Play.",
    status: "inactive",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
    metadata: { tags: ["mobile", "release"], category: "Mobile", priority: 2 },
  },
  {
    id: "4",
    title: "Database Performance Optimization",
    description:
      "Optimize slow queries and add appropriate indexes to improve database response times.",
    status: "active",
    createdAt: daysAgo(4),
    updatedAt: daysAgo(2),
    metadata: {
      tags: ["database", "performance"],
      category: "Backend",
      priority: 1,
    },
  },
  {
    id: "5",
    title: "API Documentation Update",
    description:
      "Update OpenAPI/Swagger documentation for all new endpoints added in Q4.",
    status: "active",
    createdAt: daysAgo(5),
    updatedAt: daysAgo(4),
    metadata: {
      tags: ["documentation", "api"],
      category: "Documentation",
      priority: 3,
    },
  },
  {
    id: "6",
    title: "Frontend Accessibility Audit",
    description:
      "Conduct WCAG 2.1 AA compliance audit and fix identified accessibility issues.",
    status: "active",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(5),
    metadata: {
      tags: ["frontend", "accessibility"],
      category: "Frontend",
      priority: 2,
    },
  },
  {
    id: "7",
    title: "Legacy Code Migration",
    description:
      "Migrate legacy PHP code to Node.js microservices architecture.",
    status: "inactive",
    createdAt: daysAgo(10),
    updatedAt: daysAgo(10),
    metadata: {
      tags: ["migration", "backend"],
      category: "Backend",
      priority: 2,
    },
  },
  {
    id: "8",
    title: "Email Template Redesign",
    description:
      "Redesign all customer-facing email templates with new brand guidelines.",
    status: "active",
    createdAt: daysAgo(7),
    updatedAt: daysAgo(6),
    metadata: { tags: ["design", "email"], category: "Design", priority: 3 },
  },
  {
    id: "9",
    title: "Payment Gateway Integration",
    description: "Integrate Stripe payment gateway for subscription billing.",
    status: "active",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
    metadata: {
      tags: ["payment", "integration"],
      category: "Backend",
      priority: 1,
    },
  },
  {
    id: "10",
    title: "CI/CD Pipeline Enhancement",
    description:
      "Add automated security scanning and performance testing to CI/CD pipeline.",
    status: "active",
    createdAt: daysAgo(8),
    updatedAt: daysAgo(7),
    metadata: {
      tags: ["devops", "automation"],
      category: "DevOps",
      priority: 2,
    },
  },
  {
    id: "11",
    title: "Customer Analytics Dashboard",
    description:
      "Build internal dashboard for customer behavior analytics and insights.",
    status: "active",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
    metadata: {
      tags: ["analytics", "dashboard"],
      category: "Product",
      priority: 2,
    },
  },
  {
    id: "12",
    title: "Third-party API Rate Limiting",
    description:
      "Implement rate limiting for all third-party API integrations.",
    status: "inactive",
    createdAt: daysAgo(15),
    updatedAt: daysAgo(15),
    metadata: {
      tags: ["api", "optimization"],
      category: "Backend",
      priority: 3,
    },
  },
  {
    id: "13",
    title: "User Onboarding Flow",
    description:
      "Design and implement interactive onboarding flow for new users.",
    status: "active",
    createdAt: daysAgo(4),
    updatedAt: daysAgo(3),
    metadata: { tags: ["ux", "frontend"], category: "Product", priority: 1 },
  },
  {
    id: "14",
    title: "Data Backup Strategy",
    description:
      "Implement automated daily backups with 30-day retention policy.",
    status: "active",
    createdAt: daysAgo(9),
    updatedAt: daysAgo(8),
    metadata: {
      tags: ["infrastructure", "backup"],
      category: "DevOps",
      priority: 1,
    },
  },
  {
    id: "15",
    title: "Multi-language Support",
    description:
      "Add internationalization support for Spanish and French languages.",
    status: "inactive",
    createdAt: daysAgo(20),
    updatedAt: daysAgo(20),
    metadata: { tags: ["i18n", "frontend"], category: "Frontend", priority: 3 },
  },
  {
    id: "16",
    title: "Real-time Notifications",
    description: "Implement WebSocket-based real-time notifications system.",
    status: "active",
    createdAt: daysAgo(5),
    updatedAt: daysAgo(4),
    metadata: {
      tags: ["websocket", "backend"],
      category: "Backend",
      priority: 2,
    },
  },
  {
    id: "17",
    title: "Image Upload Optimization",
    description:
      "Optimize image upload flow with compression and CDN integration.",
    status: "active",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(5),
    metadata: {
      tags: ["media", "optimization"],
      category: "Backend",
      priority: 2,
    },
  },
  {
    id: "18",
    title: "Search Functionality Enhancement",
    description:
      "Integrate Elasticsearch for faster and more relevant search results.",
    status: "active",
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
    metadata: { tags: ["search", "backend"], category: "Backend", priority: 2 },
  },
  {
    id: "19",
    title: "Security Penetration Testing",
    description:
      "Conduct comprehensive security audit and penetration testing.",
    status: "inactive",
    createdAt: daysAgo(30),
    updatedAt: daysAgo(30),
    metadata: {
      tags: ["security", "testing"],
      category: "Security",
      priority: 1,
    },
  },
  {
    id: "20",
    title: "Admin Panel Redesign",
    description: "Modernize admin panel UI with improved UX and performance.",
    status: "active",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
    metadata: { tags: ["admin", "design"], category: "Frontend", priority: 2 },
  },
  {
    id: "21",
    title: "API Version 2 Migration",
    description:
      "Plan and execute migration from API v1 to v2 with backward compatibility.",
    status: "active",
    createdAt: daysAgo(7),
    updatedAt: daysAgo(6),
    metadata: { tags: ["api", "migration"], category: "Backend", priority: 1 },
  },
  {
    id: "22",
    title: "Error Tracking Integration",
    description:
      "Integrate Sentry for comprehensive error tracking and monitoring.",
    status: "active",
    createdAt: daysAgo(4),
    updatedAt: daysAgo(3),
    metadata: {
      tags: ["monitoring", "devops"],
      category: "DevOps",
      priority: 2,
    },
  },
  {
    id: "23",
    title: "Customer Support Chat",
    description: "Implement live chat support widget for customer assistance.",
    status: "inactive",
    createdAt: daysAgo(25),
    updatedAt: daysAgo(25),
    metadata: {
      tags: ["support", "frontend"],
      category: "Product",
      priority: 3,
    },
  },
  {
    id: "24",
    title: "Performance Metrics Dashboard",
    description:
      "Create dashboard to track key performance indicators and metrics.",
    status: "active",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
    metadata: {
      tags: ["metrics", "monitoring"],
      category: "DevOps",
      priority: 2,
    },
  },
  {
    id: "25",
    title: "Code Review Guidelines",
    description:
      "Document and establish team-wide code review guidelines and best practices.",
    status: "active",
    createdAt: daysAgo(8),
    updatedAt: daysAgo(7),
    metadata: {
      tags: ["documentation", "process"],
      category: "Documentation",
      priority: 3,
    },
  },
  {
    id: "26",
    title: "Docker Container Optimization",
    description:
      "Optimize Docker images to reduce build time and container size.",
    status: "active",
    createdAt: daysAgo(5),
    updatedAt: daysAgo(4),
    metadata: { tags: ["docker", "devops"], category: "DevOps", priority: 2 },
  },
  {
    id: "27",
    title: "User Permissions System",
    description:
      "Implement role-based access control (RBAC) for granular user permissions.",
    status: "active",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(5),
    metadata: {
      tags: ["security", "backend"],
      category: "Security",
      priority: 1,
    },
  },
  {
    id: "28",
    title: "Newsletter Campaign Tool",
    description:
      "Build internal tool for creating and managing email newsletter campaigns.",
    status: "inactive",
    createdAt: daysAgo(35),
    updatedAt: daysAgo(35),
    metadata: {
      tags: ["email", "marketing"],
      category: "Marketing",
      priority: 3,
    },
  },
  {
    id: "29",
    title: "GraphQL API Development",
    description: "Develop GraphQL API endpoint as alternative to REST API.",
    status: "active",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
    metadata: { tags: ["graphql", "api"], category: "Backend", priority: 2 },
  },
  {
    id: "30",
    title: "Component Library Documentation",
    description: "Create Storybook documentation for shared component library.",
    status: "inactive",
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
    metadata: {
      tags: ["documentation", "frontend"],
      category: "Frontend",
      priority: 2,
    },
  },
];

export const mockUsers = [
  {
    id: "1",
    name: "Ava Patel",
    email: "ava@example.com",
    password: "password123",
    role: "admin",
  },
  {
    id: "2",
    name: "Marcus Reed",
    email: "marcus@example.com",
    password: "letmein456",
    role: "manager",
  },
  {
    id: "3",
    name: "Lena Ortiz",
    email: "lena@example.com",
    password: "secure789",
    role: "staff",
  },
];

export const mockUser = mockUsers[0];
