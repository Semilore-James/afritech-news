// lib/fetchNews.js
// Fetches African tech news from public RSS feeds.
// Runs server-side only via Next.js Server Components.
// Returns a normalised array of article objects.

import Parser from 'rss-parser'

const parser = new Parser({
  customFields: {
    item: ['media:thumbnail', 'enclosure'],
  },
})

// Public African tech RSS feeds (no API key needed)
const RSS_FEEDS = [
  {
    name: 'TechCabal',
    url: 'https://techcabal.com/feed/',
    region: 'West Africa',
  },
  {
    name: 'Disrupt Africa',
    url: 'https://disrupt-africa.com/feed/',
    region: 'Pan-Africa',
  },
  {
    name: 'Techpoint Africa',
    url: 'https://techpoint.africa/feed/',
    region: 'West Africa',
  },
]

// ── BREAKPOINT #2: Simulate a broken RSS feed ────────────────────────────────
// Uncomment the line below to replace all feed URLs with a bad URL.
// This tests how the frontend handles a complete data fetch failure.
// Expected: the UI should show the error state / fallback message gracefully.
// Also tests if Brimble shows any runtime error logs in its dashboard.
//
// RSS_FEEDS.forEach(f => { f.url = 'https://this-feed-does-not-exist.invalid/feed' })
// ────────────────────────────────────────────────────────────────────────────

/**
 * Fetch and merge articles from all RSS feeds.
 * Each feed is fetched independently; failures are caught per-feed
 * so one broken source never kills the whole page.
 * @returns {Promise<Array>} Array of article objects, sorted newest first
 */
export async function fetchAfricanTechNews() {
  const results = await Promise.allSettled(
    RSS_FEEDS.map(async (feed) => {
      const parsed = await parser.parseURL(feed.url)
      return parsed.items.map((item) => ({
        id: item.guid || item.link,
        title: item.title?.trim() || 'Untitled',
        link: item.link || '#',
        source: feed.name,
        region: feed.region,
        publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
        summary: stripHtml(item.contentSnippet || item.content || '').slice(0, 160),
      }))
    })
  )

  // Flatten fulfilled results; log but skip rejected ones
  const articles = []
  results.forEach((result, i) => {
    if (result.status === 'fulfilled') {
      articles.push(...result.value)
    } else {
      console.warn(`[fetchNews] Feed failed: ${RSS_FEEDS[i].name}`, result.reason?.message)
    }
  })

  // Sort newest first, cap at 24 articles
  return articles
    .sort((a, b) => b.publishedAt - a.publishedAt)
    .slice(0, 24)
}

/** Remove HTML tags from a string */
function stripHtml(str) {
  return str.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/gi, ' ').trim()
}

/** Format a date as "12 Jan 2025" */
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** Relative time label: "2 hours ago", "3 days ago" */
export function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const hours = Math.floor(diff / 3600000)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return formatDate(date)
}
