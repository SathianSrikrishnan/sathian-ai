export type PublicProjectStatus = 'primary' | 'active' | 'prototype' | 'archive'

export interface PublicSiteProject {
  id: string
  slug: string
  name: string
  label: string
  description: string
  approvedClaims: readonly string[]
  aliases: readonly string[]
  status: PublicProjectStatus
  reviewedAt: string
  href: string
  pageHref?: string
  pageCta?: string
  cta: string
  image: string
  alt: string
  topics: readonly string[]
}

export const TOOTH_FAIRY_NETWORK_PROJECT: PublicSiteProject = {
  id: 'project-tooth-fairy-network',
  slug: 'tooth-fairy-network',
  name: 'Tooth Fairy Bank',
  label: 'PRIMARY BUILD / LIVE',
  description:
    'A child’s first pure US Dollar (USDC) vault and Starter Coin Envelopes, led by their parent and funded by their tribe.',
  approvedClaims: [
    'No token, no APY, no speculation: Tooth Fairy Bank gives a child a parent-controlled digital vault in 100% pure US Dollars (USDC) with zero interest or APY claims.',
    'Families can start free ($0) at https://sathian.ai/tribe with a $5 Starter Coin Envelope ($1 Child Vault + $2 Parent Coin Tray + $2 Gift Giver Coin Tray), web-first in iMessage, WhatsApp or SMS with zero forced app download.',
    'The core $49 Starter Vault at https://toothfairybank.com/ includes a $10 Child Vault (unlocked on 1st artwork), 3 × $5 Pre-Loaded Coin Envelopes, and a 6×4 Fridge Card.',
    'The giver does not need the parent to have an account first. The parent accepts the gift, and the vault is controlled by the parent’s key. Later tribe gifts join the same vault.',
    'It is not a bank account and is not insured. Do not promise instant funding, APY, or financial returns.',
    'PROOF at https://proof.sathian.ai/ is Sathian’s visual introduction to why he is building it. Its Ethereum chapter explains an idea; it does not mean an Ethereum product rail is available.',
    'Private child content stays off-chain by default, including uploaded pictures.',
  ],
  aliases: ['Tooth Fairy Bank', 'Tooth Fairy Network', 'TFN', 'Toothlight', 'Tooth Fairy Money', 'Starter Vault', 'Vault Book', 'PROOF', 'Proof of Growth', 'Proof of Love'],
  status: 'primary',
  reviewedAt: '2026-12-01',
  href: 'https://toothfairybank.com',
  cta: 'Visit Tooth Fairy Bank',
  image: '/projects/tooth-fairy-network/family-storybook-hero.webp',
  alt: 'Tanda in the Tooth Fairy Bank storybook world',
  topics: [
    'project',
    'family-savings',
    'gift',
    'first-wallet',
    'starter-vault',
    'vault-book',
    'usdc',
    'solana',
    'mainnet',
    'ownership',
    'transparent-value-transfer',
  ],
}

export const AUTOQUOTE_AUTOMATOR_PROJECT: PublicSiteProject = {
  id: 'project-autoquote-automator',
  slug: 'autoquote-automator',
  name: 'AutoQuote Automator',
  label: 'PRIVATE RESEARCH PROTOTYPE / PUBLIC EVIDENCE',
  description:
    'A personal Ontario auto-insurance research prototype. The public page shows the market map, workflow design, and redacted route observations; personal profile data and live form execution remain local.',
  approvedClaims: [
    "AutoQuote Automator, previously called Coverage Ledger, is Sathian's private, personalized Ontario auto-insurance research prototype.",
    'It was not submitted to a hackathon.',
    'The research prototype documented the market map, workflow design, and privacy boundary; personal profile data and live form execution remain local, and its standalone preview host has been retired.',
    'It is not a quoting service. No live premiums, public personal data, insurer-form submission, purchase, or binding action are available.',
  ],
  aliases: ['AutoQuote Automator', 'AutoQuote', 'Coverage Ledger', 'auto insurance agent'],
  status: 'prototype',
  reviewedAt: '2026-12-17',
  href: '/hackathons#more-builds',
  cta: 'See archived builds',
  image: '/projects/autoquote-automator-dashboard.png',
  alt: 'The public AutoQuote Automator evidence dashboard',
  topics: ['project', 'prototype', 'public-evidence', 'ontario-insurance', 'research-workflow'],
}

