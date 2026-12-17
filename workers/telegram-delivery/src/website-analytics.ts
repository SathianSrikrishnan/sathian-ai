import type { WebsiteTrafficMetrics } from './daily-report'

const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token'

export interface AnalyticsBatchResponse {
  reports?: Array<{
    rows?: Array<{
      dimensionValues?: Array<{ value?: string }>
      metricValues?: Array<{ value?: string }>
    }>
  }>
}

interface AnalyticsFilterExpression {
  filter?: {
    fieldName: string
    stringFilter: { matchType: 'EXACT'; value: string; caseSensitive?: boolean }
  }
  andGroup?: { expressions: AnalyticsFilterExpression[] }
}

interface AnalyticsRequest {
  dateRanges: Array<{ startDate: string; endDate: string; name?: string }>
  metrics: Array<{ name: string }>
  dimensions?: Array<{ name: string }>
  dimensionFilter?: AnalyticsFilterExpression
  orderBys?: Array<{ metric: { metricName: string }; desc: boolean }>
  limit?: string
}

export function createAssertionClaims(email: string, issuedAt: number) {
  return {
    iss: email,
    scope: 'https://www.googleapis.com/auth/analytics.readonly',
    aud: GOOGLE_TOKEN_ENDPOINT,
    iat: issuedAt,
    exp: issuedAt + 3600,
  }
}

export function parseServiceAccountJson(value: string): { email: string; privateKey: string } {
  const parsed = JSON.parse(value) as { client_email?: string; private_key?: string }
  if (!parsed.client_email || !parsed.private_key) {
    throw new Error('Google service account credential is incomplete')
  }
  return { email: parsed.client_email, privateKey: parsed.private_key }
}

function metric(name: string): { name: string } {
  return { name }
}

function dimension(name: string): { name: string } {
  return { name }
}

function descendingMetric(name: string) {
  return { metric: { metricName: name }, desc: true }
}

function exactDimension(fieldName: string, value: string): AnalyticsFilterExpression {
  return {
    filter: {
      fieldName,
      stringFilter: { matchType: 'EXACT', value, caseSensitive: false },
    },
  }
}

export function buildSathianAnalyticsRequests(): AnalyticsRequest[] {
  const complete7 = [{ startDate: '8daysAgo', endDate: '2daysAgo' }]
  const productionHostname = exactDimension('hostName', 'sathian.ai')
  return [
    {
      metrics: [
        metric('activeUsers'),
        metric('sessions'),
        metric('engagedSessions'),
        metric('userEngagementDuration'),
      ],
      dateRanges: [
        { startDate: '8daysAgo', endDate: '2daysAgo', name: 'current7' },
        { startDate: '15daysAgo', endDate: '9daysAgo', name: 'previous7' },
        { startDate: '29daysAgo', endDate: '2daysAgo', name: 'current28' },
      ],
      dimensionFilter: productionHostname,
    },
    {
      dimensions: [dimension('sessionSource'), dimension('sessionMedium')],
      metrics: [metric('engagedSessions'), metric('sessions')],
      dateRanges: complete7,
      orderBys: [descendingMetric('engagedSessions'), descendingMetric('sessions')],
      limit: '10',
      dimensionFilter: productionHostname,
    },
    {
      dimensions: [dimension('landingPagePlusQueryString')],
      metrics: [metric('engagedSessions'), metric('sessions'), metric('userEngagementDuration')],
      dateRanges: complete7,
      orderBys: [descendingMetric('engagedSessions'), descendingMetric('sessions')],
      limit: '10',
      dimensionFilter: productionHostname,
    },
    {
      dimensions: [dimension('country'), dimension('city')],
      metrics: [metric('engagedSessions'), metric('sessions')],
      dateRanges: complete7,
      orderBys: [descendingMetric('engagedSessions'), descendingMetric('sessions')],
      limit: '10',
      dimensionFilter: productionHostname,
    },
    {
      dimensions: [dimension('eventName')],
      metrics: [metric('eventCount')],
      dateRanges: complete7,
      dimensionFilter: {
        andGroup: {
          expressions: [
            productionHostname,
            exactDimension('eventName', 'agent_note_sent'),
          ],
        },
      },
    },
  ]
}

