import { permanentRedirect } from 'next/navigation'

// /village migrated permanently to /tribe; preserve query parameters and UTM tags.
export default async function VillageRedirect({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === 'string') params.set(key, value)
  }
  const query = params.toString()
  permanentRedirect(query ? `/tribe?${query}` : '/tribe')
}
