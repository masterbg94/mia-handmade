import { absoluteUrl, markdownPath, type SitePath } from "@/lib/seo"
import {
  aboutPrinciples,
  faqs,
  galleryCategories,
  galleryItems,
  processDeliverables,
  processSteps,
  services,
  siteConfig,
  siteLinks,
  timeframes,
  whatsappHref,
} from "@/lib/site"

const pageSummaries: Record<SitePath, string> = {
  "/":
    "Atelje za šivenje i krojenje po meri: usluge, proces, izdvojeni radovi i česta pitanja.",
  "/usluge":
    "Četiri usluge: venčanice i svečane haljine, prepravke i širenje, muška odeća po meri, kostimi i uniforme.",
  "/galerija":
    "Pregled radova: venčanice, svečane haljine, muška odeća i detalji.",
  "/proces":
    "Konsultacija, mere i dizajn, krojenje i šivenje, probe, završna obrada i okvirni rokovi.",
  "/o-nama":
    "Atelje za šivenje i krojenje po meri — pristup, usluge, lokacija i termini.",
  "/faq": "Odgovori na česta pitanja o terminima, rokovima, tkaninama, merama i prepravkama.",
  "/kontakt":
    "Kontakt, adresa, mapa, termini i forma koja otvara WhatsApp sa gotovom porukom.",
}

const factsList = [
  `- Adresa: ${siteConfig.postalAddress}`,
  `- Telefon / WhatsApp: ${siteConfig.phoneDisplay} (${siteConfig.phoneIntlDisplay})`,
  `- Email: ${siteConfig.email}`,
  `- Termini: ${siteConfig.hours}`,
  `- Instagram: [@${siteConfig.instagramHandle}](${siteConfig.instagramUrl})`,
  `- Mapa: [Google mape](${siteConfig.googleMapsUrl})`,
  "- Jezik: sr-Latn-RS",
].join("\n")

function contactChannels(): string {
  return [
    `- WhatsApp: [${siteConfig.phoneDisplay}](${whatsappHref()})`,
    `- Telefon: [${siteConfig.phoneDisplay}](${siteConfig.phoneHref})`,
    `- Email: [${siteConfig.email}](${siteConfig.emailHref})`,
    `- Adresa: ${siteConfig.postalAddress}`,
    `- Termini: ${siteConfig.hours}`,
    `- Mapa: [Google mape](${siteConfig.googleMapsUrl})`,
    `- Instagram: [@${siteConfig.instagramHandle}](${siteConfig.instagramUrl})`,
  ].join("\n")
}

function homeMarkdown(): string {
  const serviceLines = services
    .map(
      (service) =>
        `- [${service.title}](${absoluteUrl(`/usluge#${service.slug}`)}) — ${service.short} Rok: ${service.timeframe}.`,
    )
    .join("\n")

  const processLines = processSteps
    .map((step, index) => `${index + 1}. **${step.title}** — ${step.description}`)
    .join("\n")

  const faqLines = faqs
    .slice(0, 4)
    .map((item) => {
      const link = item.link
        ? `\n\n[${item.link.label}](${absoluteUrl(item.link.href)})`
        : ""
      return `### ${item.question}\n\n${item.answer}${link}`
    })
    .join("\n\n")

  return [
    `# ${siteConfig.name} — ${siteConfig.tagline}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `HTML: ${absoluteUrl("/")}`,
    "",
    "## O ateljeu",
    "",
    `${siteConfig.name} radi u mestu ${siteConfig.city}.`,
    "",
    factsList,
    "",
    "## Usluge",
    "",
    serviceLines,
    "",
    "## Proces",
    "",
    processLines,
    "",
    "[Ceo proces i rokovi](" + absoluteUrl("/proces.md") + ")",
    "",
    "## Galerija",
    "",
    `[Galerija radova](${absoluteUrl("/galerija.md")}) — ${galleryItems.length} radova u ${galleryCategories.filter((category) => category.id !== "sve").length} kategorije.`,
    "",
    "## Česta pitanja",
    "",
    faqLines,
    "",
    `[Sva pitanja](${absoluteUrl("/faq.md")})`,
    "",
    "## Kontakt",
    "",
    contactChannels(),
    "",
    `[Forma za zakazivanje](${absoluteUrl("/kontakt")})`,
  ].join("\n")
}

function servicesMarkdown(): string {
  const serviceSections = services
    .map((service) => {
      const anchorUrl = absoluteUrl(`/usluge#${service.slug}`)
      const includes = service.includes.map((item) => `- ${item}`).join("\n")
      const imageLine = service.image
        ? `- Slika: [${service.imageAlt}](${absoluteUrl(service.image)})\n`
        : ""
      return [
        `## ${service.title}`,
        "",
        service.description,
        "",
        `- Okvirni rok: ${service.timeframe}`,
        imageLine,
        "**Šta uključuje:**",
        "",
        includes,
        "",
        `[Pogledajte uslugu na stranici](${anchorUrl})`,
      ]
        .join("\n")
        .replace(/\n\n\n+/g, "\n\n")
    })
    .join("\n\n")

  return [
    "# Usluge — šivenje i krojenje po meri",
    "",
    `> ${pageSummaries["/usluge"]}`,
    "",
    `HTML: ${absoluteUrl("/usluge")}`,
    "",
    serviceSections,
    "",
    "## Kontakt",
    "",
    `Za termin ili pitanje pišite na [Kontakt](${absoluteUrl("/kontakt")}), WhatsApp ${siteConfig.phoneDisplay} ili email ${siteConfig.email}.`,
  ].join("\n")
}

