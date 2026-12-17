import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'

import {
  buildDailyReportMessage,
  buildMonthlyReportMessage,
  isTorontoDigestTime,
  isTorontoFirstOfMonth,
  processDailyReport,
  type DailyReportMetrics,
  type MonthlyOperationalMetrics,
  type MonthlyTrafficMetrics,
  type WebsiteTrafficMetrics,
} from '../../workers/telegram-delivery/src/daily-report'

const metrics: DailyReportMetrics = {
  siteSessions: 24,
  widgetViews: 13,
  completedTurns: 7,
  intakes: 3,
  replyEnabledIntakes: 2,
  telegramDelivered: 3,
  telegramDeadLetters: 0,
  deliveryBacklog: 1,
  modelErrors: 0,
}

const websiteTraffic: WebsiteTrafficMetrics = {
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
    { sourceMedium: 'google / organic', engagedSessions: 8, sessions: 10 },
  ],
  topLocations: [
    { label: 'Toronto, Canada', engagedSessions: 20, sessions: 25 },
    { label: 'Austin, United States', engagedSessions: 6, sessions: 8 },
  ],
  topPages: [
    { path: '/writings', engagedSessions: 20, sessions: 26, avgEngagedSeconds: 120 },
    { path: '/about', engagedSessions: 8, sessions: 12, avgEngagedSeconds: 55 },
  ],
}

const workerSource = readFileSync(
  new URL('../../workers/telegram-delivery/src/index.ts', import.meta.url),
  'utf8',
)
const workerConfig = readFileSync(
  new URL('../../workers/telegram-delivery/wrangler.jsonc', import.meta.url),
  'utf8',
)

