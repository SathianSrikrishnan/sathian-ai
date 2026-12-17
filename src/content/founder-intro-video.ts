export interface FounderIntroVideoConfig {
  /**
   * Drop in the hosted 16:9 H.264 MP4 path once your Google Flow video is ready
   * (for example: '/media/founder-intro-2026/sathian-intro.mp4').
   * While null, the homepage renders only the lightweight WebP photo with zero
   * extra client JS or video bytes.
   */
  src: string | null
  /** Optional WebVTT captions file path (for example: '/media/founder-intro-2026/sathian-intro.vtt'). */
  captionsSrc: string | null
  /** Lightweight 16:9 poster image shown immediately at LCP. */
  poster: string
  posterAlt: string
  /** Accessible button label shown over the poster once src is live. */
  playLabel: string
  /** Short duration text shown on the play pill once src is live. */
  durationLabel: string
}

export const FOUNDER_INTRO_VIDEO: FounderIntroVideoConfig = {
  src: null,
  captionsSrc: null,
  poster: '/village/performance-nov2/founder-film-poster.webp',
  posterAlt: 'Sathian Srikrishnan at his desk in Toronto with Proof of Growth and a Tooth Fairy Bank US dollar vault',
  playLabel: 'Play Sathian’s 35-second introduction',
  durationLabel: '0:35',
}
