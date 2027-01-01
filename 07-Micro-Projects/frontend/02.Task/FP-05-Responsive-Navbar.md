# Micro Project 5: Responsive Navbar with Mobile Menu

## Goal
Build a responsive navbar that collapses into a hamburger menu on small screens and smoothly animates the mobile drawer.

## Acceptance Criteria
- Navbar links are visible on desktop; on mobile, only a hamburger icon is shown.
- Clicking the hamburger toggles a sliding drawer from the left/right.
- Links in the drawer are clickable and close the drawer.
- Smooth animation (e.g., 300ms slide-in/out).
- Accessible: `aria-expanded`, `aria-label`, keyboard navigation.
- No horizontal scroll on mobile.
- Responsive breakpoints: mobile (<768px), desktop (≥768px).

## Hints
- Use CSS transitions or a library like `framer-motion`.
- Manage open/close state with `useState`.
- Use semantic HTML (`<nav>`, `<button>`).

## Starter
```bash
npx degit react-vite/react-ts my-navbar
cd my-navbar
npm install
```
