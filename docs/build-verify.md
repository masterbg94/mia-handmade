# Build, sitemap i verify — podsetnik

Ovaj dokument objašnjava kako nastaje `sitemap.xml`, šta ulazi u build i šta
proverava `npm run verify`. Namenjen je vlasniku sajta i agentima koji rade na
projektu.

Domen sajta je `https://mia-handmade.rs`, sa crticom između `mia` i `handmade`.
Domen bez crtice je pogrešan i ne sme da se pojavi nigde u projektu.

## 1. Domen ima jedan izvor

Domen se unosi samo na jednom mestu, u `lib/site.ts`, polje `siteConfig.url`.
Sve ostalo ga čita odatle:

- `metadataBase` u `app/layout.tsx`
- canonical link na svakoj stranici, preko `pageMetadata` u `lib/seo.ts`
- `og:url`, `og:image`, `twitter:image`
- JSON-LD `@id`, `url`, `logo`, `image`, `contentUrl` u `lib/schema.ts`
- `robots.txt` kroz `Sitemap:` i `Host:`
- `sitemap.xml` kroz `<loc>`
- Markdown rute, linija `HTML: https://mia-handmade.rs/...`
- `llms.txt` i `llms-full.txt`, linija `Base URL:`

Ne hardkoduj domen u stranicama, JSON-LD-u, sitemap-u, robots-u ni dokumentaciji.
Ako se domen menja, menja se `siteConfig.url`, pa `npm run verify` pokazuje da li
je nešto ostalo na starom domenu.

## 2. Kako radi sitemap.xml

Fajl je `app/sitemap.ts`. Next.js po konvenciji taj fajl pretvara u rutu
`/sitemap.xml`. Funkcija se izvršava u toku `next build`, ne u zahtevu, pa je
rezultat statičan fajl u buildu.

Svaka stavka ima četiri polja:

- `url`: `siteConfig.url` plus putanja rute. Početna je
  `https://mia-handmade.rs`, ostale rute su bez završnog `/`, na primer
  `https://mia-handmade.rs/faq`.
- `lastModified`: datum poslednjeg git commita za `app/<ruta>/page.tsx` i za
  `lib/site.ts`, uzima se noviji od ta dva. Necommitovana izmena ne pomera ovaj
  datum. Ako git istorija ne postoji u buildu, polje se izostavlja.
- `changeFrequency`: `weekly` ili `monthly`, iz tabele u `docs/seo.md`.
- `priority`: broj 0 do 1, iz tabele u `docs/seo.md`. Google ovo polje ignoriše,
  ali ga `verify` proverava kao dokumentaciju.

U sitemap idu samo HTML stranice. Ne idu `.md` rute, `llms.txt`,
`llms-full.txt`, slike, manifest ni JSON-LD. Markdown i llms odgovori nose
`X-Robots-Tag: noindex`, pa Google indeksira samo HTML stranice.

