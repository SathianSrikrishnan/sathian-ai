// Server component: static homepage markup is not hydrated. Only the nav and
// the tracked links ship as client islands.
import Image from 'next/image'
import { FollowSath } from '@/components/FollowSath'
import Link from 'next/link'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { TrackedAnchor, TrackedLink } from '@/components/home/TrackedLinks'
import {
  FEATURED_SITE_PROJECTS,
  HACKATHON_SITE_PROJECTS,
  MORE_SITE_PROJECTS,
} from '@/content/site-projects'
import { toothFairySocialLinks } from '@/lib/social-links'
import { LATEST_WRITING } from '@/content/latest-writing'

const HOME_GIFT_HREF = 'https://toothfairybank.com/?utm_source=sathian.ai&utm_medium=referral&utm_campaign=home'
const VERIFY_GIFT_HREF = 'https://toothfairybank.com/?utm_source=sathian.ai&utm_medium=referral&utm_campaign=verify'
const SOLSCAN_MAINNET_HREF = 'https://solscan.io/account/FqCSNerRsjdxamLyiyTvqiGKZ4vnfYngLUuTKtSi7RTC'
const GITHUB_PROFILE_HREF = 'https://github.com/SathianSrikrishnan'

export interface HomeWriting {
  title: string
  description: string
  href: string
  date: string
  readTime: string
  accent: string
}

interface HomeClientProps {
  writings: HomeWriting[]
}

