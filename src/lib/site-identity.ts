import { personalSocialLinks } from '@/lib/social-links'

export const SATHIAN_PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://sathian.ai/#sathian',
  name: 'Sathian Srikrishnan',
  alternateName: ['Sathian', 'Sathian S.'],
  url: 'https://sathian.ai/about',
  image: 'https://sathian.ai/sathian-profile.png',
  jobTitle: 'Founder, Tooth Fairy Bank',
  worksFor: {
    '@type': 'Organization',
    name: 'Tooth Fairy Bank',
    url: 'https://toothfairybank.com',
  },
  homeLocation: {
    '@type': 'Place',
    name: 'Toronto, Ontario, Canada',
  },
  sameAs: personalSocialLinks.map((link) => link.label === 'Luma' ? 'https://luma.com/user/Sathians' : link.href),
} as const
export const SATHIAN_WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://sathian.ai/#website',
  name: 'Sathian',
  alternateName: ['sathian.ai', 'Sathian Srikrishnan', 'Digital Experiments'],
  url: 'https://sathian.ai',
  publisher: { '@id': SATHIAN_PERSON_SCHEMA['@id'] },
  description:
    'Projects and notes by Sathian on agents, technology, money, culture, and fatherhood.',
} as const
