# Micro Project 1: Interactive Counter with Local Storage

## Goal
Build a simple counter that persists its value across page refreshes using the browser's `localStorage`. Add keyboard shortcuts to increment/decrement by 5 and reset to zero.

## Acceptance Criteria
- Counter starts at 0 on first load.
- Clicking "+1" increments by 1; "-1" decrements by 1.
- Pressing `Shift++` increments by 5; `Shift+-` decrements by 5.
- Pressing `Escape` resets to 0.
- Value is saved to `localStorage` and restored on page reload.
- UI updates immediately; no visible lag.
- Responsive: works on mobile and desktop.

## Hints
- Use `useState` and `useEffect` to sync state with `localStorage`.
- Add `keydown` event listener; clean up on unmount.
- Style with Tailwind or plain CSS.

## Starter (optional)
```bash
npx degit react-vite/react-ts my-counter
cd my-counter
npm install
```
