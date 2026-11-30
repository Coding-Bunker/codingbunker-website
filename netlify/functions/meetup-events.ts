import { fetchMeetupEventsResult } from "../../src/lib/meetup"

/**
 * Runs on Netlify rather than during static-site generation.  The five-minute
 * CDN cache keeps Meetup requests bounded while allowing the homepage to stop
 * showing an event as soon as its date has passed.
 */
export default async function handler() {
  try {
    const payload = await fetchMeetupEventsResult()
    return new Response(JSON.stringify(payload), {
      status: payload.status === "available" ? 200 : 502,
      headers: {
        "Cache-Control":
          "public, max-age=0, s-maxage=300, stale-while-revalidate=300",
        "Content-Type": "application/json; charset=utf-8",
      },
    })
  } catch {
    return new Response(JSON.stringify({ status: "unavailable", events: [] }), {
      status: 502,
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "application/json; charset=utf-8",
      },
    })
  }
}