function numberAt(values: Array<{ value?: string }> | undefined, index: number): number {
  const value = Number(values?.[index]?.value ?? 0)
  return Number.isFinite(value) ? value : 0
}

function isNamedSource(source: string, medium: string): boolean {
  return !['(direct)', '(not set)', ''].includes(source)
    && !['(none)', '(not set)', ''].includes(medium)
}

function cleanLabel(value: string | undefined): string {
  const trimmed = (value ?? '').trim()
  return trimmed === '(not set)' ? '' : trimmed
}

function formatSourceLabel(source: string, medium: string): string {
  if (source === '(direct)' && medium === '(none)') return 'direct'
  const cleanSource = source || '(unknown)'
  const cleanMedium = medium && medium !== '(none)' ? medium : ''
  return (cleanMedium ? `${cleanSource} / ${cleanMedium}` : cleanSource).slice(0, 160)
}

export function parseSathianAnalyticsResponse(
  payload: AnalyticsBatchResponse,
): WebsiteTrafficMetrics {
  const reports = payload.reports ?? []
  const windows = new Map<string, {
    users: number
    sessions: number
    engagedSessions: number
    engagementSeconds: number
  }>()
  for (const row of reports[0]?.rows ?? []) {
    const name = row.dimensionValues?.[0]?.value
    if (!name) continue
    windows.set(name, {
      users: numberAt(row.metricValues, 0),
      sessions: numberAt(row.metricValues, 1),
      engagedSessions: numberAt(row.metricValues, 2),
      engagementSeconds: numberAt(row.metricValues, 3),
    })
  }

  const sourceRows = (reports[1]?.rows ?? []).map((row) => {
    const source = (row.dimensionValues?.[0]?.value ?? '').trim()
    const medium = (row.dimensionValues?.[1]?.value ?? '').trim()
    const engagedSessions = numberAt(row.metricValues, 0)
    const sessions = numberAt(row.metricValues, 1)
    return { source, medium, engagedSessions, sessions }
  })

  const engagedSources = sourceRows
    .filter((row) => row.engagedSessions > 0 && (row.source !== '' || row.medium !== ''))
    .slice(0, 5)
    .map((row) => ({
      sourceMedium: formatSourceLabel(row.source, row.medium),
      engagedSessions: row.engagedSessions,
      sessions: row.sessions,
    }))

  const namedSource = sourceRows.find((row) => isNamedSource(row.source, row.medium))

  // Merge landing pages that differ only by query strings (e.g. UTM tags).
  const pageBuckets = new Map<string, {
    engagedSessions: number
    sessions: number
    engagementSeconds: number
  }>()
  for (const row of reports[2]?.rows ?? []) {
    const rawPath = (row.dimensionValues?.[0]?.value ?? '').trim()
    if (!rawPath || rawPath === '(not set)') continue
    const cleanPath = (rawPath.split('?', 1)[0] || '/').slice(0, 200)
    const existing = pageBuckets.get(cleanPath) ?? {
      engagedSessions: 0,
      sessions: 0,
      engagementSeconds: 0,
    }
    existing.engagedSessions += numberAt(row.metricValues, 0)
    existing.sessions += numberAt(row.metricValues, 1)
    existing.engagementSeconds += numberAt(row.metricValues, 2)
    pageBuckets.set(cleanPath, existing)
  }

  const sortedPages = Array.from(pageBuckets.entries())
    .sort((a, b) => (
      b[1].engagedSessions - a[1].engagedSessions
      || b[1].sessions - a[1].sessions
    ))

  const topPages = sortedPages
    .filter(([, stats]) => stats.engagedSessions > 0)
    .slice(0, 5)
    .map(([path, stats]) => ({
      path,
      engagedSessions: stats.engagedSessions,
      sessions: stats.sessions,
      avgEngagedSeconds: stats.engagedSessions > 0
        ? Math.round(stats.engagementSeconds / stats.engagedSessions)
        : 0,
    }))

  const topLocations = (reports[3]?.rows ?? [])
    .map((row) => {
      const country = cleanLabel(row.dimensionValues?.[0]?.value)
      const city = cleanLabel(row.dimensionValues?.[1]?.value)
      const engagedSessions = numberAt(row.metricValues, 0)
      const sessions = numberAt(row.metricValues, 1)
      const label = city && country
        ? `${city}, ${country}`
        : (country || city)
      return { label: label.slice(0, 120), engagedSessions, sessions }
    })
    .filter((row) => row.engagedSessions > 0 && row.label !== '')
    .slice(0, 5)

  const emptyWindow = { users: 0, sessions: 0, engagedSessions: 0, engagementSeconds: 0 }
  const current7 = windows.get('current7') ?? emptyWindow
  const previous7 = windows.get('previous7') ?? emptyWindow
  const current28 = windows.get('current28') ?? emptyWindow
  const leadingPage = sortedPages[0]

  return {
    last7Users: current7.users,
    last7Sessions: current7.sessions,
    last7EngagedSessions: current7.engagedSessions,
    last7AvgEngagedSeconds: current7.engagedSessions > 0
      ? Math.round(current7.engagementSeconds / current7.engagedSessions)
      : 0,
    previous7Users: previous7.users,
    previous7Sessions: previous7.sessions,
    last28Users: current28.users,
    last28Sessions: current28.sessions,
    last7AgentNotes: numberAt(reports[4]?.rows?.[0]?.metricValues, 0),
    leadingSourceMedium: namedSource
      ? `${namedSource.source} / ${namedSource.medium}`.slice(0, 160)
      : null,
    leadingSourceSessions: namedSource?.sessions ?? 0,
    leadingLandingPage: leadingPage?.[0] ?? null,
    leadingLandingPageSessions: leadingPage?.[1].sessions ?? 0,
    topSources: engagedSources,
    topLocations,
    topPages,
  }
}

