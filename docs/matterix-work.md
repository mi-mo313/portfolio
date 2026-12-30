# My work on Matterix

A record of what I built at [Matterix](https://www.matterix.no), an online school, up to the end of December 2026.

**Status:** the new web and mobile apps are built and run in a test environment. They are not live for users yet. The
current site stays in place until the new web app replaces it.

**How it was built:** with Claude Code, which I have used for a year. I did not leave it to work alone, and this is not vibe
coding. I made the decisions, approved plans before work started, read the code behind it, corrected its mistakes and
changed what I wanted done differently.

**What is not mine:** the backend, the visual identity library and BigBlueButton itself. Colleagues also contributed to
the web app's layout and to the first React 19 version of the recording player.

## Contents

1. [Before the rebuild](#before-the-rebuild)
2. [The rebuild in short](#the-rebuild-in-short)
3. [Web app](#web-app)
4. [Mobile app](#mobile-app)
5. [Chat](#chat)
6. [Text and equation editor](#text-and-equation-editor)
7. [Live classes and recordings](#live-classes-and-recordings)
8. [Orders, invoices and payments](#orders-invoices-and-payments)
9. [Class pages and administration](#class-pages-and-administration)
10. [Shared code and quality](#shared-code-and-quality)
11. [Timeline](#timeline)
12. [How the numbers were measured](#how-the-numbers-were-measured)

## Before the rebuild

On the current platform I built:

- **Real-time chat:** private and class rooms, typing, message status, unread counts, notifications and attachments.
- **Video classrooms:** the BigBlueButton integration, with scheduling, joining, webhooks, access tokens and recordings.
- **Live dashboards:** admin views and notifications that update over WebSockets.

## The rebuild in short

| Part | What it is |
| --- | --- |
| Web app | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Mobile app | React Native with Expo |
| Shared package | Business rules, API client, permissions, dates, money and translations, with no interface code |
| Editor | Two packages on Tiptap, MathLive and KaTeX |
| Recording player | A redesigned fork of BigBlueButton's playback |

Both apps support Arabic, English, Norwegian, Swedish, Russian and Ukrainian, with left-to-right and right-to-left
layouts. Ukrainian text is still being translated.

## Web app

**Structure**

- Layers with one allowed direction of imports, checked by lint.
- API types generated from the backend's OpenAPI spec.
- One read layer on TanStack Query, and one submit hook for every form and action.
- One table that maps routes to permissions, read by pages, menus and guards.

**Session**

- An HTTP-only cookie, with the app's own server forwarding calls to the backend.
- Three-step sign-up, password reset, e-mail confirmation, Remember me, and a return to the page first asked for.
- A lost network never signs anyone out.

**Rendering**

- Public pages translated and rendered on the server, one address per language, with hreflang links and a sitemap.
- Content cached for ten minutes. A failed read keeps the last good page.
- The editor, real time and phone-number library load only where they are needed.

**Measurements**

| Measure | Before | After |
| --- | --- | --- |
| JavaScript shared by every page, gzipped | 615 KB | 256 KB |
| Course subject page, Lighthouse mobile score | 76 | 98 |
| Course subject page, largest contentful paint | 5.35 s | 1.06 s |
| Landing page, Lighthouse mobile score | 79 | 99 |
| Fonts | 242 KB | 84 KB |

## Mobile app

- Bottom navigation, native slide transitions, bottom sheets, and screens designed for touch.
- Nearly all of the web app's features. The course catalogue, card and Vipps payments, and the public document page are
  on the web only.
- The session token in secure storage, and a cache that opens recent chats without a network.
- Invoices and confirmations in a native PDF viewer, with sharing.
- Screenshots and screen recording blocked on class videos.
- Tried on an Android emulator. iOS has not been tested.

## Chat

- Private and group rooms, on one SignalR connection shared with notifications.
- Formatted text, equations, files, photos and voice messages.
- Replies, six reactions, editing, and deleting for everyone.
- Offline messages that wait and send themselves, and a reconnect that fills in what was missed.
- Member lists, room files, search that jumps to a message, mute, archive and moderation.
- One message to several chosen people.

**Editing without an edit operation.** The backend can only send and remove messages. An edited message is therefore a new
one that carries a note naming the message it replaces. Both apps read the note and show a single message marked Edited.
Only the original sender's replacement is accepted.

## Text and equation editor

- `editor-core` holds the schema, conversion, validation and measuring, with no browser code.
- `editor-web` holds the editing surface, the toolbar and the equation window with its maths keyboard.
- It reads and writes the format the current platform stores, checked against the original Lexical library in tests.
- A separate entry reads and shows content without loading the editor. The size limit of the web renderer went from 216 KB
  to 82 KB.

## Live classes and recordings

**The player**

- A new interface in the same 16:9 frame as the school's other videos, with its own controls, themes, chat and notes.
- Full screen with a camera tile the viewer can drag and resize. On the phone it plays in landscape.
- The same player in both apps.

**Finding the cameras.** BigBlueButton stores every camera in one video with a white background, and no list of positions. I
wrote a finder based on BigBlueButton's own grid rules. It works out which possible grid explains the picture, and each
camera is drawn in its own box. In a test on 1,920 generated pictures it read 1,919 correctly. When it is unsure it shows
the original video.

**BigBlueButton 4.0**

- A list of every customisation on the 3.0 server, and a migration plan with a way back.
- An investigation of broken-up sound and video on the test server. A larger receive buffer ended the packet drops on IPv4.
  The remaining cases pointed to one participant's connection. The investigation is open.

## Orders, invoices and payments

- Cart with lines by payer, coupons and enrolment rules.
- Web checkout by card, Vipps, Vipps QR, bank transfer and cash. Phone checkout by bank transfer and cash.
- Stripe with saved cards and 3-D Secure, tested end to end in Stripe's test mode.
- Order history, access and join codes, and approval documents for organisations that pay.
- Invoices and receipts, several paid together, with PDFs.
- Staff tools to register payments, split, postpone, refund, cancel and reactivate.

Amounts always come from the backend. Neither app calculates one.

## Class pages and administration

- **Class page:** lectures, files, videos, content, members, announcements, homework, submissions and grading.
- **Time:** a calendar of lectures, homework and invoices, and a semester schedule, in each person's own time zone.
- **Events:** event pages, registration with questions, entry pass and check-in.
- **Payroll:** a person's own work, expenses and balance, and nine administration parts.
- **Reports:** admin dashboard, payment report and enrolments on real figures.
- **People:** users, blocking, notifications, SMS, activity log, student groups, agreements and enrolment documents.
- **Support:** tickets for users, visitors and agents.
- **Automatic payments and coupons:** lists, forms and history.

## Shared code and quality

- One command checks, versions, publishes, tags and pushes the repositories in the right order.
- All four repositories moved from Yarn 1 to pnpm.
- Automated checks for layers, repeated code, file length, type casts, unused code and bundle size. Limits only move down.
- In December I stopped feature work for a full review of the web app and shared package, and fixed what it found. The
  mobile app then went through the same work.
- A Docker image of the web app runs on a test server behind HTTPS.

## Timeline

**October 2026**

- Web app: structure, sign-in, permissions and the interface from the visual identity.
- Mobile app: welcome, sign-in, sign-up and home.
- Shared package published, and the course catalogue.
- Chat, notifications and real time, first on the web and then on the phone.
- Account settings, the editor, reactions and message editing.
- Class page tabs, homework and teacher tools.

**November 2026**

- Calendar and schedule, users and activity log, payroll and its administration.
- Orders, invoices, checkout with bank transfer, cash, Vipps and Stripe.
- Admin dashboard, payment report, enrolments, automatic payments and coupons.
- School events, cart, My courses, voice messages.
- The move to pnpm, and the redesigned recording player.

**December 2026**

- Student agreement, enrolment documents, student groups, admin invoices, public documents.
- Docker image and test server.
- The code review and its fixes, smaller bundles and server-rendered public pages.
- The same checks on the phone, and a test for every screen.
- Cameras shown separately in recordings on the phone.

## How the numbers were measured

- **Tests:** counted from the test files in December 2026: about 1,220 in the web app, 1,260 in the shared package, 465 in
  the mobile app and 170 in the editor.
- **Lighthouse and sizes:** mobile runs against a production build on a development machine, not on users' devices.
- **Cameras:** pictures generated from BigBlueButton's layout rules, not real recordings.
