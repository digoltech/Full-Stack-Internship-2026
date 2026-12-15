# 04 · Cal.com — Part 1: Understanding the Codebase

> **Course:** Working on a real codebase · [01 Reading code](../01-reading-code-you-didnt-write.md) · [02 Debugging](../02-debugging-step-by-step.md) · [03 AI tools](../03-using-ai-tools-responsibly.md) · **04 Cal.com:** **Part 1** · [Part 2: Finding a bug](02-finding-a-bug.md) · [Part 3: Fixing it end to end](03-fixing-the-issue-end-to-end.md) · [05 Gumroad](../05-gumroad/01-understanding-the-codebase.md)
>
> **What this is:** a real walkthrough. On 15 December 2026 I (Claude, working as a new contributor) cloned the open-source Cal.com repository, worked out how it's organized, found a real bug, and fixed it on a local branch. These three files show **exactly what I did, the commands I ran and what I saw**, so you can repeat the same process on any codebase.
>
> **Repo:** <https://github.com/calcom/cal.com> · commit `ae027bb` (13 Nov 2026)

---

## Contents

1. [What Cal.com is](#1-what-calcom-is)
2. [Step 1: Clone it](#2-step-1-clone-it)
3. [Step 2: Read the docs before the code](#3-step-2-read-the-docs-before-the-code)
4. [Step 3: Identify the stack](#4-step-3-identify-the-stack)
5. [Step 4: Map the folders](#5-step-4-map-the-folders)
6. [Step 5: Install and run what you can](#6-step-5-install-and-run-what-you-can)
7. [Step 6: Trace one feature end to end: booking a meeting](#7-step-6-trace-one-feature-end-to-end-booking-a-meeting)
8. [What I learned in the first two hours](#8-what-i-learned-in-the-first-two-hours)
9. [Your turn](#9-your-turn)

---

## 1. What Cal.com is

Cal.com is a scheduling app, an open-source alternative to Calendly. You share a link like `cal.com/asha/30min`, someone picks a free slot from your calendar, and a meeting is booked, with calendar invites, video links, emails and webhooks.

It's a good learning codebase because it's **big and real**: about **7,700 files** (5,000+ TypeScript files), 100 database tables and 150+ integrations. Nobody understands all of it. You don't need to either.

---

## 2. Step 1: Clone it

The full history is huge, so I used a **shallow clone** (only the latest commit):

```bash
git clone --depth 1 https://github.com/calcom/cal.com.git calcom
cd calcom
git log -1 --format='%h %cd %s'
# ae027bb Fri Nov 13 19:35:06 2026 +0000 chore: remove unused support chat env vars from .env.example (#30478)
```

> **Tip:** `--depth 1` skips years of history, so the download is much smaller and faster. If you later need history for `git blame` or `git log`, fetch more with `git fetch --depth=500`.

---

## 3. Step 2: Read the docs before the code

I spent the first 20 minutes reading, not coding. Three files told me most of what I needed:

| File | What it told me |
|---|---|
| `README.md` | What the product does, requirements (Node, PostgreSQL, Yarn) and setup steps |
| `CONTRIBUTING.md` | **A surprise:** this repo is now **"Cal.diy", a community fork**. Cal.com's hosted product is now closed-source, so changes here don't ship to cal.com itself. Also: work only on approved issues, use `Fixes #123`, and say how you tested |
| `AGENTS.md` and `agents/commands.md` | The house rules: conventional commits (`fix:`, `feat:`), PRs under 500 lines and 10 files, Biome for linting, `TZ=UTC yarn test` for unit tests, never edit `*.generated.ts` files |

**Lesson:** the contributing guide changed my understanding of the whole project in one paragraph. Always read it first. Rules differ between projects; when you work in their repo, **their** rules win over ours.

---

## 4. Step 3: Identify the stack

I worked this out from `package.json` files and folder names:

| Layer | Technology | Where I saw it |
|---|---|---|
| Monorepo tooling | **Yarn 4 workspaces + Turborepo** | Root `package.json` (`"workspaces"`), `turbo.json` |
| Frontend + backend | **Next.js 16** (App Router and older Pages Router side by side), **React 18** | `apps/web/package.json`, `apps/web/app/`, `apps/web/pages/` |
| API between browser and server | **tRPC** (typed API calls) plus some plain REST routes | `packages/trpc/`, `apps/web/pages/api/` |
| Database | **PostgreSQL** with **Prisma** ORM | `packages/prisma/schema.prisma` |
| Styling | Tailwind CSS | `tailwind` configs |
| Tests | **Vitest** (unit), **Playwright** (end-to-end) | `vitest.config.mts`, `playwright.config.ts` |
| Lint/format | **Biome** | `biome.json` |

**What is a monorepo?** One Git repository holding several packages that depend on each other. In Cal.com, the web app (`apps/web`) imports shared code like `@calcom/lib` and `@calcom/features`, which live in `packages/`.

---

## 5. Step 4: Map the folders

I only looked at the **top two levels** at first:

```text
cal.com/
├── apps/
│   ├── web/              ← the main Next.js app (what users see)
│   ├── api/              ← public REST API (v1 and v2)
│   └── docs/
├── packages/
│   ├── features/         ← business features: bookings, event types, workflows, webhooks…
│   ├── lib/              ← small shared helpers (dates, text, URLs…)  ← my bug was here
│   ├── trpc/             ← typed API routes used by the web app
│   ├── prisma/           ← database schema and migrations
│   ├── ui/               ← shared React components (buttons, dialogs…)
│   ├── app-store/        ← 150+ integrations (Google Calendar, Zoom, Stripe…)
│   ├── emails/           ← email templates
│   └── i18n/             ← translations
├── AGENTS.md · CONTRIBUTING.md · README.md
└── turbo.json · vitest.config.mts · biome.json
```

```mermaid
flowchart LR
    subgraph apps
        WEB["apps/web<br/>Next.js pages + API routes"]
        API["apps/api<br/>public REST API"]
    end
    subgraph packages
        F["features<br/>bookings, event types,<br/>schedules, webhooks"]
        T["trpc<br/>typed API routers"]
        L["lib<br/>shared helpers"]
        UI["ui<br/>components"]
        AS["app-store<br/>integrations"]
        P["prisma<br/>schema + DB client"]
    end
    DB[(PostgreSQL)]
    WEB --> F & T & L & UI
    API --> F
    T --> F
    F --> L & AS & P
    P --> DB
```

The `AGENTS.md` file also lists the key locations, which saved time:

| I want… | Look in |
|---|---|
| A page's URL | `apps/web/app/` (App Router: folder name = URL) |
| A tRPC endpoint | `packages/trpc/server/routers/` |
| The database tables | `packages/prisma/schema.prisma` |
| Booking logic | `packages/features/bookings/` |
| UI text | `packages/i18n/locales/en/common.json` |

---

## 6. Step 5: Install and run what you can

### What I ran

```bash
yarn install --mode=skip-build
```

**Problem 1:** it failed straight away:

```text
Error: getaddrinfo ENOTFOUND repo.yarnpkg.com
```

My machine's network couldn't reach Yarn's download server, so the `yarn` command couldn't download itself. Reading `.yarnrc.yml` showed the repo **ships its own copy of Yarn** (`yarnPath: .yarn/releases/yarn-4.12.0.cjs`), so I ran that directly:

```bash
node .yarn/releases/yarn-4.12.0.cjs install --mode=skip-build
# ➤ YN0000: · Done with warnings in 2m 57s
```

**Problem 2:** some tests failed to even load:

```text
Error: Failed to resolve import "@calcom/prisma/enums"
```

Prisma generates code from the database schema, and I'd skipped that step. Fix (here and below, `yarn` means the repo's own copy, `node .yarn/releases/yarn-4.12.0.cjs`, because of problem 1):

```bash
yarn prisma generate
# ✔ Generated Prisma Enum Generator to ./enums/index.ts
```

After that, all the shared-helper tests passed:

```bash
TZ=UTC yarn vitest run packages/lib
# Test Files  45 passed (45)
#      Tests  443 passed | 1 skipped (444)
```

### What I did *not* run, and why

Running the full app (`yarn dx`) needs PostgreSQL in Docker, seed data, and many environment variables. My environment had no Docker, so I didn't run the web app in a browser. That's OK: **you don't need the whole app running to understand or fix a lot of code.** Unit tests let me run the exact code I was changing. On your laptop, with Docker installed, `yarn dx` would give you the full app.

| Setup problem | What it taught me |
|---|---|
| Yarn couldn't download itself | Read config files (`.yarnrc.yml`); the answer was in the repo |
| Missing `@calcom/prisma/enums` | Generated code is part of setup; the error message named the missing piece |
| No Docker for the database | Work at the level you can run (unit tests) and say so honestly |

---

## 7. Step 6: Trace one feature end to end: booking a meeting

I picked the most important feature: **a visitor books a meeting from someone's booking page**. I followed it with search (`Ctrl+Shift+F`) and go-to-definition (`F12`), the method from [module 01](../01-reading-code-you-didnt-write.md#5-tracing-a-feature-end-to-end).

### 7.1 The page

The URL is `cal.com/<user>/<event-type>`. In the App Router, square brackets mean "a value from the URL", so I found:

```text
apps/web/app/(booking-page-wrapper)/[user]/[type]/page.tsx
```

This file loads the event data on the server (`getServerSideProps`) and builds the page's metadata. It renders the booking UI, `BookerWebWrapper` (in `apps/web/modules/bookings/components/`), which wraps the shared `Booker` component in `packages/features/bookings/Booker/`.

### 7.2 Showing free slots

`BookerWebWrapper` calls `useScheduleForEvent(...)`, which ends in:

```ts
// apps/web/modules/schedules/hooks/useSchedule.ts (line 150)
const schedule = trpc.viewer.slots.getSchedule.useQuery(input, { … });
```

That's a **tRPC call**. The server side is in:

```text
packages/trpc/server/routers/viewer/slots/getSchedule.handler.ts
```

It works out which slots are free by combining the host's working hours, existing bookings and connected calendars.

### 7.3 Submitting the booking

When the visitor confirms, `BookerWebWrapper` uses `useBookings()`, which calls:

```ts
// packages/features/bookings/lib/create-booking.ts
export const createBooking = async (data: BookingCreateBody) => {
  const response = await post<…>("/api/book/event", data);
  return response;
};
```

That's a plain REST call to `POST /api/book/event`, handled by:

```text
apps/web/pages/api/book/event.ts
```

which checks for bots and rate limits, then calls `RegularBookingService.createBooking(...)`.

### 7.4 The service: where the real work happens

```text
packages/features/bookings/lib/service/RegularBookingService.ts   (2,692 lines)
```

I didn't read all 2,692 lines. I searched the file for the main steps instead:

| Step | Line it's called on | What it does |
|---|---|---|
| `ensureAvailableUsers(...)` | ~903 | Re-checks the slot is still free (someone may have booked it a second ago) |
| `createBooking(...)` | ~1706 | Saves the booking to the database |
| `new EventManager(...)` | ~1834 | Creates the calendar event and video link in Google/Outlook/Zoom |
| `handlePayment`, `handleWebhookTrigger` | imported at the top | Takes payment if needed, notifies webhooks |

### 7.5 The whole flow

```mermaid
sequenceDiagram
    actor V as Visitor
    participant P as [user]/[type]/page.tsx
    participant B as BookerWebWrapper + Booker
    participant S as tRPC slots.getSchedule
    participant API as POST /api/book/event
    participant RBS as RegularBookingService
    participant DB as PostgreSQL (Prisma)
    participant EM as EventManager<br/>(Google, Zoom…)

    V->>P: opens cal.com/asha/30min
    P->>B: event type data
    B->>S: getSchedule (month, timezone)
    S->>DB: availability, existing bookings
    S-->>B: free slots
    V->>B: picks a slot, fills in name + email
    B->>API: createBooking() → POST
    API->>API: bot check, rate limit
    API->>RBS: createBooking()
    RBS->>DB: ensureAvailableUsers (still free?)
    RBS->>DB: save booking
    RBS->>EM: create calendar event + video link
    RBS-->>B: booking (uid, times)
    B-->>V: "This meeting is scheduled" page
```

### 7.6 A side trip that led to my bug

While reading `page.tsx`, I noticed it calls `generateMeetingMetadata(...)` from `apps/web/app/_utils.tsx`. That's what sets the **link preview** (the title and description WhatsApp, Slack or LinkedIn show when you paste a Cal.com link). It shortens the description with a helper called `truncateOnWord`. Something in that helper looked wrong. That's [Part 2](02-finding-a-bug.md).

---

## 8. What I learned in the first two hours

- **Docs first:** `CONTRIBUTING.md` changed my picture of the whole project (it's a community fork now).
- **Map, don't memorize:** knowing that `apps/` holds apps and `packages/` holds shared code got me to the right file every time.
- **Follow the data:** page → hook → tRPC or REST call → API route → service → database. The same chain as in [module 01](../01-reading-code-you-didnt-write.md#2-how-a-web-app-fits-together), just with more files.
- **Big files are normal:** a 2,700-line service is fine to work with if you search for the steps you care about.
- **Setup problems are part of the job:** both of mine were solved by reading the error and the config files.

---

## 9. Your turn

Do this on Cal.com, or on your own project:

1. Clone it shallowly and write down the commit you're on.
2. Read `README`, `CONTRIBUTING` and any `AGENTS.md`. Write 3 rules you must follow.
3. Fill in a stack table like [section 4](#4-step-3-identify-the-stack).
4. Draw the folder map with only the top two levels.
5. Get the unit tests for one package running.
6. Trace one feature and draw the sequence diagram with real file names.

---

**Next:** [Part 2: Finding a real bug →](02-finding-a-bug.md)
