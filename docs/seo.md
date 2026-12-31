# SEO — Mia handmade

Izvor činjenica i politika za SEO. Procedura i checklista su u skillu `seo`
(`.agents/skills/seo/SKILL.md`), a pravila koja se automatski primenjuju na
fajlove su u `.github/instructions/seo.instructions.md`. AEO/GEO sloj (JSON-LD po
stranici, `llms.txt`, Markdown rute, AI crawler pravila) je u `docs/aeo.md`,
`.agents/skills/aeo/SKILL.md` i `.github/instructions/aeo.instructions.md`. Ako se
odluka ovde promeni, promeni i ta mesta u istom commit-u.

## 1. Osnovni podaci

| Stavka | Vrednost |
| --- | --- |
| Domen | `https://mia-handmade.rs` (`siteConfig.url`) |
| Jezik | `sr-Latn-RS` (latinica, bez dijakritike u URL-ovima) |
| Brend | `Mia handmade` |
| Poslovanje | Atelje za šivenje i krojenje po meri, Ugrinovci (11277), Srbija |
| Kanali | telefon / WhatsApp `064 122 0286`, email `dmilinkovic9@gmail.com`, Instagram `@miaa_handmade` (`https://www.instagram.com/miaa_handmade/`) |
| Adresa | Krnjesevacka 27, 11277 Ugrinovci |
| Radno vreme | „Termini po dogovoru” (nije potvrđeno — ne izmišljati sate) |

Sve poslovne činjenice žive u `siteConfig` (`lib/site.ts`). Stranice, JSON-LD,
metadata, Markdown i `llms.txt` ih čitaju odatle; nijedan drugi fajl ne sme da
hardkoduje domen, telefon, email ili adresu.

## 2. URL mapa

| Ruta | Uloga | Ciljani upiti | Canonical | Prioritet u sitemap-u |
| --- | --- | --- | --- | --- |
| `/` | Početna — ponuda + poverenje + poziv | „šivački salon”, „krojački atelje”, „šivenje po meri” | `/` (sopstveni `metadata` export) | 1.0, weekly |
| `/usluge` | Četiri usluge sa detaljima | „venčanice po meri”, „prepravke garderobe”, „muška odeća po meri”, „kostimi po meri” | `/usluge` | 0.9, monthly |
| `/galerija` | Dokaz — fotografije radova | „venčanice”, „odela po meri”, „galerija radova” | `/galerija` | 0.8, weekly |
| `/proces` | Kako radimo, rokovi, koraci | „kako se šije po meri”, „proces izrade”, „rokovi izrade” | `/proces` | 0.7, monthly |
| `/o-nama` | Atelje, pristup, vrednosti | „o nama”, „krojački atelje Ugrinovci” | `/o-nama` | 0.6, monthly |
| `/faq` | Odgovori + FAQPage JSON-LD | „koliko traje šivenje”, „cena prepravke”, „mere” | `/faq` | 0.6, monthly |
| `/kontakt` | Forma → WhatsApp, telefon, mapa | „zakazivanje termina”, „kontakt atelje” | `/kontakt` | 0.8, monthly |

Anchori po uslugama (`/usluge#vencanice-i-svecane-haljine`, `#prepravke-i-sirenje`,
`#muska-odeca-po-meri`, `#kostimi-i-uniforme`) su stabilni jer ih koriste i
`LocalBusiness.makesOffer` u JSON-LD-u, `Service` čvorovi i Markdown linkovi. Ne
menjaj `slug` vrednosti u `lib/site.ts` bez SEO odluke.

`app/not-found.tsx` je `noindex` po defaultu (Next ne indeksira 404); nema svoj
`metadata` export i to je u redu.

## 3. Metadata politika

