import { DateTime } from "luxon"

/**
 * Meetup event timestamps include the source offset. Convert them to the
 * community's timezone explicitly: static pages can be rendered in UTC by CI
 * or Netlify, which otherwise makes Italian event times appear one or two
 * hours early depending on daylight saving time.
 */
export function meetupDateTime(dateTime: string) {
  return DateTime.fromISO(dateTime, { setZone: true })
    .setZone("Europe/Rome")
    .setLocale("it")
}