function base64Url(input: Uint8Array | string): string {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : input
  let binary = ''
  for (let index = 0; index < bytes.length; index += 1) {
    binary += String.fromCharCode(bytes[index])
  }
  return btoa(binary)
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '')
}

function pemToBytes(pem: string): ArrayBuffer {
  const base64 = pem.replace(
    /-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g,
    '',
  )
  const binary = atob(base64)
  return Uint8Array.from(binary, (character) => character.charCodeAt(0)).buffer
}

async function createSignedAssertion(email: string, privateKeyPem: string): Promise<string> {
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const issuedAt = Math.floor(Date.now() / 1000)
  const claims = base64Url(JSON.stringify(createAssertionClaims(email, issuedAt)))
  const unsigned = `${header}.${claims}`
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToBytes(privateKeyPem),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(unsigned),
  )
  return `${unsigned}.${base64Url(new Uint8Array(signature))}`
}

export async function getGoogleAccessToken(
  email: string,
  privateKeyPem: string,
  request: typeof fetch = fetch,
): Promise<string> {
  const assertion = await createSignedAssertion(email, privateKeyPem.replaceAll('\\n', '\n'))
  const response = await request(GOOGLE_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  })
  if (!response.ok) throw new Error(`Google token request failed (${response.status})`)
  const payload: unknown = await response.json()
  if (
    !payload
    || typeof payload !== 'object'
    || typeof (payload as { access_token?: unknown }).access_token !== 'string'
  ) {
    throw new Error('Google token response did not include an access token')
  }
  return (payload as { access_token: string }).access_token
}

function isAnalyticsBatchResponse(value: unknown): value is AnalyticsBatchResponse {
  if (!value || typeof value !== 'object') return false
  const reports = (value as { reports?: unknown }).reports
  return reports === undefined || Array.isArray(reports)
}

export async function getSathianWebsiteTraffic(
  propertyId: string,
  accessToken: string,
  request: typeof fetch = fetch,
): Promise<WebsiteTrafficMetrics> {
  if (!/^\d{6,20}$/.test(propertyId)) throw new Error('Invalid GA4 property identifier')
  const response = await request(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:batchRunReports`,
    {
      method: 'POST',
      headers: {
        authorization: `Bearer ${accessToken}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({ requests: buildSathianAnalyticsRequests() }),
    },
  )
  if (!response.ok) throw new Error(`GA4 query failed (${response.status})`)
  const payload: unknown = await response.json()
  if (!isAnalyticsBatchResponse(payload)) throw new Error('GA4 returned an invalid report contract')
  return parseSathianAnalyticsResponse(payload)
}
