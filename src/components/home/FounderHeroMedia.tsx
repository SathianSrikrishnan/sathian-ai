import Image from 'next/image'

import { FOUNDER_INTRO_VIDEO } from '@/content/founder-intro-video'
import { FounderHeroVideoPlayer } from './FounderHeroVideoPlayer'

/**
 * Server component wrapper for the homepage hero media slot.
 * Renders pure static Image markup while FOUNDER_INTRO_VIDEO.src is null, and
 * upgrades automatically to the click-to-play facade once an MP4 is configured.
 */
export function FounderHeroMedia() {
  if (FOUNDER_INTRO_VIDEO.src) {
    return (
      <FounderHeroVideoPlayer
        config={{ ...FOUNDER_INTRO_VIDEO, src: FOUNDER_INTRO_VIDEO.src }}
      />
    )
  }

  return (
    <figure className="founder-hero-media">
      <Image
        src={FOUNDER_INTRO_VIDEO.poster}
        alt={FOUNDER_INTRO_VIDEO.posterAlt}
        width={1280}
        height={720}
        sizes="(max-width: 760px) 100vw, 520px"
        priority
      />
    </figure>
  )
}
