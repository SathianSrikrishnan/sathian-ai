import type { TelegramIntakeMessage } from '../../../src/lib/agent/telegram-payload'

export interface DailyReportMetrics {
  siteSessions: number
  widgetViews: number
  completedTurns: number
  intakes: number
  replyEnabledIntakes: number
  telegramDelivered: number
  telegramDeadLetters: number
  deliveryBacklog: number
  modelErrors: number
}

export interface TrafficSourceEntry {
  sourceMedium: string
  engagedSessions: number
  sessions: number
}

export interface TrafficLocationEntry {
  label: string
  engagedSessions: number
  sessions: number
}

export interface TrafficPageEntry {
  path: string
  engagedSessions: number
  sessions: number
  avgEngagedSeconds: number
}

export interface WebsiteTrafficMetrics {
  last7Users: number
  last7Sessions: number
  last7EngagedSessions: number
  last7AvgEngagedSeconds: number
  previous7Users: number
  previous7Sessions: number
  last28Users: number
  last28Sessions: number
  last7AgentNotes: number
  leadingSourceMedium: string | null
  leadingSourceSessions: number
  leadingLandingPage: string | null
  leadingLandingPageSessions: number
  topSources: TrafficSourceEntry[]
  topLocations: TrafficLocationEntry[]
  topPages: TrafficPageEntry[]
}

interface DailyReportDependencies {
  scheduledAt: Date
  getMetrics: (since: Date, until: Date) => Promise<DailyReportMetrics>
  getWebsiteTraffic: () => Promise<WebsiteTrafficMetrics>
  sendMessage: (message: TelegramIntakeMessage) => Promise<{ messageId: number }>
}

function torontoParts(date: Date): Record<string, string> {
  return Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Toronto',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date).map((part) => [part.type, part.value]))
}

export function isTorontoDigestTime(date: Date): boolean {
  return torontoParts(date).hour === '08'
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function percentage(numerator: number, denominator: number): string {
  if (denominator <= 0) return '0%'
  return `${Math.round((numerator / denominator) * 100)}%`
}

function periodChange(current: number, previous: number): string {
  if (previous <= 0) return current > 0 ? 'new from 0' : '0%'
  const change = Math.round(((current - previous) / previous) * 100)
  return `${change >= 0 ? '+' : ''}${change}%`
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds))
  if (safe < 60) return `${safe}s`
  const mins = Math.floor(safe / 60)
  const rem = safe % 60
  return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`
}

function buildSourcesLines(traffic: WebsiteTrafficMetrics): string[] {
  if (traffic.topSources.length === 0) {
    return ['• No engaged referrals yet']
  }
  return traffic.topSources.map((entry) => (
    `• ${escapeHtml(entry.sourceMedium)} · ${entry.engagedSessions} engaged (${entry.sessions} total)`
  ))
}

function buildLocationLines(traffic: WebsiteTrafficMetrics): string[] {
  if (traffic.topLocations.length === 0) {
    return ['• No engaged locations yet']
  }
  return traffic.topLocations.map((entry) => (
    `• ${escapeHtml(entry.label)} · ${entry.engagedSessions} engaged`
  ))
}

function buildPageLines(traffic: WebsiteTrafficMetrics): string[] {
  if (traffic.topPages.length === 0) {
    return ['• No engaged page reads yet']
  }
  return traffic.topPages.map((entry) => (
    `• ${escapeHtml(entry.path)} · ${entry.engagedSessions} engaged · ${formatDuration(entry.avgEngagedSeconds)} avg`
  ))
}

export function buildDailyReportMessage(
  metrics: DailyReportMetrics,
  windowEndsAt: Date,
  websiteTraffic: WebsiteTrafficMetrics | null = null,
): TelegramIntakeMessage {
  const parts = torontoParts(windowEndsAt)
  const dateLabel = `${parts.year}-${parts.month}-${parts.day}`
  const healthSummary = [
    `delivered ${metrics.telegramDelivered}`,
    `backlog ${metrics.deliveryBacklog}`,
    `errors ${metrics.modelErrors}`,
    ...(metrics.telegramDeadLetters > 0 ? [`dead letters ${metrics.telegramDeadLetters}`] : []),
  ].join(' · ')

  return {
    text: [
      '<b>Sathian.ai daily pulse</b>',
      `${dateLabel} · last 24h (CI smoke tests excluded)`,
      '',
      '<b>Front door (24h)</b>',
      `<b>Site sessions:</b> ${metrics.siteSessions} · <b>Chat opens:</b> ${metrics.widgetViews} · <b>Human turns:</b> ${metrics.completedTurns}`,
      `<b>Notes left:</b> ${metrics.intakes} (reply-enabled: ${metrics.replyEnabledIntakes})`,
      `<b>System health:</b> ${healthSummary}`,
      '',
      '<b>Visitor intelligence (7 complete days · GA4)</b>',
      ...(websiteTraffic ? [
        `<b>Engaged visits:</b> ${websiteTraffic.last7EngagedSessions} / ${websiteTraffic.last7Sessions} (${percentage(websiteTraffic.last7EngagedSessions, websiteTraffic.last7Sessions)}) · <b>Avg read:</b> ${formatDuration(websiteTraffic.last7AvgEngagedSeconds)}`,
        `<b>Active users:</b> ${websiteTraffic.last7Users} (${periodChange(websiteTraffic.last7Users, websiteTraffic.previous7Users)} vs prior 7d) · <b>28d:</b> ${websiteTraffic.last28Users} users · <b>Notes:</b> ${websiteTraffic.last7AgentNotes}`,
        '',
        '<b>Where real visitors came from</b>',
        ...buildSourcesLines(websiteTraffic),
        '',
        '<b>Top locations (engaged)</b>',
        ...buildLocationLines(websiteTraffic),
        '',
        '<b>Pages actually read</b>',
        ...buildPageLines(websiteTraffic),
        '',
        '<i>Hostname: sathian.ai · Use PostHog for session replays.</i>',
      ] : [
        '<b>Visitor intelligence:</b> temporarily unavailable',
      ]),
    ].join('\n'),
    parseMode: 'HTML',
    disableWebPagePreview: true,
  }
}

export async function processDailyReport(
  dependencies: DailyReportDependencies,
): Promise<{ status: 'sent' | 'skipped' }> {
  if (!isTorontoDigestTime(dependencies.scheduledAt)) return { status: 'skipped' }

  const since = new Date(dependencies.scheduledAt.getTime() - 24 * 60 * 60 * 1000)
  const [metrics, websiteTraffic] = await Promise.all([
    dependencies.getMetrics(since, dependencies.scheduledAt),
    dependencies.getWebsiteTraffic().catch(() => null),
  ])
  await dependencies.sendMessage(buildDailyReportMessage(
    metrics,
    dependencies.scheduledAt,
    websiteTraffic,
  ))
  return { status: 'sent' }
}
