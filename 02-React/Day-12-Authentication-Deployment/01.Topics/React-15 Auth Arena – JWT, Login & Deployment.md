# React-15 Auth Arena – JWT, Login & Deployment

## 1. Learning Objectives

By the end of this session, students should be able to:

- Explain how login works in a web application: credentials, token, authorised requests.
- Build an `AuthContext` with `login`, `logout` and `user`.
- Send a `POST` login request and handle success and failure.
- Store a session and restore it after refresh.
- Create a **protected route** component and redirect back to the originally requested page after login.
- Send an authenticated request using the `Authorization: Bearer` header.
- Understand the security limits of frontend-only authentication.
- Review an application for **accessibility** and **semantic HTML**.
- Organise a React project professionally and write a good README.
- Configure environment variables for production.
- Deploy a Vite + React Router application and fix the "404 on refresh" problem.

## 2. Recap

You now have: components, state, routing, API calls, lists with filters and pagination, global state (Context + reducer), custom hooks, performance basics and error boundaries. Today we add the last big feature, **authentication**, and then prepare the app for real users: polish and **deployment**.

## 3. How Authentication Works (Big Picture)

```text
1. User enters username + password in the login form
2. Browser ──POST /auth/login {username, password}──▶ Server
3. Server checks the credentials
      ├─ wrong ─▶ 401 + error message
      └─ right ─▶ 200 + { user data, accessToken }
4. The app stores the token (and user) and marks the user as logged in
5. For protected data the app sends:   Authorization: Bearer <token>
6. Server verifies the token and returns the data (or 401 if invalid/expired)
7. Logout: the app deletes the token
```

### Authentication vs authorisation

| Term | Question | Example |
|---|---|---|
| **Authentication** | *Who are you?* | Login with username and password |
| **Authorisation** | *What are you allowed to do?* | Only admins can delete products |

### What is a token?

A **token** (often a JWT, *JSON Web Token*) is a string the server gives you after login. It proves "this request comes from user X". You send it with each request instead of the password.

### A very important security truth

> **Frontend route protection is only about user experience, not security.**

Anyone can open DevTools and see your JavaScript. Hiding the `/dashboard` page in React only prevents honest users from seeing a page they cannot use. **The real protection must be in the backend**: the server must reject requests without a valid token. You will build this in the Express weeks.

## 4. The Practice Login API (DummyJSON)

| | |
|---|---|
| Endpoint | `POST https://dummyjson.com/auth/login` |
| Body | `{ "username": "emilys", "password": "emilyspass" }` |
| Success response | user fields (`id`, `username`, `email`, `firstName`, `lastName`, `image`...) and `accessToken`, `refreshToken` |
| Wrong credentials | An error status (400) with a `message` |
| Current user | `GET https://dummyjson.com/auth/me` with header `Authorization: Bearer <accessToken>` |

Test credentials: **`emilys` / `emilyspass`**. (More users are listed at `https://dummyjson.com/users`. Public APIs can change, so confirm in the API docs at dummyjson.com/docs/auth if something differs.)

Try it in the browser console first:

```js
fetch("https://dummyjson.com/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: "emilys", password: "emilyspass" })
}).then((r) => r.json()).then(console.log);
```

## 5. Authentication Service

```js
// services/authService.js
const BASE_URL = import.meta.env.VITE_API_URL;

export async function loginRequest(username, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // The API sends { message: "Invalid credentials" }
    throw new Error(data.message || "Login failed");
  }

  return data;   // { accessToken, refreshToken, id, username, ... }
}

export async function getCurrentUser(token, { signal } = {}) {
  const response = await fetch(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    signal
  });

  if (!response.ok) throw new Error("Session expired");
  return response.json();
}
```

Notes:

- We read the error `message` from the server so the user sees a helpful text.
- `.catch(() => ({}))` prevents a crash if the server sends a non-JSON body.

## 6. `AuthContext`

### 6.1 What do we store?

```js
{
  user: { id, username, firstName, ... } | null,
  token: "..." | null
}
```

Where to store the session so a refresh does not log the user out?

| Option | Good | Bad |
|---|---|---|
| React state only | Simple | Lost on refresh |
| `localStorage` | Survives refresh and tabs | Readable by any JavaScript on the page (XSS risk) |
| `sessionStorage` | Cleared when the tab closes | Same XSS risk |
| `HttpOnly` cookie set by the server | JavaScript cannot read it, so it is safer | Needs a proper backend |

For this learning project we use **`localStorage`**. In production, prefer **HttpOnly cookies** set by your own backend. We will revisit this in the security week. Never store the password.

### 6.2 The provider

