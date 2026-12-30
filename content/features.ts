export interface Feature {
  name: string;
  detail: string;
  web: boolean;
  phone: boolean;
}

export interface FeatureGroup {
  title: string;
  features: Feature[];
}

const both = { web: true, phone: true };
const webOnly = { web: true, phone: false };
const phoneOnly = { web: false, phone: true };

/** What is built in the new Matterix apps, and in which of the two. */
export const featureGroups: FeatureGroup[] = [
  {
    title: "Account and access",
    features: [
      { name: "Sign-in and sign-up", detail: "Three-step sign-up, password reset, e-mail confirmation, Remember me", ...both },
      { name: "Roles and permissions", detail: "Role switching, blocked and forbidden pages", ...both },
      { name: "Account settings", detail: "Profile, security, language and region, cards, notifications", ...both },
      { name: "Notifications", detail: "Live list with read state and links to the right page", ...both },
    ],
  },
  {
    title: "Learning",
    features: [
      { name: "Personal dashboard", detail: "Next lecture, own classes and what needs attention", ...both },
      { name: "My courses", detail: "Classes and enrolled courses with their studies", ...both },
      { name: "Class page", detail: "Lectures, files, videos, content, members, announcements", ...both },
      { name: "Homework and grading", detail: "Handing in, reading submissions, grades and feedback", ...both },
      { name: "Recorded lessons", detail: "Slides, screen share, cameras, chat and notes in one player", ...both },
      { name: "Calendar and schedule", detail: "Lectures, homework, invoices and the semester's classes", ...both },
      { name: "Course catalogue", detail: "Public pages by subject, rendered on the server", ...webOnly },
    ],
  },
  {
    title: "Communication",
    features: [
      { name: "Chat", detail: "Private and group rooms, equations, files, voice, reactions, search", ...both },
      { name: "Support", detail: "Tickets for users and visitors, and the agents' side", ...both },
      { name: "School events", detail: "Event pages, registration, entry pass, check-in", ...both },
    ],
  },
  {
    title: "Money",
    features: [
      { name: "Cart and coupons", detail: "Lines by payer, coupon checks, enrolment rules", ...both },
      { name: "Bank transfer and cash", detail: "Checkout with confirmation and result", ...both },
      { name: "Card and Vipps payments", detail: "Stripe with saved cards and 3-D Secure, Vipps and Vipps QR", ...webOnly },
      { name: "Orders", detail: "History, access and join codes, funding documents", ...both },
      { name: "Invoices and receipts", detail: "Fees, payments, refunds, PDFs", ...both },
      { name: "Payroll", detail: "Own work and expenses, and the full administration", ...both },
    ],
  },
  {
    title: "Administration",
    features: [
      { name: "Admin dashboard", detail: "Payments, enrolments, tickets and activity on real figures", ...both },
      { name: "Users and activity log", detail: "Search, blocking, notifications and SMS", ...both },
      { name: "Enrolments", detail: "Filters, totals, giving a class, messaging students", ...both },
      { name: "Payment reports", detail: "Totals per currency, search, refunds", ...both },
      { name: "Automatic payments and coupons", detail: "Lists, forms and history for staff", ...both },
      { name: "Invoice administration", detail: "Register, split, postpone, refund, cancel", ...both },
    ],
  },
  {
    title: "Documents and protection",
    features: [
      { name: "Student groups and agreements", detail: "Groups for supervisors, signing, enrolment documents", ...both },
      { name: "Legal pages", detail: "Terms, privacy, cookies and contact", ...both },
      { name: "Public document check", detail: "The page behind a printed document's QR code", ...webOnly },
      { name: "Protected class videos", detail: "Screenshots and screen recording blocked on videos", ...phoneOnly },
    ],
  },
];