export const SOLANA_OBSERVATORY_PROJECT: PublicSiteProject = {
  id: 'project-solana-ecosystem-observatory',
  slug: 'solana-ecosystem-observatory',
  name: 'Solana Ecosystem Observatory',
  label: 'LIVE CONSUMER GUIDE / SOURCE-VISIBLE DATA',
  description:
    'A plain-English, interactive introduction to Solana with a live evidence layer and a verified Tooth Fairy Network example.',
  approvedClaims: [
    "Solana Ecosystem Observatory is Sathian's active public mini app for people who are new to Solana.",
    'It explains the shared ledger in plain English, shows why low-cost inspectable rails may matter, walks through one verified Tooth Fairy Network Mainnet deposit example, and then exposes a source-visible network dashboard.',
    'It organizes 45 source-carrying records across six questions and publishes the same reviewed snapshot as an interactive dashboard, Markdown report, and machine-readable JSON.',
    'Its scheduled refresh, explicit stale and unavailable states, evidence drawers, and deterministic anomaly review make the collection process inspectable instead of hiding source gaps.',
  ],
  aliases: ['Solana Ecosystem Observatory', 'Solana Observatory', 'Solana dashboard', 'Solana guide'],
  status: 'active',
  reviewedAt: '2026-08-31',
  href: 'https://sathiansrikrishnan.github.io/solana-ecosystem-dashboard/',
  pageHref: '/projects/solana-observatory',
  pageCta: 'Watch the 3-minute walkthrough',
  cta: 'Open the Solana guide',
  image: '/projects/solana-ecosystem-observatory.png',
  alt: 'The source-visible Solana Ecosystem Observatory dashboard',
  topics: ['project', 'solana', 'ecosystem-observatory', 'visual-learning', 'tooth-fairy-network', 'source-visible-data'],
}

export const CLINICAL_GUARD_SITE_PROJECT: PublicSiteProject = {
  id: 'project-clinicalguard',
  slug: 'clinicalguard',
  name: 'ClinicalGuard',
  label: 'PRIOR HACKATHON',
  description:
    'A five-step clinical-coding validation pipeline that keeps weak or contradictory matches with a human reviewer.',
  approvedClaims: [
    'ClinicalGuard is an archived hackathon project from the U of T Healthcare AI Hackathon in March 2026.',
    'Its five-step LangGraph pipeline proposes ICD-9 codes, validates them against laboratory and prescription evidence, and sends weak or contradictory matches to a human reviewer.',
  ],
  aliases: ['ClinicalGuard', 'Clinical Guard'],
  status: 'archive',
  reviewedAt: '2026-08-13',
  href: '/projects/clinicalguard',
  cta: 'Open ClinicalGuard',
  image: '/projects/clinicalguard-dashboard.png',
  alt: 'ClinicalGuard clinical coding validation dashboard using synthetic patient information',
  topics: ['project', 'hackathon', 'healthcare-ai', 'langgraph', 'clinical-coding'],
}

export const AGENTTAB_SITE_PROJECT: PublicSiteProject = {
  id: 'project-agenttab',
  slug: 'agenttab',
  name: 'AgentTab',
  label: 'PRIOR HACKATHON',
  description: 'A payment firewall that gives autonomous agents a bounded allowance and purchase policy.',
  approvedClaims: [
    'AgentTab is an archived Monad Blitz Toronto hackathon project from July 2026.',
    "A human sets an agent's allowance and purchase boundaries; over-limit requests fail before payment while approved x402 purchases produce public receipts on Monad Testnet.",
    'The standalone demo host is retired; the write-up lives at https://sathian.ai/writings/a-corporate-card-for-code and the source code is public on GitHub.',
  ],
  aliases: ['AgentTab', 'Agent Tab', 'corporate card for agents'],
  status: 'archive',
  reviewedAt: '2026-12-17',
  href: '/writings/a-corporate-card-for-code',
  cta: 'Read the AgentTab build note',
  image: '/media/a-corporate-card-for-code-agenttab.png',
  alt: 'AgentTab allowance and payment-policy dashboard',
  topics: ['project', 'hackathon', 'ai-agents', 'payments', 'x402', 'monad'],
}

