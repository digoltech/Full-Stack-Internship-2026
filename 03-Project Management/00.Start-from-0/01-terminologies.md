# 01 · Terminologies: The Words You Will Hear

> **00 Start from 0** · [← Index](README.md) · [Next: System architecture →](02-system-architecture.md)
>
> **How to use this file:** do not memorise it. Read it once, then come back when a word confuses you. Every entry has **What it is**, **Where you meet it**, and **What it is for**, and they share the QuickBite example.

---

## Contents

1. [Product words](#1-product-words)
2. [Architecture words](#2-architecture-words)
3. [Frontend words](#3-frontend-words)
4. [Backend and data words](#4-backend-and-data-words)
5. [Working-on-a-team words](#5-working-on-a-team-words)
6. [Design words](#6-design-words)
7. [Environment and release words](#7-environment-and-release-words)
8. [Quality and safety words](#8-quality-and-safety-words)
9. [Quick matching game](#9-quick-matching-game)

---

## 1. Product words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **Product** | The thing the company offers. QuickBite is the product | Everywhere | Everyone works towards it |
| **User** | Anyone who uses the product | Analytics, support tickets | Decides what we build |
| **Role** | A type of user with specific permissions: customer, restaurant owner, delivery partner, admin | Login, menus, API checks | Controls who sees and does what |
| **Feature** | One thing the product can do: "apply a coupon" | Issues, release notes | The unit of product work |
| **Module** | A group of related features and code: "Cart", "Orders" | Folder names, architecture diagrams | Keeps the project organised |
| **Requirement** | What the feature must do, written down | The issue description | Tells you what "done" means |
| **User story** | A requirement in one sentence: *As a customer, I want to apply a coupon so that I pay less* | Issues, boards | Keeps the user's goal visible |
| **Acceptance criteria** | A checklist that proves the story is done | Bottom of an issue | You and the reviewer test against it |
| **MVP** | Minimum Viable Product: the smallest version worth releasing | Planning meetings | Stops us building everything at once |
| **Backlog** | The list of work not started yet | Project board | Where tasks wait |
| **Sprint** | A short fixed period (often 1 to 2 weeks) with chosen tasks | Boards, standups | Gives the team a rhythm |
| **Stakeholder** | Anyone who cares about the outcome: client, manager, support | Meetings | People whose needs shape the work |

## 2. Architecture words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **System** | All the parts working together | Docs | The whole picture |
| **Architecture** | How the parts are arranged and talk to each other | Diagrams, `README`, `AGENTS.md` | Tells you where code belongs |
| **Client** | The thing the user touches: browser, phone app | "Client app" | Shows screens, collects input |
| **Server** | A computer program that answers requests | Backend code | Holds the rules and talks to the database |
| **Frontend** | Client-side code (what you see) | `frontend/`, `web/`, `app/` | Screens and interaction |
| **Backend** | Server-side code (what you do not see) | `backend/`, `server/`, `api/` | Business rules, data, security |
| **Full stack** | Both frontend and backend | Job titles | Someone who can work on both |
| **Database (DB)** | Organised storage for data | `db/`, migrations | Remembers orders, users, menus |
| **API** | A set of doors the backend offers so others can ask it to do things | `routes/`, API docs | How the frontend talks to the backend |
| **Endpoint** | One door of the API: `POST /orders` | Network tab, API docs | One action or lookup |
| **Request / Response** | The question sent and the answer returned | Browser dev tools | The basic conversation |
| **Service** | A piece of backend logic: "payment service" | `services/` | Keeps rules out of the UI |
| **Third-party service** | Someone else's service we use: payments, maps, SMS | `.env` keys, docs | Do not build what you can rent |
| **Monolith** | One big deployable app | Small projects | Simple to start |
| **Microservices** | Many small apps working together | Big projects | Teams work independently |

## 3. Frontend words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **HTML / CSS / JavaScript** | Structure / look / behaviour of a web page | Every web project | The three building blocks |
| **Component** | A reusable piece of UI: a button, a food card | `components/` | Build once, use everywhere |
| **Page / Screen / Route** | A whole view with its own address | `pages/`, `routes` | One place users can go |
| **State** | Data the screen is remembering right now: cart items | React `useState`, stores | Makes the UI change |
| **Props** | Data passed into a component by its parent | Component code | Customises a component |
| **Framework / Library** | Ready-made code to build with (React, Vue, Next.js) | `package.json` | Saves time |
| **Responsive** | Layout that adapts to screen size | CSS, design files | Phone, tablet, desktop all work |
| **Form validation** | Checking input before sending | Forms | Stops bad data early |

## 4. Backend and data words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **Authentication (auth)** | Proving who you are (login) | Login screens | Know the user |
| **Authorisation** | Checking what you may do | Role checks | Customers cannot open the admin panel |
| **Token / Session** | Proof that you are logged in | Cookies, headers | Keeps you logged in |
| **Schema / Model** | The shape of stored data: an Order has items, total, status | `models/`, `schema` | The blueprint of the data |
| **Table / Record** | Table: a list of one kind of thing; record: one row | Database tools | Where data lives |
| **Migration** | A saved, versioned change to the database structure | `migrations/` | Change the database safely, together |
| **Query** | A question asked to the database | SQL, ORM code | Fetch or change data |
| **CRUD** | Create, Read, Update, Delete | API design | The four basic data actions |
| **Business logic** | The rules of the product: "free delivery over ₹500" | `services/` | The valuable part of the code |
| **Validation** | Server-side checks of incoming data | API code | Never trust the client |
| **Webhook** | A message another service sends **to us** when something happens ("payment succeeded") | Payment settings | Learn about events |
| **Queue / Background job** | Work done later, not while the user waits (send email) | Job workers | Keeps the app fast |
| **Cache** | A quick copy of data so we do not ask again | Config | Speed |

## 5. Working-on-a-team words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **Repository (repo)** | The project's folder tracked by Git | GitHub | One home for the code |
| **Branch / Commit / PR** | Separate line of work / saved change / request to merge it | The [Git course](../git-course/README.md) | The core teamwork loop |
| **Issue / Ticket** | A written task or bug | GitHub Issues, board | The unit of work |
| **Code review** | A teammate reads your change before it merges | PR comments | Catches mistakes, spreads knowledge |
| **CI/CD** | Robots that test (CI) and deploy (CD) on every change | Actions tab | Quality and speed |
| **Standup** | A 5-minute update: done, next, blocked | Chat or call | Keeps the team in sync |
| **Lead / Maintainer** | The person who reviews and decides on a project | Project README | Your first person to ask |
| **Documentation (docs)** | Written explanation of the project | `docs/`, README | Learn without interrupting people |
| **Technical debt** | Shortcuts that make future work harder | Comments like `TODO` | Explains why some code is messy |

## 6. Design words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **UI** | User Interface: what the user sees and touches | Design files, frontend | Looks and controls |
| **UX** | User Experience: how it feels to get something done | Research, flows | Easy, quick, not confusing |
| **Wireframe** | A rough black-and-white layout | Design tool | Agree structure before decoration |
| **Mockup / Prototype** | Full-colour design / clickable version | Figma | See and test before building |
| **Design system** | Shared rules and parts: colours, fonts, components | Figma, Storybook | Every screen looks consistent |
| **Brand kit** | Logo, colours, fonts, tone of voice | [File 07](07-brand-kit.md) | The product looks and sounds like one company |
| **Design token** | A named design value: `color-primary` | CSS variables | Change a colour in one place |
| **Accessibility (a11y)** | Making it usable by everyone, including people with disabilities | Contrast, labels | Legal, ethical, and good business |
| **Empty / loading / error state** | What a screen shows with no data / while waiting / when it fails | Design files | Real users see these often |

## 7. Environment and release words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **Environment** | A place the app runs: local, dev, staging, production | `.env`, deployment | Test safely before real users |
| **Local** | Your own computer | `localhost:3000` | Where you build |
| **Staging** | A copy of production used for testing | Team URL | Final check |
| **Production (prod)** | The live app real users use | Real domain | Where mistakes cost money |
| **`.env` file** | Secret settings for one environment | Project root, never committed | Keys, passwords, URLs |
| **Deploy** | Put a version where users can reach it | CD pipeline | Release |
| **Release / Version / Tag** | A numbered snapshot: `v1.2.0` | Git tags | Know what is live |
| **Rollback** | Go back to the previous version | Incident | Undo a bad release |
| **Hotfix** | An urgent fix for production | Branch `hotfix/...` | Stop damage fast |
| **Feature flag** | A switch that turns a feature on or off | Config | Release safely |

## 8. Quality and safety words

| Word | What it is | Where you meet it | What it is for |
|---|---|---|---|
| **Bug** | The product does something wrong | Issues | Gets fixed |
| **Test** | Code that checks other code | `test/` | Catch bugs early |
| **Unit / Integration / E2E test** | One function / several parts together / the whole user journey | Test folders | Different levels of safety |
| **Lint / Format** | Automatic checks of style and mistakes | CI | Consistent, clean code |
| **Log** | A written record of what the program did | Server output | Find out what went wrong |
| **Edge case** | A rare, unusual input: empty cart, ₹0 price | Test cases | Where bugs hide |
| **Regression** | Something that used to work breaks | Test failures | Why we keep tests |
| **Secret** | A key or password | `.env` | **Never** share or commit |
| **PII** | Personal information: names, phones, addresses | Databases | Protect it, never paste into AI tools |

## 9. Quick matching game

Match each QuickBite sentence to a word. Answers below.

1. "Asha, the manager, can see all restaurants; a customer cannot."
2. "When the customer taps Pay, the app asks the server to create the order."
3. "We use a payment company's system instead of storing card numbers ourselves."
4. "The food card appears on three screens."
5. "Changing the Orders table needs a saved, versioned change."
6. "Show the order is late, only for 10% of users at first."
7. "The order says 'Paid' even though payment failed, only when the cart is empty."

<details><summary><b>Answers</b></summary>

1. Authorisation / role
2. Request to an endpoint (API)
3. Third-party service
4. Component
5. Migration
6. Feature flag
7. Bug in an edge case

</details>

## Try it on your project

Pick a project and write **10 words from this file** with the *real* example from your project. Example: "Component: `FoodCard.jsx`. Used on the Home, Search and Restaurant screens."

---

**Next:** [System architecture →](02-system-architecture.md)
