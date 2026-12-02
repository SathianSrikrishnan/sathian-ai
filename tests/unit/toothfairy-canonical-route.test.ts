import { describe, expect, it } from 'vitest'

import nextConfig from '../../next.config.js'

describe('Tooth Fairy Bank canonical routing', () => {
  it('permanently redirects legacy /village to /tribe', async () => {
    expect(nextConfig.redirects).toBeTypeOf('function')
    if (!nextConfig.redirects) return

    const redirects = await nextConfig.redirects()

    expect(redirects).toContainEqual({
      source: '/village',
      destination: '/tribe',
      permanent: true,
    })
  })

  it('permanently redirects the legacy Sathian.ai landing page to the current product site', async () => {
    expect(nextConfig.redirects).toBeTypeOf('function')
    if (!nextConfig.redirects) return

    const redirects = await nextConfig.redirects()

    expect(redirects).toContainEqual({
      source: '/toothfairy',
      destination: 'https://toothfairybank.com',
      permanent: true,
    })
  })

  it('retires legacy subpaths at the current product landing page', async () => {
    expect(nextConfig.redirects).toBeTypeOf('function')
    if (!nextConfig.redirects) return

    const redirects = await nextConfig.redirects()

    expect(redirects).toContainEqual({
      source: '/toothfairy/:path*',
      destination: 'https://toothfairybank.com',
      permanent: true,
    })
  })

  it('retires the legacy Tooth Fairy subdomain at the current product site', async () => {
    expect(nextConfig.redirects).toBeTypeOf('function')
    if (!nextConfig.redirects) return

    const redirects = await nextConfig.redirects()

    expect(redirects).toContainEqual({
      source: '/:path*',
      has: [{ type: 'host', value: 'toothfairy.sathian.ai' }],
      destination: 'https://toothfairybank.com',
      permanent: true,
    })
  })
})
