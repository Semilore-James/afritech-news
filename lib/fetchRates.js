// lib/fetchRates.js
// Fetches NGN exchange rates from the Naira FX API (Project 2).
// Falls back to a static rate if the API is unreachable.
// Runs server-side only — never exposes API internals to the browser.

// ── ENVIRONMENT VARIABLE ─────────────────────────────────────────────────────
// Set NAIRA_FX_API_URL in your Brimble environment variables dashboard.
// Example: https://your-naira-fx-api.brimble.app
// For local dev, create a .env.local file:
//   NAIRA_FX_API_URL=http://localhost:3001
// ─────────────────────────────────────────────────────────────────────────────
const API_BASE = process.env.NAIRA_FX_API_URL || 'http://localhost:3001'

// ── BREAKPOINT #3: Point at a dead API URL ───────────────────────────────────
// Uncomment the line below to simulate the backend being unreachable.
// The frontend should degrade gracefully and show the fallback rates.
// Watch Brimble logs for any server-side error output.
//
// const API_BASE = 'https://api-that-does-not-exist.invalid'
// ─────────────────────────────────────────────────────────────────────────────

// Static fallback rates — used when the API is down
// Update these manually if you need realistic fallback values
const FALLBACK_RATES = {
  NGN_USD: 0.00063,
  NGN_GBP: 0.00050,
  source: 'fallback',
  note: 'Live API unreachable — showing cached fallback rates',
}

/**
 * Fetch live NGN/USD and NGN/GBP rates from Project 2.
 * Returns rate data plus a `source` field so the UI can flag fallback mode.
 */
export async function fetchRates() {
  try {
    const res = await fetch(`${API_BASE}/rates`, {
      // Revalidate every 10 minutes via Next.js fetch cache
      next: { revalidate: 600 },
    })

    if (!res.ok) {
      throw new Error(`API responded with status ${res.status}`)
    }

    const data = await res.json()
    return {
      NGN_USD: data.NGN_USD,
      NGN_GBP: data.NGN_GBP,
      source: 'live',
      fetchedAt: data.fetchedAt || new Date().toISOString(),
    }
  } catch (err) {
    console.warn('[fetchRates] Falling back to static rates:', err.message)
    return {
      ...FALLBACK_RATES,
      fetchedAt: new Date().toISOString(),
    }
  }
}
