# B.E.A.U.

**Behavioral & Executive Assistance Utility** — a browser-based personal command dashboard.

## Experience

B.E.A.U. opens to a cinematic, responsive command-center dashboard with an animated holographic core, visual system overview, intelligence-suite indicators, and local date/time. The dashboard is intentionally display-only: it has no chat, assistant actions, task controls, or interactive mode selectors. The only account actions are the existing sign-in, account creation, profile, and sign-out flows.

## Accounts

Sign-in and account creation use the existing B.E.A.U. API hosted on Railway. The browser stores the returned session token in local storage. Account endpoints and backend implementation are unchanged by the dashboard redesign.

## Install as an app

When hosted over HTTPS, B.E.A.U. can be installed from the browser's install prompt when supported, or from the browser menu (for example, **Install app** or **Add to shelf**). The PWA uses a standalone display mode and caches only its static app shell for offline opening. Account services still require an internet connection.

## Technology

Static HTML, CSS, and vanilla JavaScript, with a web app manifest and service worker. Google Fonts are loaded externally when online.