function galleryMarkdown(): string {
  const groups = galleryCategories
    .filter((category) => category.id !== "sve")
    .map((category) => {
      const items = galleryItems.filter((item) => item.category === category.id)
      if (items.length === 0) return ""
      const itemSections = items
        .map(
          (item) =>
            `### ${item.title}\n\n- Alt: ${item.alt}\n- Slika: ${absoluteUrl(item.image)}`,
        )
        .join("\n\n")
      return `## ${category.label}\n\n${itemSections}`
    })
    .filter(Boolean)
    .join("\n\n")

  return [
    "# Galerija radova",
    "",
    `> ${pageSummaries["/galerija"]}`,
    "",
    `HTML: ${absoluteUrl("/galerija")}`,
    "",
    groups,
    "",
    "## Zakazivanje",
    "",
    `Za termin ili pitanje pišite na [Kontakt](${absoluteUrl("/kontakt")}), WhatsApp ${siteConfig.phoneDisplay} ili email ${siteConfig.email}.`,
  ].join("\n")
}

function processMarkdown(): string {
  const steps = processSteps
    .map(
      (step, index) =>
        `### ${index + 1}. ${step.title}\n\n${step.description}\n\n- Slika: [${step.imageAlt}](${absoluteUrl(step.image)})`,
    )
    .join("\n\n")

  const timeframeRows = timeframes
    .map((item) => `| ${item.label} | ${item.time} | ${item.note} |`)
    .join("\n")

  const deliverables = processDeliverables.map((item) => `- ${item}`).join("\n")

  return [
    "# Proces izrade",
    "",
    `> ${pageSummaries["/proces"]}`,
    "",
    `HTML: ${absoluteUrl("/proces")}`,
    "",
    "## Tok izrade",
    "",
    steps,
    "",
    "## Okvirni rokovi",
    "",
    "| Usluga | Okvirni rok | Od čega zavisi |",
    "| --- | --- | --- |",
    timeframeRows,
    "",
    "## Priprema",
    "",
    deliverables,
    "",
    `Termini: ${siteConfig.hours}. Lokacija: ${siteConfig.postalAddress}.`,
    "",
    `[Zakažite termin](${absoluteUrl("/kontakt")})`,
  ].join("\n")
}

