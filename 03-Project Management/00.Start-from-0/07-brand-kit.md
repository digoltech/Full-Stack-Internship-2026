# 07 · Brand Kit: Looking and Sounding Like One Company

> **00 Start from 0** · [← UI/UX design](06-ui-ux-design.md) · [Index](README.md) · [Next: Exercises and quiz →](08-exercises-and-quiz.md)
>
> **Important:** the QuickBite brand below is **invented for teaching**. Your real projects have their own brand kit. Ask your lead for it, and **never** make up or change brand elements yourself.

---

## Contents

1. [What a brand kit is](#1-what-a-brand-kit-is)
2. [What goes in a brand kit](#2-what-goes-in-a-brand-kit)
3. [QuickBite's brand kit (example)](#3-quickbites-brand-kit-example)
4. [Checking contrast yourself](#4-checking-contrast-yourself)
5. [Typography](#5-typography)
6. [Logo rules](#6-logo-rules)
7. [Voice and tone, with examples](#7-voice-and-tone-with-examples)
8. [Images and icons](#8-images-and-icons)
9. [From brand kit to code](#9-from-brand-kit-to-code)
10. [Brand mistakes interns make](#10-brand-mistakes-interns-make)
11. [Where to find the brand kit on a real project](#11-where-to-find-the-brand-kit-on-a-real-project)
12. [Brand checklist](#12-brand-checklist)

---

## 1. What a brand kit is

A **brand kit** is the set of rules and assets that make a product look, feel and sound like **one company**, wherever you meet it: app, website, email, receipt, social post.

> **Real-life comparison:** a delivery rider's uniform and bag. You recognise the company before you read its name, because the colour, logo and tone stay the same.

```mermaid
flowchart TD
    B[Brand kit] --> L[Logo]
    B --> C[Colours]
    B --> T[Typography]
    B --> V[Voice and tone]
    B --> I[Imagery and icons]
    B --> R[Usage rules]
    C --> DT[Design tokens in code]
    T --> DT
    DT --> UI[Every screen]
```

Why developers care: **brand rules decide your CSS values and your UI text.** A wrong shade of orange is a bug, just like a wrong total.

## 2. What goes in a brand kit

| Part | Contains | Used for |
|---|---|---|
| **Logo** | Main logo, small icon version, colour and mono versions, clear space, minimum size | App icon, header, emails |
| **Colours** | Primary, secondary, neutrals, status colours, with exact codes | Buttons, text, backgrounds |
| **Typography** | Font families, sizes, weights, line heights | All text |
| **Voice and tone** | How we speak: words to use and avoid | Buttons, errors, emails |
| **Imagery** | Photo style, illustration style, icon set | Food photos, empty states |
| **Usage rules** | Do and don't examples | Avoid misuse |

## 3. QuickBite's brand kit (example)

![QuickBite example logo](images/quickbite-logo.svg)

*Invented logo for teaching. Do not use it for anything real.*

![QuickBite example colour palette](images/brand-palette.svg)

| Colour | Hex | Token name | Use it for |
|---|---|---|---|
| Primary | `#C2410C` | `--color-primary` | Main buttons, links, key highlights |
| Primary bright | `#E8590C` | `--color-primary-bright` | Large graphics and big headings **only** (too light for small text) |
| Ink | `#1F2937` | `--color-text` | Body text |
| Muted | `#4B5563` | `--color-text-muted` | Secondary text |
| Cream | `#FFF4E6` | `--color-bg` | Page background |
| Success | `#15803D` | `--color-success` | "Delivered", "Payment successful" |
| Error | `#B91C1C` | `--color-error` | Errors, failures |
| Info | `#2563EB` | `--color-info` | Tips and notices |

**Rules:**
- Primary is for **one main action per screen**. Not everything is primary.
- Never invent a new shade. Ask for a token.
- Never use colour as the **only** signal (add text or an icon).

## 4. Checking contrast yourself

**Contrast ratio** compares the lightness of text and background. The scale goes from 1:1 (invisible) to 21:1 (black on white).

| Requirement (WCAG AA) | Minimum |
|---|---|
| Normal text | **4.5 : 1** |
| Large text (about 24px, or 19px bold) | 3 : 1 |
| Icons and UI borders | 3 : 1 |

The numbers below are **real**: I calculated them with the standard formula.

| Text on background | Ratio | Passes for normal text? |
|---|---|---|
| White on Primary `#C2410C` | **5.18** | ✅ |
| White on Primary bright `#E8590C` | **3.58** | ❌ (large text only) |
| Ink `#1F2937` on white | **14.68** | ✅ |
| Muted `#4B5563` on white | **7.56** | ✅ |
| Ink on Cream `#FFF4E6` | **13.52** | ✅ |
| White on Success `#15803D` | **5.02** | ✅ |
| White on Error `#B91C1C` | **6.47** | ✅ |
| White on Info `#2563EB` | **5.17** | ✅ |

> **Lesson:** the "nicer, brighter" orange looks great but **fails** for button text. That is why the kit has **two** oranges with different jobs. Always check; do not trust your eyes.

**How to check:** use any online "WCAG contrast checker", or the contrast tool in your browser's developer tools (click a colour swatch in the Styles panel).

## 5. Typography

| Role | Font (example) | Size / weight | Used for |
|---|---|---|---|
| Heading 1 | A rounded sans-serif | 28px / bold | Screen titles |
| Heading 2 | Same | 20px / semibold | Sections |
| Body | Same | 16px / regular, line height 1.5 | Normal text |
| Caption | Same | 13px / regular | Small notes |
| Button | Same | 16px / semibold | Buttons |

Rules:
- **Body text never goes under 16px on mobile**, and never under 12px anywhere.
- Maximum **two** font families in the product. One is usually enough.
- Use the fonts the kit names. ⚠️ If a font file or licence is missing, **ask**; do not download a random font.
- Prefer a system font fallback so text still shows if the font fails:

```css
font-family: "Brand Sans", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
```

## 6. Logo rules

| ✅ Do | ❌ Don't |
|---|---|
| Use the official files (SVG for web) | Redraw or trace the logo |
| Keep **clear space** around it (at least the height of the "Q") | Crowd it with other elements |
| Use the supplied **light and dark** versions | Put the orange logo on an orange background |
| Keep the proportions | Stretch, rotate or recolour it |
| Respect the **minimum size** (for example 24px tall) | Shrink it until unreadable |

## 7. Voice and tone, with examples

**Voice** is the company's personality, which stays the same. **Tone** adapts to the moment.

| QuickBite voice | Meaning |
|---|---|
| **Friendly** | Talks like a helpful neighbour, not a lawyer |
| **Clear** | Short sentences, simple words |
| **Warm, not silly** | Light humour at happy moments only |
| **Honest** | Says clearly when something went wrong |

Tone changes with the situation:

```mermaid
flowchart LR
    H[Happy moment:<br/>order delivered] --> T1[Warm and light]
    N[Neutral:<br/>edit address] --> T2[Plain and clear]
    P[Problem:<br/>payment failed] --> T3[Calm, honest,<br/>helpful. No jokes]
```

| Situation | ❌ Off-brand | ✅ On-brand |
|---|---|---|
| Order delivered | "Transaction complete." | "Delivered! Enjoy your meal." |
| Payment failed | "Oops!!! Something went wrong lol" | "Your payment didn't go through. Nothing was charged. Try again or pick another method." |
| Empty cart | "Cart is empty." | "Your cart is hungry. Browse restaurants to add something." |
| Button | "Submit" | "Place order" |
| Permission request | "Allow location access." | "Allow location so we can show restaurants near you." |

Spelling and style rules to settle with your lead: Indian English spelling, ₹ symbol before numbers, date format (for example 16 Dec 2026), 24-hour or 12-hour time. **Write them in the kit** so everybody matches.

## 8. Images and icons

- **Food photos:** bright, natural light, shot from above, no heavy filters. Same crop ratio (for example 4:3) everywhere.
- **Icons:** one set with one style (all outline, or all filled). Do not mix sets.
- **Illustrations:** only for empty and error states, in the brand colours.
- **Rights:** only use images you **own or have a licence for**. A picture found online is not free to use. Ask where approved images live.
- **Alt text:** describe the image's purpose ("Paneer wrap with salad"), not "image".

## 9. From brand kit to code

The kit becomes **design tokens**, then **components**:

```css
/* tokens.css: the ONLY place raw brand values live */
:root {
  --color-primary: #C2410C;
  --color-primary-bright: #E8590C;
  --color-text: #1F2937;
  --color-text-muted: #4B5563;
  --color-bg: #FFF4E6;
  --color-success: #15803D;
  --color-error: #B91C1C;
  --font-body: "Brand Sans", system-ui, sans-serif;
}
```

```css
/* ✅ In components, use tokens */
.btn-primary { background: var(--color-primary); color: #fff; }

/* ❌ Never paste raw values in components */
.btn-primary { background: #d9480f; color: #fff; }
```

Why: when the brand updates, you change the token file **once**. A search for `#` colour codes outside `tokens.css` should find **nothing**.

A quick check you can run in a project:

```bash
# Colour codes used outside the tokens file (should be near zero)
grep -rniE "#[0-9a-f]{6}\b" src --include=*.css --include=*.jsx --include=*.tsx | grep -v tokens.css
```

## 10. Brand mistakes interns make

| ❌ Mistake | Fix |
|---|---|
| "I picked a similar orange, it looked the same" | Use the token. Similar is wrong |
| A downloaded font because it "looked nicer" | Use the kit's fonts |
| Stretched or re-drawn logo | Use the official file |
| Text in grey `#999` on white | Fails contrast; use the muted token |
| "Oops!" error messages in a serious product | Follow the voice and tone table |
| Copy-pasted an image from a search engine | Use only licensed images |
| New icon style on one screen | Use the project's icon set |

## 11. Where to find the brand kit on a real project

Ask these questions in your first week:

1. **Is there a brand kit or brand guidelines document?** Where is it (design tool, shared drive, `docs/brand/`)?
2. **Where are the logo files?** (A `public/` or `assets/` folder? Do not export your own.)
3. **Where are the design tokens in code?** (`tokens.css`, `theme.js`, Tailwind config)
4. **Who approves brand changes?** (Almost never an intern.)
5. **Is there a copy/voice guide?**

If the project has **no** brand kit yet, say so to your lead. It is a good first documentation task.

## 12. Brand checklist

- [ ] I used tokens, not raw colour codes
- [ ] Text contrast passes (4.5 to 1 for normal text)
- [ ] I used the official logo files and fonts
- [ ] My text follows the voice and tone guide
- [ ] Images and icons are from the approved sets and licensed
- [ ] Nothing in my change invents a new brand element

## Try it on your project

1. Find the brand kit (or write down "none found" and ask).
2. List the colour tokens and **calculate the contrast** of two text/background pairs.
3. Rewrite three UI messages from the project in the brand voice.
4. Run the colour-codes `grep` and report what you find.

---

**Next:** [Exercises and quiz →](08-exercises-and-quiz.md)
