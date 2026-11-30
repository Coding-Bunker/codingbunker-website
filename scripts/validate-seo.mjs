import { readFile } from "node:fs/promises"
import { resolve } from "node:path"

const dist = resolve("dist")
const routes = [
  {
    file: "index.html",
    title: "Coding Bunker | Community tech a Milano",
    description: "Meetup gratuiti a Milano",
    canonical: "https://www.codingbunker.it",
    lang: "it",
  },
  {
    file: "events.html",
    title: "Eventi | Coding Bunker",
    description: "Prossimi meetup e archivio",
    canonical: "https://www.codingbunker.it/events",
    lang: "it",
  },
]

function required(html, value, name) {
  if (!html.includes(value)) throw new Error(`${name} is missing: ${value}`)
}

for (const route of routes) {
  const html = await readFile(resolve(dist, route.file), "utf8")
  required(html, `<html lang="${route.lang}"`, `${route.file} language`)
  required(html, `<title>${route.title}</title>`, `${route.file} title`)
  required(html, route.description, `${route.file} description`)
  required(
    html,
    `rel="canonical" href="${route.canonical}"`,
    `${route.file} canonical`,
  )
  required(html, 'property="og:title"', `${route.file} Open Graph title`)
}

const robots = await readFile(resolve(dist, "robots.txt"), "utf8")
const sitemap = await readFile(resolve(dist, "sitemap.xml"), "utf8")
required(
  robots,
  "Sitemap: https://www.codingbunker.it/sitemap.xml",
  "robots sitemap",
)
required(sitemap, "https://www.codingbunker.it/", "sitemap home URL")
required(sitemap, "https://www.codingbunker.it/en", "sitemap English URL")

console.log(`Validated SEO metadata for ${routes.length} routes.`)