- **Graditelj:** `pageMetadata` (`lib/seo.ts`) postavlja `title`, `description`,
  `robots` (`index, follow`), canonical, page-specific `openGraph`/`twitter`,
  sliku deljenja i `rel="alternate" type="text/markdown"`. Stranica izvozi
  `metadata = pageMetadata({ path, title, description })` i drži naslov/opis u
  svojim konstantama, da JSON-LD čita iste vrednosti.
- **Naslov:** ulaz u helper je `title` **bez** brenda, ≤60 karaktera. Helper
  pravi pun naslov `${title} | Mia handmade` i emituje `title.absolute`, pa ga
  ista vrednost koristi u `<title>`, `og:title` i `twitter:title` na svakoj ruti
  (uključujući `/`). `app/layout.tsx` ima `title.default`/`title.template` kao
  fallback za 404 i metadata koja ne ide kroz helper.
- **Opis:** 120–160 karaktera, srpski, konkretno šta se nudi i šta posetilac može
  da uradi. Bez nabacivanja ključnih reči.
- **Canonical:** svaka stranica postavlja `alternates.canonical` na tačnu putanju.
  `layout.tsx` više nema default canonical `/`, pa zaboravljen canonical ne pravi
  dupli canonical, ali `npm run verify` i dalje pada ako canonical nedostaje.
- **Open Graph / Twitter:** svaka stranica nosi svoj `og:title`, `og:description`,
  `og:url` i `twitter:title`/`twitter:description`. `og:url` je uvek jednak
  canonical-u. `pageMetadata` eksplicitno postavlja `openGraph.images` na
  `/opengraph-image` i `twitter.images` na `/twitter-image` (kartica iz
  `app/opengraph-image.tsx` / `app/twitter-image.tsx`, 1200×630, alt iz
  `lib/seo.ts`) jer page-level `openGraph`/`twitter` zamenjuju layout objekat.
  Zasebne slike deljenja samo za stranicu koja ima stvarnu namensku karticu.
- **Markdown alternate:** `alternates.types["text/markdown"]` vodi na čist `.md`
  fajl stranice (`/index.md`, `/usluge.md`, …), opisan u `docs/aeo.md`. `.md` i
  `llms` odgovori nose `X-Robots-Tag: noindex` da Google indeksira samo HTML
  stranice, bez duplikata.
- **Robots:** `pageMetadata` postavlja `robots: index, follow` na svakoj
  indeksabilnoj stranici. `app/layout.tsx` namerno nema globalni `robots`, jer
  Next automatski dodaje `noindex` na 404 — dva meta `robots` bi se sudarala.
  404 nema canonical. Stranica koja treba `noindex` upisuje se ovde, a
  `npm run verify` proverava da indeksabilne rute nemaju `noindex`.
- **Keywords meta:** `layout.tsx` ima `keywords` listu za istoriju; moderne
  pretrage je ignorišu. Nije izvor istine i ne treba je održavati kao prioritet.

Trenutna mapa metadata:

| Ruta | `title` (bez brenda) | `description` |
| --- | --- | --- |
| `/` | Atelje za šivenje i krojenje po meri | `siteConfig.description` |
| `/usluge` | Usluge — šivenje i krojenje po meri | Venčanice i svečane haljine, prepravke i širenje, muška odeća po meri, kostimi i uniforme. Pogledajte šta sve radimo u ateljeu Mia handmade. |
| `/galerija` | Galerija radova | Pregled radova ateljea Mia handmade: venčanice, svečane haljine, muška odeća i detalji. Otvorite fotografiju i pregledajte kroj i detalj. |
| `/proces` | Proces izrade | Kako radimo u Mia handmade: konsultacija, mere i dizajn, krojenje i šivenje, probe i korekcije, završna obrada. Znate svaki korak unapred. |
| `/o-nama` | O nama | Mia handmade je atelje za šivenje i krojenje po meri. Upoznajte naš pristup, vrednosti i detalje koji stoje iza svakog sašivenog komada. |
| `/faq` | Česta pitanja | Odgovori na česta pitanja o zakazivanju termina, rokovima izrade, tkaninama, merama, cenama i prepravkama u ateljeu Mia handmade. |
| `/kontakt` | Kontakt i zakazivanje | Zakažite termin u ateljeu Mia handmade. Popunite formu i pošaljite gotovu poruku na WhatsApp, pozovite telefonom ili pišite na email. |