function aboutMarkdown(): string {
  const serviceLines = services
    .map(
      (service) =>
        `- [${service.title}](${absoluteUrl(`/usluge#${service.slug}`)}): ${service.short}`,
    )
    .join("\n")

  const principleLines = aboutPrinciples
    .map((item) => `### ${item.title}\n\n${item.text}`)
    .join("\n\n")

  return [
    "# O nama",
    "",
    `> ${siteConfig.description}`,
    "",
    `HTML: ${absoluteUrl("/o-nama")}`,
    "",
    "## Pristup",
    "",
    `${siteConfig.name} radi u mestu ${siteConfig.city}. Na prvom terminu slušamo, gledamo tkanine, merimo i predlažemo — bez pritiska da se odlučite istog dana.`,
    "",
    "## Kako radimo",
    "",
    principleLines,
    "",
    "## Usluge",
    "",
    serviceLines,
    "",
    "## Lokacija i termini",
    "",
    `- Adresa: ${siteConfig.postalAddress}`,
    `- Termini: ${siteConfig.hours}`,
    `- Mapa: [Google mape](${siteConfig.googleMapsUrl})`,
    "",
    "## Kontakt",
    "",
    contactChannels(),
  ].join("\n")
}

function faqMarkdown(): string {
  const items = faqs
    .map((item) => {
      const link = item.link
        ? `\n\n[${item.link.label}](${absoluteUrl(item.link.href)})`
        : ""
      return `## ${item.question}\n\n${item.answer}${link}`
    })
    .join("\n\n")

  return [
    "# Česta pitanja",
    "",
    `> ${pageSummaries["/faq"]}`,
    "",
    `HTML: ${absoluteUrl("/faq")}`,
    "",
    items,
    "",
    "## Kontakt",
    "",
    `Za dodatna pitanja: [Kontakt](${absoluteUrl("/kontakt")}), WhatsApp ${siteConfig.phoneDisplay}, email ${siteConfig.email}.`,
  ].join("\n")
}

function contactMarkdown(): string {
  return [
    "# Kontakt i zakazivanje",
    "",
    `> ${pageSummaries["/kontakt"]}`,
    "",
    `HTML: ${absoluteUrl("/kontakt")}`,
    "",
    "## Kontakt kanali",
    "",
    contactChannels(),
    "",
    "## Forma za zakazivanje",
    "",
    "Forma na stranici sastavlja poruku od unetih podataka i otvara WhatsApp sa gotovom porukom koju šaljete ateljeu. Podaci iz forme se ne čuvaju na sajtu.",
    "",
    "Polja u formi: ime, usluga, datum događaja ili rok (opciono) i poruka (opciono).",
    "",
    `Atelje se posećuje po zakazanim terminima (${siteConfig.hours}). Adresa: ${siteConfig.postalAddress}.`,
  ].join("\n")
}

const pageBuilders: Record<SitePath, () => string> = {
  "/": homeMarkdown,
  "/usluge": servicesMarkdown,
  "/galerija": galleryMarkdown,
  "/proces": processMarkdown,
  "/o-nama": aboutMarkdown,
  "/faq": faqMarkdown,
  "/kontakt": contactMarkdown,
}

export function pageMarkdown(path: SitePath): string {
  return pageBuilders[path]()
}

export function buildLlmsIndex(): string {
  const pageLines = siteLinks
    .map(
      (link) =>
        `- [${link.label}](${absoluteUrl(markdownPath(link.href))}) — ${pageSummaries[link.href]} (HTML: ${absoluteUrl(link.href)})`,
    )
    .join("\n")

  const serviceLines = services
    .map(
      (service) =>
        `- [${service.title}](${absoluteUrl(`/usluge#${service.slug}`)}) — ${service.short} Rok: ${service.timeframe}.`,
    )
    .join("\n")

  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Base URL: ${siteConfig.url}/`,
    "",
    "## Osnovni podaci",
    "",
    factsList,
    "",
    "## Stranice",
    "",
    pageLines,
    "",
    "## Usluge",
    "",
    serviceLines,
    "",
    "## Puna verzija",
    "",
    `[Puna verzija sajta](${absoluteUrl("/llms-full.txt")})`,
  ].join("\n")
}

export function buildLlmsFull(): string {
  return siteLinks
    .map((link) => pageMarkdown(link.href))
    .join("\n\n---\n\n")
}

export function markdownResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  })
}