const FEATURED_WRITINGS = [
  LATEST_WRITING.feature,
  {
    slug: 'inside-monkedao',
    prefetch: true,
    label: 'NEW FILM + FIRSTHAND FIELD REPORT',
    cta: 'Watch and read the field report',
    image: '/inside-monkedao/opening-cover.png',
    alt: 'Inside MonkeDAO — a firsthand field report from the Solana ecosystem',
  },
  {
    slug: 'saraswati-lakshmi-and-the-ledger',
    prefetch: false,
    label: 'FEATURED ESSAY / INTERACTIVE FIELD NOTE',
    cta: 'Read and try the two tests',
    image: '/media/flagship-hero.png',
    alt: 'Saraswati and Lakshmi connected by a luminous ledger',
  },
] as const

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-CA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function HomeClient({ writings }: HomeClientProps) {
  return (
    <div className="relaunch-shell minimal-site" data-theme="workshop">
      <SiteNav />

      <main>
        <header className="minimal-home-hero minimal-container tribe-home-hero">
          <div>
            <p className="minimal-kicker minimal-home-identity"><span className="minimal-home-identity__part">SATHIAN SRIKRISHNAN</span><span className="minimal-home-identity__part">FOUNDER + DAD</span><span className="minimal-home-identity__part">TORONTO</span></p>
            <h1>The Toronto founder and dad building Tooth Fairy Bank on Solana.</h1>
            <p className="minimal-home-mission">Pure US dollar vaults for childhood milestones.</p>
            <div className="about-actions">
              <TrackedAnchor
                href={HOME_GIFT_HREF}
                carryAdClick
                event="gift_cta_clicked"
                properties={{ placement: 'homepage_hero' }}
                className="about-button about-button--primary"
              >
                Visit Tooth Fairy Bank
              </TrackedAnchor>
              <a href="#verify" className="about-button">Verify my work</a>
            </div>
          </div>
          <figure className="founder-hero-media">
            <Image
              src="/village/performance-nov2/founder-film-poster.webp"
              alt="Sathian Srikrishnan at his desk in Toronto with Proof of Growth and a Tooth Fairy Bank US dollar vault"
              width={1280}
              height={720}
              sizes="(max-width: 760px) 100vw, 520px"
              priority
            />
          </figure>
        </header>

        <section id="verify" className="minimal-section minimal-container founder-proof-strip" aria-labelledby="verify-heading">
          <p className="minimal-kicker">PUBLIC RECEIPTS</p>
          <h2 id="verify-heading">Verify me in 15 seconds</h2>
          <div className="founder-proof-grid">
            <article className="founder-proof-card">
              <p className="minimal-label">01 / REAL FOUNDER</p>
              <h3>Toronto operator, public track record</h3>
              <p>Former co-founder and CEO of King &amp; Bay. Shipping in the open under his own name and face.</p>
              <Link href="/about" prefetch={false} className="minimal-text-link">Meet Sathian</Link>
            </article>
            <article className="founder-proof-card">
              <p className="minimal-label">02 / LIVE PRODUCT</p>
              <h3>No token. No APY. Pure US dollars.</h3>
              <p>Parent-controlled USDC vaults for real childhood milestones, live at Tooth Fairy Bank.</p>
              <TrackedAnchor
                href={VERIFY_GIFT_HREF}
                carryAdClick
                event="gift_cta_clicked"
                properties={{ placement: 'homepage_verify' }}
                className="minimal-text-link"
              >
                toothfairybank.com ↗
              </TrackedAnchor>
            </article>
            <article className="founder-proof-card">
              <p className="minimal-label">03 / ON-CHAIN</p>
              <h3>Solana Mainnet &amp; multisig</h3>
              <p>Live Solana program FqCSNer...Si7RTC governed by a 2-of-3 Squads multisig.</p>
              <a href={SOLSCAN_MAINNET_HREF} target="_blank" rel="noopener noreferrer" className="minimal-text-link">
                Inspect on Solscan ↗
              </a>
            </article>
            <article className="founder-proof-card">
              <p className="minimal-label">04 / PUBLIC CODE</p>
              <h3>Open repos &amp; shipped builds</h3>
              <p>Escrow contracts, this site, Solana Observatory, and documented Toronto hackathon builds.</p>
              <a href={GITHUB_PROFILE_HREF} target="_blank" rel="noopener noreferrer" className="minimal-text-link">
                GitHub ↗
              </a>
            </article>
          </div>
        </section>

        <section id="agent" className="minimal-agent-section minimal-container" aria-label="Ask Sathian's site agent">
          <div className="minimal-agent-frame relaunch-agent-host">
            <div id="home-agent-slot" />
          </div>
          <p className="minimal-agent-note">
            Answers come from reviewed public context. Notes can be routed to Sathian. Please do not send secrets.
          </p>
        </section>

        <section className="minimal-section minimal-container" aria-labelledby="building-now">
          <h2 id="building-now">Building now</h2>
          <div className="minimal-featured-list">
            {FEATURED_SITE_PROJECTS.map((project, index) => (
              <article key={project.name} className={`minimal-featured-project minimal-featured-project--${index + 1}`}>
                <div className="minimal-project-copy">
                  {index === 0 && (
                    <div className="minimal-tfn-title">
                      <Image
                        src="/projects/tooth-fairy-network/tanda-profile.png"
                        alt="Tanda, the Tooth Fairy Bank guide"
                        width={58}
                        height={58}
                      />
                      <h3>{project.name}</h3>
                    </div>
                  )}
                  {index !== 0 && <h3>{project.name}</h3>}
                  <p>{project.description}</p>
                  {index === 0 ? (
                    <div className="minimal-tfn-links">
                      <TrackedAnchor
                        href={HOME_GIFT_HREF}
                        className="minimal-text-link"
                        carryAdClick
                        event="gift_cta_clicked"
                        properties={{ placement: 'homepage_tfn' }}
                      >
                        Give a child their first US Dollar vault
                      </TrackedAnchor>
                      <TrackedLink
                        href="/tribe"
                        event="tribe_opened"
                        properties={{ placement: 'homepage_tfn' }}
                        className="minimal-text-link"
                      >
                        Claim your free $5 envelope
                      </TrackedLink>
                    </div>
                  ) : (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="minimal-text-link">
                      {project.cta}
                    </a>
                  )}
                  {index === 0 && (
                    <nav className="minimal-tfn-socials" aria-label="Tooth Fairy Bank social channels">
                      {toothFairySocialLinks.map((link) => (
                        <TrackedAnchor
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          event="tfn_social_opened"
                          properties={{
                            placement: 'homepage',
                            channel: link.label.toLowerCase(),
                          }}
                        >
                          {link.label}
                        </TrackedAnchor>
                      ))}
                    </nav>
                  )}
                </div>
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="minimal-project-media" aria-label={project.cta}>
                  <Image src={index === 0 ? "/village/network-oct31/01-network-circle.webp" : project.image} alt={index === 0 ? "Childlike illustration of a child’s parent-chosen network with Tanda and printed Proofs" : project.alt} fill sizes="(max-width: 760px) 100vw, 58vw" />
                </a>
              </article>
            ))}
            <article className="minimal-featured-project minimal-featured-project--learn">
              <div className="minimal-project-copy">
                <h3>Learn with Tanda</h3>
                <p>Stories and short lessons on saving, money and the internet, for children and the grown-ups who love them.</p>
                <TrackedLink
                  href="/learn"
                  className="minimal-text-link"
                  event="learn_opened"
                  properties={{ placement: 'homepage' }}
                >
                  Start learning
                </TrackedLink>
              </div>
              <Link href="/learn" className="minimal-project-media" aria-label="Open Learn with Tanda">
                <Image
                  src="/learn-art/classroom-master.webp"
                  alt="Tanda teaching a dad and two children at a chalkboard about a child's digital vault"
                  fill
                  sizes="(max-width: 760px) 100vw, 58vw"
                />
              </Link>
            </article>
          </div>
        </section>

        <section className="minimal-section minimal-container" aria-labelledby="featured-work">
          <h2 id="featured-work">Featured writing</h2>

          <div className="minimal-featured-list">
            {FEATURED_WRITINGS.map((feature) => {
              const writing = writings.find(
                (entry) => entry.href === `/writings/${feature.slug}`,
              )
              if (!writing) return null

              return (
                <article key={feature.slug} className="minimal-featured-project minimal-featured-project--article">
                  <div className="minimal-project-copy">
                    <h3>{writing.title}</h3>
                    <p>{writing.description}</p>
                    <Link href={writing.href} prefetch={feature.prefetch} className="minimal-text-link">
                      {feature.cta}
                    </Link>
                  </div>
                  <Link
                    href={writing.href}
                    prefetch={feature.prefetch}
                    className="minimal-project-media"
                    aria-label={`Read ${writing.title}`}
                  >
                    <Image
                      src={feature.image}
                      alt={feature.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 58vw"
                    />
                  </Link>
                </article>
              )
            })}
          </div>
        </section>

        {writings.length > 0 && (
          <section className="minimal-section minimal-container" aria-labelledby="home-writing">
            <div className="minimal-section-heading">
              <h2 id="home-writing">Writing</h2>
              <Link href="/writings" className="minimal-text-link">All writing</Link>
            </div>
            <div className="minimal-writing-preview">
              {writings.slice(0, 3).map((article) => (
                <Link key={article.href} href={article.href}>
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                  <div>
                    <h3>{article.title}</h3>
                    <p>{article.description}</p>
                  </div>
                  <span>{article.readTime}</span>
                </Link>
              ))}
            </div>
          </section>
        )}


        <section className="minimal-section minimal-container minimal-more" aria-labelledby="more-projects">
          <h2 id="more-projects">More projects &amp; curiosities</h2>
          <div className="minimal-more-list">
            {MORE_SITE_PROJECTS.map((project) => {
              const content = (
                <>
                <span className="minimal-more-thumb">
                  {project.image ? <Image src={project.image} alt="" fill sizes="136px" /> : <span aria-hidden="true" />}
                </span>
                <strong>{project.name}</strong>
                </>
              )
              return project.href.startsWith('/') ? (
                <Link key={project.name} href={project.href}>{content}</Link>
              ) : (
                <a key={project.name} href={project.href} target="_blank" rel="noopener noreferrer">{content}</a>
              )
            })}
          </div>
        </section>
        <section className="minimal-section minimal-container" aria-labelledby="home-hackathons">
          <div className="minimal-section-heading">
            <h2 id="home-hackathons">Hackathons</h2>
            <Link href="/hackathons" className="minimal-text-link">All builds</Link>
          </div>
          <p>Working systems built against the clock: {HACKATHON_SITE_PROJECTS.map((project) => project.name).join(', ')}.</p>
        </section>
        <div className="minimal-container"><FollowSath profiles /></div>
      </main>

      <SiteFooter />
    </div>
  )
}
