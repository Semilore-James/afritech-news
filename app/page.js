// app/page.js
// Root page — Next.js Server Component.
// All data fetching happens here on the server; no client JS needed for data.
// Passes fetched data down to client components as props.

import { fetchAfricanTechNews } from '../lib/fetchNews'
import { fetchRates } from '../lib/fetchRates'
import NewsCard from '../components/NewsCard'
import CurrencyTicker from '../components/CurrencyTicker'

// Revalidate the whole page every 15 minutes (ISR)
export const revalidate = 900

// ── BREAKPOINT #4: Force a runtime crash on the page ─────────────────────────
// Uncomment the line below. This throws during server rendering.
// Tests whether Brimble catches runtime errors and shows a useful error page,
// or whether it silently serves a broken response.
//
// throw new Error('[BREAKPOINT-4] Intentional runtime page crash — testing Brimble error handling')
// ─────────────────────────────────────────────────────────────────────────────

export default async function HomePage() {
  // Fetch news and rates in parallel — neither blocks the other
  const [articles, rates] = await Promise.allSettled([
    fetchAfricanTechNews(),
    fetchRates(),
  ])

  const news = articles.status === 'fulfilled' ? articles.value : []
  const rateData = rates.status === 'fulfilled' ? rates.value : null
  const newsError = articles.status === 'rejected'

  // Split articles: lead story (first) + grid (rest)
  const [lead, ...rest] = news

  return (
    <div className="min-h-screen bg-paper">
      {/* ── Header ── */}
      <header className="border-b-2 border-ink">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-muted mb-1">
                Est. 2025 · African Technology
              </p>
              <h1 className="font-display text-3xl md:text-5xl text-ink leading-none">
                AfriTech News
              </h1>
            </div>
            <div className="hidden md:block text-right">
              <p className="text-[10px] font-mono text-muted">
                {new Date().toLocaleDateString('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
              <p className="text-[10px] font-mono text-muted mt-0.5">
                {news.length} stories aggregated
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ── Ticker strip ── */}
      <div className="border-b border-border bg-ink text-paper">
        <div className="max-w-6xl mx-auto px-6 py-2 flex items-center gap-4 overflow-x-auto">
          <span className="text-[10px] font-mono tracking-widest uppercase text-muted shrink-0">
            Sources
          </span>
          {['TechCabal', 'Disrupt Africa', 'Techpoint Africa'].map((s) => (
            <span key={s} className="text-[11px] font-mono text-paper/70 shrink-0">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* ── Main layout ── */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {newsError ? (
          <ErrorState />
        ) : news.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
            {/* News column */}
            <div>
              {/* Lead story */}
              {lead && <LeadStory article={lead} />}

              {/* Section label */}
              <div className="flex items-center gap-3 mt-10 mb-1">
                <span className="text-[10px] font-mono tracking-widest uppercase text-muted">
                  Latest Stories
                </span>
                <hr className="flex-1 rule" />
              </div>

              {/* Article grid */}
              <div>
                {rest.map((article, i) => (
                  <NewsCard key={article.id} article={article} index={i} />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <CurrencyTicker rates={rateData} />
            </div>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t-2 border-ink mt-16">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-[11px] font-mono text-muted">
            AfriTech News · Aggregates public RSS feeds · No affiliation with sources
          </p>
          <p className="text-[11px] font-mono text-muted">
            Built to stress-test{' '}
            <a
              href="https://brimble.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-accent transition-colors"
            >
              Brimble
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

/* ── Sub-components ─────────────────────────────────────────────────────────── */

function LeadStory({ article }) {
  return (
    <a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border-b-2 border-ink pb-8 animate-fade-in"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-[10px] font-mono tracking-widest uppercase text-paper bg-accent px-2 py-0.5">
          Lead Story
        </span>
        <span className="text-[10px] font-mono text-muted">{article.source}</span>
      </div>
      <h2 className="font-display text-2xl md:text-4xl text-ink leading-tight group-hover:text-accent transition-colors duration-200 mb-4">
        {article.title}
      </h2>
      {article.summary && (
        <p className="text-base text-muted leading-relaxed max-w-2xl font-body">
          {article.summary}
        </p>
      )}
      <span className="inline-block mt-4 text-[11px] font-mono text-muted group-hover:text-ink group-hover:translate-x-1 transition-all duration-150">
        Read full story →
      </span>
    </a>
  )
}

function ErrorState() {
  return (
    <div className="py-20 text-center">
      <p className="font-display text-2xl text-ink mb-2">Feed unavailable</p>
      <p className="text-sm font-mono text-muted">
        Could not retrieve African tech news. All RSS feeds returned errors.
        <br />
        Check the Brimble logs for details.
      </p>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="py-20 text-center">
      <p className="font-display text-2xl text-ink mb-2">No stories found</p>
      <p className="text-sm font-mono text-muted">
        Feeds parsed successfully but returned no articles. Try refreshing.
      </p>
    </div>
  )
}
