import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="minimal-site-footer">
      <div className="minimal-site-footer__inner">
        <div className="minimal-site-footer__identity">
          <Link href="/about" className="minimal-site-footer__brand">Sathian</Link>
          <span>Founder + dad / Toronto</span>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/tribe">Tribe</Link>
          <Link href="/about">About</Link>
          <Link href="/about#follow">Connect with Sathian</Link>
          <Link href="/hackathons">Hackathons</Link>
          <Link href="/writings">Write</Link>
          <Link href="/#agent">Ask the site agent</Link>
        </nav>
      </div>
    </footer>
  )
}
