# AfriTech News — Project 1 (Frontend)

A minimal, editorial-style African tech news aggregator built with **Next.js 14**.  
Pulls live RSS headlines from TechCabal, Disrupt Africa, and Techpoint Africa.  
Displays live NGN exchange rates sourced from **Project 2 (Naira FX API)**.

Built to stress-test [Brimble](https://brimble.io) across deployment, CDN, and error handling.

---

## File Map

```
afritech-news/
├── app/
│   ├── globals.css        # Global styles, font imports, animation keyframes
│   ├── layout.js          # Root HTML layout, <head> metadata
│   └── page.js            # Root page (Server Component) — fetches all data, renders layout
├── components/
│   ├── NewsCard.js        # Single article card with stagger animation
│   └── CurrencyTicker.js  # Sidebar rate display; shows LIVE or FALLBACK badge
├── lib/
│   ├── fetchNews.js       # RSS feed parser — fetches & normalises articles (server only)
│   └── fetchRates.js      # Fetches NGN rates from Project 2; graceful fallback
├── public/                # Static assets (empty — no images required)
├── .env.example           # Template for environment variables
├── .gitignore
├── next.config.js         # Next.js config + Breakpoint #1 (webpack build error)
├── postcss.config.js      # Required for Tailwind CSS
├── tailwind.config.js     # Tailwind theme (fonts, colors, animations)
└── package.json
```

---

## Breakpoints (Stress Test Triggers)

Search for `BREAKPOINT` in any file to find all four test points.

| # | File | What it tests |
|---|------|---------------|
| 1 | `next.config.js` | Brimble build error + rollback |
| 2 | `lib/fetchNews.js` | RSS fetch failure + UI error state |
| 3 | `lib/fetchRates.js` | Backend API unreachable + fallback rates |
| 4 | `app/page.js` | Runtime server crash + Brimble error page |

**To activate:** find the commented block, uncomment it, push to GitHub.  
**To revert:** comment it back out and push again — this is your rollback test.

---

## Local Setup

### Prerequisites
- Node.js 18+ installed
- Project 2 (Naira FX API) running locally on port 3001

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env.local
# Then open .env.local and set NAIRA_FX_API_URL=http://localhost:3001

# 3. Start the dev server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## Deploying to Brimble

1. Push this folder to a **GitHub repository** (e.g. `afritech-news`)
2. Log in to [brimble.io](https://brimble.io) → **New Project** → connect the repo
3. Brimble auto-detects Next.js — accept the defaults
4. Under **Environment Variables**, add:
   ```
   NAIRA_FX_API_URL = https://your-naira-fx-api.brimble.app
   ```
   (Use the live URL of your deployed Project 2)
5. Click **Deploy**

---

## How It Works

- `page.js` is a **Server Component** — data is fetched at the server on every revalidation cycle (every 15 minutes via ISR). The browser receives rendered HTML, keeping the page fast.
- RSS feeds are parsed with `rss-parser` on the server — no CORS issues, no client-side loading states.
- Exchange rates are fetched from Project 2. If Project 2 is unreachable, `fetchRates.js` returns static fallback rates and the UI displays a FALLBACK badge.
- Tailwind CSS handles all styling with zero runtime CSS-in-JS overhead.

---

## Brimble Stress Test Notes

Things to observe while this is deployed:

- **Build time**: How long does `npm run build` take on Brimble's free tier?
- **ISR**: Does Brimble revalidate pages on schedule (every 15 min)?
- **Logs**: Does Brimble surface the `console.warn` from failed RSS feeds?
- **Rollback**: After triggering Breakpoint #1, can you restore the previous deployment from the dashboard?
- **CDN**: Load the deployed URL from multiple locations (use [fast.com](https://fast.com) or browser DevTools Network tab) and note TTFB.
