# SEO — Mia handmade

Izvor činjenica i politika za SEO. Procedura i checklista su u skillu `seo`
(`.agents/skills/seo/SKILL.md`), a pravila koja se automatski primenjuju na
fajlove su u `.github/instructions/seo.instructions.md`. Ako se odluka ovde
promeni, promeni i ta dva mesta u istom commit-u.

## 1. Osnovni podaci

| Stavka | Vrednost |
| --- | --- |
| Domen | `https://miahandmade.rs` (`siteConfig.url`) |
| Jezik | `sr-Latn-RS` (latinica, bez dijakritike u URL-ovima) |
| Brend | `Mia handmade` |
| Poslovanje | Atelje za šivenje i krojenje po meri, Ugrinovci (11277), Srbija |
| Kanali | telefon / WhatsApp `064 122 0286`, email `dmilinkovic9@gmail.com`, Instagram `@miaa_handmade` (`https://www.instagram.com/miaa_handmade/`) |
| Adresa | Krnjesevacka 27, 11277 Ugrinovci |
| Radno vreme | „Termini po dogovoru” (nije potvrđeno — ne izmišljati sate) |

Sve poslovne činjenice žive u `siteConfig` (`lib/site.ts`). Stranice, JSON-LD i
metadata ih čitaju odatle; nijedan drugi fajl ne sme da hardkoduje domen, telefon
, email ili adresu.

## 2. URL mapa

| Ruta | Uloga | Ciljani upiti | Canonical | Prioritet u sitemap-u |
| --- | --- | --- | --- | --- |
| `/` | Početna — ponuda + poverenje + poziv | „šivački salon”, „krojački atelje”, „šivenje po meri” | `/` (iz `layout.tsx`) | 1.0, weekly |
| `/usluge` | Četiri usluge sa detaljima | „venčanice po meri”, „prepravke garderobe”, „muška odeća po meri”, „kostimi po meri” | `/usluge` | 0.9, monthly |
| `/galerija` | Dokaz — fotografije radova | „venčanice”, „odela po meri”, „galerija radova” | `/galerija` | 0.8, weekly |
| `/proces` | Kako radimo, rokovi, koraci | „kako se šije po meri”, „proces izrade”, „rokovi izrade” | `/proces` | 0.7, monthly |
| `/o-nama` | Atelje, pristup, vrednosti | „o nama”, „krojački atelje Ugrinovci” | `/o-nama` | 0.6, monthly |
| `/faq` | Odgovori + FAQPage JSON-LD | „koliko traje šivenje”, „cena prepravke”, „mere” | `/faq` | 0.6, monthly |
| `/kontakt` | Forma → WhatsApp, telefon, mapa | „zakazivanje termina”, „kontakt atelje” | `/kontakt` | 0.8, monthly |

Anchori po uslugama (`/usluge#vencanice-i-svecane-haljine`, `#prepravke-i-sirenje`,
`#muska-odeca-po-meri`, `#kostimi-i-uniforme`) su stabilni jer ih koristi i
`LocalBusiness.makesOffer` u JSON-LD-u. Ne menjaj `slug` vrednosti u
`lib/site.ts` bez SEO odluke.

`app/not-found.tsx` je `noindex` po defaultu (Next ne indeksira 404); nema svoj
`metadata` export i to je u redu.

## 3. Metadata politika

- **Template:** `app/layout.tsx` postavlja `title.template = "%s | Mia handmade"`.
  Stranice pišu `title` **bez** brenda, ≤60 karaktera.
- **Opis:** 120–160 karaktera, srpski, konkretno šta se nudi i šta posetilac może
  da uradi. Bez nabacivanja ključnih reči.
- **Canonical:** svaka stranica postavlja `alternates: { canonical: "<putanja>" }`.
  `layout.tsx` ima `canonical: "/"` kao default — stranica koja zaboravi canonical
  nasleđuje `/` i pravi dupli canonical. To je najčešća greška u ovom repou.
- **Open Graph / Twitter:** nasleđuju se iz `layout.tsx` (`type: website`,
  `locale: sr_RS`, `summary_large_image`). Kartica dolazi iz
  `app/opengraph-image.tsx` / `app/twitter-image.tsx` (komponenta `app/og-card.tsx`,
  1200×630). Stranice ne dodaju svoje `openGraph.images` bez pravog razloga.
- **Robots:** `metadata.robots` se ne postavlja po stranici; default je
  `index, follow` iz `layout.tsx`. stranica koja treba `noindex` upisuje se ovde.
- **Keywords meta:** `layout.tsx` ima `keywords` listu za istoriju; moderne
  pretrage je ignorišu. Nije izvor istine i ne treba je održavati kao prioritet.

Trenutna mapa metadata:

| Ruta | `title` | `description` |
| --- | --- | --- |
| `/` | (default iz layout-a: „Mia handmade — Atelje za šivenje i krojenje po meri”) | `siteConfig.description` |
| `/usluge` | Usluge — šivenje i krojenje po meri | Venčanice i svečane haljine, prepravke i širenje, muška odeća po meri, kostimi i uniforme. |
| `/galerija` | Galerija radova | Pregled radova: venčanice, svečane haljine, muška odeća i detalji. |
| `/proces` | Proces izrade | Konsultacija, mere i dizajn, krojenje i šivenje, probe, završna obrada. |
| `/o-nama` | O nama | Atelje za šivenje i krojenje po meri — pristup, vrednosti, detalji. |
| `/faq` | Česta pitanja | Termini, rokovi, tkanine, mere, cene, prepravke. |
| `/kontakt` | Kontakt i zakazivanje | Forma → WhatsApp, telefon ili email; mapa i adresa. |

Početna namerno koristi default naslov i opis iz layout-a. Ako se početna bude
imala drugačiju poruku (npr. sezonsku ponudu), tada dobija svoj `metadata` export
sa `canonical: "/"`.

## 4. Strukturirani podaci (JSON-LD)

Jedan `@graph` u `app/layout.tsx`, na svakoj stranici:

- `LocalBusiness` (`@id: https://miahandmade.rs/#business`) — naziv, opis, telefon
  (`phoneIntl`), email, slika (`/images/instagram/vencanica-kolonada.jpg`), `sameAs`
  (Instagram profil iz `siteConfig.instagramUrl`), `priceRange`, adresa
  (`streetAddress`, `postalCode: 11277`, `addressLocality: Ugrinovci`,
  `addressCountry: RS`), geo koordinate, `areaServed: RS`, `makesOffer` za svaku
  uslugu sa anchor URL-om.
- `WebSite` (`@id: https://miahandmade.rs/#website`) — `inLanguage: sr-Latn-RS`,
  `publisher` pokazuje na `LocalBusiness`.

Po stranici:

- `/faq` dodaje `FAQPage` sa `mainEntity` iz istog `faqs` niza koji se renderuje.
  Ako se FAQ menja, JSON-LD se menja automatski; nikada ne dodavati pitanje samo
  u JSON-LD.

Pravila:

- JSON-LD opisuje samo ono što je na stranici (nema izmišljenih cena, ocena,
  radnog vremena, `aggregateRating`).
- Serializacija uvek ide kroz `JSON.stringify(...).replace(/</g, "\\u003c")`.
- `LocalBusiness` se ne duplira po stranicama; ako nekad zatreba `Service` shema
  za pojedinačnu uslugu, ona zamenjuje deo `makesOffer`, ne dodaje drugi
  `LocalBusiness`.

## 5. Sitemap i robots

- `app/sitemap.ts` — lista ruta sa `priority`/`changeFrequency` iz tabele u §2.
  Nova ruta = nova stavka. Obrisana ruta = brisanje stavke.
- `app/robots.ts` — `allow: "/"`, `sitemap` i `host` iz `siteConfig.url`.
- Nema `noindex` stranica u produkciji. Ako neka ruta mora biti van indeksa,
  upisuje se ovde sa razlogom i datumom.

## 6. Sadržaj i interno povezivanje

- Jedan `h1` po stranici (`PageHero` na internim stranicama); sekcije `h2`, unutar
  njih `h3`. Nivo se ne preskače zbog stilа — stil dolazi iz klasa.
- `alt` tekstovi su činjenični opisi fotografije na srpskom („Detalj leđa
  venčanice sa čipkom i perlicama”), ne lista ključnih reči.
- Interni linkovi su opisni (`next/link`), povezuju `/usluge ↔ /kontakt ↔ /faq` i
  sa `/galerija` ka `/kontakt`. Ne ostavljati „klikni ovde”.
- Rokovi iz `lib/site.ts` (`timeframe` po usluzi) su stvarni podaci i smeju u
  tekst i u JSON-LD; cene nisu poznate i ne izmišljaju se (`docs/content-todo.md`).

## 7. Van sajta (nije u kodu, ali utiče na SEO)

- Google Business Profile za lokalni upit (Ugrinovci / okolina) — činjenice
  moraju da se poklapaju sa `siteConfig` i JSON-LD-om.
- Google Search Console: verifikacija domena + slanje `sitemap.xml`.
- Instagram link: `instagramUrl` i `instagramHandle` u `siteConfig`; prikazan u
  footeru, na `/kontakt`, u mobilnom meniju i u JSON-LD `sameAs`. Viber dodati na
  isti način kad se potvrdi.

## 8. Poznati otvoreni zadaci

- [ ] Potvrditi podatke iz `docs/content-todo.md` (adresa, email, radno vreme) —
      svaka izmena ide u `siteConfig` i automatski u JSON-LD i sitemap.
- [ ] Početna: odlučiti da li joj treba sopstveni `metadata` (trenutno koristi
      layout default).
- [ ] Razmotriti `Service` JSON-LD po usluzi na `/usluge` (trenutno `makesOffer`
      u `LocalBusiness`).
- [ ] Slike: proveriti dimenzije i `sizes` da CLS ostane 0 na `/galerija` i
      početnoj.
- [ ] Ako se `/galerija` deli kao zasebna landing stranica, dodati OG karticu po
      kategoriji (nije prioritet).
