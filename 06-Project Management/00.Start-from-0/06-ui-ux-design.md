# 06 · UI/UX Design: How Screens Are Designed and Built

> **00 Start from 0** · [← Role flows](05-role-flows.md) · [Index](README.md) · [Next: Brand kit →](07-brand-kit.md)

---

## Contents

1. [UI vs UX](#1-ui-vs-ux)
2. [From idea to screen: the design process](#2-from-idea-to-screen-the-design-process)
3. [Wireframes, mockups, prototypes](#3-wireframes-mockups-prototypes)
4. [The design system: why every screen matches](#4-the-design-system-why-every-screen-matches)
5. [Every screen has more than one state](#5-every-screen-has-more-than-one-state)
6. [Layout, spacing and responsive design](#6-layout-spacing-and-responsive-design)
7. [Forms and errors](#7-forms-and-errors)
8. [Accessibility basics](#8-accessibility-basics)
9. [Reading a design file and handing off to code](#9-reading-a-design-file-and-handing-off-to-code)
10. [Building a screen from a design, step by step](#10-building-a-screen-from-a-design-step-by-step)
11. [Good and bad UX examples](#11-good-and-bad-ux-examples)
12. [Design review checklist](#12-design-review-checklist)

---

## 1. UI vs UX

| | **UI** (User Interface) | **UX** (User Experience) |
|---|---|---|
| About | What it **looks** like and what you can touch | How it **feels** to get something done |
| Examples | Colours, buttons, icons, spacing | How many taps to reorder; whether errors help |
| Question | "Is it clear and consistent?" | "Is it easy, fast and not frustrating?" |

> **Real-life comparison:** a restaurant. UI is the menu card design and the tables. UX is how long you wait, whether the waiter understands you, and whether paying is easy. A beautiful menu in a restaurant where nobody brings your food is bad UX.

A screen can be **pretty and unusable**, or **plain and perfect**. Aim for clear first, then pretty.

## 2. From idea to screen: the design process

```mermaid
flowchart LR
    A[1 Understand the user<br/>and the problem] --> B[2 Map the flow<br/>file 04]
    B --> C[3 Sketch and wireframe]
    C --> D[4 Mockup using<br/>the design system]
    D --> E[5 Clickable prototype]
    E --> F[6 Test with real people]
    F --> G{Works?}
    G -- no --> C
    G -- yes --> H[7 Handoff to developers]
    H --> I[8 Build, review,<br/>check against the design]
```

As an intern you mostly work at steps **7 and 8**: take a design and build it correctly. But knowing steps 1 to 6 explains **why** the design is the way it is.

## 3. Wireframes, mockups, prototypes

| Stage | Looks like | Purpose | Cost to change |
|---|---|---|---|
| **Sketch** | Pen on paper | Explore ideas | Nothing |
| **Wireframe** | Grey boxes and labels | Agree **layout and content** | Very low |
| **Mockup** | Full colour, real fonts and images | Agree **look** | Low |
| **Prototype** | Clickable mockup | Test the **flow** | Medium |
| **Built screen** | Real code | Ship | High |

![Checkout wireframe with three states](images/checkout-wireframe.svg)

*An illustration of a wireframe for one checkout screen in three states. Not a real screen.*

**Why start grey?** If colour is missing, people discuss **structure** instead of "I don't like that blue". Fix structure first.

## 4. The design system: why every screen matches

A **design system** is the shared kit: **tokens** (colours, spacing, type sizes), **components** (button, input, card), and **rules** for using them.

```mermaid
flowchart TD
    B[Brand kit:<br/>logo, colours, fonts, tone] --> T[Design tokens:<br/>named values]
    T --> C[Components:<br/>Button, Input, FoodCard]
    C --> P[Patterns:<br/>Checkout form, Order card]
    P --> S[Screens]
```

| Level | Example (QuickBite) |
|---|---|
| **Token** | `color-primary = #C2410C`, `space-4 = 16px`, `radius-md = 8px` |
| **Component** | `Button` with variants: primary, secondary, danger; states: default, hover, disabled, loading |
| **Pattern** | "Address form" = Input + Input + Select + Button |
| **Screen** | Checkout = Cart summary + Address form + Payment options |

**Rule for developers:** use the **component**, not a new copy. If a button is missing a variant, **ask** (do not paste a one-off style).

Example of a token in code (CSS variables):

```css
:root {
  --color-primary: #C2410C;
  --color-text: #1F2937;
  --space-4: 16px;
  --radius-md: 8px;
}
.btn-primary { background: var(--color-primary); color: #fff; padding: var(--space-4); border-radius: var(--radius-md); }
```

Change the colour **once** in the token and **every** button follows.

## 5. Every screen has more than one state

A design file often shows only the **happy** state. Real users meet all of these. **Always ask for, or design, all of them.**

```mermaid
flowchart LR
    A[Loading] --> B[Content]
    A --> C[Empty]
    A --> D[Error]
    B --> E[Partial or long content]
    B --> F[Success after an action]
```

| State | QuickBite "Order history" screen shows |
|---|---|
| **Loading** | Grey placeholder cards (not a blank white page) |
| **Content** | List of orders |
| **Empty** | "No orders yet" + a "Browse restaurants" button |
| **Error** | "Couldn't load your orders. Try again" + a retry button |
| **Long content** | A restaurant name with 60 characters is cut with `...`, not breaking the layout |
| **Success** | After reordering: "Items added to cart" with a link to the cart |

A new intern's screen usually forgets **Empty** and **Error**. Reviewers always look for them.

## 6. Layout, spacing and responsive design

**A grid and a spacing scale** keep things tidy. Use a fixed scale, not random numbers:

| Token | Value | Use |
|---|---|---|
| `space-1` | 4px | Tiny gaps |
| `space-2` | 8px | Between an icon and its label |
| `space-3` | 12px | Inside small components |
| `space-4` | 16px | Standard padding |
| `space-6` | 24px | Between groups |
| `space-8` | 32px | Between sections |

**Responsive** means the same screen works on phone, tablet and desktop.

```mermaid
flowchart LR
    M[Mobile<br/>about 360 to 480 px<br/>one column] --> T[Tablet<br/>about 768 px<br/>two columns] --> D[Desktop<br/>1024 px and up<br/>side panels]
```

| Rule | Why |
|---|---|
| **Design mobile first** | Most food orders happen on phones |
| Touch targets at least **44 by 44 px** | Fingers are bigger than cursors |
| Test at 360px, 768px and 1280px wide | Catches broken layouts |
| Do not rely on hover | Phones have no hover |
| Text must wrap, not overflow | Long names exist |

## 7. Forms and errors

Forms are where users give up. Be kind.

| ✅ Do | ❌ Don't |
|---|---|
| A **visible label** for every field | Only a placeholder as the label (it vanishes while typing) |
| Validate when the user **leaves** the field | Show red errors before they started typing |
| Say **what is wrong and how to fix it** | "Invalid input" |
| Keep what they typed after an error | Clear the form |
| Disable the button while sending, show progress | Allow double-tap payments |
| Ask only what you need | Ask for 12 fields at signup |

**Error message examples**

| ❌ | ✅ |
|---|---|
| Error 400 | We couldn't place your order. Check your address and try again |
| Invalid phone | Enter a 10-digit mobile number, like 9876543210 |
| Payment failed!!! | Your payment didn't go through. Nothing was charged. Try again or use another method |

Never blame the user, and always offer a next step.

## 8. Accessibility basics

Accessibility (a11y) means people with different abilities can use it. It also helps everyone (sunlight on a phone, one hand holding food).

| Basic | What to do | How to check |
|---|---|---|
| **Colour contrast** | Normal text at least **4.5:1** against its background; large text at least 3:1 | A contrast checker; see the [brand kit](07-brand-kit.md#4-checking-contrast-yourself) |
| **Do not use colour alone** | Add an icon or text to errors, not only red | Look at the screen in greyscale |
| **Labels and alt text** | Every input has a label; meaningful images have `alt` | Read the HTML; use a screen reader once |
| **Keyboard** | Everything works with Tab and Enter; focus is visible | Unplug the mouse for 2 minutes |
| **Text size** | Layout works when text is enlarged | Increase the browser font size |
| **Touch targets** | At least 44 by 44 px | Measure in dev tools |

## 9. Reading a design file and handing off to code

Most teams keep designs in a design tool (Figma is common). ⚠️ Your project may use a different one; ask your lead where the files are and whether you have access.

What to look for in a design file:

| Look at | To learn |
|---|---|
| **Pages and frames** | The list of screens and states |
| **Components panel** | The reusable pieces; use their names in code |
| **Styles / variables** | The tokens: colours, text styles, spacing |
| **Inspect or Dev mode** | Exact sizes, spacing, colours, font |
| **Prototype arrows** | The intended flow |
| **Comments** | Open questions and decisions |

## 10. Building a screen from a design, step by step

```mermaid
flowchart TD
    A[1 Read the issue and open the design] --> B[2 List the states:<br/>loading, empty, error, content]
    B --> C[3 List the components needed;<br/>reuse existing ones]
    C --> D[4 Build the structure in HTML or components]
    D --> E[5 Apply tokens, not raw numbers]
    E --> F[6 Connect real data and the API]
    F --> G[7 Handle states and errors]
    G --> H[8 Test at 360, 768, 1280 px]
    H --> I[9 Check accessibility]
    I --> J[10 Compare with the design side by side]
    J --> K[11 PR with screenshots of every state]
```

**Your PR for a UI change should include screenshots:** each state, on mobile and desktop. (Many projects, for example Gumroad in the [codebase course](../codebase-course/05-gumroad/03-fixing-the-issue-end-to-end.md), will not accept a UI PR without them.)

## 11. Good and bad UX examples

| Situation | ❌ Bad | ✅ Good |
|---|---|---|
| Add to cart | Nothing visible happens | Cart count changes and a small message appears |
| Loading menu | Blank white screen | Grey placeholders, then content |
| Out-of-stock item | Allowed to add, error at checkout | Shown as "Unavailable", cannot be added |
| Button text | "Submit" | "Place order" (says what happens) |
| Destructive action | "Delete" does it at once | Confirms: "Remove 3 items from your cart?" with named buttons |
| Long wait | Spinner forever | After 10 seconds: "Taking longer than usual" + retry |
| Success | Redirects silently | "Order placed!" with the next step |

## 12. Design review checklist

Use it on your own work **before** asking for review.

- [ ] Matches the design and the design system (components and tokens)
- [ ] All states done: loading, empty, error, content
- [ ] Works at 360px, 768px and 1280px
- [ ] Text contrast at least 4.5:1; not colour-only
- [ ] Every input has a label; errors say how to fix
- [ ] Buttons say what they do and can be tapped (44 px)
- [ ] Brand rules followed ([next file](07-brand-kit.md))
- [ ] Screenshots attached to the PR

## Try it on your project

1. Find the **design files** (or ask where they are). Write down the tool and the link.
2. List the **tokens and components** you find (aim for 5 each).
3. Take one screen and list its **states**. Which ones are missing from the design?
4. Check one screen at **360px wide** and note what breaks.

---

**Next:** [Brand kit →](07-brand-kit.md)
