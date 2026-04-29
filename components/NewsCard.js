// components/NewsCard.js
// Renders a single article card in the editorial grid.
// Accepts: title, link, source, region, summary, publishedAt (Date), index (int)
// index drives the stagger animation delay class.

'use client'

export default function NewsCard({ article, index }) {
  const staggerClass = `stagger-${Math.min(index + 1, 6)}`

  return (
    <article className={`animate-slide-up ${staggerClass} group`}>
      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block py-5 border-t border-border hover:border-ink transition-colors duration-200"
        aria-label={`Read: ${article.title}`}
      >
        {/* Source + region row */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-mono font-medium tracking-widest uppercase text-accent">
            {article.source}
          </span>
          <span className="text-[10px] font-mono text-muted tracking-wide">
            {article.region}
          </span>
          <span className="ml-auto text-[10px] font-mono text-muted">
            {timeAgo(article.publishedAt)}
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-display text-[1.05rem] leading-snug text-ink group-hover:text-accent transition-colors duration-150 mb-2">
          {article.title}
        </h2>

        {/* Summary snippet */}
        {article.summary && (
          <p className="text-sm text-muted leading-relaxed font-body line-clamp-2">
            {article.summary}
          </p>
        )}

        {/* Read arrow */}
        <span className="inline-block mt-3 text-[11px] font-mono text-muted group-hover:text-ink group-hover:translate-x-1 transition-all duration-150">
          Read →
        </span>
      </a>
    </article>
  )
}

/** Relative time helper (client-side duplicate of lib/fetchNews.js version) */
function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const hours = Math.floor(diff / 3600000)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