```jsx
// context/AuthContext.jsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest, getCurrentUser } from "../services/authService";

const AuthContext = createContext(null);
const STORAGE_KEY = "session-v1";

function loadSession() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;       // { user, token }
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession);
  const [checking, setChecking] = useState(Boolean(loadSession()));   // validating a restored session

  // Persist the session
  useEffect(() => {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  }, [session]);

  // On start: verify that a restored token is still valid
  useEffect(() => {
    if (!session) {
      setChecking(false);
      return;
    }

    const controller = new AbortController();

    getCurrentUser(session.token, { signal: controller.signal })
      .then((freshUser) => setSession((current) => current && { ...current, user: freshUser }))
      .catch((err) => {
        if (err.name !== "AbortError") setSession(null);   // expired → log out
      })
      .finally(() => {
        if (!controller.signal.aborted) setChecking(false);
      });

    return () => controller.abort();
    // We intentionally verify only once, when the app starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(async (username, password) => {
    const data = await loginRequest(username, password);
    const { accessToken, refreshToken, ...user } = data;     // keep tokens out of `user`
    setSession({ user, token: accessToken });
    return user;
  }, []);

  const logout = useCallback(() => setSession(null), []);

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      token: session?.token ?? null,
      isAuthenticated: Boolean(session),
      checking,
      login,
      logout
    }),
    [session, checking, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
```

Key ideas:

- `checking` stops us from redirecting to `/login` **before** we know whether a stored session is still valid (prevents a flash of the login page on refresh).
- `login` **throws** on failure; the login form catches the error and shows it.
- We use `useCallback` and `useMemo` (Day 10) so that the context value is stable.
- `refreshToken` is removed from `user`; we do not need it now.

Place the provider in `main.jsx` **inside** `BrowserRouter` (so that auth code can use navigation) and above `App`:

```jsx
<BrowserRouter>
  <AuthProvider>
    <ThemeProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ThemeProvider>
  </AuthProvider>
</BrowserRouter>
```

## 7. The Login Page

```jsx
// pages/LoginPage.jsx
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Where did the user want to go before being sent here?
  const redirectTo = location.state?.from?.pathname ?? "/";

  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Already logged in? Do not show the login form.
  if (isAuthenticated) return <Navigate to={redirectTo} replace />;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!form.username.trim()) next.username = "Username is required.";
    if (!form.password) next.password = "Password is required.";
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);
      await login(form.username.trim(), form.password);
      navigate(redirectTo, { replace: true });    // replace: Back will not return to /login
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-card">
      <h1>Log in</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? "username-error" : undefined}
          />
          {errors.username && <p id="username-error" className="error">{errors.username}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
          />
          {errors.password && <p id="password-error" className="error">{errors.password}</p>}
        </div>

        {serverError && <p role="alert" className="error">{serverError}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="hint">Demo account: <code>emilys</code> / <code>emilyspass</code></p>
    </section>
  );
}

export default LoginPage;
```

Points to notice:

- Everything from Day 4 (controlled inputs, validation) appears here.
- `location.state.from` is set by the protected route (next section).
- `navigate(..., { replace: true })` replaces the login entry in the history.
- `aria-invalid`, `aria-describedby` and `role="alert"` make errors accessible to screen readers.
- The submit button is disabled while the request is running.
- `autoComplete` helps password managers.

## 8. Protected Routes

### 8.1 The `ProtectedRoute` component

```jsx
// components/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";

function ProtectedRoute() {
  const { isAuthenticated, checking } = useAuth();
  const location = useLocation();

  if (checking) return <Loader text="Checking your session..." />;

  if (!isAuthenticated) {
    // Remember where the user wanted to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;     // render the protected child routes
}

export default ProtectedRoute;
```

### 8.2 Using it as a layout route

```jsx
// App.jsx
<Routes>
  <Route element={<MainLayout />}>
    {/* public */}
    <Route index element={<HomePage />} />
    <Route path="products" element={<ProductsPage />} />
    <Route path="products/:productId" element={<ProductDetailsPage />} />
    <Route path="login" element={<LoginPage />} />

    {/* protected */}
    <Route element={<ProtectedRoute />}>
      <Route path="cart" element={<CartPage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="profile" element={<ProfilePage />} />
    </Route>

    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```

Nesting `ProtectedRoute` as a **pathless layout route** protects every child with a single wrapper.

### 8.3 The flow

```text
Visitor opens /checkout
   └▶ ProtectedRoute: not authenticated
        └▶ <Navigate to="/login" state={{ from: "/checkout" }} replace />
             └▶ LoginPage: user logs in
                  └▶ navigate("/checkout", { replace: true })   ← back where they wanted to go
```

## 9. Navbar: Show Different Links

```jsx
// components/Navbar.jsx
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <header>
      <nav aria-label="Main">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart</NavLink>

        {isAuthenticated ? (
          <>
            <Link to="/profile">
              <img src={user.image} alt="" width="28" height="28" /> {user.firstName}
            </Link>
            <button onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
```

