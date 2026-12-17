import { describe, expect, it } from 'vitest'

import nextConfig from '../../next.config.js'

describe('public response security headers', () => {
  it('applies browser hardening headers to every route', async () => {
    expect(nextConfig.headers).toBeTypeOf('function')
    if (!nextConfig.headers) return

    const rules = await nextConfig.headers()
    const globalRule = rules.find((rule) => rule.source === '/(.*)')
    const headers = new Map(globalRule?.headers.map(({ key, value }) => [key, value]))

    expect(headers.get('Content-Security-Policy')).toContain("default-src 'self'")
    expect(headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'")
    expect(headers.get('X-Content-Type-Options')).toBe('nosniff')
    expect(headers.get('X-Frame-Options')).toBe('DENY')
    expect(headers.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin')
    expect(headers.get('Permissions-Policy')).toContain('camera=(self)')
    expect(headers.get('Permissions-Policy')).toContain('microphone=(self)')
    expect(headers.get('Permissions-Policy')).toContain('geolocation=()')
  })

  it('retires legacy /api/toothfairy/* routes on sathian.ai with 410 Gone', async () => {
    const fs = await import('node:fs')
    const middleware = fs.readFileSync(new URL('../../src/middleware.ts', import.meta.url), 'utf8')
    const childLookup = fs.readFileSync(new URL('../../src/app/api/toothfairy/child-lookup/route.ts', import.meta.url), 'utf8')
    expect(middleware).toContain("pathname.startsWith('/api/toothfairy/')")
    expect(middleware).toContain('status: 410')
    expect(childLookup).toContain('status: 410')
    expect(childLookup).not.toContain('SUPABASE_SERVICE_ROLE_KEY')
  })
})
