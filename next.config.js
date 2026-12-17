/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  outputFileTracingRoot: __dirname,
  // Prevent webpack from bundling native modules used by Solana/Umi
  serverExternalPackages: [
      "ws",
      "bufferutil",
      "utf-8-validate",
      "@solana/web3.js",
      "@coral-xyz/anchor",
      "@metaplex-foundation/umi-uploader-irys",
  ],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'media.sathian.ai' },
    ],
  },
  async redirects() {
    return [
      { source: '/ccac', destination: 'https://ccac-piano-playground.sathians.chatgpt.site', permanent: false },
      { source: '/:path*', has: [{ type: 'host', value: 'piano.sathian.ai' }], destination: 'https://ccac-piano-playground.sathians.chatgpt.site/:path*', permanent: false },
      { source: '/piano', destination: 'https://ccac-piano-playground.sathians.chatgpt.site', permanent: false },
      { source: '/ccac/studio', destination: 'https://ccac-piano-playground.sathians.chatgpt.site/studio', permanent: false },
      {
        source: '/village',
        destination: '/tribe',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'toothfairy.sathian.ai' }],
        destination: 'https://toothfairybank.com',
        permanent: true,
      },
      {
        source: '/voice/:path*',
        destination: '/#agent',
        permanent: true,
      },
      {
        source: '/ccac-vibe-piano',
        destination: '/ccac',
        permanent: false,
      },
      {
        source: '/btc-atlas',
        destination: 'https://btc.sathian.ai',
        permanent: true,
      },
      {
        source: '/toothfairy',
        destination: 'https://toothfairybank.com',
        permanent: true,
      },
      {
        source: '/toothfairy/:path*',
        destination: 'https://toothfairybank.com',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: 'https://us-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://us.i.posthog.com/:path*',
      },
      {
        source: '/ccac',
        destination: '/ccac-vibe-piano/index.html',
      },
      {
        source: '/writings/saraswati-lakshmi-and-the-ledger',
        destination: '/features/saraswati-lakshmi-ledger.html',
      },
    ]
  },
  async headers() {
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://va.vercel-scripts.com https://static.cloudflareinsights.com https://challenges.cloudflare.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://media.sathian.ai https://*.supabase.co https://www.googletagmanager.com https://*.google-analytics.com https://www.google.com https://www.google.ca https://stats.g.doubleclick.net",
      "font-src 'self' data:",
      "connect-src 'self' https://*.supabase.co https://www.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com https://stats.g.doubleclick.net https://va.vercel-scripts.com https://cloudflareinsights.com https://challenges.cloudflare.com",
      "media-src 'self' blob: https://media.sathian.ai https://*.supabase.co",
      "frame-src 'self' https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com",
      "form-action 'self'",
      'upgrade-insecure-requests',
    ].join('; ')

    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(self), microphone=(self), geolocation=(), payment=(), usb=()',
          },
        ],
      },
    ]
  },
  webpack: (config, { isServer }) => {
    // Codex/Windows workspaces can block webpack's filesystem cache from
    // readlinking parent directories during dependency snapshots.
    config.cache = false

    if (!isServer) {
      // Polyfills for Solana/Anchor in browser
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        os: false,
        crypto: false,
      }
    }
    return config
  },
}

module.exports = nextConfig