Primer generisanog izlaza, skraćeno:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>https://mia-handmade.rs</loc>
<lastmod>2026-12-31T11:38:12.000Z</lastmod>
<changefreq>weekly</changefreq>
<priority>1</priority>
</url>
<url>
<loc>https://mia-handmade.rs/faq</loc>
<lastmod>2026-12-31T11:24:35.000Z</lastmod>
<changefreq>monthly</changefreq>
<priority>0.6</priority>
</url>
</urlset>
```

Next ga servira kao XML, `verify` proverava da content-type sadrži `xml`.
`robots.txt` upućuje na njega linijom:

```txt
Sitemap: https://mia-handmade.rs/sitemap.xml
```

Nova ruta zahteva novu stavku u `app/sitemap.ts` i nov red u tabeli u
`docs/seo.md`. `verify` pada ako ruta nema stavku ili stavka nema stranicu.

## 3. Šta ulazi u build

`npm run build` pokreće `next build` i pravi `.next/` direktorijum. Taj
direktorijum je build artefakt i nije u gitu. `next start` čita `.next/` i
`public/` i ništa drugo.

Tabele ruta na kraju builda imaju oznaku:

- `○` znači statički sadržaj, generisan unapred u buildu.
- `ƒ` znači dinamički sadržaj, renderuje se na zahtev.

Trenutno su sve rute `○`. U build ulaze:

- 7 HTML stranica: `/`, `/usluge`, `/galerija`, `/proces`, `/o-nama`, `/faq`,
  `/kontakt`
- `_not-found` za 404
- 7 Markdown stranica: `/index.md`, `/usluge.md`, `/galerija.md`, `/proces.md`,
  `/o-nama.md`, `/faq.md`, `/kontakt.md`
- `/llms.txt` i `/llms-full.txt`
- `/robots.txt` i `/sitemap.xml`
- `/manifest.webmanifest`
- `/icon.svg`, `/opengraph-image`, `/twitter-image`, `/favicon.ico`

Fajlovi iz `public/` se ne kopiraju u `.next/`, nego se serviraju pod istim
putanjama: `/icon-192.png`, `/icon-512.png` i `/images/...`.

Glavni delovi `.next/`:

- `.next/server/app/`: prerenderovani izlaz. Stranice su `<ruta>.html` i
  `<ruta>.rsc`, route handleri su `<putanja>.body`, a svaki ima i `.meta`.
  Sitemap je `.next/server/app/sitemap.xml.body`.
- `.next/static/`: hashed JS i CSS fajlovi koje html referencira.
- `.next/BUILD_ID`, `routes-manifest.json`, `prerender-manifest.json`,
  `required-server-files.json`: podaci koje server koristi da mapira rute.

`next.config.ts` uključuje `cacheComponents`, `partialPrefetching` i Turbopack
CSS loader. Uprkos tome, build tabela pokazuje sve rute statički. Ako se doda
dinamička ruta, `verify` ispisuje upozorenje da je ne proverava.

Rizik stale builda: `npm run start` na starom `.next/` servira stari sitemap i
stari canonical. Ne pokretati `start` preko starog builda i ne držati `dev` na
istom portu. `npm run verify -- --no-build` svesno koristi postojeći build.

## 4. Šta proverava npm run verify

`npm run verify` je jedan gate. Pokreće `scripts/verify.mjs`, na kraju ispisuje
`✓ Verification passed` ili izlazi sa kodom 1. Opcije su `--no-build` za
postojeći build i `--port 4123` za fiksni port.

Koraci, po redosledu:

1. `next typegen` ako nedostaje `.next/types/routes.d.ts`.
2. `tsc --noEmit`.
3. `eslint`.
4. `next build`, osim sa `--no-build`.
5. Podiže `next start` na slobodan port na `127.0.0.1` i čeka da
   `/robots.txt` vrati 200.
6. Inventar ruta. Pronalazi sve statičke `app/**/page.*` rute i upoređuje ih sa
   `<loc>` stavkama sitemap-a. Proverava `priority`, `changefreq` i `lastmod`.
   Kad postoji `.git`, `lastmod` mora biti prisutan, validan datum i ne u
   budućnosti.
7. Renderovane stranice, za svaku rutu: naslov i opis u granicama i jedinstveni,
   `robots` meta je `index, follow` bez `noindex`, tačno jedan canonical,
   markdown alternate link, manifest link, tačno jedan `h1` i bez preskakanja
   nivoa, `alt` na svakoj slici i postojanje lokalnog fajla, `lang` je
   `sr-Latn-RS`, `og` i `twitter` tagovi se poklapaju sa naslovom i opisom,
   `og:type` je `website`, `og:locale` je `sr_RS`, slika deljenja je 1200x630 sa
   `alt` tekstom, JSON-LD se parsira i ima tražene tipove bez zabranjenih polja,
   sadržaj `Service`, `FAQPage`, `HowTo` i `ImageGallery` čvorova postoji u
   vidljivom HTML-u, slika deljenja vraća PNG.
8. Fajlovi i endpointi: `/opengraph-image` i `/twitter-image` kao PNG,
   `/icon.svg`, `/icon-192.png` i `/icon-512.png`, manifest sa nazivom,
   `start_url: /`, jezikom, opisom i ikonicama.
9. `robots.txt`: `text/plain`, `Sitemap:` i `Host:` sa `siteConfig.url`, `*`
   grupa dozvoljava `/` bez `Disallow: /`, svih 26 AI agenata je navedeno i
   dozvoljeno.
10. Markdown endpointi: status 200, `text/markdown`, `X-Robots-Tag: noindex`,
    naslov, link ka HTML stranici, minimalna dužina. `llms.txt` mora sadržati
    `Base URL` i linkove svih stranica, `llms-full.txt` sav sadržaj.
11. Nepoznata ruta vraća 404, tačno jedan `robots` meta sa `noindex`, bez
    `follow` i bez canonical linka.
12. U `finally` bloku gasi server.

Politike se drže u konstantama u `scripts/verify.mjs`: `EXPECTED_SITEMAP`,
`AI_CRAWLERS`, `REQUIRED_PAGE_LD_TYPES`, `BANNED_LD_FIELDS`. Ako se promeni
politika, menjaju se i te konstante i odgovarajući deo u `docs/seo.md` ili
`docs/aeo.md`.

`verify` ne proverava tekst kvalitet, izgled ni interakciju u browseru. Za
klikove, formu, meni i galeriju koristi se skill `verify-mia-handmade`.

## 5. Ručna provera posle buildu

```bash
npm run build
cat .next/server/app/sitemap.xml.body
cat .next/server/app/robots.txt.body
grep -o '<link rel="canonical"[^>]*>' .next/server/app/index.html
grep -c '<loc>https://mia-handmade.rs' .next/server/app/sitemap.xml.body
```

Poslednja komanda treba da vrati broj stranica, trenutno 7. Svaki `<loc>` u
sitemap-u i svaki `canonical` u HTML-u treba da počinje sa
`https://mia-handmade.rs`.

