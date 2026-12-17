import type { Metadata } from 'next'
import Image from 'next/image'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { TrackedLink } from '@/components/TrackedLink'
import { LATEST_WRITING } from '@/content/latest-writing'
import { PROOF } from '@/content/proof'
import { SATHIAN_PERSON_SCHEMA } from '@/lib/site-identity'
import { FollowSath } from '@/components/FollowSath'

const GIFT_HREF = 'https://toothfairybank.com/?utm_source=sathian.ai&utm_medium=referral&utm_campaign=about'
const SOLSCAN_MAINNET_HREF = 'https://solscan.io/account/FqCSNerRsjdxamLyiyTvqiGKZ4vnfYngLUuTKtSi7RTC'
const GITHUB_PROFILE_HREF = 'https://github.com/SathianSrikrishnan'

export const metadata: Metadata = {
  title: { absolute: 'About Sathian Srikrishnan | Founder, Tooth Fairy Bank' },
  description:
    'Sathian Srikrishnan is a founder and dad in Toronto building Tooth Fairy Bank: a child’s real US Dollar Age-13 savings vault and family Coin Envelopes, given by the people who love them.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Sathian Srikrishnan',
    description:
      'Founder and dad in Toronto, building products people love, starting with the ones his own children need.',
    type: 'profile',
    url: 'https://sathian.ai/about',
    siteName: 'Sathian',
  },
}

const START_HERE = [
  {
    kicker: 'THE STORY',
    title: 'Watch Proof',
    text: 'Why I’m building Tooth Fairy Bank, in seven short chapters.',
    href: PROOF.href,
    event: 'proof_opened',
    image: '/proof-assets/product-samples-20261028/sample-front.webp',
    alt: 'A crayon sketch of Tanda the tooth fairy dropping a coin into a piggy bank',
  },
  {
    kicker: 'FOR FAMILIES',
    title: 'Learn with Tanda',
    text: 'Free stories and short lessons on money and the internet.',
    href: '/learn',
    event: 'learn_opened',
    image: '/learn-art/classroom-master.webp',
    alt: 'Tanda teaching a family about saving and digital money',
  },
  {
    kicker: 'THE WRITING',
    title: LATEST_WRITING.title,
    text: 'Essays on what I’m learning, what works and what doesn’t.',
    href: LATEST_WRITING.href,
    event: 'writing_opened',
    image: LATEST_WRITING.feature.image,
    alt: LATEST_WRITING.feature.alt,
  },
] as const

