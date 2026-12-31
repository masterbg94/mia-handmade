# AEO i GEO — Mia handmade

Izvor činjenica i politika za AEO (answer engine optimization) i GEO (generative
engine optimization). Procedura je u skillu `aeo`
(`.agents/skills/aeo/SKILL.md`), automatska pravila u
`.github/instructions/aeo.instructions.md`, a SEO osnova u `docs/seo.md`. Ako se
odluka ovde promeni, promeni i ta mesta u istom commit-u.

Cilj: svaka stranica treba da bude jasna i tačna za klasične pretrage i za AI
sisteme koji je citiraju ili iz nje odgovaraju. To znači iste činjenice svuda,
strukturirane podatke koji opisuju samo ono što je na stranici, čitljiv Markdown
za agente i server-renderovan sadržaj bez skrivenih odgovora.

## 1. Činjenice

Sve poslovne činjenice dolaze iz `lib/site.ts`: `siteConfig`, `services`,
`processSteps`, `processDeliverables`, `aboutPrinciples`, `timeframes`, `faqs`,
`galleryItems`. Stranice, JSON-LD, `llms.txt` i Markdown endpointi ih čitaju
odatle.

Ne izmišljati cene, radno vreme, recenzije, ocene, osnivačicu, godine iskustva ni
nove usluge. Neuložene činjenice su u `docs/content-todo.md`. `priceRange` je
uklonjen iz JSON-LD-a jer cena nije potvrđena; `openingHoursSpecification` se ne
dodaje dok se ne potvrdi radno vreme („Termini po dogovoru”).

## 2. Strukturirani podaci

`app/layout.tsx` na svakoj stranici dodaje jedan `@graph`:

- `LocalBusiness` (`@id: https://mia-handmade.rs/#business`) — naziv, pravni naziv,
  opis, URL, telefon, email, `logo` (`/icon-512.png`, raster PNG), `image` (prve
  tri stavke iz `galleryItems`; trenutno placeholderi, zamenom fajlova ili
  redosleda se ažurira automatski), `sameAs` (Instagram), adresa, geo koordinate,
  `areaServed`, `hasMap`, `contactPoint`, `makesOffer` za četiri usluge sa
  stabilnim anchor URL-ovima.
- `WebSite` (`@id: https://mia-handmade.rs/#website`) — URL, naziv, opis, jezik,
  `publisher` na `#business`.

Svaka stranica dodaje svoj čvor preko `components/json-ld.tsx` i
`lib/schema.ts`, sa referencama na `#business` i `#website`:

| Ruta | Tip stranice | Dodatni čvorovi |
| --- | --- | --- |
| `/` | `WebPage` | `mainEntity` na `#business` |
| `/usluge` | `CollectionPage` | `ItemList` usluga + četiri `Service` (`/usluge#<slug>`) |
| `/galerija` | `CollectionPage` | `ImageGallery` sa 35 `ImageObject` iz `galleryItems` (trenutno placeholder fotografije) |
| `/proces` | `WebPage` | `HowTo` (`#howto`) sa pet `HowToStep` iz `processSteps` |
| `/o-nama` | `AboutPage` | `mainEntity` na `#business` |
| `/faq` | `FAQPage` | svih 10 `Question`/`Answer` iz `faqs` |
| `/kontakt` | `ContactPage` | `mainEntity` na `#business` |

Pravila:

- JSON-LD opisuje samo ono što je vidljivo na stranici; svako pitanje, usluga i
  korak dolaze iz istog niza koji se renderuje.
- `LocalBusiness` se ne duplira po stranicama. Stranica ga referencira kroz `@id`.
- Serijalizacija ide kroz `components/json-ld.tsx`, sa `<` → `\u003c`.
- Nema `aggregateRating`, `review`, `priceRange`, `SearchAction`, `speakable` ni
  breadcrumb JSON-LD-a. Sajt je ravan (jedan nivo), nema vidljiv breadcrumb, pa bi
  breadcrumb schema opisivao nešto što korisnik ne vidi.
- `FAQPage` postoji samo na `/faq` sa punim `faqs` nizom. Početna prikazuje četiri
  pitanja kao teaser i namerno nema drugi `FAQPage`.
- `Service` čvorovi nose `name`, `description`, `serviceType`, `provider`,
  `url` i `areaServed`; nemaju izmišljenu cenu ni `offers` bez cene.
- `HowTo` koraci nose `position`, `name`, `text` i `image`; nema izmišljenog
  `totalTime` jer trajanje zavisi od usluge i nalazi se u tabeli rokova.

## 3. Metadata, Open Graph i Twitter

