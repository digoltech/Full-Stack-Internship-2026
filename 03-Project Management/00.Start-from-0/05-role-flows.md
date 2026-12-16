# 05 · Role Flows: Who Can Do What

> **00 Start from 0** · [← Flows](04-flows.md) · [Index](README.md) · [Next: UI/UX design →](06-ui-ux-design.md)

---

## Contents

1. [What a role is](#1-what-a-role-is)
2. [QuickBite's roles](#2-quickbites-roles)
3. [Permission matrix](#3-permission-matrix)
4. [One order, five people](#4-one-order-five-people)
5. [Role flow: Customer](#5-role-flow-customer)
6. [Role flow: Restaurant owner](#6-role-flow-restaurant-owner)
7. [Role flow: Delivery partner](#7-role-flow-delivery-partner)
8. [Role flow: Admin](#8-role-flow-admin)
9. [How roles are enforced in code](#9-how-roles-are-enforced-in-code)
10. [Role mistakes and how to test for them](#10-role-mistakes-and-how-to-test-for-them)
11. [Roles inside our own team](#11-roles-inside-our-own-team)

---

## 1. What a role is

A **role** is a hat a user wears. It decides **which screens they see** and **which actions they may do**. The same product looks different to each role.

> **Real-life comparison:** in a restaurant, the guest can order and pay, the chef can see tickets and cook, the manager can refund and see sales. A guest walking into the kitchen is stopped. That stopping is **authorisation**.

Two ideas, never mix them up:

| Idea | Question | Example |
|---|---|---|
| **Authentication** | Who are you? | Log in with OTP |
| **Authorisation** | What may you do? | Only admins refund |

## 2. QuickBite's roles

```mermaid
flowchart TD
    G[Guest:<br/>not logged in] -->|sign up| C[Customer]
    C -.same person may also be.-> X[Other roles are<br/>separate accounts]
    RO[Restaurant owner<br/>and staff]
    DP[Delivery partner]
    AD[Admin]
    SA[Super admin]
    AD --> SA
```

| Role | Who | Main goal |
|---|---|---|
| **Guest** | Not logged in | Browse; must log in to order |
| **Customer** | Hungry person | Order food, pay, track, review |
| **Restaurant owner / staff** | Runs a restaurant | Receive orders, manage menu, set availability |
| **Delivery partner** | Rider | Pick up and deliver orders |
| **Admin** | QuickBite support and operations | Resolve problems, manage platform |
| **Super admin** | A very small group | Settings, other admins, risky actions |

## 3. Permission matrix

The **permission matrix** is the single most useful table for roles. ✅ allowed, ❌ not allowed, 🔸 only their own.

| Action | Guest | Customer | Restaurant | Delivery | Admin |
|---|---|---|---|---|---|
| Browse restaurants and menus | ✅ | ✅ | ✅ | ✅ | ✅ |
| Add to cart | ✅ (local) | ✅ | ❌ | ❌ | ❌ |
| Place an order | ❌ | ✅ | ❌ | ❌ | ❌ |
| See an order | ❌ | 🔸 own | 🔸 their restaurant's | 🔸 assigned | ✅ all |
| Accept or reject an order | ❌ | ❌ | 🔸 their restaurant's | ❌ | ✅ |
| Edit menu and prices | ❌ | ❌ | 🔸 own menu | ❌ | ✅ |
| Mark picked up / delivered | ❌ | ❌ | ❌ | 🔸 assigned | ✅ |
| Cancel an order | ❌ | 🔸 before accepted | ❌ | ❌ | ✅ |
| Issue a refund | ❌ | ❌ | ❌ | ❌ | ✅ |
| Create coupons | ❌ | ❌ | ❌ | ❌ | ✅ |
| See sales reports | ❌ | ❌ | 🔸 own | ❌ | ✅ |
| Create or change admins | ❌ | ❌ | ❌ | ❌ | ❌ (super admin only) |

**Read the "🔸 only their own" cells carefully.** They cause the most bugs: a customer must not see **another customer's** order just by changing the number in the URL.

## 4. One order, five people

The same order from five points of view. Each person's journey meets the others at **hand-off points**.

```mermaid
sequenceDiagram
    participant C as Customer
    participant S as System
    participant R as Restaurant
    participant D as Delivery partner
    participant A as Admin
    C->>S: Place and pay for order
    S->>R: New order alert
    R->>S: Accept (cooking time 20 min)
    S->>C: "Restaurant is preparing"
    R->>S: Ready for pickup
    S->>D: Pickup request
    D->>S: Picked up
    S->>C: "On the way" with map
    D->>S: Delivered
    S->>C: "Delivered, rate your meal"
    Note over C,A: If anything goes wrong at any step, Admin can step in
    C-->>A: "My food never arrived"
    A->>S: Investigate and refund
```

## 5. Role flow: Customer

```mermaid
flowchart TD
    A[Open app] --> B[Browse and search]
    B --> C[Log in when ordering]
    C --> D[Cart, coupon, address]
    D --> E[Pay]
    E --> F[Track order]
    F --> G{Delivered?}
    G -- yes --> H[Rate and reorder]
    G -- problem --> I[Contact support / request refund]
    F --> J[Cancel while still allowed]
```

Customer screens: Home, Search, Restaurant, Cart, Checkout, Order tracking, Order history, Profile, Support.

## 6. Role flow: Restaurant owner

```mermaid
flowchart TD
    A[Log in to dashboard] --> B[Open or close the restaurant]
    B --> C[New order alert]
    C --> D{Can we make it?}
    D -- no --> E[Reject with reason]
    D -- yes --> F[Accept and set cooking time]
    F --> G[Cook]
    G --> H[Mark ready for pickup]
    H --> I[Hand over to delivery partner]
    A --> J[Manage menu:<br/>items, prices, availability]
    A --> K[View today's orders and earnings]
```

Important: an item marked **unavailable** must **disappear** from customer carts, quickly. This is a cross-role effect, a favourite source of bugs.

## 7. Role flow: Delivery partner

```mermaid
flowchart TD
    A[Log in to app] --> B[Go online]
    B --> C[Receive a pickup request]
    C --> D{Accept?}
    D -- no --> B
    D -- yes --> E[Go to restaurant]
    E --> F[Confirm pickup]
    F --> G[Go to customer, share live location]
    G --> H[Hand over, confirm delivered]
    H --> I[See earnings]
    I --> B
```

Privacy note: the partner sees the customer's **delivery address and first name**, not their full profile.

## 8. Role flow: Admin

```mermaid
flowchart TD
    A[Log in to admin panel] --> B[Dashboard: orders, issues, sales]
    B --> C[Handle a complaint]
    C --> D{What happened?}
    D -- late or missing --> E[Check order timeline and delivery]
    D -- wrong food --> F[Contact restaurant]
    E --> G{Refund?}
    F --> G
    G -- yes --> H[Issue refund,<br/>record the reason]
    G -- no --> I[Reply to customer]
    B --> J[Manage restaurants and coupons]
    B --> K[View reports]
```

Every admin action should leave an **audit trail** (who did what, when, why), because admins can touch money and personal data.

## 9. How roles are enforced in code

```mermaid
flowchart TD
    A[Request arrives with a token] --> B{Token valid?<br/>Authentication}
    B -- no --> C[401 Not logged in]
    B -- yes --> D{Role allowed for<br/>this endpoint?}
    D -- no --> E[403 Forbidden]
    D -- yes --> F{Owns this record?<br/>for own-only actions}
    F -- no --> G[403 or 404]
    F -- yes --> H[Do the action]
```

Three checks, **in the server**, every time:

1. **Is the user logged in?**
2. **Does the role allow this action?** (matrix above)
3. **Does the user own this record?** (their order, their restaurant)

**Never rely on the UI.** Hiding the "Refund" button from customers is for politeness; the **server must refuse** a customer's refund request. Anyone can send requests without the UI.

## 10. Role mistakes and how to test for them

| ❌ Mistake | Why it is serious | ✅ Test |
|---|---|---|
| Customer opens `/orders/57`, then `/orders/58` and sees someone else's order | Leaks personal data | Log in as customer A; request an order of customer B; expect 403 or 404 |
| Role is read from a field the client sends | User makes themselves admin | Send `role: "admin"` in the request; server must ignore it |
| Only the UI hides the admin panel | Direct URL works | Open the admin URL as a customer; expect 403 |
| Restaurant A edits restaurant B's menu | Business damage | Try it with a restaurant A token |
| Deleted or disabled user still has a valid token | Ex-staff keep access | Disable a user; their old token must stop working |

**Habit:** when you add an endpoint, write a test for **each role** in the matrix: allowed, refused, and "not mine".

## 11. Roles inside our own team

The same idea applies to **how we work** (from the [Git course](../git-course/07-project-workflow-management.md)):

| Team role | Can |
|---|---|
| **Intern** | Branch, commit, open PRs into `dev` |
| **Lead intern** | Review and approve PRs into `dev`, keep the board tidy |
| **Manager** | Merge `dev` into `main`, deploy to production, approve risky changes |

You wear the **intern** hat. Know what you may do alone, what needs review, and what only the manager may do.

## Try it on your project

1. List the **roles** in your project and write the **permission matrix** for 8 actions.
2. Pick one "🔸 only their own" action and describe how you would **test** that user A cannot do it to user B's data.
3. Find in the code where roles are checked. Is it on the server?

---

**Next:** [UI/UX design →](06-ui-ux-design.md)
