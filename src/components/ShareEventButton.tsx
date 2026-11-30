"use client"

import { useState } from "react"

export default function ShareEventButton({
  title,
  url,
}: {
  title: string
  url: string
}) {
  const [message, setMessage] = useState("")

  async function share() {
    const shareData = { title, text: title, url }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
        setMessage("Evento condiviso.")
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url)
        setMessage("Link copiato negli appunti.")
      } else {
        setMessage("Copia questo link: " + url)
      }
    } catch (error) {
      if ((error as DOMException).name !== "AbortError") {
        setMessage("Non è stato possibile condividere l'evento.")
      }
    }
  }

  return (
    <div className="event-share">
      <button className="event-share-button" type="button" onClick={share}>
        Condividi evento
      </button>
      <span className="sr-only" aria-live="polite">
        {message}
      </span>
    </div>
  )
}
