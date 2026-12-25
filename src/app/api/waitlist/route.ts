import { NextRequest, NextResponse } from 'next/server'

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID
const NOTION_API_KEY = process.env.NOTION_API_KEY
const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID

// Simple rate limit: 5 submissions per hour per IP
const RATE_LIMIT = 5
const RATE_WINDOW = 60 * 60 * 1000
const ipRequests = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (ipRequests.get(ip) || []).filter(t => now - t < RATE_WINDOW)
  if (timestamps.length >= RATE_LIMIT) return true
  timestamps.push(now)
  ipRequests.set(ip, timestamps)
  return false
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get('origin')
    if (origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: 'Invalid origin' }, { status: 403 })
    }
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
      return NextResponse.json({ error: 'A JSON request is required' }, { status: 415 })
    }

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many submissions' }, { status: 429 })
    }

    const body = await request.json()
    if (typeof body?.company === 'string' && body.company.trim()) {
      return NextResponse.json({ ok: true })
    }
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''

    if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    // Send Telegram notification (immediate visibility, plain text to prevent Markdown injection)
    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: `Waitlist Signup\n\n${email}\n\nvia sathian.ai/toothfairy`,
        })
      }).catch(() => {})
    }

    // Log to Notion
    if (NOTION_API_KEY && NOTION_DATABASE_ID) {
      fetch('https://api.notion.com/v1/pages', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${NOTION_API_KEY}`,
          'Notion-Version': '2022-06-28',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          parent: { database_id: NOTION_DATABASE_ID },
          properties: {
            Title: {
              title: [{ text: { content: `[WAITLIST] ${email}` } }]
            },
            'First Message': {
              rich_text: [{ text: { content: email } }]
            },
            Mode: {
              select: { name: 'Standard' }
            },
            Messages: {
              number: 0
            }
          }
        })
      }).catch(() => {})
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to process' }, { status: 500 })
  }
}
