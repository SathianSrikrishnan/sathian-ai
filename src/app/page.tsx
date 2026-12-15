import type { Metadata } from 'next'
import { HomeClient, type HomeWriting } from '@/components/home/HomeClient'
import { getPublishedArticles } from '@/lib/articles-db'
import { SATHIAN_PERSON_SCHEMA, SATHIAN_WEBSITE_SCHEMA } from '@/lib/site-identity'

export const revalidate = 60

// Static prerender resolves the layout's relative './' canonical to /index.
export const metadata: Metadata = {
  title: { absolute: "Sathian Srikrishnan | Tooth Fairy Bank" },
  description: "A dad and builder in Toronto. Explore Tooth Fairy Bank: a child's real US Dollar savings vault and Starter Coin Envelopes, led by their parent. Plus stories, lessons and writing.",
  alternates: { canonical: '/' },
  openGraph: { title: "Sathian Srikrishnan | Tooth Fairy Bank", description: "A pure US Dollar vault and Starter Coin Envelopes. Parents choose their child’s tribe and hold the key.", url: 'https://sathian.ai', images: ['/village/network-oct31/01-network-circle.webp'] },
  twitter: { card: 'summary_large_image', title: "Sathian Srikrishnan | Tooth Fairy Bank", images: ['/village/network-oct31/01-network-circle.webp'] },
}

export default async function Home() {
  const articles = await getPublishedArticles()
  const writings: HomeWriting[] = articles.map((article) => ({
    title: article.title,
    description: article.description,
    href: `/writings/${article.slug}`,
    date: article.date,
    readTime: article.readTime,
    accent: article.theme.accent,
  }))
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([SATHIAN_PERSON_SCHEMA, SATHIAN_WEBSITE_SCHEMA]),
        }}
      />
      <HomeClient writings={writings} />
    </>
  )
}
