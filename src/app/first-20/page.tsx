import { permanentRedirect } from 'next/navigation'

// Legacy /first-20 links (QR, Luma) permanently redirect to /tribe while keeping UTM tags intact.
export default async function FirstTwentyRedirect({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === 'string') params.set(key, value)
  }
  const query = params.toString()
  permanentRedirect(query ? `/tribe?${query}` : '/tribe')
}
