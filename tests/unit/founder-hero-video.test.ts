import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { FOUNDER_INTRO_VIDEO } from '@/content/founder-intro-video'
import { personalSocialLinks } from '@/lib/social-links'

const read = (relativePath: string) =>
  readFileSync(join(process.cwd(), relativePath), 'utf8')

describe('founder hero video slot and clean Connect section', () => {
  it('keeps the hero media slot zero-video-bytes until a Google Flow MP4 is configured', () => {
    expect(FOUNDER_INTRO_VIDEO.src).toBeNull()
    expect(FOUNDER_INTRO_VIDEO.poster).toBe('/village/performance-nov2/founder-film-poster.webp')
    expect(existsSync(join(process.cwd(), 'public', FOUNDER_INTRO_VIDEO.poster))).toBe(true)

    const wrapper = read('src/components/home/FounderHeroMedia.tsx')
    expect(wrapper).not.toContain("'use client'")
    expect(wrapper).toContain('FOUNDER_INTRO_VIDEO.src')
    expect(wrapper).toContain('priority')
  })

  it('provides a facade-first click-to-play player with analytics and captions support', () => {
    const player = read('src/components/home/FounderHeroVideoPlayer.tsx')
    expect(player).toContain("'use client'")
    expect(player).toContain('playing ? (')
    expect(player).toContain('preload="metadata"')
    expect(player).toContain('founder_video_played')
    expect(player).toContain('founder_video_completed')
    expect(player).toContain('kind="captions"')
  })

  it('removes the Luma QR banner from FollowSath while keeping lu.ma/sath parked in personal links', () => {
    const follow = read('src/components/FollowSath.tsx')
    const linksPage = read('src/app/links/page.tsx')
    expect(follow).not.toContain('qr-mark.svg')
    expect(follow).not.toContain('Tech Talk with Sath')
    expect(follow).toContain('personalSocialLinks.map')
    expect(linksPage).not.toContain('<FollowSath')
    expect(personalSocialLinks.find((link) => link.label === 'Luma')?.href).toBe('https://lu.ma/sath')
  })
})
