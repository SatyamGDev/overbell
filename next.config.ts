import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Every section has its own root layout, so there is no shared one to put a 404 page in.
    globalNotFound: true,
    // Keep stylesheets apart. Next preloads every font in a stylesheet a page loads, so merging them to save
    // a request makes pages download each other's fonts.
    cssChunking: { type: 'graph', requestCost: 0 },
  },
}

export default config
