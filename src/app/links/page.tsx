import type { Metadata } from 'next'

import { SiteNav } from '@/components/SiteNav'
import { FollowSath } from '@/components/FollowSath'
import { WorkshopFooter } from '@/components/WorkshopFooter'
import { personalSocialLinks, toothFairySocialLinks } from '@/lib/social-links'

export const metadata: Metadata = {
  title: 'Links | Sathian',
  description: "Sathian's maintained profiles, projects, writing, events, and public channels in one place.",
  alternates: { canonical: '/links' },
  openGraph: {
    title: 'Tech Talk with Sath | Find Sathian online',
    description: 'Toronto events, ideas, and good people. Follow my picks and come say hi.',
    url: 'https://sathian.ai/links',
    images: [{ url: '/tech-talk/social-preview.png', width: 1200, height: 628, alt: 'Tech Talk with Sath — follow on lu.ma/sath' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech Talk with Sath | Find Sathian online',
    description: 'Toronto events, ideas, and good people. Follow my picks and come say hi.',
    images: ['/tech-talk/social-preview.png'],
  },
}

const workLinks = [
  { label: 'Farcaster setup', note: 'My server, setup and short explanations', href: '/farcaster' },
  { label: 'Tooth Fairy Bank', note: 'The live product', href: 'https://toothfairybank.com' },
  { label: 'Tribe ($5 Starter Envelope)', note: 'Free $5 Starter Coin Envelope', href: '/tribe' },
  { label: 'Writing', note: 'Essays and field notes', href: '/writings' },
  { label: 'For agents', note: 'Public context and build record', href: '/agents' },
]

export default function LinksPage() {
  return (
    <div data-theme="workshop" className="relaunch-shell relaunch-inner-shell workshop-links-page">
      <SiteNav />
      <main className="relaunch-content workshop-links-main">
        <header>
          <p className="hub-eyebrow relaunch-kicker">LINKS / SATHIAN</p>
          <h1>A few ways in.</h1>
          <p>Current projects, writing, and the channels where I share work in progress.</p>
        </header>

        <FollowSath showMore={false} />

        <section aria-labelledby="personal-links">
          <h2 id="personal-links">Sathian</h2>
          <div className="workshop-links-grid">
            {personalSocialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                <span>{link.label}</span><span>Personal channel ↗</span>
              </a>
            ))}
            {workLinks.map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                <span>{link.label}</span><span>{link.note} ↗</span>
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="tfn-links">
          <h2 id="tfn-links">Tooth Fairy Bank</h2>
          <div className="workshop-links-grid">
            {toothFairySocialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                <span>{link.label}</span><span>Tooth Fairy Bank channel ↗</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <WorkshopFooter />
    </div>
  )
}
