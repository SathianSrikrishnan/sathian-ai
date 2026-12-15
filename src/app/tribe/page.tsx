import type { Metadata } from 'next'
import { preload } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { ProofStack, ProofRound } from '@/components/proofs/FinishedProofs'
import { TrustpilotReviewStrip } from '@/components/marketing/TrustpilotReviewStrip'
import { NetworkBenefits } from '@/components/NetworkBenefits'
import { TribeForm } from '@/components/TribeForm'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { TrackedLink } from '@/components/TrackedLink'
import { PROOF } from '@/content/proof'

const GIFT_HREF = 'https://toothfairybank.com/?utm_source=sathian.ai&utm_medium=referral&utm_campaign=tribe'
export const metadata: Metadata = {
  title: { absolute: "Tooth Fairy Bank | A parent-controlled child's tribe" },
  description: 'Claim a free $5 Starter Coin Envelope ($1 Child Vault, $2 Parent Coin Tray, $2 Gift Giver Coin Tray) in 100% real US Dollars ($0 monthly fees). Web-first in iMessage, WhatsApp or SMS.',
  alternates: { canonical: '/tribe' },
  robots: { index: true, follow: true },
  openGraph: { title: "A child’s network is their tribe.", description: 'Parents choose the tribe. Claim a free $5 Starter Coin Envelope in 100% pure US Dollars.', url: 'https://sathian.ai/tribe', images: [{ url: '/village/network-oct31/01-network-circle.webp', width: 1536, height: 1024, alt: 'A tribe of loved ones around a child' }] },
  twitter: { card: 'summary_large_image', title: "A child’s network is their tribe.", description: 'A free $5 Starter Coin Envelope in pure US Dollars, with the parent holding the key.', images: ['/village/network-oct31/01-network-circle.webp'] },
}

const STEPS = [
  { title: 'Claim your $5 envelope', text: 'Start free ($0). Get $1 for the Child Vault, $2 for the Parent Coin Tray and $2 for a Gift Giver.', image: 'make-it-yours.webp', alt: 'Childlike artwork of Tanda with a printed Proof, artwork, a piggy bank and a digital wallet' },
  { title: 'Send it in a text', text: 'Share the web link in iMessage, WhatsApp or SMS. No app download needed.', image: 'print-and-mail.webp', alt: 'Childlike artwork of Tanda printing a Proof of Growth and packing it in an envelope' },
  { title: 'Their parent accepts it', text: 'Their parent accepts the gift and holds the key to the US Dollar vault.', image: 'parent-accepts.webp', alt: 'Childlike artwork of a parent holding the key and accepting a wallet gift beside their child' },
  { title: 'Their tribe celebrates each step', text: 'Loved ones can send coins again. Ready for the physical kit? Give the $49 Starter Vault.', image: 'family-gives-again.webp', alt: 'Childlike artwork of family members adding gifts, with the parent holding the key' },
] as const


