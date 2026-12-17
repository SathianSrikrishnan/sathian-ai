'use client'

import { useState } from 'react'
import Image from 'next/image'

import type { FounderIntroVideoConfig } from '@/content/founder-intro-video'
import { trackSiteEvent } from '@/lib/site-analytics'

/**
 * Facade-first founder video player:
 * Renders the fast 16:9 WebP poster with zero video bytes downloaded until the
 * visitor intentionally clicks Play, then swaps into a native MP4 player inside
 * the exact same aspect-ratio frame (zero layout shift).
 */
export function FounderHeroVideoPlayer({
  config,
}: {
  config: FounderIntroVideoConfig & { src: string }
}) {
  const [playing, setPlaying] = useState(false)

  function handlePlay() {
    setPlaying(true)
    trackSiteEvent('founder_video_played', {
      placement: 'homepage_hero',
      duration: config.durationLabel,
    })
  }

  function handleEnded() {
    trackSiteEvent('founder_video_completed', {
      placement: 'homepage_hero',
      duration: config.durationLabel,
    })
  }

  return (
    <figure className="founder-hero-media">
      {playing ? (
        <video
          className="founder-hero-video"
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={config.poster}
          width={1280}
          height={720}
          aria-label={config.playLabel}
          onEnded={handleEnded}
        >
          <source src={config.src} type="video/mp4" />
          {config.captionsSrc ? (
            <track
              kind="captions"
              src={config.captionsSrc}
              srcLang="en"
              label="English"
              default
            />
          ) : null}
          Your browser does not support video.
        </video>
      ) : (
        <button
          type="button"
          className="founder-hero-play"
          onClick={handlePlay}
          aria-label={config.playLabel}
        >
          <Image
            src={config.poster}
            alt={config.posterAlt}
            width={1280}
            height={720}
            sizes="(max-width: 760px) 100vw, 520px"
            priority
          />
          <span className="founder-hero-play__pill" aria-hidden="true">
            <span className="founder-hero-play__icon" />
            <span>Watch intro</span>
            <span className="founder-hero-play__time">{config.durationLabel}</span>
          </span>
        </button>
      )}
    </figure>
  )
}