`lib/seo.ts` (`pageMetadata`) je jedini graditelj metadata za stranice:

- `title` bez brenda na ulazu (`title` const), ≤60 karaktera; helper je čuva u
  punom naslovu kroz `fullPageTitle` (`<title> | Mia handmade`) i emituje ga kao
  `title.absolute`, pa i početna dobija brend iako `title.template` iz layout-a
  ne važi za root stranicu;
- `robots` je `index, follow` na svakoj indeksabilnoj stranici; layout ne
  postavlja globalni `robots` jer bi se sudario sa automatskim `noindex` na 404;
- `description` 120–160 karaktera iz činjenica stranice;
- `alternates.canonical` tačno putanja rute;
- `alternates.types["text/markdown"]` vodi na čist `.md` fajl stranice;
- `openGraph` i `twitter` nose naslov i opis te stranice, `openGraph.url`
  odgovara canonical-u, `og:type` je `website`, `og:locale` je `sr_RS`;
- `openGraph.images` i `twitter.images` eksplicitno pokazuju na zajedničku
  karticu `/opengraph-image` i `/twitter-image` (`app/opengraph-image.tsx` /
  `app/twitter-image.tsx`, 1200×630, alt iz `lib/seo.ts`). Eksplicitno je
  potrebno jer page-level `openGraph`/`twitter` zamenjuju nasleđeni layout
  objekat; bez toga bi stranice ostale bez `og:image`. Stranice ne dobijaju
  zasebne slike deljenja bez pravog razloga.

Početna ima sopstveni `metadata` export (više nema nasleđeni canonical `/` iz
layout-a). Layout zadržava default naslov/opis i template za 404 i fallback.
Next automatski dodaje `noindex` na 404, pa 404 nema canonical ni `index, follow`;
to `npm run verify` proverava.

## 4. Mašinski čitljiv tekst

- `GET /llms.txt` — indeks po specifikaciji `llmstxt.org` v2.1: H1, blockquote
  sažetak, `Base URL:`, osnovni podaci, H2 liste sa linkovima na Markdown stranice,
  usluge sa anchor linkovima i link na punu verziju.
- `GET /llms-full.txt` — ceo sadržaj sajta u jednom Markdown fajlu (sve stranice,
  usluge, proces, rokovi, priprema, FAQ, galerija).
- `GET /index.md`, `/usluge.md`, `/galerija.md`, `/proces.md`, `/o-nama.md`,
  `/faq.md`, `/kontakt.md` — čiste Markdown verzije stranica. Svaka stranica ih
  oglašava kroz `<link rel="alternate" type="text/markdown">`.
