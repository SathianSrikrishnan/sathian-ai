'use client'

import { isLearningPath } from '@/lib/learn/route-policy'
import { isToothFairyHost } from '@/lib/site-host'

type PostHogClient = typeof import('posthog-js/dist/module.full.no-external').default
type SiteEventValue = string | number | boolean | null | undefined

let client: PostHogClient | null = null
let loading = false
let scheduled = false

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY
const GESTURE_EVENTS = ['pointerdown', 'keydown', 'scroll'] as const
const IDLE_FALLBACK_MS = 4000

export function isPostHogEligible(pathname: string): boolean {
  if (!POSTHOG_KEY || typeof window === 'undefined') return false
  if (isLearningPath(pathname)) return false
  if (pathname.startsWith('/studio') || pathname.startsWith('/toothfairy') || pathname.startsWith('/tooth/')) {
    return false
  }
  if (isToothFairyHost(window.location.hostname)) return false
  if (document.querySelector('[data-not-found="true"]')) return false
  return true
}

async function initPostHog(pathname: string): Promise<void> {
  if (client || loading || !isPostHogEligible(pathname) || !POSTHOG_KEY) return
  loading = true
  try {
    const { default: posthog } = await import('posthog-js/dist/module.full.no-external')
    if (!isPostHogEligible(window.location.pathname)) return
    posthog.init(POSTHOG_KEY, {
      api_host: `${window.location.origin}/ingest`,
      ui_host: 'https://us.posthog.com',
      defaults: '2025-05-24',
      person_profiles: 'identified_only',
      disable_external_dependency_loading: true,
      disable_surveys: true,
      disable_web_experiments: true,
      advanced_disable_toolbar_metrics: true,
      capture_pageview: 'history_change',
      capture_pageleave: true,
      session_recording: {
        maskAllInputs: true,
        recordCrossOriginIframes: false,
      },
    })
    client = posthog
  } catch {
    // Analytics must never interrupt page use.
  } finally {
    loading = false
  }
}

/**
 * Loads PostHog only after a real human gesture (pointer, keyboard, or scroll)
 * or a settled idle delay, keeping first-viewport paint fast and skipping fast-bounce bots.
 */
export function schedulePostHog(pathname: string): () => void {
  if (client || loading || scheduled || !isPostHogEligible(pathname)) {
    return () => undefined
  }
  scheduled = true
  let fired = false
  let timer: ReturnType<typeof setTimeout> | null = null

  const cleanup = () => {
    for (const name of GESTURE_EVENTS) {
      window.removeEventListener(name, trigger)
    }
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    if (!fired) scheduled = false
  }

  const trigger = () => {
    if (fired) return
    fired = true
    cleanup()
    scheduled = false
    void initPostHog(window.location.pathname)
  }

  for (const name of GESTURE_EVENTS) {
    window.addEventListener(name, trigger, { once: true, passive: true })
  }
  timer = setTimeout(trigger, IDLE_FALLBACK_MS)
  return cleanup
}

export function capturePostHogEvent(
  eventName: string,
  properties: Record<string, SiteEventValue> = {},
): void {
  if (!client) return
  try {
    client.capture(eventName, properties)
  } catch {
    // Best-effort analytics forwarding.
  }
}
