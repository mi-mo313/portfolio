export const siteUrl = "https://portfolio-mhdmas.vercel.app";

export const navItems = [
  { label: "Matterix", href: "/#matterix" },
  { label: "Features", href: "/#features" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Contact", href: "/#contact" },
];

export interface EarlierWork {
  title: string;
  description: string;
}

/** Shipped on the current Matterix platform, before the rebuild. */
export const earlierWork: EarlierWork[] = [
  {
    title: "Real-time chat",
    description:
      "Private and class conversations with typing indicators, message status, unread counts, notifications and attachments.",
  },
  {
    title: "Video classrooms",
    description:
      "BigBlueButton integration: scheduling, joining, webhook handling, access tokens and recordings.",
  },
  {
    title: "Live dashboards",
    description:
      "Admin views and notifications that update over WebSockets, with reconnection and no manual refresh.",
  },
];

export interface Project {
  title: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  website?: { href: string; label: string };
}

export const projects: Project[] = [
  {
    title: "UniWay",
    role: "Founder and full-stack engineer",
    description:
      "A Syrian e-commerce platform I designed and built alone. It let customers in Syria buy from international shops such as Shein and Amazon without dealing with foreign payment or shipping.",
    highlights: [
      "Browsing, ordering, local payment methods, gift cards and order tracking",
      "Database with row-level security, authentication and the API layer",
      "Deployment on Vercel, with Cloudflare for DNS, caching and protection",
    ],
    stack: ["Next.js", "Supabase", "PostgreSQL", "Cloudflare", "Vercel"],
    website: { href: "https://uniway-sy.shop", label: "Visit UniWay" },
  },
  {
    title: "BMI Academy",
    role: "Sole developer",
    description:
      "An online learning platform built from scratch, with a focus on keeping paid video content from being copied while playback stays smooth on slow connections.",
    highlights: [
      "Video served through signed links that expire after a short time",
      "A moving watermark with the viewer's details, drawn over the player",
      "Courses, lessons, progress, and separate student and instructor dashboards",
    ],
    stack: ["Next.js", "Supabase", "PostgreSQL", "Cloudflare", "Video.js"],
  },
];

export const principles = [
  {
    title: "Plan, then build",
    description:
      "I read the existing system first, write down the decisions, and start only when the plan is agreed.",
  },
  {
    title: "Let checks hold the rules",
    description:
      "A rule nobody checks is forgotten. Structure, types, tests and size limits run before anything is saved.",
  },
  {
    title: "Claude Code, with me reading the code",
    description:
      "I have a year of experience with Claude Code. This is not vibe coding: I make the decisions, read the code it writes, correct its mistakes and change what I would do differently.",
  },
  {
    title: "Say what is not done",
    description:
      "I record what was tried and what was not, so the next person knows what they can rely on.",
  },
];

export const skillGroups = [
  { title: "Web", skills: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS", "TanStack Query", "Radix UI", "React Hook Form", "Zod", "Zustand"] },
  { title: "Mobile", skills: ["React Native", "Expo", "Expo Router", "Reanimated", "Native audio and PDF", "Android builds"] },
  { title: "Real time and media", skills: ["SignalR", "WebSockets", "BigBlueButton", "LiveKit", "MediaRecorder", "Canvas"] },
  { title: "Backend and data", skills: ["Node.js", "Express", "REST APIs", "OpenAPI", "Supabase", "PostgreSQL"] },
  { title: "Payments", skills: ["Stripe", "3-D Secure", "Vipps", "Invoicing flows"] },
  { title: "Quality and delivery", skills: ["Vitest", "Jest", "Playwright", "GitHub Actions", "Claude Code", "pnpm", "Docker", "Vercel", "Cloudflare"] },
  { title: "Across everything", skills: ["Clean architecture", "Design systems", "Accessibility", "Right-to-left layouts", "Localisation", "Server rendering"] },
];

export const timeline = [
  { period: "Early steps", title: "Software engineering student", description: "Data structures, algorithms, system design and the fundamentals of frontend development." },
  { period: "Launch", title: "Founded UniWay", description: "Designed, built and ran an e-commerce platform alone." },
  { period: "Joined Matterix", title: "Frontend engineer at Matterix", description: "Built real-time chat, the BigBlueButton integration and live admin dashboards on the current platform." },
  { period: "Alongside", title: "Building BMI Academy", description: "An online learning platform with protected video." },
  { period: "October 2026", title: "Started the Matterix rebuild", description: "New web and mobile apps, the shared package and the text and equation editor. Chat, account settings and class pages came first." },
  { period: "November 2026", title: "Money, administration and recordings", description: "Payroll, orders, invoices, payments, events and admin reports, then the redesigned recording player." },
  { period: "December 2026", title: "Review, speed and tests", description: "A full code review, server-rendered public pages, a test environment, and the same checks brought to the mobile app." },
];

export const contacts = [
  { label: "Phone", value: "+963 930 730 361", href: "tel:+963930730361" },
  { label: "GitHub", value: "mi-mo313", href: "https://github.com/mi-mo313" },
  { label: "Second GitHub", value: "mohammad-Almasri-code", href: "https://github.com/mohammad-Almasri-code" },
];
