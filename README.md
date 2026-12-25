# TNPSC Group 4 Marks Calculator (Unofficial)

A fast, mobile-first, bilingual (English and Tamil) marks calculator built with plain HTML, CSS, and JavaScript. No frameworks, no database, no login, and no build step required.

> **Disclaimer:** This is an unofficial site and is not connected with, endorsed by, or affiliated with TNPSC.

## Project Structure

- `index.html` — Calculator page with two reserved empty ad spaces (no ad code loaded)
- `about.html` — About the tool and marking scheme summary
- `contact.html` — Contact page (update the placeholder email `contact@example.com`)
- `privacy.html` — Privacy Policy page
- `css/styles.css` — Mobile-first stylesheet using system fonts (zero external downloads)
- `js/scoring.js` — Pure validation and scoring logic (works in both browsers and Node.js)
- `js/i18n.js` — English and Tamil translations + language toggle logic
- `js/app.js` — UI wiring for form validation, result scorecard, print, and language persistence
- `tests/scoring.test.js` — Unit tests for `js/scoring.js` using Node's built-in test runner
- `favicon.svg` — Lightweight inline vector favicon
- `_headers` — Basic security and caching headers for Cloudflare Pages

## Run Locally

You can open `index.html` directly in a browser, or serve the folder locally with Python (recommended):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

Or with Node.js (optional):

```bash
npx serve .
```

## Run Tests

Requires Node.js 18+ (no `npm install` needed):

```bash
node --test tests/scoring.test.js
```

## Deploy to Cloudflare Pages

1. Push this repository to GitHub or GitLab (or upload the folder directly in the Cloudflare dashboard).
2. Create a new **Cloudflare Pages** project.
3. Use these build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (or `.`)
4. Deploy. Cloudflare Pages will automatically pick up `_headers` and serve clean URLs for `/about`, `/contact`, and `/privacy`.

## Before Going Live

1. Replace the placeholder email `contact@example.com` in `contact.html`.
2. When you are ready to add advertisements, insert your ad code inside the two reserved empty `<aside class="ad-slot">` containers in `index.html` (`data-ad-slot="after-result"` and `data-ad-slot="lower-page"`), and update `privacy.html` accordingly.