describe('private Telegram daily front-door report', () => {
  it('fires at 8am Toronto through both daylight and standard time', () => {
    expect(isTorontoDigestTime(new Date('2026-07-18T12:00:00.000Z'))).toBe(true)
    expect(isTorontoDigestTime(new Date('2026-07-18T13:00:00.000Z'))).toBe(false)
    expect(isTorontoDigestTime(new Date('2026-01-18T13:00:00.000Z'))).toBe(true)
    expect(isTorontoDigestTime(new Date('2026-01-18T12:00:00.000Z'))).toBe(false)
  })

  it('formats a content-free daily pulse with engaged visitor intelligence', () => {
    const message = buildDailyReportMessage(
      metrics,
      new Date('2026-07-18T12:00:00.000Z'),
      websiteTraffic,
    )
    expect(message.text).toContain('Sathian.ai daily pulse')
    expect(message.text).toContain('Site sessions:</b> 24')
    expect(message.text).toContain('Chat opens:</b> 13')
    expect(message.text).toContain('Human turns:</b> 7')
    expect(message.text).toContain('reply-enabled: 2')
    expect(message.text).toContain('backlog 1')
    expect(message.text).toContain('Engaged visits:</b> 35 / 57 (61%)')
    expect(message.text).toContain('Avg read:</b> 1m 24s')
    expect(message.text).toContain('Active users:</b> 19 (+36% vs prior 7d)')
    expect(message.text).toContain('28d:</b> 50 users')
    expect(message.text).toContain('Notes:</b> 1')
    expect(message.text).toContain('luma / referral · 12 engaged (14 total)')
    expect(message.text).toContain('Toronto, Canada · 20 engaged')
    expect(message.text).toContain('/writings · 20 engaged · 2m avg')
    expect(message.text).toContain('Hostname: sathian.ai')
    expect(JSON.stringify(message)).not.toMatch(/message|email|visitor content/i)
  })

  it('escapes analytics labels before inserting them into Telegram HTML', () => {
    const message = buildDailyReportMessage(
      metrics,
      new Date('2026-07-18T12:00:00.000Z'),
      {
        ...websiteTraffic,
        topSources: [
          { sourceMedium: 'partner <launch> / referral', engagedSessions: 4, sessions: 5 },
        ],
        topLocations: [
          { label: 'A&B City, Canada', engagedSessions: 4, sessions: 5 },
        ],
        topPages: [
          { path: '/writing?a=1&b=2', engagedSessions: 4, sessions: 5, avgEngagedSeconds: 42 },
        ],
      },
    )

    expect(message.text).toContain('partner &lt;launch&gt; / referral')
    expect(message.text).toContain('A&amp;B City, Canada')
    expect(message.text).toContain('/writing?a=1&amp;b=2')
    expect(message.text).not.toContain('<launch>')
  })

  it('loads and sends exactly one rolling report when the Toronto gate is open', async () => {
    const getMetrics = vi.fn(async () => metrics)
    const getWebsiteTraffic = vi.fn(async () => websiteTraffic)
    const sendMessage = vi.fn(async () => ({ messageId: 92 }))
    const result = await processDailyReport({
      scheduledAt: new Date('2026-07-18T12:00:00.000Z'),
      getMetrics,
      getWebsiteTraffic,
      sendMessage,
    })

    expect(result).toEqual({ status: 'sent' })
    expect(getMetrics).toHaveBeenCalledWith(
      new Date('2026-07-17T12:00:00.000Z'),
      new Date('2026-07-18T12:00:00.000Z'),
    )
    expect(getWebsiteTraffic).toHaveBeenCalledOnce()
    expect(sendMessage).toHaveBeenCalledOnce()
  })

  it('still sends the operational report when Google Analytics is unavailable', async () => {
    const sendMessage = vi.fn(async (
      _message: ReturnType<typeof buildDailyReportMessage>,
    ) => ({ messageId: 93 }))
    await processDailyReport({
      scheduledAt: new Date('2026-07-18T12:00:00.000Z'),
      getMetrics: async () => metrics,
      getWebsiteTraffic: async () => { throw new Error('temporary GA failure') },
      sendMessage,
    })

    expect(sendMessage).toHaveBeenCalledOnce()
    expect(sendMessage.mock.calls[0][0].text).toContain('Visitor intelligence:</b> temporarily unavailable')
  })

  it('skips the alternate UTC trigger outside the Toronto 8am hour', async () => {
    const getMetrics = vi.fn(async () => metrics)
    const getWebsiteTraffic = vi.fn(async () => websiteTraffic)
    const sendMessage = vi.fn(async () => ({ messageId: 92 }))
    const result = await processDailyReport({
      scheduledAt: new Date('2026-07-18T13:00:00.000Z'),
      getMetrics,
      getWebsiteTraffic,
      sendMessage,
    })
    expect(result).toEqual({ status: 'skipped' })
    expect(getMetrics).not.toHaveBeenCalled()
    expect(getWebsiteTraffic).not.toHaveBeenCalled()
    expect(sendMessage).not.toHaveBeenCalled()
  })

  it('wires both DST-safe UTC triggers to the service-only report RPC', () => {
    expect(workerConfig).toContain('0 12 * * *')
    expect(workerConfig).toContain('0 13 * * *')
    expect(workerSource).toContain("'agent_get_daily_report'")
    expect(workerSource).toContain('controller.cron')
    expect(workerSource).toContain('processDailyReport')
    expect(workerSource).toContain('getSathianWebsiteTraffic')
    expect(workerConfig).toContain('SATHIAN_GA4_PROPERTY_ID')
    expect(workerConfig).toContain('GA_SERVICE_ACCOUNT_JSON')
    expect(workerConfig).not.toContain('TOOTH_FAIRY_GA4_PROPERTY_ID')
    expect(workerConfig).not.toContain('HOMELAND_GA4_PROPERTY_ID')
  })

  it('builds a real-data 28-day monthly scorecard with conversion actions', () => {
    expect(isTorontoFirstOfMonth(new Date('2027-01-01T13:00:00.000Z'))).toBe(true)
    expect(isTorontoFirstOfMonth(new Date('2026-12-17T13:00:00.000Z'))).toBe(false)

    const ops: MonthlyOperationalMetrics = {
      siteSessions: 140,
      widgetViews: 6,
      completedTurns: 9,
      intakes: 2,
      replyEnabledIntakes: 2,
      modelErrors: 0,
    }
    const monthly: MonthlyTrafficMetrics = {
      users28: 84,
      returningUsers28: 19,
      sessions28: 120,
      engagedSessions28: 62,
      avgEngagedSeconds28: 106,
      previousUsers28: 60,
      previousEngagedSessions28: 40,
      topSources: [{ sourceMedium: 'google / organic', engagedSessions: 21, sessions: 25 }],
      topLocations: [{ label: 'Toronto, Canada', engagedSessions: 30, sessions: 38 }],
      topPages: [{ path: '/about', engagedSessions: 24, sessions: 30, avgEngagedSeconds: 115 }],
      conversions: {
        giftCtaClicks: 14,
        tribeOpens: 9,
        tribeRequests: 3,
        proofOpens: 7,
        learnOpens: 5,
        writingOpens: 11,
        agentQuestions: 4,
        agentNotes: 2,
        socialClicks: 8,
      },
    }

    const msg = buildMonthlyReportMessage(ops, new Date('2026-12-17T20:00:00.000Z'), monthly, true)
    expect(msg.text).toContain('Sathian.ai monthly scorecard')
    expect(msg.text).toContain('live 28-day preview')
    expect(msg.text).toContain('Engaged visits:</b> 62 / 120 (52%)')
    expect(msg.text).toContain('Tooth Fairy Bank clicks: 14')
    expect(msg.text).toContain('Free $5 envelope opens / requests: 9 / 3')
    expect(msg.text).toContain('Toronto, Canada · 30 engaged')
    expect(msg.text).toContain('/about · 24 engaged · 1m 55s avg')
  })
})
