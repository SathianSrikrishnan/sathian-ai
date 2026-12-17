import Link from 'next/link'

import { personalSocialLinks } from '@/lib/social-links'
import styles from './FollowSath.module.css'

export function FollowSath({
  profiles = false,
  showMore = true,
  title = 'Connect with Sathian',
}: {
  profiles?: boolean
  showMore?: boolean
  title?: string
}) {
  return (
    <section id="follow" className={`minimal-section ${styles.section}`} aria-labelledby="follow-title">
      <div className={`minimal-section-heading ${styles.heading}`}>
        <h2 id="follow-title">{title}</h2>
        {showMore ? (
          <Link href="/links" prefetch={false} className="minimal-text-link">
            All links <span aria-hidden="true">↗</span>
          </Link>
        ) : null}
      </div>
      {profiles ? (
        <nav className={styles.profiles} aria-label="Find Sathian online">
          {personalSocialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="me noopener noreferrer">
              {link.label}<span aria-hidden="true"> ↗</span>
            </a>
          ))}
        </nav>
      ) : null}
    </section>
  )
}
