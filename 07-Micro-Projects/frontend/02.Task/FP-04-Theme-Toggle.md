# Micro Project 4: Dark/Light Mode Toggle with CSS Variables

## Goal
Implement a theme toggle that switches between light and dark modes using CSS variables and persists the user's choice in `localStorage`.

## Acceptance Criteria
- Clicking the toggle button switches the theme immediately.
- Theme persists across page refreshes.
- Uses CSS variables (`--bg`, `--text`, etc.) for colors.
- No layout shift when toggling.
- Respects `prefers-color-scheme` on first load (light if unset).
- Smooth transition between themes (e.g., 200ms).
- Toggle button icon updates (e.g., ☀️ / 🌙).

## Hints
- Use `document.documentElement.style.setProperty` to update variables.
- Listen to `change` event on the toggle button.
- Use `useEffect` to apply the saved theme on mount.

## Starter
```bash
npx degit react-vite/react-ts my-theme
cd my-theme
npm install
```
