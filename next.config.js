/** @type {import('next').NextConfig} */
const nextConfig = {
  // Brimble deployment config
  output: 'standalone',

  // Allow fetching from external RSS sources
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
        ],
      },
    ]
  },

  // ── BREAKPOINT #1: Force a webpack build error ──────────────────────────────
  // Uncomment the block below to trigger a build failure on Brimble.
  // This tests how Brimble surfaces build errors in its dashboard.
  // Expected: build fails, previous deployment stays live (rollback test)
  //
  // webpack: (config) => {
  //   throw new Error('[BREAKPOINT-1] Intentional build error: webpack config throw')
  //   return config
  // },
  // ─────────────────────────────────────────────────────────────────────────────
}

module.exports = nextConfig
