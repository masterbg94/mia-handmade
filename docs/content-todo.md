# Šta treba dopuniti pre objave sajta

Sajt je implementiran u pravcu „Kreda i sukno” (`docs/design-plan.md`). Vizuelni sistem je kompletan; sledeći sadržaj vlasnik treba da potvrdi ili zameni pre javne objave.

## 1. Podaci o poslovanju (obavezno)

Sve centralne informacije nalaze se u `lib/site.ts` (`siteConfig`).

| Stavka | Trenutno stanje | Šta zameniti |
| --- | --- | --- |
| Telefon / WhatsApp | `064 122 0286` / `+381 64 122 0286` | Potvrditi da je broj tačan i da je na njega vezan WhatsApp. |
| Viber | Nije prikazan na sajtu | Ako isti broj prima Viber poruke, potvrditi i dodati `viberHref` u `siteConfig` i Viber red u kontakt listu. |
| Email | `dmilinkovic9@gmail.com` | Potvrditi email adresu. |
| Adresa i grad | `Krnjesevacka 27, 11277 Ugrinovci` | Potvrditi ulicu, broj, grad i poštanski broj. Proveriti i JSON-LD (`lib/schema.ts`). |
| Radno vreme | „Termini po dogovoru” | Potvrditi da se radi isključivo po zakazivanju ili uneti dan i sate. |
| Instagram | `@miaa_handmade` (`siteConfig.instagramUrl`) | Link je u footeru, na `/kontakt`, u mobilnom meniju i JSON-LD `sameAs`. Potvrditi da je profil pravi vlasnik. |
| Društvene mreže | Samo Instagram je predviđen | Facebook, TikTok, Pinterest — po potrebi dodati u `siteConfig` i footer/kontakt. |
| Domena | `https://mia-handmade.rs` (`siteConfig.url`) | Potvrđeno. Posle deploya proveriti da canonical linkovi, sitemap, robots, JSON-LD i OG slike koriste ovaj domen. |
| Naziv / pravni naziv | „Mia handmade” | Potvrda naziva i punog pravnog naziva ako se razlikuje. |
| Mapa / lokacija | Google Maps embed na `/kontakt` | Potvrditi koordinate i da embed radi na produkciji. |

## 2. Autorski sadržaj (obavezno)

### Fotografije

Sve trenutne fotografije su uzorci / placeholderi za raspored i nisu konačne autorske fotografije ateljea. Ukupno ih je 41 fajl:

- 35 u `public/images/instagram/` — sve stavke `galleryItems` (`lib/site.ts`): galerija, hero i izdvojeni radovi na `/`, prve tri ulaze i u `LocalBusiness.image`, sve ulaze u `ImageGallery` JSON-LD i Markdown. Neke od njih koriste i `services` (venčanica i smoking).
- 6 u `public/images/` — četiri koraka procesa i dve pomoćne fotografije:

| Fajl | Gde se koristi | Predlog prave fotografije |
| --- | --- | --- |
| `work-suit-on-machine.jpg` | `/proces` korak 5 | Sako u ateljeu pored šivaće mašine. |
| `work-bride-beads.jpg` | `/o-nama` blok „Iza imena” | Makro ručne obrade (perle/čipka) ili pravi portret osnivačice na `/o-nama`. |
| `atelier-tools.jpg` | `/proces` korak 1 | Krojačka traka, makaze, konac i tkanina na radnom stolu. |
| `process-pattern.jpg` | `/proces` korak 2; `/o-nama` blok 1 | Ruke pri krojenju papirnog šablona. |
| `process-sewing.jpg` | `/proces` korak 3 | Makro ručnog šivenja iglom i koncem. |
| `process-fitting.jpg` | `/proces` korak 4 (uži krop) | Prilagođavanje muslina na krojačkoj lutki. |

**Preporuka za snimanje:**
1. Svetlo sa prozora sa strane, bez žutog plafonskog svetla.
2. Čista, mirna pozadina bez kutija, kablova i šarenih torbi u kadru.
3. Za svaki rad: portretni kadar 4:5 + makro detalj 1:1/4:3 šava, čipke ili dugmeta.
4. Pravi „pre i posle” samo kao isti komad na istoj osobi/lutki, iz istog ugla, iste visine (stativ) i istog svetla.
5. Jedan isti minimalni ton obrade za svih 10–12 objavljenih fotografija.

**Kada dodaš prave fotografije:**
1. Zameni fajlove u `public/` (JPEG/WebP, najviše ~1600px, bez EXIF/GPS podataka). Zadrži odnos strana koji odgovara `size`: `portrait` 3:4, `square` 1:1, `landscape` 4:3; ako se odnos menja, promeni `size` u `galleryItems` i proveri krop (`object-position`).
2. Ako menjaš naziv fajla, `id`, kategoriju ili broj radova, ažuriraj `galleryItems`, `services` i `processSteps` u `lib/site.ts`, `founderMedia` u `app/o-nama/page.tsx` i `featuredIds` u `app/page.tsx`. Hero čita prvu stavku `featuredWorks`. Ako broj radova više nije 35, uskladi `docs/seo.md`, `docs/aeo.md` i prag u `scripts/verify.mjs`.
3. Ažuriraj `title`, `alt`, `imageAlt` i `caption` da opisuju novu fotografiju — bez izmišljenih detalja i bez nabacivanja ključnih reči. Prve tri stavke `galleryItems` idu u `LocalBusiness.image`, pa redosled biraj namerno.
4. Za usluge koje sada koriste skicu (`prepravke-i-sirenje`, `kostimi-i-uniforme`), dodaj `image` i `imageAlt` u `services`; slika tada zamenjuje skicu.
5. `app/opengraph-image.tsx` i `app/twitter-image.tsx` generišu tekstualnu karticu bez fotografije; po želji dodaj autorsku fotografiju u `app/og-card.tsx`.
6. Pokreni `npm run verify`: pada ako neki referencirani lokalni fajl ne postoji ili je prazan, ako `<img>` nema `alt` i ako se `ImageGallery` JSON-LD ne poklapa sa renderovanim `<img>` elementima.