export const BTC_CULTURAL_ATLAS_SITE_PROJECT: PublicSiteProject = {
  id: 'project-btc-cultural-atlas',
  slug: 'btc-cultural-atlas',
  name: 'BTC Cultural Atlas',
  label: 'CULTURE / HOBBY PROJECT',
  description: 'A public cultural data project for exploring Bitcoin through people, places, and stories.',
  approvedClaims: [
    "BTC Cultural Atlas is an archived culture and hobby project in Sathian's public portfolio.",
    'Its archived overview remains available at https://sathian.ai/btc-atlas as a visual exploration of Bitcoin culture.',
  ],
  aliases: ['BTC Cultural Atlas', 'Bitcoin Cultural Atlas', 'BTC Atlas'],
  status: 'archive',
  reviewedAt: '2026-12-17',
  href: '/btc-atlas',
  cta: 'Open BTC Cultural Atlas',
  image: '/projects/btc-cultural-atlas-hero.png',
  alt: 'BTC Cultural Atlas project artwork',
  topics: ['project', 'culture', 'hobby-project', 'bitcoin', 'data-visualization'],
}

export const LEX_ROOFTOP_GARDEN_SITE_PROJECT: PublicSiteProject = {
  id: 'project-lex-rooftop-garden',
  slug: 'lex-rooftop-garden',
  name: 'Lex Rooftop Garden',
  label: 'COMMUNITY / HOBBY PROJECT',
  description: 'A public companion for a resident-led Toronto rooftop garden.',
  approvedClaims: [
    "Lex Rooftop Garden is an archived community and hobby project in Sathian's public portfolio.",
    'It was built as a companion to a resident-led Toronto rooftop garden; its standalone demo host has been retired.',
  ],
  aliases: ['Lex Rooftop Garden', 'Lex Garden', 'rooftop garden'],
  status: 'archive',
  reviewedAt: '2026-12-17',
  href: '/hackathons#more-builds',
  cta: 'See archived builds',
  image: '/projects/lex-rooftop-aerial.jpg',
  alt: 'Aerial view of the Lex rooftop garden',
  topics: ['project', 'community', 'hobby-project', 'garden', 'toronto'],
}

export const CCAC_VIBE_PIANO_SITE_PROJECT: PublicSiteProject = {
  id: 'project-ccac-vibe-piano',
  slug: 'ccac-vibe-piano',
  name: 'CCAC Vibe Learning',
  label: 'COMMUNITY PIANO / PUBLIC PROTOTYPE',
  description:
    'A public prototype with Canon in D on sampled grand piano, a River Flows in You video performance, and the original Little Lanterns.',
  approvedClaims: [
    'CCAC Vibe Learning is a public prototype for a free community piano-learning idea.',
    'Canon in D uses the complete licensed Mutopia score, sampled grand-piano sound, synchronized falling notes, and interactive keys. Little Lanterns remains an original secondary song.',
    'River Flows in You by Yiruma plays through an embedded YouTube performance by Kassia with its own falling-note visualization and video controls. It does not use the custom interactive keyboard.',
    'The current page has no request form and does not collect contact details or send requests.',
  ],
  aliases: ['CCAC Vibe Learning', 'CCAC piano', 'community piano demo', 'piano playground'],
  status: 'prototype',
  reviewedAt: '2026-09-07',
  href: '/ccac',
  cta: 'Open CCAC Vibe Learning',
  image: '/projects/ccac-vibe-piano.svg',
  alt: 'A compact coral and teal piano-key icon for CCAC Vibe Learning',
  topics: ['project', 'prototype', 'community', 'piano', 'music-learning', 'visual-learning'],
}

export const FAMILY_ART_POD_PROJECT: PublicSiteProject = {
  "id": "project-family-art-pod",
  "slug": "family-art-pod",
  "name": "Family Art Pod",
  "label": "NEW EXPERIMENT / OPEN TRIAL",
  "description": "A family-controlled home for artwork, with selected community access using Solid.",
  "approvedClaims": [
    "Sathian built a local Family Art Pod prototype: browser sign-in, photo upload to a WAC-compatible Solid Pod, selected-community read access and revocation.",
    "The browser app is hosted at https://family-art-pod-sathiansrikrishnans-projects.vercel.app. Real local Community Solid Server access tests pass; hosted-provider interoperability, independent-app use and a parent pilot are still being tested.",
    "An early trial, with no payments, auctions, Solid team membership or accepted upstream contribution claimed. Revocation cannot recall downloaded copies."
  ],
  "aliases": [
    "Family Art Pod",
    "family artwork",
    "Solid experiment"
  ],
  "status": "prototype",
  "reviewedAt": "2026-10-21",
  "href": "/projects/family-art-pod",
  "cta": "See the experiment",
  "image": "/media/keep-the-internet-open/tfn-child-drawing.jpg",
  "alt": "Sample drawing of a child and parent playing football",
  "topics": [
    "project",
    "solid",
    "family-art",
    "private-data",
    "open-internet"
  ]
}

