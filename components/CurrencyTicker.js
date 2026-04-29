// components/CurrencyTicker.js
// Displays the live NGN → USD and NGN → GBP rates in the sidebar.
// Receives pre-fetched rate data as props (no client-side fetch).
// Shows a fallback badge if the live API was unreachable.

export default function CurrencyTicker({ rates }) {
  const isLive = rates?.source === 'live'
  const usd = rates?.NGN_USD ? (1 / rates.NGN_USD).toFixed(2) : '—'
  const gbp = rates?.NGN_GBP ? (1 / rates.NGN_GBP).toFixed(2) : '—'
  const fetchedAt = rates?.fetchedAt
    ? new Date(rates.fetchedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : '—'

  return (
    <aside className="sticky top-8 animate-fade-in">
      {/* Section label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-[10px] font-mono tracking-widest uppercase text-muted">
          Naira Rates
        </span>
        <span
          className={`inline-flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 rounded-full ${
            isLive
              ? 'bg-rate/10 text-rate'
              : 'bg-accent/10 text-accent'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isLive ? 'bg-rate animate-pulse-soft' : 'bg-accent'
            }`}
          />
          {isLive ? 'LIVE' : 'FALLBACK'}
        </span>
      </div>

      {/* Rate cards */}
      <div className="space-y-3">
        <RateCard
          pair="USD / NGN"
          value={usd}
          label="1 USD"
          description="US Dollar"
          flag="🇺🇸"
        />
        <RateCard
          pair="GBP / NGN"
          value={gbp}
          label="1 GBP"
          description="British Pound"
          flag="🇬🇧"
        />
      </div>

      {/* Fallback note */}
      {!isLive && rates?.note && (
        <p className="mt-3 text-[10px] font-mono text-accent/80 leading-relaxed">
          ⚠ {rates.note}
        </p>
      )}

      {/* Last updated */}
      <p className="mt-3 text-[10px] font-mono text-muted">
        Updated {fetchedAt}
      </p>

      {/* Divider + API credit */}
      <hr className="rule mt-5 mb-4" />
      <p className="text-[10px] font-mono text-muted leading-relaxed">
        Rates via{' '}
        <span className="text-ink">Naira FX API</span>
        {' '}→ exchangerate.host
      </p>
    </aside>
  )
}

function RateCard({ pair, value, label, description, flag }) {
  return (
    <div className="border border-border rounded-sm p-3 hover:border-ink transition-colors duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-mono text-muted tracking-wide">{pair}</p>
          <p className="font-display text-xl text-ink mt-0.5">
            ₦{value}
          </p>
        </div>
        <span className="text-lg">{flag}</span>
      </div>
      <p className="text-[10px] font-mono text-muted mt-1.5">
        {label} = ₦{value}
      </p>
    </div>
  )
}
