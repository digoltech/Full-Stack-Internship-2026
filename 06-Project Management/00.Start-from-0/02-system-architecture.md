# 02 · System Architecture: What the Project Is Made Of

> **00 Start from 0** · [← Terminologies](01-terminologies.md) · [Index](README.md) · [Next: Modules and features →](03-modules-and-features.md)

---

## Contents

1. [What "architecture" means](#1-what-architecture-means)
2. [The five-box picture](#2-the-five-box-picture)
3. [QuickBite's architecture](#3-quickbites-architecture)
4. [Layers: who may talk to whom](#4-layers-who-may-talk-to-whom)
5. [How the parts talk: requests and responses](#5-how-the-parts-talk-requests-and-responses)
6. [The data: what is stored](#6-the-data-what-is-stored)
7. [Third-party services](#7-third-party-services)
8. [Environments](#8-environments)
9. [From architecture to the repo folders](#9-from-architecture-to-the-repo-folders)
10. [How to discover the architecture of a new project](#10-how-to-discover-the-architecture-of-a-new-project)
11. [Good and bad: architecture mistakes interns make](#11-good-and-bad-architecture-mistakes-interns-make)

---

## 1. What "architecture" means

**Architecture is the map of the project:** which parts exist, what each is responsible for, and how they connect.

> **Real-life comparison:** a restaurant building. The **dining room** (frontend) is where guests sit. The **kitchen** (backend) cooks to recipes (business rules). The **storeroom** (database) holds ingredients (data). **Suppliers** (third-party services) deliver things you do not make. The **pass** (API) is the window where waiters and chefs hand over plates. A guest never walks into the storeroom.

Why you care: it tells you **where your change belongs** and **what it can break**.

## 2. The five-box picture

Every web or mobile product can be drawn with these five boxes. If you can draw them for your project, you understand the shape.

```mermaid
flowchart LR
    U[1 User] --> C[2 Client<br/>web or mobile app]
    C -->|API requests| S[3 Server<br/>backend and rules]
    S --> D[(4 Database)]
    S --> X[5 Third-party<br/>services]
```

| Box | Job | QuickBite example |
|---|---|---|
| 1 User | Has a goal | Meera wants dinner |
| 2 Client | Shows screens, collects input | React web app, mobile app |
| 3 Server | Applies the rules, checks who you are | Node.js API |
| 4 Database | Remembers | PostgreSQL |
| 5 Third-party | Does what we do not build | Payment gateway, maps, SMS |

## 3. QuickBite's architecture

*(An invented example. Your project's boxes will have different names.)*

```mermaid
flowchart TD
    subgraph Users
      CU[Customer]
      RO[Restaurant owner]
      DP[Delivery partner]
      AD[Admin]
    end
    subgraph Clients
      WEB[Customer web app]
      MOB[Customer and delivery mobile app]
      DASH[Restaurant dashboard]
      ADM[Admin panel]
    end
    subgraph Backend
      API[API server]
      AUTH[Auth and roles]
      ORD[Orders service]
      PAY[Payments service]
      NOTI[Notification worker]
    end
    DB[(Database)]
    CACHE[(Cache)]
    subgraph External
      PG[Payment gateway]
      MAPS[Maps and distance]
      SMS[SMS and email]
    end
    CU --> WEB
    CU --> MOB
    RO --> DASH
    DP --> MOB
    AD --> ADM
    WEB --> API
    MOB --> API
    DASH --> API
    ADM --> API
    API --> AUTH
    API --> ORD
    API --> PAY
    ORD --> DB
    AUTH --> DB
    PAY --> DB
    API --> CACHE
    PAY --> PG
    ORD --> MAPS
    NOTI --> SMS
    ORD --> NOTI
```

**How to read it:** follow the arrows. Every client talks **only to the API**. Only the backend touches the database. Only the payments service talks to the payment gateway.

## 4. Layers: who may talk to whom

Good projects have **layers**. A layer only talks to the one below it. This is exactly what an `AGENTS.md` architecture rule protects.

```mermaid
flowchart TD
    A[UI: screens and components] --> B[API client:<br/>functions that call the server]
    B -->|network| C[Routes / controllers:<br/>receive requests]
    C --> D[Services:<br/>business rules]
    D --> E[Data layer:<br/>queries and models]
    E --> F[(Database)]
```

| Layer | Allowed to | Not allowed to |
|---|---|---|
| UI | Show data, handle clicks, call the API client | Calculate prices, talk to the database |
| Routes / controllers | Read the request, call a service, return a response | Contain business rules |
| Services | Apply rules ("free delivery over ₹500") | Know about HTTP or screens |
| Data layer | Read and write the database | Decide business rules |

**Why layers?** If price rules live in one place, you fix a pricing bug **once**. If they are copied across five screens, you fix it five times and miss one.

## 5. How the parts talk: requests and responses

The client never "reaches into" the server. It **sends a request** and gets a **response**.

```mermaid
sequenceDiagram
    participant C as Customer app
    participant S as API server
    participant D as Database
    C->>S: GET /restaurants/12/menu
    S->>D: Find menu items for restaurant 12
    D-->>S: List of items
    S-->>C: 200 OK, JSON list
    C->>C: Show the menu
```

A request has: a **method** (what to do), a **URL** (what to do it to), sometimes a **body** (data), and **headers** (who you are).

| Method | Meaning | Example |
|---|---|---|
| `GET` | Read | `GET /restaurants` |
| `POST` | Create | `POST /orders` |
| `PUT` / `PATCH` | Update | `PATCH /orders/58` |
| `DELETE` | Remove | `DELETE /cart/items/3` |

A response has a **status code**:

| Code | Meaning | What to think |
|---|---|---|
| 200 / 201 | OK / created | Worked |
| 400 | Bad request | The client sent wrong data |
| 401 | Not logged in | Who are you? |
| 403 | Forbidden | You are logged in but not allowed |
| 404 | Not found | That thing does not exist |
| 500 | Server error | Our bug |

**Learn this trick:** open your browser's **Developer Tools → Network tab**, use the app, and watch the real requests. It is the fastest way to learn any project.

## 6. The data: what is stored

Data is stored in **tables**, and tables **relate** to each other.

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    RESTAURANT ||--o{ MENU_ITEM : offers
    RESTAURANT ||--o{ ORDER : receives
    ORDER ||--|{ ORDER_ITEM : contains
    MENU_ITEM ||--o{ ORDER_ITEM : "is ordered as"
    USER ||--o{ ADDRESS : has
    ORDER ||--o| DELIVERY : "is delivered by"
    ORDER ||--o| PAYMENT : "is paid by"
```

Read it aloud: *"A user places many orders. An order contains one or more order items. Each order item points to a menu item."*

| Table | Key columns (example) |
|---|---|
| `users` | id, name, phone, role |
| `restaurants` | id, name, owner_id, is_open |
| `menu_items` | id, restaurant_id, name, price (integer rupees), is_available |
| `orders` | id, user_id, restaurant_id, status, total, created_at |
| `order_items` | id, order_id, menu_item_id, qty, price_at_order |

> **Why `price_at_order`?** Menu prices change. An old order must keep the price the customer paid. This kind of detail is why you learn the *reason* behind the data, not only the columns.

## 7. Third-party services

| Need | Service type | Example for QuickBite | What lives in `.env` |
|---|---|---|---|
| Payments | Payment gateway | A card/UPI provider | API key, webhook secret |
| Maps and distance | Maps API | Estimate delivery time | Maps key |
| SMS / email | Messaging | "Your order is on its way" | Provider key |
| Hosting | Cloud | Where the app runs | Deployment credentials |
| Monitoring | Error tracker | Alerts when the app crashes | DSN or token |

**Rules:** never put these keys in code; never paste them into AI tools; use **test mode** keys on local and staging.

## 8. Environments

```mermaid
flowchart LR
    L[Local:<br/>your computer] --> D[dev / staging:<br/>team test copy]
    D --> P[Production:<br/>real users]
```

| Environment | Data | Keys | Who breaks it | Who can deploy |
|---|---|---|---|---|
| Local | Fake | Test keys | You, freely | You |
| Dev / staging | Fake or copied and cleaned | Test keys | The team | After PR merge |
| Production | **Real customers** | **Live keys** | Nobody, please | Manager only |

Matches our Git rules: `main` = production (manager-only merge and deploy), `dev` = staging.

## 9. From architecture to the repo folders

A typical QuickBite repo (an example, not your real layout):

```text
quickbite/
├── frontend/              ← Client: screens
│   └── src/
│       ├── components/    ← reusable pieces (FoodCard, Button)
│       ├── pages/         ← screens (Home, Cart, Checkout)
│       └── api/           ← functions that call the backend
├── backend/               ← Server
│   └── src/
│       ├── routes/        ← endpoints
│       ├── services/      ← business rules (cart.js, coupons.js)
│       ├── models/        ← table shapes
│       └── jobs/          ← background work (send SMS)
├── db/migrations/         ← saved database changes
├── docs/                  ← architecture and decisions
├── .env.example           ← safe list of settings (no secrets)
├── AGENTS.md              ← rules for AI tools
└── README.md              ← start here
```

**Map architecture to folders:** write each box from section 3 next to the folder that holds it. That is the most useful note you can make in week 1.

## 10. How to discover the architecture of a new project

```mermaid
flowchart TD
    A[1 Read README and docs/] --> B[2 Look at the top-level folders]
    B --> C[3 Read package.json or equivalent:<br/>which frameworks?]
    C --> D[4 Read .env.example:<br/>which outside services?]
    D --> E[5 Run it locally]
    E --> F[6 Use the app with the Network tab open]
    F --> G[7 Draw the five boxes]
    G --> H[8 Ask the lead to correct your drawing]
```

Step 8 is the clever one: **a wrong drawing is a great question.** "Is this right?" gets a better answer than "How does it work?".

## 11. Good and bad: architecture mistakes interns make

| ❌ Bad | ✅ Good | Why |
|---|---|---|
| Calculate the total price in the UI screen | Call the server's pricing service | Prices must be right and secure; users can edit the UI |
| Check "is admin?" only by hiding a button | Check the role **on the server** too | Hidden buttons are not security |
| Call the database from a screen component | Go through API → service → data | Layers keep code fixable |
| Copy a price rule to three files | One service, called from three places | Fix once |
| Save the live payment key in the code | Put it in `.env`, read it at runtime | Secrets leak from code |
| Test on production | Test on local or staging | Real customers get real mistakes |

## Try it on your project

1. Draw the **five boxes** with your project's real names.
2. List the **third-party services** from `.env.example`.
3. Open the **Network tab**, perform one action, write down the endpoint, method and status code.
4. Show your lead and ask what you got wrong.

---

**Next:** [Modules and features →](03-modules-and-features.md)