Početna ima sopstveni `metadata` export sa naslovom „Atelje za šivenje i krojenje po
meri” (pun naslov: „Atelje za šivenje i krojenje po meri | Mia handmade”) i opisom
iz `siteConfig`. Layout zadržava default naslov/opis za 404 i fallback; na 404
Next sam dodaje `noindex` i nema canonical.

## 4. Strukturirani podaci (JSON-LD)

Detaljna mapa čvorova i pravila je u `docs/aeo.md` §2. Ukratko:

- `app/layout.tsx` renderuje jedan `@graph` na svakoj stranici:
  - `LocalBusiness` (`@id: https://mia-handmade.rs/#business`) — naziv, pravni
    naziv, slogan, opis, URL, telefon (`phoneIntl`), email, `logo`
    (`/icon-512.png`, raster PNG), `image` (prve tri stavke iz `galleryItems`,
    trenutno placeholderi — zamenom fajlova/redosleda se ažurira automatski),
    `sameAs` (Instagram),
    adresa (`streetAddress`, `postalCode`, `addressLocality`, `addressCountry`),
    geo koordinate, `areaServed: RS`, `hasMap`, `contactPoint`, `makesOffer` za
    svaku uslugu sa stabilnim anchor URL-om. Nema `priceRange` (cena nije
    potvrđena).
  - `WebSite` (`@id: https://mia-handmade.rs/#website`) — naziv, opis, jezik,
    `publisher` na `#business`.
- Svaka stranica dodaje svoj čvor preko `components/json-ld.tsx` i `lib/schema.ts`:
  - `/` `WebPage`; `/usluge` `CollectionPage` + `ItemList` + 4 `Service`;
    `/galerija` `CollectionPage` + `ImageGallery`; `/proces` `WebPage` + `HowTo`
    (5 `HowToStep`); `/o-nama` `AboutPage`; `/faq` `FAQPage` (10 pitanja);
    `/kontakt` `ContactPage`.
- `FAQPage` postoji samo na `/faq`, iz istog `faqs` niza koji se renderuje.
  Početna prikazuje 4 pitanja kao teaser i nema `FAQPage`.
- `aboutPrinciples` u `lib/site.ts` je zajednički izvor za sekciju „Kako radimo”
  na `/o-nama` i u `/o-nama.md`.
- JSON-LD opisuje samo ono što je na stranici (nema izmišljenih cena, ocena,
  radnog vremena, `aggregateRating`, `review`, `SearchAction`, breadcrumb-a).
- Serializacija ide kroz `components/json-ld.tsx`, sa `<` → `\u003c`.
- `LocalBusiness` se ne duplira po stranicama; stranice ga referenciraju kroz `@id`.
- Nema breadcrumb JSON-LD-a (ravna struktura sajta, nema vidljivog breadcrumb-a).

## 5. Sitemap, robots i AEO fajlovi

- `app/sitemap.ts` — lista ruta sa `priority`/`changeFrequency` iz tabele u §2 i
  `<lastmod>` datim iz poslednjeg git commita za `app/<ruta>/page.tsx` i
  `lib/site.ts` (datum se izostavlja ako git istorija nije dostupna u buildu).
  Nova ruta = nova stavka. Obrisana ruta = brisanje stavke. Kako `sitemap.xml`
  nastaje u buildu i kako se proverava: `docs/build-verify.md`.
- `app/robots.ts` — `allow: "/"` za `*` i eksplicitno za dokumentovane AI crawlere
  (lista i odluka u `docs/aeo.md` §5), plus `sitemap` i `host` iz `siteConfig.url`.