- Sadržaj generiše `lib/markdown.ts` iz `lib/site.ts`; route handleri
  (`app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, `app/*.md/route.ts`)
  samo vraćaju odgovor sa `Content-Type: text/markdown; charset=utf-8` i
  `X-Robots-Tag: noindex`. Google tako indeksira samo HTML stranice, bez
  duplikata u Markdown obliku; AI crawleri ne poštuju `X-Robots-Tag` za pristup.
- Ovi fajlovi nisu stranice i ne idu u `sitemap.xml`; ne dodaju se u `siteLinks`.

## 5. Pristup AI crawlerima

`app/robots.ts` dozvoljava `*` i eksplicitno navodi dokumentovane AI crawlere:
`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `OAI-AdsBot`, `ClaudeBot`,
`Claude-SearchBot`, `Claude-User`, `Claude-Agent`, `PerplexityBot`,
`Perplexity-User`, `Google-Extended`, `Google-Agent`, `Applebot`,
`Applebot-Extended`, `meta-externalagent`, `meta-webindexer`,
`meta-externalfetcher`, `Amazonbot`, `Amzn-SearchBot`, `Amzn-User`, `CCBot`,
`DuckAssistBot`, `MistralAI-User`, `MistralAI-Training`, `cohere-ai`,
`Bytespider`.

Odluka: sajt je javna poslovna prezentacija i želimo da ga AI pretrage citiraju,
pa su i treniranje i pretraga dozvoljeni. Ako vlasnik kasnije traži opt-out iz
treniranja, menja se lista u `app/robots.ts`, ovaj odeljak i provera u
`scripts/verify.mjs` zajedno.

## 6. Sadržaj spremno za odgovore

- Sav primarni sadržaj je u server-renderovanom HTML-u. Klijentske komponente su
  samo dogradnja:
  - `FaqAccordion` koristi `<details>` i odgovori su u DOM-u i kada su zatvoreni;
  - `FaqSearch` na prvom renderu prikazuje sva pitanja;
  - `GalleryGrid` renderuje svih 35 radova na serveru;
  - `ServiceExplorer` i `ProcessSection` imaju sve usluge i korake u HTML-u;
  - `PreparationChecklist` ima sve stavke u HTML-u.
- Ne stavljati odgovore, cene, usluge ni korake iza `aria-hidden`, client-only
  fetch-a ili slike bez tekstualnog ekvivalenta.
- Jedan `h1`, uređeni `h2`/`h3`, činjenični `alt` na srpskom. Opisne interne linkove
  ka `/usluge`, `/proces`, `/faq` i `/kontakt` držati u sadržaju i footeru.
- Nema `hreflang` ni dodatnih jezika: sajt je samo `sr-Latn-RS`.

## 7. Provera

`npm run verify` podiže produkcijski build i proverava:

- svaku rutu: naslov, opis, `robots` (`index, follow`), canonical, jedan `h1`,
  `lang`, page-specific `og:*`/`twitter:*` sa dimenzijama i alt tekstom,
  manifest link, `alt` na svakoj `<img>`, postojanje i veličinu svakog
  referenciranog lokalnog fajla, `LocalBusiness` logo (raster) i `image`,
  JSON-LD parse + tačne top-level tipove/brojeve + usklađenost sa HTML-om (za
  `/galerija` `ImageGallery` se poklapa sa renderovanim `<img>` `src`/`alt`), i
  da svaka slika deljenja vraća `image/png`;
- `sitemap.xml`: XML content-type, parnost sa rutama, prioritete, `changefreq`
  i `lastmod` iz `docs/seo.md`;
- `robots.txt`: `Sitemap`, `Host`, `*` grupa i `Allow: /` za dokumentovane AI
  agente bez `Disallow: /`;
- `/llms.txt`, `/llms-full.txt` i sve `.md` rute: status, `text/markdown`,
  `X-Robots-Tag: noindex`, sadržaj, H1/blockquote/Base URL/linkove;
- `<link rel="alternate" type="text/markdown">` na svakoj stranici;
- `/opengraph-image`, `/twitter-image`, `/icon.svg`, `/icon-192.png`,
  `/icon-512.png`, `/manifest.webmanifest` (JSON polja + ikonice) i 404
  (`noindex`, bez canonical-a).

`aboutPrinciples` u `lib/site.ts` je izvor za „Kako radimo” sekciju na `/o-nama`
i u `/o-nama.md`; `galleryItems`, `faqs`, `services` i `processSteps` pune i
JSON-LD i Markdown iz istih nizova.

Ručno posle izmene rute ili teksta:

```bash
curl -s http://127.0.0.1:3100/usluge | grep -oE '<title>[^<]*|<meta (name|property)="(description|og:[^"]+|twitter:[^"]+)"[^>]*|<link rel="(canonical|alternate)"[^>]*'
curl -s http://127.0.0.1:3100/llms.txt
curl -s http://127.0.0.1:3100/proces.md
```

Posle objave na pravoj domeni: proveriti Rich Results Test / Schema Markup
Validator za `LocalBusiness`, `FAQPage` i `HowTo`, poslati `sitemap.xml` u Google
Search Console i Bing Webmaster Tools, i proveriti da `llms.txt` i `.md` rute
vraćaju 200.

## 8. Otvoreni zadaci

- [ ] Validirati objavljeni JSON-LD na Schema Markup Validator-u i Rich Results
      Test-u posle deploya na `https://mia-handmade.rs`.
- [ ] Potvrditi činjenice iz `docs/content-todo.md`; svaka promena u `siteConfig`
      automatski menja metadata, JSON-LD i Markdown.
- [ ] Kada vlasnik potvrdi cene, radno vreme ili recenzije, prvo dopuniti
      `docs/aeo.md` i `docs/seo.md`, pa dodati polja u JSON-LD.
- [ ] Zameniti placeholder fotografije pravim (`docs/content-todo.md`); tada
      `alt`/`title`/`imageAlt` u `lib/site.ts` i `app/o-nama/page.tsx` moraju
      opisivati nove kadrove. JSON-LD, Markdown i `llms.txt` se ažuriraju
      automatski kada putanje ostanu iste.
- [ ] Ako hosting uvede logove, pratiti posete AI crawlera i po potrebi ažurirati
      listu u `app/robots.ts`.
- [x] `/llms.txt`, `/llms-full.txt` i `.md` rute su javno dostupni preko
      `text/markdown` odgovora; `Link: rel="describedby"` nije dodat jer je
      `/llms.txt` standardna putanja.