export default function TribePage() {
  preload('/village/performance-nov2/founder-film-poster.webp', { as: 'image', fetchPriority: 'high' })
  return <div className="relaunch-shell minimal-site minimal-inner-page" data-theme="workshop">
    <SiteNav />
    <main className="about-page tribe-page">
      <header className="about-hero tribe-hero tribe-vsl minimal-container">
        <Image className="tribe-vsl-backdrop" src="/village/performance-nov2/parent-vault-background.webp" alt="" fill sizes="(max-width:760px) 100vw, 1000px" quality={50} loading="eager" fetchPriority="low" aria-hidden="true" />
        <h1>A child’s network is their tribe.</h1>
        <p className="about-lead tribe-parent-lead">Led by their parent.</p>
        <video controls playsInline preload="none" poster="/village/performance-nov2/founder-film-poster.webp" width={1280} height={720} aria-label="Sathian introduces a child's tribe" className="tribe-vsl-film"><source src="/media/founder-20261031/founder-film-final.mp4" type="video/mp4" /><track kind="captions" src="/media/founder-20261031/founder-film-final.vtt" srcLang="en" label="English" default />Your browser does not support video.</video>
        <div className="tribe-vsl-next">
          <p>A free $5 Starter Coin Envelope ($0 cost) in 100% pure US Dollars. Works in iMessage, WhatsApp or SMS.</p>
          <div className="about-actions"><a href="#ask" className="about-button about-button--primary">Claim your free $5 envelope</a><a href="#the-gift" className="about-button">See what you get</a></div>
        </div>
        <TrustpilotReviewStrip />
        <div className="tribe-vsl-offer">
          <div className="about-hero__copy">
            <p>Tooth Fairy Bank connects a child’s tribe. Their parent chooses who joins and holds the key.</p>
            <NetworkBenefits />
            <p className="first20-note">I&apos;m Sathian, a dad in Toronto. Try it free and tell me what you think.</p>
          </div>
          {/* Nov 9 (owner): finished Proofs stacked, flipping by themselves or on a tap. No arrows. */}
          <div className="first20-hero-photo"><ProofStack /></div>
        </div>
      </header>

      <section id="the-gift" className="minimal-section minimal-container" aria-labelledby="gift-title">
        <h2 id="gift-title">What you get free ($0)</h2>
        {/* Nov 9 (owner): show the real finished Proofs here; the old booklet render looked like a different product. */}
        <figure className="network-product-display tribe-real-proofs"><Image src="/village/finished/real-140138-earth-sun.webp" alt="A finished Proof of Love with a child's earth and sun drawing" width={440} height={711} sizes="(max-width: 760px) 44vw, 300px" /><Image src="/village/finished/real-140129.webp" alt="A finished Proof of Growth with a child's My Tooth drawing" width={440} height={711} sizes="(max-width: 760px) 44vw, 300px" /></figure>
        <div className="tribe-product-grid network-product-details">
          <div><h3>$1 Child Vault</h3><p>Starts the child’s Age-13 savings vault in 100% real US Dollars ($0 monthly fees). Their parent holds the key.</p></div>
          <div><h3>$2 Parent Coin Tray</h3><p>Ready for the parent to share. Web-first, with zero forced app download.</p></div>
          <div><h3>$2 Gift Giver Coin Tray</h3><p>Ready for a loved one to text a coin in iMessage, WhatsApp or SMS.</p></div>
        </div>
        <p className="first20-note">Want the physical gift kit? Our $49 Starter Vault includes a $10 Child Vault (unlocked on 1st artwork), 3 × $5 Pre-Loaded Coin Envelopes and a 6×4 Fridge Card.</p>
      </section>


      <div className="minimal-container"><ProofRound /></div>

      <section className="minimal-section minimal-container tribe-story-grid" aria-labelledby="tribe-roles">
        <Image src="/village/network-oct31/03-network-village-path.webp" alt="Childlike illustration of Tanda connecting four family homes to a girl holding Proof of Growth, with the parent holding the key" width={1536} height={1024} sizes="(max-width: 760px) 100vw, 600px" />
        <div><h2 id="tribe-roles">A tribe chosen by the parent.</h2><p>Aunts. Uncles. Grandparents. Godparents. Friends. The people who show up for a child.</p><p><strong>You give.</strong> Send a coin and a note in iMessage, WhatsApp or SMS. No app needed.</p><p><strong>The parent holds the key.</strong> They choose who joins the tribe, accept the gift and control the US Dollar vault.</p><p><strong>The child gets a keepsake.</strong> Each gift marks a real moment in their life.</p><p>Tanda brings the Tooth Fairy story to life. Think of a tribe: real people who care, brought together by the parent.</p></div>
      </section>

      <section className="minimal-section minimal-container" aria-labelledby="steps-title"><h2 id="steps-title">From their tribe to their vault</h2><ol className="tribe-steps">{STEPS.map(({ title, text, image, alt }, index) => <li key={title}><Image src={`/village/process-oct31/${image}`} alt={alt} width={1536} height={1024} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 45vw, 260px" /><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>

      <section className="minimal-section minimal-container tribe-story-grid" aria-labelledby="grow-title">
        <div><h2 id="grow-title">Keep the artwork. Add to the story.</h2><p>The tiny hands get bigger. The artwork changes. Each drawing gives that moment a place to stay.</p><p>Every coin is 100% real US Dollars. Here is how a free $5 Starter Coin Envelope splits across the tribe.</p><ol className="tribe-deposits"><li>Child Vault <strong>US$1</strong></li><li>Parent Coin Tray <strong>US$2</strong></li><li>Gift Giver Coin Tray <strong>US$2</strong></li></ol><p className="first20-note">100% real US Dollars with $0 monthly fees and zero yield claims. Ready for the full gift? The $49 Starter Vault adds a $10 Child Vault (unlocked on 1st artwork), 3 × $5 Pre-Loaded Coin Envelopes and a free 6×4 Fridge Card.</p><p><a href={GIFT_HREF}>See Tooth Fairy Bank and full details</a>.</p></div>
        <figure><Image src="/village/network-oct31/02-network-picnic.webp" alt="Childlike illustration of a family picnic: a girl holds Proof of Growth, adults hold Proof of Love and Tanda brings a gift to the piggy bank" width={1536} height={1024} sizes="(max-width: 760px) 100vw, 600px" /><figcaption>A small moment, shared by their tribe.</figcaption></figure>
      </section>

      <section className="minimal-section minimal-container tribe-founder" aria-labelledby="why-title"><Image src="/sathian-portrait.webp" alt="Pencil portrait of Sathian" width={160} height={160} sizes="(max-width:760px) 72px, 160px" loading="lazy" /><div><p className="minimal-kicker">A NOTE FROM SATHIAN</p><h2 id="why-title">I built it for my children first.</h2><p>I’m a dad and a builder in Toronto. The people who love a child don’t all live in one home. I wanted a way for them to give a keepsake and set US Dollars aside for the child.</p><p><a className="minimal-text-link" href="#ask">Claim your free $5 envelope</a></p><TrackedLink href={PROOF.href} event="proof_opened" placement="tribe_founder" className="minimal-text-link">Watch why I built Proof</TrackedLink></div></section>

      <section id="ask" className="minimal-section minimal-container tribe-request" aria-labelledby="ask-title"><div><h2 id="ask-title">Claim your free $5 envelope</h2><p>Cost is $0. You get $1 in the Child Vault, $2 in the Parent Coin Tray and $2 in the Gift Giver Coin Tray. All in 100% real US Dollars, right in iMessage, WhatsApp or SMS.</p><p>Leave your details and I’ll get in touch with your link. I’d love your honest feedback. A public review is your choice. <a href="https://www.trustpilot.com/review/toothfairybank.com" target="_blank" rel="noopener noreferrer">Leave a review &#8599;</a> If you write one, please say the gift was free.</p><p className="first20-note">This is a request, not a checkout. Please share only your own contact details here. <Link href="/privacy">Privacy</Link></p></div><TribeForm /></section>

      <section className="minimal-section minimal-container tribe-next" aria-labelledby="next-title"><h2 id="next-title">More from Tooth Fairy Bank</h2><div className="tribe-next-links"><TrackedLink href="/learn" event="learn_opened" placement="tribe_footer">Free stories and money lessons with Tanda →</TrackedLink><TrackedLink href={GIFT_HREF} event="gift_cta_clicked" placement="tribe_footer">See the $49 Starter Vault and full details →</TrackedLink></div><details><summary>Coming next: the Proof of Growth app</summary><p>I’m building a way to save growth moments and gifts in one place. Planned for Meta glasses, Apple iPhone and Google Android.</p></details></section>
    </main><SiteFooter />
  </div>
}