- `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts` i `app/*.md/route.ts` —
  Markdown sadržaj iz `lib/markdown.ts`; nisu stranice i ne idu u sitemap.
- `app/manifest.ts` — Web App Manifest sa nazivom, opisom, jezikom i ikonicama
  `/icon.svg`, `/icon-192.png`, `/icon-512.png`.
- Nema `noindex` stranica u produkciji. Ako neka ruta mora biti van indeksa,
  upisuje se ovde sa razlogom i datumom.

## 6. Sadržaj i interno povezivanje

- Jedan `h1` po stranici (`PageHero` na internim stranicama); sekcije `h2`, unutar
  njih `h3`. Nivo se ne preskače zbog stila — stil dolazi iz klasa.
- `alt` tekstovi su činjenični opisi fotografije na srpskom („Detalj leđa
  venčanice sa čipkom i perlicama”), ne lista ključnih reči. Isti opis ulazi u
  JSON-LD `ImageObject.description` i Markdown. Sve trenutne fotografije su
  placeholderi; kada ih vlasnik zameni, `title`/`alt`/`imageAlt` moraju opisivati
  nove kadrove (`docs/content-todo.md`).
- Interni linkovi su opisni (`next/link`), povezuju `/usluge ↔ /kontakt ↔ /faq` i
  sa `/galerija` ka `/kontakt`. Ne ostavljati „klikni ovde”.
- Primarni sadržaj je u server-renderovanom HTML-u; klijentske komponente
  (FAQ, filter galerije, proces, usluge) ne smeju biti jedini izvor odgovora.
- Rokovi iz `lib/site.ts` (`timeframe` po usluzi) su stvarni podaci i smeju u
  tekst, JSON-LD i Markdown; cene nisu poznate i ne izmišljaju se
  (`docs/content-todo.md`).
- Nema `hreflang` ni dodatnih jezika: sajt je samo `sr-Latn-RS`.

## 7. Van sajta (nije u kodu, ali utiče na SEO)

- Google Business Profile za lokalni upit (Ugrinovci / okolina) — činjenice
  moraju da se poklapaju sa `siteConfig` i JSON-LD-om.
- Google Search Console: verifikacija domena (DNS TXT) + slanje `sitemap.xml`.
  Ako DNS nije opcija, verifikacija ide meta tagom: postaviti
  `GOOGLE_SITE_VERIFICATION` env promenljivu na buildu, a `app/layout.tsx` je
  emituje kao `google-site-verification` meta tag.
- Bing Webmaster Tools: slanje `sitemap.xml` i provera AI crawlera.
- Instagram link: `instagramUrl` i `instagramHandle` u `siteConfig`; prikazan u
  footeru, na `/kontakt`, u mobilnom meniju i u JSON-LD `sameAs`. Viber dodati na
  isti način kad se potvrdi.

## 8. Poznati otvoreni zadaci

- [ ] Potvrditi podatke iz `docs/content-todo.md` (adresa, email, radno vreme) —
      svaka izmena ide u `siteConfig` i automatski u JSON-LD, metadata, sitemap i
      Markdown.
- [x] Početna ima sopstveni `metadata` export (naslov i opis iz `siteConfig`).
- [x] `Service` JSON-LD je dodat na `/usluge`; `LocalBusiness.makesOffer` ostaje
      na svakoj stranici kao pregled ponude.
- [x] Slike: svi `next/image` prikazi koriste `fill` u okviru sa fiksnim
      `aspect-*` odnosom i `sizes`; dimenzije 35 galerijskih fajlova odgovaraju
      `size` vrednostima. Ponoviti proveru dimenzija i kropova posle zamene
      placeholder fotografija (`docs/content-todo.md`).
- [ ] Ako se `/galerija` deli kao zasebna landing stranica, dodati OG karticu po
      kategoriji (nije prioritet).