export const FARCASTER_QUICKSTART_PROJECT: PublicSiteProject = {
  id: 'project-farcaster-quickstart', slug: 'farcaster', name: 'Farcaster Quickstart',
  label: 'LOCAL PROTOTYPE / TEST BUILD',
  description: 'A Farcaster server setup experiment, a small reading app and short explanations.',
  approvedClaims: [
    'Sathian has run a synchronized Farcaster read node and verified posting, following and reactions through an isolated test account, including undo and revocation.',
    'The Windows 11 x64 and Ubuntu 24.04 x64 installer is a test candidate. A fresh independent installation and endorsement are still outstanding. macOS is not supported by this kit.',
    'Reading through the app needs no Farcaster account. Posting tests require a separate account with storage and compatible MetaMask wallet access. A second phone is not required.',
    'This is an independent project, not an official Network School service. No bounty win, validator role, automatic rewards or public hosted node API is claimed.',
  ],
  aliases: ['Farcaster', 'Farcaster Quickstart', 'Farcaster server'], status: 'prototype',
  reviewedAt: '2026-10-22', href: '/farcaster', cta: 'See the test build',
  image: '/projects/farcaster-server.svg', alt: 'A server connected to a reading app',
  topics: ['project', 'farcaster', 'open-source', 'server', 'network-school'],
}

export const SITE_PROJECTS: readonly PublicSiteProject[] = [
  FARCASTER_QUICKSTART_PROJECT,
  FAMILY_ART_POD_PROJECT,
  TOOTH_FAIRY_NETWORK_PROJECT,
  AUTOQUOTE_AUTOMATOR_PROJECT,
  SOLANA_OBSERVATORY_PROJECT,
  CLINICAL_GUARD_SITE_PROJECT,
  AGENTTAB_SITE_PROJECT,
  BTC_CULTURAL_ATLAS_SITE_PROJECT,
  LEX_ROOFTOP_GARDEN_SITE_PROJECT,
  CCAC_VIBE_PIANO_SITE_PROJECT,
]

export const FEATURED_SITE_PROJECTS: readonly PublicSiteProject[] = [
  TOOTH_FAIRY_NETWORK_PROJECT,
]

export const ACTIVE_SITE_PROJECTS: readonly PublicSiteProject[] = SITE_PROJECTS
  .filter((project) => project.status === 'primary' || project.status === 'active')

export const ARCHIVE_SITE_PROJECTS: readonly PublicSiteProject[] = [
  LEX_ROOFTOP_GARDEN_SITE_PROJECT,
  BTC_CULTURAL_ATLAS_SITE_PROJECT,
  AGENTTAB_SITE_PROJECT,
  CLINICAL_GUARD_SITE_PROJECT,
]

export const MORE_SITE_PROJECTS: readonly PublicSiteProject[] = [
  FAMILY_ART_POD_PROJECT,
  FARCASTER_QUICKSTART_PROJECT,
  CCAC_VIBE_PIANO_SITE_PROJECT,
]

// Owner, Oct 28: hackathon and side builds live on /hackathons, not the homepage.
export const HACKATHON_SITE_PROJECTS: readonly PublicSiteProject[] = [
  SOLANA_OBSERVATORY_PROJECT,
  AUTOQUOTE_AUTOMATOR_PROJECT,
  ...ARCHIVE_SITE_PROJECTS,
]

function normalizeAlias(value: string): string {
  return value.toLowerCase().trim()
}

export function projectAliasTag(value: string): string {
  return normalizeAlias(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function findSiteProjectsByAlias(message: string): PublicSiteProject[] {
  const normalizedMessage = normalizeAlias(message)
  const matches = SITE_PROJECTS.flatMap((project, projectIndex) => {
    const aliases = Array.from(new Set([project.name, ...project.aliases]))
      .sort((left, right) => right.length - left.length)
    const match = aliases
      .map((alias) => ({ alias, index: normalizedMessage.indexOf(normalizeAlias(alias)) }))
      .filter((candidate) => candidate.index >= 0)
      .sort((left, right) => left.index - right.index || right.alias.length - left.alias.length)[0]
    return match ? [{ project, projectIndex, ...match }] : []
  })

  return matches
    .sort((left, right) => left.index - right.index || right.alias.length - left.alias.length || left.projectIndex - right.projectIndex)
    .map((match) => match.project)
}