## 10. A Profile Page (Authenticated Request)

```jsx
// pages/ProfilePage.jsx
import { useAuth } from "../context/AuthContext";

function ProfilePage() {
  const { user } = useAuth();

  return (
    <section>
      <h1>Hello, {user.firstName}!</h1>
      <img src={user.image} alt={`${user.firstName} ${user.lastName}`} width="96" />
      <dl>
        <dt>Username</dt><dd>{user.username}</dd>
        <dt>Email</dt><dd>{user.email}</dd>
      </dl>
    </section>
  );
}

export default ProfilePage;
```

For requests that **need** the token, extend the API client so every call includes it automatically:

```js
// services/apiClient.js
const BASE_URL = import.meta.env.VITE_API_URL;

export async function request(path, { token, headers, ...options } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers
    }
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return response.json();
}

// usage
const me = await request("/auth/me", { token });
```

Real backends also return `401 Unauthorized` when a token expires. A central place for that logic (in the API client) can call `logout()` and redirect to the login page. We will do this properly with our own backend.

## 11. Accessibility and Semantic HTML Review

Accessibility (a11y) means everyone, including people using screen readers or keyboards, can use your app. It is also part of the capstone rubric. Use this checklist on **every page**:

| Check | How |
|---|---|
| Semantic landmarks | Use `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<article>` instead of many `<div>`s |
| One `<h1>` per page, headings in order | Do not skip from `h1` to `h4` for styling |
| Images have `alt` | Meaningful text, or `alt=""` for decorative images |
| Every input has a `<label>` | `htmlFor` + `id` or wrap the input |
| Buttons are `<button>`, links are `<a>`/`<Link>` | Never `<div onClick>` |
| Icon-only buttons have `aria-label` | `<button aria-label="Remove item">🗑</button>` |
| Keyboard | Press `Tab`: can you reach everything? Is the focus outline visible? Can you activate with `Enter`/`Space`? |
| Colour contrast | At least 4.5:1 for normal text (check with Chrome DevTools or Lighthouse) |
| Dynamic messages | `role="alert"` for errors, `aria-live="polite"` for counts/status |
| Page title | Different `document.title` for each page |
| Language | `<html lang="en">` in `index.html` |
| Responsive | Works at 320px; text can be zoomed to 200% |

### Run Lighthouse

Chrome DevTools → **Lighthouse** → select *Accessibility* (and *Performance*, *Best Practices*, *SEO*) → *Analyze page load*. Aim for **90+ accessibility**. Fix the first three issues it reports.

### Skip link (nice touch)

```jsx
<a href="#main" className="skip-link">Skip to main content</a>
...
<main id="main">...</main>
```

```css
.skip-link { position: absolute; left: -999px; }
.skip-link:focus { left: 8px; top: 8px; background: #fff; padding: 8px; z-index: 10; }
```

## 12. Professional Project Structure

```text
my-shop/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── assets/                # images, icons
│   ├── components/            # reusable UI (Button, Loader, ErrorMessage, ProductCard...)
│   ├── context/               # AuthContext, CartContext, ThemeContext, cartReducer
│   ├── hooks/                 # useFetch, useDebounce, useLocalStorage...
│   ├── layouts/               # MainLayout
│   ├── pages/                 # one component per route
│   ├── services/              # apiClient, authService, productService
│   └── utils/                 # formatters, filterProducts...
├── .env.example               # variable names, no secrets
├── .gitignore
├── index.html
├── package.json
└── README.md
```

Guidelines:

- **Group by type** (components, hooks, pages) for small/medium projects. Large projects often group by **feature** (`features/cart/…`).
- A component file should usually stay under ~150 lines. If it grows, split it.
- Name files after what they export (`ProductCard.jsx` exports `ProductCard`).
- Avoid deep relative imports like `../../../utils/x`. Keep the structure shallow.
- Delete unused files, `console.log`s, and commented-out code before submission.

## 13. Writing a Professional README

A good README lets a stranger run your project in 5 minutes. Use this template:

````markdown
# Project Name

One-sentence description. **Live demo:** https://your-app.vercel.app

![Screenshot](docs/home.png)

## Features
- Browse, search, filter, sort and paginate products
- Product details page
- Shopping cart and favourites (persisted)
- Login with protected routes
- Light/dark theme

## Tech Stack
React, Vite, React Router, Context API + useReducer, CSS Modules

## Getting Started
```bash
git clone <repo-url>
cd project-folder
npm install
cp .env.example .env
npm run dev
```

## Environment Variables
| Name | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the API | `https://dummyjson.com` |

## Folder Structure
(short tree)

## Architecture Decisions
- Why Context + reducer for the cart
- Why filters are stored in the URL
- Where I used memoisation and why

