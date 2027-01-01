# Micro Project 2: Accessible Modal Dialog

## Goal
Implement a modal dialog that opens on button click, traps focus, and closes on `Escape` or overlay click. Ensure it passes basic accessibility checks (keyboard navigation, screen reader labels).

## Acceptance Criteria
- Clicking "Open Modal" shows the dialog; clicking "Close" or overlay closes it.
- Tab order is trapped inside the modal.
- Pressing `Escape` closes the modal.
- Clicking outside the modal (overlay) closes it.
- Screen readers announce the modal title and state changes.
- Focus returns to the trigger button when closed.
- No focus jumps outside the viewport.

## Hints
- Use `aria-hidden`, `aria-modal`, `role="dialog"`, and manage focus with `useRef`.
- Listen to `keydown` for `Escape`.
- Style the overlay to cover the viewport.

## Starter
```bash
npx degit react-vite/react-ts my-modal
cd my-modal
npm install
```