Posle zamene proveri i da nijedna fotografija nije iskorišćena dva puta na istoj stranici (vizuelno; responsive prikazi procesa su namerno duplirani u DOM-u).

### Osnivačica i priča (`/o-nama`)
- Potvrditi citat „Dobra odeća se ne primećuje prvo. Prvo se primeti kako se u njoj osećate.”
- Poslati ime osnivačice/majstorke, kratku biografiju (5–8 rečenica) i pravi portret ili radnu fotografiju za blok „Iza imena”. Do tada je u `app/o-nama/page.tsx` placeholder `founderMedia` sa neutralnim makro kadrom.
- Po želji dodati godine iskustva, školovanje ili sertifikate samo ako su tačni.

### Cene, rokovi i FAQ
- `timeframes` u `lib/site.ts` su okvirne procene (6–10 nedelja za venčanice, 3–6 nedelja za mušku odeću, 3–10 dana za prepravke, po dogovoru za kostime). Potvrditi ih ili zameniti stvarnim rokovima.
- Proveriti odgovore u `faqs` (`lib/site.ts`), naročito pitanja o rokovima, probama, hitnim prepravkama i merenju.
- Odlučiti da li se negde prikazuju cenovnici, minimalne cene ili „cena po proceni”; potvrditi politiku avansa i otkazivanja.

### Recenzije
- Lažni `testimonials` su uklonjeni iz koda i sa sajta. Ako se dodaju recenzije, koristiti samo stvarne citate sa saglasnošću klijenata i bez izmišljenog `aggregateRating` u JSON-LD.

## 3. Brend i vizuelni identitet

- **Pravac:** „Kreda i sukno” je primenjen kroz `app/globals.css`, `DESIGN.md` i `.impeccable/design.json`.
- **Logo:** trenutno je monogram `M` u krugu (`components/logo.tsx`, `app/icon.svg`). `public/icon-192.png` i `public/icon-512.png` su generisani iz `app/icon.svg` za manifest i JSON-LD `logo`; ako se menja logo, zameni SVG i regeneriši PNG ikonice (razmera 1:1). Zameniti pravim logom u svetloj (`chalk`) i tamnoj/zelena varijanti ako postoji.
- **Tipografija:** Bricolage Grotesque (naslovi), Hanken Grotesk (telo), Spline Sans Mono (samo pravi brojevi/rokovi). Sve ima `latin-ext`.
- **Boje:** `chalk`, `porcelain`, `stone`, `graphite`, `muted`, `baize`, `baize-deep`, `brass`, `line`, `line-control`, `error`. Bordo/burgundy i velike crvene površine više nisu deo brenda.

## 4. Pravno i poslovno (preporuka)

- Pravne stranice: politika privatnosti (forma ne čuva podatke na sajtu, ali WhatsApp komunikacija prolazi kroz taj servis), uslovi korišćenja, politika povraćaja/avansa — po potrebi.
- Cookie banner nije potreban dok nema analitike ili neophodnih kolačića.
- Ako se kasnije doda analitika (npr. Vercel Analytics), dodati napomenu u politiku privatnosti.

## 5. Tehnički follow-up (opciono)

- **Engleska verzija:** sadržaj je centralizovan u `lib/site.ts`, ali prevod i jezički ruteri nisu u v1.
- **Slanje upita bez WhatsApp-a:** forma otvara WhatsApp sa gotovom porukom; nema backend-a, baze ni slanja emaila. Ako treba email slanje, potreban je servis (Resend/Formspree) i zaštita od spama.
- **OG slike:** generišu se u `app/opengraph-image.tsx` i `app/twitter-image.tsx` preko `next/og`, trenutno bez ugrađenog Bricolage fonta (koristi sistemski sans). Po želji dodati lokalni font fajl.
- **Domen i hosting:** povezati pravu domenu, proveriti `siteConfig.url`, `app/sitemap.ts`, `app/robots.ts` i metadata canonical linkove.
- **Analitika i Search Console:** dodati tek po postavljanju prave domene.

## 6. Brza checklista pre objave

- [ ] Adresa, grad, radno vreme, telefon/WhatsApp i eventualno Viber potvrđeni
- [x] Domena potvrđena: `https://mia-handmade.rs` u `siteConfig.url`
- [x] Instagram link dodat (footer, `/kontakt`, mobilni meni, JSON-LD)
- [ ] Prave autorske fotografije zamenile sve placeholder fotografije (galerija, usluge, proces, `/o-nama`, hero)
- [ ] `alt`, `title` i `caption` tekstovi ažurirani za prave fotografije
- [ ] PNG ikonice (`icon-192.png`, `icon-512.png`) regenerisane ako se menja logo
- [x] Napomene o ilustrativnim fotografijama uklonjene sa `/` i `/galerija`
- [ ] Ime, biografija i portret osnivačice dodati na `/o-nama`
- [ ] Cene, rokovi i FAQ potvrđeni
- [ ] Logo zamenjen (ako postoji)
- [ ] OG kartica proverena na Viber/WhatsApp/Facebook deljenju
- [ ] Telefon, WhatsApp i eventualno Viber linkovi provereni na telefonu
- [ ] `npm run build` prošao bez grešaka