## Demo Account
`emilys` / `emilyspass`

## What I Learned / Future Improvements
````

## 14. Deployment

### 14.1 Production build

```bash
npm run build      # creates the dist/ folder (HTML, JS, CSS, assets)
npm run preview    # serves dist/ locally to test the production build
```

Always run `build` and `preview` locally **before** deploying. It catches errors that `npm run dev` hides (case-sensitive file names, missing imports, environment variables).

### 14.2 Environment variables in production

- `.env` is **not** committed (it is in `.gitignore`).
- Set `VITE_API_URL` in the hosting dashboard (Environment Variables).
- Vite inserts the value **at build time**. After changing a variable, **re-deploy**.
- Remember: anything with `VITE_` is public in the final JavaScript.

### 14.3 The "404 on refresh" problem and its fix

On your computer, visiting `localhost:5173/products/5` works because Vite's dev server sends `index.html` for unknown paths. On a basic static host, `/products/5` looks for a **file** that does not exist and returns **404**.

Fix: tell the host to serve `index.html` for **all** paths (a *rewrite*; React Router then renders the correct page).

**Netlify**: create `public/_redirects`

```text
/*    /index.html   200
```

**Vercel**: create `vercel.json` in the project root

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Cloudflare Pages**: a SPA fallback is automatic when there is no `404.html` in the output; Cloudflare Workers/Assets need `"not_found_handling": "single-page-application"` in the asset configuration.

**GitHub Pages**: needs the `HashRouter`, or a `404.html` copy trick. Prefer Netlify, Vercel or Cloudflare for an SPA with real routes.

### 14.4 Deploy to Vercel (step-by-step)

1. Push the project to GitHub.
2. Go to vercel.com → **Add New → Project** → import the repository.
3. Framework preset: **Vite** (auto-detected). Build command: `npm run build`. Output directory: `dist`.
4. Add the environment variable `VITE_API_URL`.
5. Click **Deploy**. You get a URL like `https://my-shop.vercel.app`.
6. Every `git push` to `main` re-deploys automatically.

### 14.5 Deploy to Netlify (alternative)

1. Netlify → **Add new site → Import an existing project** → select the repository.
2. Build command `npm run build`, publish directory `dist`.
3. Add environment variables under *Site configuration → Environment variables*.
4. Make sure `public/_redirects` exists, then deploy.

### 14.6 Post-deployment checklist

- [ ] Open the live URL on your phone.
- [ ] Refresh on a deep link (`/products/5`): no 404.
- [ ] Log in and out; refresh while logged in.
- [ ] Open the browser console: no errors, no failed requests.
- [ ] Add the live URL to the README and to the GitHub repository's *About* section.

## 15. The Final Project (Summary: see `11.3-Exercise-Capstone.md`)

Combine everything into one deployed application with at least **three routes**, data-driven features, login with protected routes, cart/favourites, filtering, error handling, responsive design, accessibility and a professional README. This is also your **frontend capstone** and your gateway to the backend weeks.

## 16. Common Mistakes

| Mistake | Problem | Fix |
|---|---|---|
| Believing a protected route is secure | Anyone can read your JS | The **server** must verify tokens |
| Storing the password | Severe security risk | Store only a token, never the password |
| Redirecting before the session check finishes | Flash of the login page after refresh | Use a `checking` state |
| Forgetting `replace` on login redirect | Back button returns to the login page | `navigate(..., { replace: true })` |
| Login error shown only in `console.log` | User sees nothing | Show an `alert` message |
| Not disabling the submit button | Double submissions | `disabled={submitting}` |
| Missing SPA rewrite on the host | 404 on refresh | `_redirects` / `vercel.json` |
| Env variable changed after deploy but no rebuild | Old value in the bundle | Redeploy |
| Case-sensitive import (`./productcard`) | Works on Windows, fails on Linux hosting | Match file names exactly |
| Committing `.env` or tokens | Leaked secrets | `.gitignore`, `.env.example` |
| `console.log(token)` left in the code | Sensitive data in the console | Remove it |

## 17. Revision Questions

1. Describe the login flow from form submit to the protected page.
2. What is the difference between authentication and authorisation?
3. Why is a frontend `ProtectedRoute` not real security?
4. What are the trade-offs of storing a token in `localStorage` versus an HttpOnly cookie?
5. Why did we add a `checking` state to the `AuthProvider`?
6. How does the app send the user back to the page they originally wanted?
7. Why do SPA routes return 404 on refresh on some hosts, and how do you fix it?
8. List five accessibility checks you performed on your own project.

## 18. Expected Outcome

Students should be able to implement a complete login flow with protected routes, polish an application for accessibility and structure, and deploy a routed React application to a public URL with correct configuration.
