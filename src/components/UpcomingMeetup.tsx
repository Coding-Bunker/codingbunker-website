"use client"

import { useEffect, useMemo, useState } from "react"
import type { MeetupEvent } from "@/lib/meetup"
import MeetupEventCard from "./MeetupEventCard"

const meetupUrl = "https://www.meetup.com/it-IT/coding-bunker/events/"
const telegramUrl = "https://t.me/codingbunker"

function nextEvent(events: MeetupEvent[]) {
  const now = Date.now()
  return events
    .filter(
      (event) =>
        event.status !== "CANCELLED" &&
        new Date(event.dateTime).getTime() >= now,
    )
    .sort(
      (first, second) =>
        new Date(first.dateTime).getTime() -
        new Date(second.dateTime).getTime(),
    )[0]
}

export default function UpcomingMeetup({
  initialEvents,
  initialStatus,
}: {
  initialEvents: MeetupEvent[]
  initialStatus: "available" | "unavailable"
}) {
  const [events, setEvents] = useState(initialEvents)
  const [status, setStatus] = useState(initialStatus)
  const event = useMemo(() => nextEvent(events), [events])

  useEffect(() => {
    const controller = new AbortController()

    async function refreshEvents() {
      try {
        const response = await fetch("/api/meetup-events", {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        })
        const payload = (await response.json()) as {
          events?: MeetupEvent[]
          status?: "available" | "unavailable"
        }
        if (Array.isArray(payload.events)) setEvents(payload.events)
        if (payload.status) setStatus(payload.status)
      } catch {
        // The static payload is intentionally kept as an offline fallback.
      }
    }

    void refreshEvents()
    return () => controller.abort()
  }, [])

  return event ? (
    <MeetupEventCard event={event} featured />
  ) : status === "unavailable" ? (
    <div className="empty-state" role="status">
      <h3>Gli eventi non sono disponibili in questo momento.</h3>
      <p>Puoi verificare direttamente il calendario ufficiale su Meetup.</p>
      <a
        className="button button-secondary"
        href={meetupUrl}
        target="_blank"
        rel="noreferrer"
      >
        Apri Coding Bunker su Meetup
      </a>
    </div>
  ) : (
    <div className="empty-state" role="status">
      <h3>Non ci sono prossimi eventi in programma.</h3>
      <p>
        Rimani iscritto al gruppo Meetup ed entra nella community per scoprire
        nuovi eventi.
      </p>
      <div className="hero-actions">
        <a
          className="button button-secondary"
          href={meetupUrl}
          target="_blank"
          rel="noreferrer"
        >
          Segui Coding Bunker su Meetup
        </a>
        <a
          className="button button-primary"
          href={telegramUrl}
          target="_blank"
          rel="noreferrer"
        >
          Entra nella community
        </a>
      </div>
    </div>
  )
}
