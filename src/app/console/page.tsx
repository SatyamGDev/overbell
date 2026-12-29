import { ConsoleApp } from '../../features/console/ConsoleApp'
import { formatLocation, parseLocation } from '../../features/console/model/location'
import { getCalls } from '../../features/console/services/getCalls'

/** Rendered per request, so a shared link arrives with its filters applied and its call open. */
export default async function ConsolePage({ searchParams }: PageProps<'/console'>) {
  const [calls, params] = await Promise.all([getCalls(), searchParams])
  // A repeated parameter arrives as a list. The first one wins, as it does in the browser.
  const single = Object.entries(params).map(([key, value]) => [key, (Array.isArray(value) ? value[0] : value) ?? ''])
  const search = formatLocation(parseLocation(new URLSearchParams(single).toString()))

  return <ConsoleApp initialCalls={calls} initialSearch={search} />
}