export default function AboutPage() {
  const profilePage = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': 'https://sathian.ai/about#profile',
    url: 'https://sathian.ai/about',
    name: 'About Sathian',
    mainEntity: { '@id': SATHIAN_PERSON_SCHEMA['@id'] },
  }

  return (
    <div className="relaunch-shell minimal-site minimal-inner-page" data-theme="workshop">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([profilePage, SATHIAN_PERSON_SCHEMA]),
        }}
      />
      <SiteNav />

      <main className="about-page">
        <header className="about-hero minimal-container">
          <div className="about-hero__copy">
            <p className="minimal-kicker">SATHIAN SRIKRISHNAN / FOUNDER + DAD / TORONTO</p>
            <h1>Hi, I&apos;m Sathian.</h1>
            <p className="about-lead">
              The Toronto founder and dad building Tooth Fairy Bank on Solana.
              Pure US dollar vaults for childhood milestones, with parent-held keys
              and zero token speculation.
            </p>
            <div className="about-actions">
              <TrackedLink href={GIFT_HREF} event="gift_cta_clicked" placement="about_hero" className="about-button about-button--primary">
                Visit Tooth Fairy Bank
              </TrackedLink>
              <a href="#verify" className="about-button">
                Verify my work
              </a>
            </div>
          </div>
          <Image
            className="about-hero__portrait about-hero__portrait--photo"
            src="/village/performance-nov2/founder-film-poster.webp"
            alt="Sathian Srikrishnan at his desk in Toronto with Proof of Growth and a Tooth Fairy Bank US dollar vault"
            width={1280}
            height={720}
            sizes="(max-width: 760px) 100vw, 420px"
            priority
          />
        </header>

        <section id="verify" className="minimal-section minimal-container founder-proof-strip" aria-labelledby="about-verify">
          <p className="minimal-kicker">PUBLIC RECEIPTS</p>
          <h2 id="about-verify">Verify me in 15 seconds</h2>
          <div className="founder-proof-grid">
            <article className="founder-proof-card">
              <p className="minimal-label">01 / LIVE PRODUCT</p>
              <h3>Tooth Fairy Bank</h3>
              <p>Pure US dollars (USDC), zero APY claims, and parent-controlled childhood vaults.</p>
              <TrackedLink href={GIFT_HREF} event="gift_cta_clicked" placement="about_verify" className="minimal-text-link">
                toothfairybank.com ↗
              </TrackedLink>
            </article>
            <article className="founder-proof-card">
              <p className="minimal-label">02 / ON-CHAIN</p>
              <h3>Solana Mainnet program</h3>
              <p>Deployed at FqCSNer...Si7RTC under a recorded 2-of-3 Squads multisig.</p>
              <a href={SOLSCAN_MAINNET_HREF} target="_blank" rel="noopener noreferrer" className="minimal-text-link">
                Inspect on Solscan ↗
              </a>
            </article>
            <article className="founder-proof-card">
              <p className="minimal-label">03 / PUBLIC CODE</p>
              <h3>Open repositories</h3>
              <p>Solana escrow contracts, sathian.ai, Solana Observatory, and hackathon builds.</p>
              <a href={GITHUB_PROFILE_HREF} target="_blank" rel="noopener noreferrer" className="minimal-text-link">
                GitHub ↗
              </a>
            </article>
            <article className="founder-proof-card">
              <p className="minimal-label">04 / ORIGIN FILM</p>
              <h3>Proof of Growth</h3>
              <p>Why this started at home in Toronto, told in seven short visual chapters.</p>
              <TrackedLink href={PROOF.href} event="proof_opened" placement="about_verify" className="minimal-text-link">
                proof.sathian.ai ↗
              </TrackedLink>
            </article>
          </div>
        </section>

        <div className="minimal-container"><FollowSath profiles title="How You Connect" /></div>

        <section className="minimal-section minimal-container" aria-labelledby="about-building">
          <h2 id="about-building">What I&apos;m building</h2>
          <article className="minimal-featured-project">
            <div className="minimal-project-copy">
              <h3>Tooth Fairy Bank</h3>
              <p>
                A child&apos;s Age-13 savings vault in pure US Dollars (USDC) with $0 monthly fees,
                led by their parent and funded by the family and friends who show up for them.
              </p>
              <div className="minimal-tfn-links">
                <TrackedLink href={GIFT_HREF} event="gift_cta_clicked" placement="about_tfn" className="minimal-text-link">
                  Visit Tooth Fairy Bank
                </TrackedLink>
                <TrackedLink href="/tribe" event="tribe_opened" placement="about_tfn" className="minimal-text-link">
                  Claim your free $5 envelope
                </TrackedLink>
              </div>
            </div>
            <TrackedLink href={GIFT_HREF} event="gift_cta_clicked" placement="about_tfn_image" className="minimal-project-media">
              <Image
                src="/projects/tooth-fairy-network/family-storybook-hero.webp"
                alt="Tanda the tooth fairy beside a glowing Starter Vault"
                fill
                sizes="(max-width: 760px) 100vw, 58vw"
              />
            </TrackedLink>
          </article>
        </section>

        <section className="minimal-section minimal-container about-story" aria-labelledby="about-story">
          <h2 id="about-story">How I got here</h2>
          <p>
            For ten years I led a startup I co-founded. In 2025 I stepped away to learn again:
            AI, crypto, and building software with my own hands.
          </p>
          <p>
            Tooth Fairy Bank started at home, with one question. What if the coin under the
            pillow was the start of something a child could keep? I write about what works and
            what doesn&apos;t along the way.
          </p>
        </section>

        <section className="minimal-section minimal-container" aria-labelledby="about-start">
          <h2 id="about-start">Start here</h2>
          <div className="about-cards">
            {START_HERE.map((card) => (
              <TrackedLink key={card.title} href={card.href} event={card.event} placement="about_start_here" className="about-card">
                <span className="about-card__media">
                  <Image src={card.image} alt={card.alt} fill sizes="(max-width: 760px) 100vw, 360px" />
                </span>
                <strong>{card.title}</strong>
                <span className="about-card__text">{card.text}</span>
              </TrackedLink>
            ))}
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  )
}
