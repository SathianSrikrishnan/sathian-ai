import { describe, expect, it } from 'vitest'

import {
  buildSathianAnalyticsRequests,
  createAssertionClaims,
  getGoogleAccessToken,
  getSathianWebsiteTraffic,
  parseSathianAnalyticsResponse,
  parseServiceAccountJson,
} from '../../workers/telegram-delivery/src/website-analytics'

const analyticsPayload = {
  reports: [
    {
      rows: [
        {
          dimensionValues: [{ value: 'current7' }],
          metricValues: [{ value: '19' }, { value: '57' }, { value: '35' }, { value: '2940' }],
        },
        {
          dimensionValues: [{ value: 'previous7' }],
          metricValues: [{ value: '14' }, { value: '42' }, { value: '21' }, { value: '1260' }],
        },
        {
          dimensionValues: [{ value: 'current28' }],
          metricValues: [{ value: '50' }, { value: '117' }, { value: '72' }, { value: '5400' }],
        },
      ],
    },
    {
      rows: [
        {
          dimensionValues: [{ value: 'luma' }, { value: 'referral' }],
          metricValues: [{ value: '12' }, { value: '14' }],
        },
        {
          dimensionValues: [{ value: '(direct)' }, { value: '(none)' }],
          metricValues: [{ value: '10' }, { value: '35' }],
        },
        {
          dimensionValues: [{ value: 'spam.example' }, { value: 'referral' }],
          metricValues: [{ value: '0' }, { value: '8' }],
        },
      ],
    },
    {
      rows: [
        {
          dimensionValues: [{ value: '/writings?utm_source=luma' }],
          metricValues: [{ value: '16' }, { value: '20' }, { value: '1920' }],
        },
        {
          dimensionValues: [{ value: '/writings' }],
          metricValues: [{ value: '4' }, { value: '6' }, { value: '480' }],
        },
        {
          dimensionValues: [{ value: '/' }],
          metricValues: [{ value: '8' }, { value: '25' }, { value: '360' }],
        },
      ],
    },
    {
      rows: [
        {
          dimensionValues: [{ value: 'Canada' }, { value: 'Toronto' }],
          metricValues: [{ value: '20' }, { value: '25' }],
        },
        {
          dimensionValues: [{ value: 'Morocco' }, { value: '(not set)' }],
          metricValues: [{ value: '2' }, { value: '2' }],
        },
        {
          dimensionValues: [{ value: 'UnknownBotLand' }, { value: 'Nowhere' }],
          metricValues: [{ value: '0' }, { value: '15' }],
        },
      ],
    },
    {
      rows: [{ metricValues: [{ value: '1' }] }],
    },
  ],
}

