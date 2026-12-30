export interface Fact {
  value: string;
  label: string;
}

export interface CaseSection {
  heading: string;
  intro?: string;
  points: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** One sentence for the card on the home page. */
  summary: string;
  /** The opening paragraph of the case study's own page. */
  intro: string;
  facts: Fact[];
  sections: CaseSection[];
  stack: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "web-app",
    title: "The new web app",
    summary:
      "A Next.js app written from scratch to replace the school's current front end, in six languages, with left-to-right and right-to-left layouts.",
    intro:
      "Matterix runs on a front end that has grown for years. I am building its replacement from an empty repository: a new design, a strict structure and types generated from the API. The current site keeps running until the new one takes over in a single switch.",
    facts: [
      { value: "27", label: "feature areas in one app" },
      { value: "615 → 256 KB", label: "JavaScript shared by every page, gzipped" },
      { value: "5.35 → 1.06 s", label: "largest contentful paint, course subject page" },
      { value: "76 → 98", label: "Lighthouse mobile score, same page" },
    ],
    sections: [
      {
        heading: "Architecture",
        points: [
          "Code is split into layers, and a lint rule fails the build when a file imports in the wrong direction.",
          "API types are generated from the backend's OpenAPI spec, so a changed contract shows up as a type error.",
          "Server data goes through one TanStack Query layer, and every form and action goes through one submit hook that blocks double submits and reports failures the same way.",
          "One table maps each route to the permission it needs. Pages, menus and guards all read from it.",
        ],
      },
      {
        heading: "Sign-in and session",
        points: [
          "The session lives in an HTTP-only cookie, and the app's own server forwards calls to the backend.",
          "A three-step sign-up, password reset, e-mail confirmation, Remember me, and a return to the page the person first asked for.",
          "Losing the network never signs anyone out. Only a refused renewal ends a session.",
        ],
      },
      {
        heading: "Rendering and speed",
        points: [
          "Public pages are translated and rendered on the server, with their own address per language, hreflang links, a sitemap and ten-minute caching.",
          "The rich-text editor loads with the first field that needs it, and real time loads only for signed-in members.",
          "The landing page went from a Lighthouse mobile score of 83 to 99 after I found that its entrance animation was hiding the hero text from the paint measurement.",
          "Each route has a JavaScript size limit that is checked before code is saved.",
        ],
      },
      {
        heading: "Accessibility and screen sizes",
        points: [
          "Layouts are checked from a 320 px phone to an ultrawide screen, in both reading directions.",
          "Automated accessibility checks run in a real browser with Playwright and axe.",
          "Light and dark themes, reduced motion and visible keyboard focus.",
        ],
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "TanStack Query", "CASL", "Zod", "i18next", "Vitest", "Playwright"],
  },
  {
    slug: "chat",
    title: "Real-time chat",
    summary:
      "Private and group conversations on web and phone, with equations, voice messages, reactions, search and messages that survive a lost connection.",
    intro:
      "Chat was the first big feature I built on the current Matterix platform. For the new apps I built it again on SignalR, with the message rules in a shared package so that web and phone behave the same.",
    facts: [
      { value: "1", label: "live connection for chat and notifications" },
      { value: "2", label: "apps on the same message rules" },
      { value: "6", label: "reactions, on web and phone" },
    ],
    sections: [
      {
        heading: "Writing and sending",
        points: [
          "Formatted text and mathematical equations, written with the editor I built for the platform.",
          "Files and photos, sent only after the upload succeeds.",
          "Voice messages with a live sound wave and a preview to hear before sending.",
          "Replies, six reactions, editing, and deleting for everyone.",
          "One message to several chosen people, delivered to each in a private conversation.",
        ],
      },
      {
        heading: "When the connection drops",
        points: [
          "A message written offline waits and is sent when the connection returns.",
          "Reconnecting keeps the reader's place and fills in what arrived in between.",
          "On the phone, the conversation list and recent rooms open at once from a copy kept on the device.",
        ],
      },
      {
        heading: "A problem I liked solving: editing",
        intro:
          "The backend has no edit operation, so editing meant sending a new message and removing the old one. Everyone else saw “message removed” followed by a new message.",
        points: [
          "The new message now carries a small note, stored beside its text, naming the message it replaces.",
          "Both apps read that note and show one message marked Edited.",
          "A message can be replaced only by its own sender, so nobody can hide another person's words.",
        ],
      },
      {
        heading: "Rooms and reading",
        points: [
          "Member lists, room files, message search that jumps to the result, mute and archive.",
          "Moderation for room administrators: restrict, ban, remove, and undo each.",
          "Messages from one person are grouped, each day is named once, and older messages load while scrolling.",
          "Long lists stay light: rows far from view are not drawn.",
        ],
      },
    ],
    stack: ["SignalR", "TypeScript", "React", "React Native", "MediaRecorder", "Web Audio", "expo-audio", "TanStack Virtual"],
  },
  {
    slug: "mobile-app",
    title: "The mobile app",
    summary:
      "A React Native app for students, teachers and staff, built screen by screen for touch on the same rules as the web app.",
    intro:
      "The mobile app is built with Expo and React Native and covers nearly everything the web app does, from chat and homework to payroll administration. The business rules are the same shared code. The screens are designed for the phone.",
    facts: [
      { value: "460+", label: "automated tests" },
      { value: "6", label: "interface languages" },
      { value: "Phone to tablet", label: "one responsive layout system" },
    ],
    sections: [
      {
        heading: "Built for touch",
        points: [
          "Bottom navigation with Home, Explore, Chats and Menu, native slide transitions and bottom sheets.",
          "A chat composer with a plus menu for equations, formatting, files, gallery and camera.",
          "Invoices and order confirmations open inside the app in a native PDF viewer, with sharing.",
          "Recorded lessons play full screen in landscape, with the teacher's camera beside the slides.",
        ],
      },
      {
        heading: "On the device",
        points: [
          "The session token is kept in the device's secure storage.",
          "Recent chats are cached, so they open without a network.",
          "Screenshots and screen recording are blocked on class videos, through the system's own protection.",
          "Lists keep their rows and the reader's place while they refresh.",
        ],
      },
      {
        heading: "Quality",
        points: [
          "The app started without a test runner. It now has a test for each screen and for the hooks that hold logic.",
          "It passes the same automated checks as the web app: layers, duplication, file length, unused code and strict types.",
          "Changes are tried on an Android emulator. iOS has not been tested yet.",
        ],
      },
    ],
    stack: ["React Native", "Expo", "Expo Router", "Reanimated", "SignalR", "TanStack Query", "Jest"],
  },
  {
    slug: "editor",
    title: "The text and equation editor",
    summary:
      "A rich-text editor with visual equation entry, published as its own packages and used by the chat, homework and class pages.",
    intro:
      "Mathematics is central to the school, so writing an equation has to be as easy as writing a sentence. I built a new editor on Tiptap, with visual equation entry through MathLive and rendering through KaTeX, to replace a fork of the Lexical playground in the new apps.",
    facts: [
      { value: "2", label: "published packages: core and web" },
      { value: "216 → 82 KB", label: "size limit of the read-only renderer" },
      { value: "170+", label: "tests, including a real browser" },
    ],
    sections: [
      {
        heading: "How it is built",
        points: [
          "The core has no browser code: it holds the content schema, conversion, validation and measuring.",
          "The web package holds the editing surface, the toolbar and the equation window with its on-screen maths keyboard.",
          "On the phone the same editor runs inside the app, laid out for touch. Plain messages are drawn natively.",
        ],
      },
      {
        heading: "Working with existing content",
        points: [
          "It reads and writes the format the school's current editor stores, so both front ends can open the same content.",
          "Its reader is checked against the original Lexical library in tests.",
          "Content can be read and displayed without loading the editor at all, which took its weight off every page.",
        ],
      },
    ],
    stack: ["Tiptap", "ProseMirror", "MathLive", "KaTeX", "TypeScript", "Playwright"],
  },
  {
    slug: "live-classes",
    title: "Live classes and recordings",
    summary:
      "BigBlueButton classrooms, a redesigned recording player that finds each camera in the picture, and the groundwork for BigBlueButton 4.0.",
    intro:
      "Matterix teaches live through BigBlueButton. I integrated it into the current platform, and for the new apps I redesigned the player for recorded lessons and prepared the move from version 3.0 to 4.0.",
    facts: [
      { value: "1,919 / 1,920", label: "generated camera layouts read correctly" },
      { value: "220+", label: "tests in the player" },
      { value: "2", label: "apps using the same player" },
    ],
    sections: [
      {
        heading: "Classrooms on the current platform",
        points: [
          "Scheduling, joining, and different views for teachers and students.",
          "Webhook handling for meeting events, and short-lived tokens so students reach only their own classes.",
          "Recordings linked to the class and open only to signed-in members.",
        ],
      },
      {
        heading: "The recording player",
        intro: "The player is a fork of BigBlueButton's own, made into a component that our apps can embed.",
        points: [
          "A new interface in the same 16:9 frame as every other video, with its own controls, light and dark themes, and a chat and notes panel.",
          "In full screen the camera becomes a tile the viewer can drag and resize.",
          "I traced a crash of the earlier player to its bundled React 18 code and moved both apps to the fork that runs on React 19.",
          "On the phone it fills the screen in landscape and hands full screen to the app.",
        ],
      },
      {
        heading: "Finding the cameras",
        intro:
          "BigBlueButton records every camera into one video, on a white background, and keeps no list of where each one sits.",
        points: [
          "I read how BigBlueButton lays out its grid, and wrote a finder that asks which possible grid explains the current picture.",
          "Each camera is then drawn in its own box at its own shape, with no white borders.",
          "It works on recordings that already exist and changes nothing on the server. When it is unsure, it shows the original video.",
        ],
      },
      {
        heading: "Preparing for BigBlueButton 4.0",
        points: [
          "I listed every customisation on the 3.0 server and wrote a migration plan: what to keep, rebuild or drop, in which order, and how to go back.",
          "On the 4.0 test server I traced broken-up sound and video to packets dropped by a small receive buffer. A larger buffer ended the IPv4 drops, and the remaining cases pointed to one participant's connection. That investigation is still open.",
        ],
      },
    ],
    stack: ["BigBlueButton", "LiveKit", "WebRTC", "Canvas", "React", "Linux", "Docker"],
  },
  {
    slug: "payments",
    title: "Orders, invoices and payments",
    summary:
      "The path from cart to receipt: orders, coupons, invoices, card payments with Stripe, Vipps, bank transfer and cash.",
    intro:
      "Families, students and organisations all pay the school in different ways. I built the whole path in the new apps, from choosing who a course is for to the receipt, with every amount coming from the backend and never worked out in the browser.",
    facts: [
      { value: "5", label: "ways to pay on the web" },
      { value: "2", label: "apps with orders, invoices and cart" },
      { value: "0", label: "amounts calculated on the client" },
    ],
    sections: [
      {
        heading: "Checkout",
        points: [
          "Card payments with Stripe, including saved cards and 3-D Secure, tested end to end in Stripe's test mode.",
          "Vipps, Vipps by QR code, bank transfer and cash on the web. The phone takes bank transfer and cash.",
          "The result comes from the live connection or from asking the server, whichever answers first, so a lost event never leaves a buyer waiting.",
          "Several invoices can be chosen and paid together.",
        ],
      },
      {
        heading: "Cart and orders",
        points: [
          "Cart lines grouped by who pays, coupons, and choosing which student a line is for.",
          "Order history with filters, access and join codes, confirmation PDFs, and approval documents when an organisation pays.",
        ],
      },
      {
        heading: "Invoices",
        points: [
          "Invoices and receipts with fees, payments and refunds, as pages and as PDFs.",
          "Staff tools to register payments, split, postpone, refund, cancel and reactivate.",
          "Each amount is shown in the currency of its own record.",
        ],
      },
      {
        heading: "A bug worth remembering",
        intro: "At first, pressing Pay in the new apps did nothing.",
        points: [
          "A checkout session was being closed by React's development remount, and behind that the server was refusing a field sent as null.",
          "I fixed both, wrote tests that fail on the old code, and added a rule: a payment feature is done only after the payment call has run from the app.",
        ],
      },
    ],
    stack: ["Stripe", "Vipps", "SignalR", "React Hook Form", "Zod", "TypeScript"],
  },
  {
    slug: "school-tools",
    title: "Class pages and school administration",
    summary:
      "Homework, grading, calendars, events, support, payroll and the reports staff work with every day.",
    intro:
      "Most of a school platform is the daily work around teaching. I built these areas in the new web and mobile apps, each one opened by the permissions of the person using it.",
    facts: [
      { value: "9", label: "parts in payroll administration" },
      { value: "4", label: "views of time: month, week, agenda, semester" },
      { value: "Per role", label: "dashboards for students, teachers and staff" },
    ],
    sections: [
      {
        heading: "The class page",
        points: [
          "Lectures, files, videos, course content, members and announcements in one place.",
          "Homework from both sides: students hand in, teachers read, grade and give feedback.",
          "Teachers can edit, move or cancel a lecture and manage its media.",
        ],
      },
      {
        heading: "Time",
        points: [
          "A calendar of lectures, homework and invoices, and a weekly schedule for the semester.",
          "One set of date rules, so times follow each person's time zone, date format and clock.",
        ],
      },
      {
        heading: "School events",
        points: [
          "Staff create an event with its page, cover and registration questions.",
          "Visitors register and get an entry pass. Staff handle registrations and check people in.",
        ],
      },
      {
        heading: "Payroll",
        points: [
          "Employees submit work and expenses and follow what they are owed, per currency.",
          "Administrators approve entries, spread payments, and manage agreements, work types, costs and lecture pay.",
        ],
      },
      {
        heading: "Administration and support",
        points: [
          "Dashboards on real figures, payment reports, enrolments, automatic payments and coupons.",
          "User search, blocking, notifications and SMS, and an activity log.",
          "Support tickets for users, visitors and agents.",
          "Student groups, student agreements and enrolment documents.",
        ],
      },
    ],
    stack: ["React", "React Native", "CASL", "TanStack Query", "i18next", "SignalR"],
  },
  {
    slug: "engineering",
    title: "Shared code and engineering quality",
    summary:
      "One shared package behind both apps, one command that saves and publishes four repositories in order, and checks that enforce the rules.",
    intro:
      "Two apps, an editor and a shared package have to change together without drifting apart. Much of my work went into making the right way the easy way.",
    facts: [
      { value: "3,000+", label: "test cases across the four repositories" },
      { value: "0", label: "duplicated blocks allowed in the web app" },
      { value: "300", label: "lines at most in a code file" },
    ],
    sections: [
      {
        heading: "The shared package",
        points: [
          "Business rules, permissions, the API client, real time, dates, money and translations live once, with no interface code, and both apps use them.",
          "Rules found inside screens were moved here, each pinned by a test first.",
          "Colours are generated from the design library, so both apps carry the same values.",
        ],
      },
      {
        heading: "Saving and publishing",
        points: [
          "One command runs the checks, raises versions, publishes the packages, tags them and pushes, always in the right order.",
          "A pre-push check and CI stop an app from asking for a version that does not exist.",
          "I moved all four repositories from Yarn 1 to pnpm.",
          "The web app is packed as a Docker image and runs on a test server behind HTTPS.",
        ],
      },
      {
        heading: "The code review of December 2026",
        points: [
          "I stopped feature work to review the web app and the shared package, then fixed what the review found.",
          "Every written rule got an automated check: layers, repeated code, file length, type casts, unused code, pixel values and bundle size.",
          "Limits only move down, so the code cannot slowly get worse.",
          "The mobile app went through the same work afterwards.",
        ],
      },
      {
        heading: "Languages",
        points: [
          "Arabic, English, Norwegian, Swedish, Russian and Ukrainian, with correct plural forms in each.",
          "A tool checks that no language is missing a key.",
        ],
      },
    ],
    stack: ["TypeScript", "pnpm", "GitHub Actions", "GitHub Packages", "Docker", "ESLint", "Vitest", "OpenAPI"],
  },
];

export function findCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