## 6. Podsetnik za izmene

Promena domena:

1. Izmeni `siteConfig.url` u `lib/site.ts`.
2. Pusti `npm run verify`.
3. Proveri izlaz sitemap-a i canonical-a, kao u §5.
4. Redeploy, pa u Google Search Console pošalji novi sitemap i proveri URL
   inspekciju za canonical.
5. Uskladi Google Business Profile sa domenom.

Nova ruta ili preimenovanje:

1. `app/<ruta>/page.tsx` sa `pageMetadata`.
2. Stavka u `app/sitemap.ts` i red u tabeli `docs/seo.md`.
3. JSON-LD čvor u `lib/schema.ts` i Markdown u `lib/markdown.ts`.
4. `app/<ruta>.md/route.ts`.
5. Ako je glavna stranica, `navLinks` i `siteLinks` u `lib/site.ts` i footer.
6. `docs/aeo.md` i `scripts/verify.mjs` konstante.
7. `npm run verify`.

Posle deploya:

1. Google Search Console: verifikacija domena DNS TXT zapisom. Alternativa je
   `GOOGLE_SITE_VERIFICATION` env promenljiva na buildu, koja emituje
   `google-site-verification` meta tag iz `app/layout.tsx`.
2. Submit `https://mia-handmade.rs/sitemap.xml`.
3. URL inspekcija za početnu i bar jednu podstranicu.
4. Prave fotografije i potvrđeni podaci iz `docs/content-todo.md`, jer to diže
   kvalitet indexa.

## 7. Mapa fajlova

- `lib/site.ts`: svi poslovni podaci, uključujući `url`.
- `lib/seo.ts`: `pageMetadata`, canonical, OG i Twitter, markdown alternate.
- `lib/schema.ts`: JSON-LD čvorovi.
- `lib/markdown.ts`: `.md`, `llms.txt` i `llms-full.txt` sadržaj.
- `app/sitemap.ts`: lista ruta za `/sitemap.xml`.
- `app/robots.ts`: `robots.txt` i lista AI agenata.
- `app/layout.tsx`: `metadataBase`, globalni JSON-LD, opcioni Google verification.
- `app/opengraph-image.tsx`, `app/twitter-image.tsx`, `app/og-card.tsx`: kartica deljenja.
- `scripts/verify.mjs`: build gate i sve provere iz §4.
- `docs/seo.md`: SEO politika, URL mapa, metadata tabela.
- `docs/aeo.md`: JSON-LD mapa, Markdown i llms endpointi, AI crawleri.
- `docs/content-todo.md`: šta čeka potvrdu vlasnika.
