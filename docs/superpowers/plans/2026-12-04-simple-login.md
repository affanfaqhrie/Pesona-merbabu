# Simple Login Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a standalone, responsive login screen to Pesona Merbabu without implementing authentication.

**Architecture:** Use a small `LoginPage` React component and existing CSS variables. In `App`, switch between the current site and login screen according to `#login`, preserving the existing anchor-based navigation and supporting direct loading of that hash.

**Tech Stack:** React 18, Vite, existing CSS.

**Spec:** `docs/superpowers/specs/2026-12-04-simple-login-design.md`

## Global Constraints

- The form is only an interface; the project has no authentication backend.
- Include email and password fields, a sign-in button, and a link back to the home page.
- Keep the existing green-and-gold theme and responsive behavior.
- Use browser-native required-field and email-format validation.
- Do not send or store credentials, and do not show a false login success. Submission must explain that authentication is not connected.
- Do not add dependencies.

## Review Focus

- Opening `#login` directly or through the navbar must show the login screen.
- Returning to `#beranda` must restore the home page.
- The form must remain usable at desktop and mobile widths.
- Empty fields and malformed email must be rejected by browser validation.
- Submitting valid-looking fields must not authenticate or imply success.

---

### Task 1: Add the standalone login screen

**Files:**
- Create: `src/Login.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`

**Interfaces:**
- `Login.jsx` exports a default `LoginPage` component with no props.
- `App.jsx` renders `LoginPage` when the URL hash is `#login`; otherwise it renders the existing home page.
- The login component uses `#beranda` for its return link.

- [x] **Step 1: Implement the login form in `src/Login.jsx`**

Add labeled email and password fields with `required`, `type="email"` and `type="password"`, a submit button, and a `#beranda` return link. Prevent submission from navigating or sending data; show an explicit message that login is not connected.

- [x] **Step 2: Connect hash navigation in `src/App.jsx`**

Initialize the displayed screen from `window.location.hash` and listen for `hashchange`, so navigation from the navbar, the return link, and direct loading of `#login` all select the correct screen. Change the navbar Login link to `#login` while preserving its mobile menu-close behavior.

- [x] **Step 3: Style the screen in `src/App.css`**

Add login-specific classes using existing theme variables. Keep the form centered, readable, keyboard-focusable, and within the viewport on narrow screens.

- [x] **Step 4: Verify the production build**

Run `npm run build`.
Expected: Vite completes successfully.

- [x] **Step 5: Smoke-test the required flows in the browser**

Check navbar navigation to login, direct loading with `#login`, return to `#beranda`, mobile layout, native empty/invalid-email validation, and the explicit non-authentication message on valid-looking submission. Confirm no credentials are sent or stored.

Verification: `npm run build` passed. Browser checks passed for direct loading, desktop and mobile navigation, return to the home page, existing section anchors, native validation, no POST request, and the non-authentication status. The project has no configured test script; browser checks were run interactively.