describe('Sathian.ai GA4 digest query', () => {
  it('uses complete reporting windows and content-free visitor intelligence dimensions', () => {
    const requests = buildSathianAnalyticsRequests()

    expect(requests).toHaveLength(5)
    expect(requests[0].dateRanges).toEqual([
      { startDate: '8daysAgo', endDate: '2daysAgo', name: 'current7' },
      { startDate: '15daysAgo', endDate: '9daysAgo', name: 'previous7' },
      { startDate: '29daysAgo', endDate: '2daysAgo', name: 'current28' },
    ])
    expect(requests[0].metrics).toEqual([
      { name: 'activeUsers' },
      { name: 'sessions' },
      { name: 'engagedSessions' },
      { name: 'userEngagementDuration' },
    ])
    expect(requests[1].dimensions).toEqual([{ name: 'sessionSource' }, { name: 'sessionMedium' }])
    expect(requests[2].dimensions).toEqual([{ name: 'landingPagePlusQueryString' }])
    expect(requests[3].dimensions).toEqual([{ name: 'country' }, { name: 'city' }])
    expect(requests[4].dimensions).toEqual([{ name: 'eventName' }])
    for (const request of requests) {
      expect(JSON.stringify(request.dimensionFilter)).toContain('hostName')
      expect(JSON.stringify(request.dimensionFilter)).toContain('sathian.ai')
    }
    expect(JSON.stringify(requests[4].dimensionFilter)).toContain('agent_note_sent')
    expect(JSON.stringify(requests)).not.toMatch(/userId|email|message|ipAddress/i)
  })

  it('aggregates engaged sources, locations, and pages while filtering zero-engagement noise', () => {
    const result = parseSathianAnalyticsResponse(analyticsPayload)

    expect(result).toEqual({
      last7Users: 19,
      last7Sessions: 57,
      last7EngagedSessions: 35,
      last7AvgEngagedSeconds: 84,
      previous7Users: 14,
      previous7Sessions: 42,
      last28Users: 50,
      last28Sessions: 117,
      last7AgentNotes: 1,
      leadingSourceMedium: 'luma / referral',
      leadingSourceSessions: 14,
      leadingLandingPage: '/writings',
      leadingLandingPageSessions: 26,
      topSources: [
        { sourceMedium: 'luma / referral', engagedSessions: 12, sessions: 14 },
        { sourceMedium: 'direct', engagedSessions: 10, sessions: 35 },
      ],
      topLocations: [
        { label: 'Toronto, Canada', engagedSessions: 20, sessions: 25 },
        { label: 'Morocco', engagedSessions: 2, sessions: 2 },
      ],
      topPages: [
        { path: '/writings', engagedSessions: 20, sessions: 26, avgEngagedSeconds: 120 },
        { path: '/', engagedSessions: 8, sessions: 25, avgEngagedSeconds: 45 },
      ],
    })
  })

  it('requests only the configured Sathian property with a bearer token', async () => {
    let requestedUrl = ''
    let requestedInit: RequestInit | undefined
    const result = await getSathianWebsiteTraffic(
      '546120838',
      'read-only-token',
      async (input, init) => {
        requestedUrl = String(input)
        requestedInit = init
        return Response.json(analyticsPayload)
      },
    )

    expect(requestedUrl).toBe(
      'https://analyticsdata.googleapis.com/v1beta/properties/546120838:batchRunReports',
    )
    expect(new Headers(requestedInit?.headers).get('authorization')).toBe('Bearer read-only-token')
    const requests = JSON.parse(String(requestedInit?.body)).requests
    expect(requests).toHaveLength(5)
    expect(requests.every((request: { dimensionFilter?: unknown }) => (
      JSON.stringify(request.dimensionFilter).includes('sathian.ai')
    ))).toBe(true)
    expect(result.leadingSourceMedium).toBe('luma / referral')
    expect(result.topLocations[0]?.label).toBe('Toronto, Canada')
  })
})

describe('read-only Google authentication', () => {
  it('creates a one-hour analytics-readonly assertion', () => {
    const claims = createAssertionClaims('reporter@example.com', 1_700_000_000)
    expect(claims.iss).toBe('reporter@example.com')
    expect(claims.scope).toBe('https://www.googleapis.com/auth/analytics.readonly')
    expect(claims.exp - claims.iat).toBe(3600)
  })

  it('extracts only the service-account email and private key', () => {
    expect(parseServiceAccountJson(JSON.stringify({
      client_email: 'reporter@example.com',
      private_key: 'private-key',
      project_id: 'ignored',
    }))).toEqual({
      email: 'reporter@example.com',
      privateKey: 'private-key',
    })
  })

  it('exchanges a signed assertion without exposing the private key', async () => {
    const pair = await crypto.subtle.generateKey(
      {
        name: 'RSASSA-PKCS1-v1_5',
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: 'SHA-256',
      },
      true,
      ['sign', 'verify'],
    )
    const keyBytes = new Uint8Array(await crypto.subtle.exportKey('pkcs8', pair.privateKey))
    const keyBase64 = Buffer.from(keyBytes).toString('base64').match(/.{1,64}/g)?.join('\n') ?? ''
    const privateKey = `-----BEGIN PRIVATE KEY-----\n${keyBase64}\n-----END PRIVATE KEY-----`
    let requestBody = ''

    const token = await getGoogleAccessToken(
      'reporter@example.com',
      privateKey,
      async (_input, init) => {
        requestBody = String(init?.body)
        return Response.json({ access_token: 'read-only-token' })
      },
    )

    const form = new URLSearchParams(requestBody)
    expect(token).toBe('read-only-token')
    expect(form.get('grant_type')).toBe('urn:ietf:params:oauth:grant-type:jwt-bearer')
    expect(form.get('assertion')?.split('.')).toHaveLength(3)
    expect(requestBody).not.toContain(keyBase64)
  })
})
