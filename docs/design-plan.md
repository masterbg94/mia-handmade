# Mia handmade — plan novog dizajna („Kreda i sukno”)

**Status:** implementirano 2026-12-30 (lokalno, bez commita).  
**Mode:** Persuade — posetilac proverava ponudu, rok i poverenje, pa zakazuje termin (WhatsApp, telefon, kontakt forma).  
**Osnova provere:** čitav kod (`app/`, `components/`, `lib/site.ts`, `PRODUCT.md`, `DESIGN.md`), renderovani snimci svih 7 ruta na 1440×900 i 390×844, uvid u svih 27 slika u `public/images/`.

---

## 1. Zašto sada deluje jednolično i odakle bordo

1. **Sajt je pola prebačen u novi sistem, pola ostao u starom.** Poslednji redizajn („Crveni konac”) migrirao je Početnu, Kontakt, header, footer i `PageHero`/`CtaBand`. Usluge, Proces, O nama, Galerija, FAQ i 404 ostale su u starom „Parchment / Burgundy” kodu (`bg-bone`, `bg-cream`, `bg-blush`, `bg-coal`, `text-oxblood`, `bg-rosewood`), čiji su tokeni u `app/globals.css` mapirani na nove boje: `--color-oxblood` je postao `#bb2e1e` (svetlo crvena pod imenom bordo), a `--color-blush` je identičan sa `--color-linen` (`#efe6d7`).
2. **Mešoviti oblici na istom sajtu.** Početna i Kontakt imaju zaobljene slike (`rounded-[2.25rem]`) i pil-dugmad; Usluge (`app/usluge/page.tsx:74`), Proces (`app/proces/page.tsx:66`) i O nama imaju **ostro kvadratne slike bez `rounded-*`**, kvadratne kartice (`app/o-nama/page.tsx:161`, `app/faq/page.tsx:51`) i kvadratne filtere. Pet stranica koristi `font-light` (300) na `Instrument Serif` koji je učitan **samo u težini 400** (`app/layout.tsx:10-16`) — deklaracija je mrtva.
3. **Bordo/crvena dolazi iz više mesta:**
   - Velika crvena ploča `CtaBand` (`components/shared.tsx:111`, `bg-thread` = `#bb2e1e`) stoji na 6 stranica odmah pred footerom — ona je ta teška crvena/bordo masa pred krajem stranice (uz simultano kontrastiranje na krem pozadini `#f7f2e9` deluje bordo-cinober).
   - `.btn-primary` (`#bb2e1e`) je na svim dugmadima, aktivnim filterima, `WhatsAppFloat` i FAQ `+` krugovima.
   - Stvarno bordo `#7a2030` i `#7A2632` ostalo je zakucano van glavnih tokena:
     - `app/icon.svg:3-4` (favicon je i dalje bordo na pergamentu);
     - `app/opengraph-image.jpg` i `app/twitter-image.jpg` — **slika pri deljenju linka na Viber/WhatsApp i dalje prikazuje stari bordo, stari italic serif i monospace font**;
     - `components/before-after.tsx:99` — slider pre/posle ima `accent-[#7a2030]` (bordo klizač odmah pored svetlo-crvene ručice `bg-oxblood`);
     - `components/atelier-3d-scene.tsx:138,235` — 3D svila i svetlo su `#7a2030`;
     - `lib/site.ts:414` — swatch „Svila” `#7A2632` (bordo);
     - `PRODUCT.md:57` i `docs/design-proposal.md` — i dalje propisuju Burgundy, Parchment i Fraunces kao obavezujući standard, pa bi ih budući AI ili `impeccable` poštovali i vratili bordo.
4. **„Generički AI šablon” formula:**
   - Hero tipa „levo tekst, desno slika” sa plutajućim mini-okvirom, rotiranim bedžem („Šiveno po vašoj meri”) i dva pil-dugmeta.
   - Isti obrazac svake sekcije: **pilula sa crvenom tačkicom → ogroman Instrument Serif → obavezna crvena italic fraza**, na pozadini sa tačkicama (`paper-dots`) i merne crtice (`tape-ticks`, `ruler-ticks`).
   - 4 iste kartice sa Lucide ikonicom u bledo crvenom krugu na početnoj.
   - Slike sa istim `scale(1.04)` hoverom i tamnim gradijentom preko donjeg dela kadra.
5. **Animacije tehnički postoje, ali ne rade ništa specifično za zanat:**
   - Sav GSAP (`components/reveal-observer.tsx`) radi samo jedan generički `y: 26px, opacity 0→1, 0.85s` fade-up na svakom bloku.
   - Lenis (`components/smooth-scroll.tsx`) preuzima točkić (`duration: 1.05`, `anchors` ostaje `false` — default u Lenis 1.3) i daje „plutanje” umesto preciznosti; dok traje njegova inertia (`isScrolling === "smooth"`), `onNativeScroll` ignoriše eksterne skokove pa anchor linkovi (`/usluge#slug`) mogu da se bore sa skrolom.
   - `SmoothScroll` na skrol upisuje `--scroll-progress` **koji nijedan element u DOM-u ne prikazuje** (`.scroll-progress` je samo mrtav CSS u `globals.css:501`).
6. **Na mobilnom (390×844) dokaza nema na prvom ekranu:**
   - Na početnoj slika venčanice počinje tek na ~880px (ispod pregiba 844px) — prvi ekran je samo tekst na tačkicama.
   - Na `/kontakt` korisnik sa najvišom namerom zakazivanja skroluje kroz veliki hero, dugmad i sliku makaza (`atelier-tools.jpg`) pre nego što uopšte vidi formu (forma počinje oko 1500px), a `WhatsAppFloat` je na `/kontakt` isključen.

---

## 2. Šta je suvišno — izbaci ili spoji (cut-list)

**Svih 7 URL-ova ostaje** (`/`, `/usluge`, `/galerija`, `/proces`, `/o-nama`, `/faq`, `/kontakt`) — zadržavamo SEO indeks, canonical linkove i `sitemap.ts`. Brišemo suvišne komponente, funkcije i duplikate unutar njih.

| # | Suvisno / loše | Lokacija u kodu | Odluka i zamena |
|---|---|---|---|
| 1 | **Dvostruki/trostruki kraj stranice:** crveni `CtaBand` → isti par dugmadi odmah u vrhu footera → na `/faq` pre toga i kartica „Nema glupih pitanja” | `components/shared.tsx:99` (`CtaBand`), `components/site-footer.tsx`, pozivi na 6 stranica | **Obrisati `CtaBand` i sve njene pozive.** Prekriti zatvaranje u novi `SiteFooter` na Baize polju (§4.1). Na `/kontakt` i `/faq` nema dodatnog CTA pasusa. |
| 2 | **3D proceduralna lutka:** težak Three.js paket za rotaciju geometricke lutke; mobilni i reduced-motion dobijaju tamni poster sa natpisom da 3D „nije dostupan na ovom ekranu”; umesto priče o čoveku prikazuje geometriju | `app/o-nama/page.tsx:132`, `components/atelier-3d-*.tsx`, `atelierHotspots` u `lib/site.ts` | **Obrisati komponente, podatke i pakete** (`three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`). |
| 3 | **Lažno „Pre i posle”:** naslov tvrdi „Isti komad, nova mera”, a slike nisu isti komad niti ista scena (npr. „Pre” je ruka koja šije svilu, „Posle” je druga haljina na mladoj); u kodu i dalje bordo slider | `components/before-after.tsx`, `beforeAfterPairs` (`lib/site.ts:373`), `app/galerija/page.tsx:49-86` | **Obrisati komponentu, podatke i sekciju.** Vratiti tek kad vlasnik snimi pravi par istog komada iz istog ugla. Do tada: tehničke skice korekcija (§5.3). |
| 4 | **Kvizić koji samo vrati kliknuto:** korak 1 ponavlja iste 4 usluge sa stranice; preporuka je uvek `getService(service)` bez obzira na rok i tkaninu — za venčanicu (6–10 nedelja) i „Hitno do 2 nedelje” izlazi preporuka venčanice bez upozorenja; u formu se upisuje robotski tekst „Preporuka iz vodiča...” | `components/service-quiz.tsx:53-64`, `quizOptions`, `app/usluge/page.tsx:185` | **Obrisati `ServiceQuiz` i `#mini-vodic`** (i 4 dugmeta „Nisam siguran — vodič”). Zamena: rok odmah vidljiv kod svake usluge + jedno direktno dugme „Pošalji opis na WhatsApp”. |
| 5 | **Rokovi ponovljeni 5–6 puta na istom putu:** u svakoj od 4 kartice usluge + `<dl>` odmah ispod u mini vodiču + na početnoj + na `/proces` + u FAQ #2; isto i napomena „Tačan rok dobijate...” ponovljena 4× identično | `app/usluge/page.tsx`, `app/proces/page.tsx:138` | Na `/usluge` rok stoji **jednom u zaglavlju svake usluge**; opšta napomena o rokovima se piše **jednom na vrhu stranice**. Detaljna tabela rokova živi **samo na `/proces`**. |
| 6 | **„Šta da donesem” u 3 kopije:** 6 stavki na `/proces`, 4 stavke na `/kontakt` (`prepareItems`), ponovo u FAQ #9 | `processDeliverables`, `app/kontakt/page.tsx:45,188` | Pun spisak ostaje **samo na `/proces`** kao interaktivna checklista (§4.4). Sa `/kontakt` se briše, staje kratki link `/proces#priprema`. |
| 7 | **Vrednosti zanata ponovljene 3× drugim rečima:** `values` (4 kartice sa ikonama) na početnoj, `atelierHotspots` (3 tačke) u 3D i `principles` (4 pravila) na `/o-nama` | `app/page.tsx:33,398`, `app/o-nama/page.tsx:12,142`, `lib/site.ts` | Spojiti u **jednu** grupu od 4 principa **samo na `/o-nama`** (§4.6). Sa početne se „Zanat” 4 kartice uklanjaju. |
| 8 | **Marquee traka na početnoj** — ponavlja iste 4 usluge koje su odmah ispod na karticama | `app/page.tsx:169-196` | Izbaciti (uz `marquee` i `tape-ticks` CSS). |
| 9 | **Dekorativni `01–05` brojevi u procesu na početnoj** (vraćeni iako su ranije uklonjeni na zahtev brenda) | `app/page.tsx:309` | Izbaciti. Brojevi se koriste **samo** za prave rokove i mere. |
| 10 | **Mrtav kod i rizični lažni podaci:** `FabricSwatches` se nigde ne renderuje (a „Svila” prikazuje makaze i bordo swatch); `testimonials` su izmišljeni citati (Marija J., Nikola P., Jelena R.) u `lib/site.ts` spremni da budu slučajno prikazani; `NeedleIcon` i `StitchIcon` (ako ostane bez upotrebe) neiskorišćeni | `components/fabric-swatches.tsx`, `materials`, `testimonials` (`lib/site.ts:452`), `components/icons.tsx` | Obrisati komponentu i podatke `materials`, `testimonials` (zadržati samo stvarne utiske uz saglasnost, kad stignu). Obrisati neiskorišćene ikone. |
| 11 | **Duplikat u mobilnom meniju i 6 linkova u vrhu:** „Kontakt” i „Zakažite termin” u istom mobilnom meniju vode na isti `/kontakt`; FAQ troši 1 od 6 pozicija u glavnoj navigaciji | `components/site-header.tsx:164-200`, `lib/site.ts` `navLinks` | Desktop nav: **4 linka** (`Usluge`, `Radovi`, `Proces`, `O ateljeu`) + primarno dugme `Zakaži termin`. Mobilni meni: ta 4 linka + `FAQ` (jedan link, bez „Kontakt” duplikata) + dugme i telefon/adresa. FAQ ostaje i u footeru. |
| 12 | **Neprecizni potpisi, `step.short` duplikat, nepotvrđeno radno vreme i JSON-LD greška u ulici** (detalji ispod tabele) | `app/o-nama/page.tsx:68,182`, `app/proces/page.tsx:59`, `app/kontakt/page.tsx:33`, `app/layout.tsx:88`, `PRODUCT.md:48` | Brišu se lažni potpisi i `step.short`; telefon prikazuje samo `siteConfig.hours`; `streetAddress` postaje `siteConfig.address`; `PRODUCT.md` se usklađuje u Fazi 0. |

Detalji pod stavkom 12:
- `app/o-nama/page.tsx:68`: potpis `Atelje Mia handmade` i `Ilustrativna fotografija` stoji ispod stock žene u roze džemperu — briše se zajedno sa tim kadrom (§5.1).
- `app/o-nama/page.tsx:182`: `alt="Rad na kostimu za scenu u ateljeu"` na slici žene u točkastom topu bez kostima i sa isečenim licem — kadar se briše.
- `app/proces/page.tsx:59`: `step.short` ponavlja prvu rečenicu opisa koraka — uklanja se iz prikaza i tipa.
- `app/kontakt/page.tsx:33`: kanal telefona tvrdi `Radnim danima, po dogovoru` iako radni dani nisu potvrđeni (`siteConfig.hours` je `Termini po dogovoru`) — koristiti isključivo `siteConfig.hours`.
- `app/layout.tsx:88`: JSON-LD `streetAddress: siteConfig.postalAddress` upisuje punu adresu sa poštanskim brojem i gradom u polje ulice uz već postojeće `postalCode` i `addressLocality` — postaviti `streetAddress: siteConfig.address` (ili dodati čisto polje `street` u `siteConfig`).

---

## 3. Novi vizuelni pravac: „Kreda i sukno”

### 3.1 North star (povelja pravca)

Krojački sto u pravom ateljeu nije bordo-pergament i crveni italic — prekriven je **tamnozelenim suknom (baize)**, obeležen **belom kredom**, meren **tracom** i sečen **čeličnim makazama**, uz malo **mesinga**. Prevodimo to u moderan, miran i skup vizuelni jezik: **čista kredeno-bela osnova, oštra grafitna tipografija, precizne linije reza i jedna duboka zelena sukno polja** koja vodi primarne akcije.

- **Bez bordoa i crvenih CTA dugmadi.** Crvena (`--color-error`) ostaje samo za greške u formi.
- **Ne liči ni na wedding Pinterest šablon, ni na hladan „Swiss” minimalizam.** Toplinu nose pravi makro kadrovi šava, ruku, tkanine i papirnog šnitelja — ne pil-bedževi i tačkaste pozadine.
- **Jednako odlično nosi venčanicu, muško odelo, prepravku i kostim** — nije više samo „venčanica” templat.

### 3.2 Paleta (kontrast izmeren skriptom — WCAG 2.2 AA)

| Token (`@theme` i CSS var) | Hex | Uloga | Kontrast i pravilo |
|---|---|---|---|
| `--color-chalk` | `#F5F4EF` | Glavna pozadina stranice (čista kreda — bela haljina ne tone u bež pozadinu) | Osnova |
| `--color-porcelain` | `#FCFBF8` | Polja forme, površine | Graphite: **16.78:1** |
| `--color-stone` | `#E7E5DC` | Naizmenična traka, pozadina za tehničke skice | Graphite **13.76:1**, Muted **5.77:1** |
| `--color-graphite` | `#181B19` | Tekst, tamni pasus procesa, hover na primarnom | Na Chalk: **15.76:1** |
| `--color-muted` | `#535852` | Sekundarni tekst (bez alpha providnosti — puna boja) | Na Chalk: **6.61:1**, na Stone: **5.77:1** |
| `--color-baize` | `#1D3B2E` | **Primarno dugme**, aktivni tab/filter/link, zatvarajući pojas footera | Sa Chalk tekstom: **11.10:1**; kao tekst/link na Chalk: **11.10:1**, na Stone: **9.69:1** |
| `--color-baize-deep` | `#13291F` | Tamniji ton za hover/detaje | Na Chalk: **13.97:1** |
| `--color-brass` | `#C8A469` | Samo naslovi kolona i mali detalji **na tamnom polju** | Na Baize: **5.22:1**, na Graphite: **7.42:1**. Nikad tekst na svetlom! |
| `--color-line` | `#D5D2C7` | Dekorativne `1px` linije mreže i separatora | Samo dekoracija (1.37:1 — nikad jedini okvir kontrole) |
| `--color-line-control` | `#858880` | Ivica inputa, select-a i sekundarnog dugmeta | Na Chalk: **3.27:1**, na Porcelain: **3.48:1** (WCAG 1.4.11 za kontrole) |
| `--color-error` | `#B42318` | **Isključivo** validacione greške u formi | Na Chalk: **5.97:1**, na Porcelain: **6.35:1** |

**Pravila boje i oblika koja se ne krše:**
- **Nula legacy aliasa:** u `globals.css` više ne postoje `oxblood*`, `bone`, `cream`, `blush`, `thread*`, `coal`, `rosewood`, `sand`, `ink-soft` (ni kao mapiranja na nove boje).
- **Bez `opacity` razvodnjavanja teksta** (`text-graphite/60`, `text-chalk/65`): na svetlom koristi se puni `graphite` ili `muted`; na tamnom `chalk` ili `brass`.
- **Radius:** kontrole i dugmad `2px`, kartice/slike `0–2px`. **Slike se seku oštro** (bez `2.25rem` zaobljenih balona i bez belih okvira `p-3` oko svake slike), **bez crnih gradijenata preko fotografija** — naslov i opis stoje ispod slike. `rounded-full` ostaje samo na sitnim kružnim tasterima (npr. `×` zatvaranje).
- **Dugmad (visina `48px`, `padding-inline: 1.5rem`, `font-size: 0.925rem`, `font-weight: 600`):**
  - `.btn-primary`: pozadina `baize`, tekst `chalk`; hover `graphite`. Na tamnom polju (`on-dark`): pozadina `chalk`, tekst `graphite` (hover `porcelain`).
  - `.btn-outline`: pozadina transparentna, `1px solid var(--color-line-control)`, tekst `graphite`; hover `graphite` pozadina + `chalk` tekst (na tamnom obrnuto preko `chalk`). Bez `translateY(-1px)` skakanja.
  - `.btn-light` / `.btn-ghost-light` samo za tamna polja (`chalk` pozadina odnosno tanki `chalk` okvir).
  - `.text-link`: kratka `1px` linija ispod koja se pri hoveru iscrta s leva na desno (bez stalnog crvenog podvlačenja).
  - Sve `outline` fokus prstenje mora biti vidljivo (`outline: 2px solid baize`, offset `3px`; na tamnom `chalk`) — **nema `clip-path` na dugmadima/linkovima jer seče outline** (zato cut-wipe ide samo na pozadinu/sliku u posebnom sloju).
- **Fokus inputa:** `border-color: var(--color-baize)` i meki spoljni prsten u `color-mix(in srgb, var(--color-baize) 18%, transparent)` — uklanja se sadašnji crveni fokus halo.
- **Zaglavlja i labele bez pilula:**
  - Brišu se `.pill`, `.pill-dot`, `pill-dark` i `meta` nizovi pilula u `PageHero` (`SVE USLUGE`, `MERE UŽIVO`, `RUČNI RAD`... koji ponavljaju eyebrow).
  - Eyebrow je čist tekst: `Hanken` `600`, `12px` (`0.75rem`), uppercase, `letter-spacing: 0.1em`, boja `baize` na svetlom ili `brass` na tamnom, uz kratku punu liniju `w-4 h-px` pre teksta.
  - Minimalna veličina svakog teksta u UI je `12px` (uklanja se `text-[0.65rem]` = `10.4px` na karticama radova `app/page.tsx:386`).
- **Brend motivi (samo tri, suzdržano):**
  1. Puna linija reza `1px` i tanka isprekidana linija šava (`stroke-dasharray: 5 4`) u `baize` ili `chalk/30` — umesto bordo `stitch-rule` i `checker-stitch`.
  2. **Krojački usjek (notch):** mali trougaoni zarez `6×6px` u SVG-u kao marker aktivne tačke u procesu — umesto crvenih tačkica.
  3. **Tehnički crteži (flats)** na `stone` pozadini za usluge kojima fale dobre slike (§5.3) — umesto `paper-dots` pozadina.
- **Ukida se:** `paper-dots`, `tape-ticks`, `ruler-ticks*`, `body::after` zrnasti noise preko celog ekrana (mutio je i tekst i fotografije), `.tag-float` plutajući bedževi i `shadow-soft` na karticama (senka ostaje samo na stvarno lebdećem lightbox-u).
- **Tipografija (sve ima proveren `latin-ext` sa `đ` U+0111):**

| Uloga | Font i Next 16 konfiguracija | Skala i pravila |
|---|---|---|
| Display / naslovi | `Bricolage_Grotesque` (`--font-bricolage`): `subsets: ["latin", "latin-ext"]`, **`axes: ["opsz"]`** (obavezno u Next 16 jer default učitava samo `wght` — provereno u `node_modules/next/dist/docs/app/api-reference/components/font.md:162`), `display: "swap"` | H1: `clamp(2.75rem, 6.2vw, 6.25rem)`, `line-height: 0.96`, `letter-spacing: -0.035em`, `font-weight: 560`, `font-optical-sizing: auto`. H2: `clamp(2rem, 3.8vw, 3.75rem)`, `line-height: 1`, `letter-spacing: -0.025em`, `font-weight: 540`. H3: `1.4–1.75rem`, `font-weight: 540`. |
| Telo / UI / dugmad | `Hanken_Grotesk` (`--font-hanken`): `subsets: ["latin", "latin-ext"]` | Body `1rem` mobilni / `1.0625rem` desktop, `line-height: 1.6`, težina `400`. Navigacija `0.925rem` `500`. |
| Merne vrednosti | `Spline_Sans_Mono` (`--font-spline`): `subsets: ["latin", "latin-ext"]` | **Samo pravi brojevi i mere** (`6–10 nedelja`, `3–10 dana`, `šav 1 cm`). Nikad za `01, 02` indekse niti eyebrow labele. |

**Pravilo tipografske hijerarhije bez klisea:** zabranjena je formula „svaki naslov ima crvenu italic reč na kraju”. Akcenat u H1/H2 se pravi preko kontrasta težine (`560` vs `430`, bez kursiva) i veličine; boja `baize` sme da oboji jedan deo naslova najviše na jednom mestu po stranici. Kursiv ostaje samo u jednom citatu na `/o-nama`. Ne koristimo `font-light` (300).

---

## 4. Raspored po stranicama i komponentama

### 4.1 Zajednički okvir (header, footer, 404)

- **`SiteHeader`:**
  - Visina **konstantna** (`--header-h: 4.5rem` desktop = 72px, `4rem` mobilni = 64px) kako `scroll-mt` na sidrima uvek radi; header se ne skuplja po visini nego pri skrolu nadole (posle 120px) ide u `translateY(-100%)`, a pri skrolu nagore se odmah vraća (`240ms ease-out`).
  - Pozadina `chalk` sa donjom `1px` linijom `line` — bez prozirnog blur-a. Na dnu headera **stvarno renderovan** 2px `.header-progress` element u `baize` (`scaleX(var(--scroll-progress, 0))`).
  - Linkovi: **Usluge** (`/usluge`), **Radovi** (`/galerija` — URL ostaje isti, label u prirodnijem jeziku), **Proces** (`/proces`), **O ateljeu** (`/o-nama`). Desno primarno dugme `Zakaži termin` (`bg-baize`). Aktivna stavka: `graphite` tekst i `2px` linija u `baize` (bez crvene).
  - Mobilni meni: 4 linka + `FAQ` (jedna stavka, **bez** dupliranog „Kontakt” linka), primarno dugme `Zakaži termin`, telefon i adresa na dnu. Postojeći focus trap, `Escape` i povrat fokusa se zadržavaju, sami stilovi prelaze na novu paletu i `Bricolage` font.
- **`SiteFooter` (preuzima ulogu obrisanog `CtaBand`):**
  - Jedan element na **Baize `#1D3B2E`** polju pune širine (bez zaobljene kutije):
    - **Zatvarajući pasus** (ne prikazuje se na `/kontakt`): levo H2 `Vaš komad počinje razgovorom.` u `chalk` (jedan jedinstven naslov za ceo sajt — brišu se 6 varijacija koje govore isto), desno **„Piši na WhatsApp”** (primarno `btn-light` sa direktnim `whatsappHref()` linkom) i **„Pozovi 064 122 0286”** (link sa `1px` linijom). Ispod jedna činjenica: `Ugrinovci · Termini po dogovoru`. (Za render bez `usePathname` u server komponenti: zatvarajući pasus izdvojiti u malu `"use client"` komponentu `FooterClose` koja na `/kontakt` vraća `null`.)
    - **Informativni pojas** odmah ispod na istom Baize (ili `baize-deep`), odvojen `1px` linijom u `chalk/15`: logo u `chalk` + 1 rečenica; 3 kolone (`Usluge` — 4 usluge; `Sajt` — Radovi, Proces, O ateljeu, FAQ; `Kontakt` — telefon, email, `postalAddress`, `siteConfig.hours`); copyright traka. Naslovi kolona `brass`, linkovi `chalk` (hover `underline`, `min-h-11`). Bez duplih CTA dugmadi na sredini footera i bez `StitchIcon` slogana.
- **`WhatsAppFloat`:** `bg-baize` (umesto crvenog `bg-thread`), jednostavan kružni taster `48×48px` (bez sitne labela na desktopu), pojavljuje se posle 600px skrola, na `/kontakt` ostaje skriven.
- **`Logo` i `app/icon.svg`:** `LogoMark` koristi `var(--color-baize)` umesto `var(--thread)` (`components/logo.tsx:26,30`), bez tačkice koja simulira crveni konac; tekst logotipa u `Bricolage` (`Mia` `600` + `handmade` `400`). `app/icon.svg`: pozadina `baize` (`#1D3B2E`), monogram `M` u `chalk` (`#F5F4EF`) — bez bordoa.
- **`PageHero` (`components/shared.tsx`):** ukloniti `meta` prop i `paper-dots`; zadržati kao mali zajednički komponent sa `eyebrow` (bez pilule), `title` (bez `font-light` i bez automatskog italika) i `intro` (max 2–3 reda). Na internim stranicama zaglavlje je nisko (`pt-[calc(var(--header-h)+3rem)] pb-10`) da sadržaj/slika uđe u prvi viewport, umesto današnjih ~530px praznog teksta.
- **`FaqAccordion`:** pitanja u `Bricolage` (`1.3–1.5rem`, `font-weight: 500`, bez serif stila), `1px` `line` separatori, desno tanki `+`/`×` znak (36px, `1px` okvir `line-control`, `group-open:bg-baize group-open:text-chalk group-open:border-baize` — u Baize zelenoj umesto crvene). Otvaranje glatko preko WAAPI (§6).
- **`not-found.tsx` (404):** prevesti na `bg-graphite text-chalk` sa novim tokenima (`chalk`, `baize`, `brass` za malu labelu `GREŠKA`), ošte linije umesto krugova, zadržati dobar naslov „Ovaj komad nije na našem kroju.” i dva nova dugmeta (`Na početnu`, `Kontakt`).
- **`app/layout.tsx`:** `themeColor` postaje `#F5F4EF`; ispraviti `streetAddress` u JSON-LD; ukloniti `<SmoothScroll />`; fontove zameniti prema §3.2.

### 4.2 `/` — Početna (5 jakih scena + footer umesto 8 mešovitih blokova)

1. **Hero „Kreda i sukno”:**
   - **Bez** tačkaste pozadine, SVG luka sa tačkom, plutajuće mini-slike preko suknje i rotiranog bedža „Šiveno po vašoj meri”.
   - Desktop `lg:grid-cols-12` (6/6): levo eyebrow `ATELJE ZA ŠIVENJE I KROJENJE — UGRINOVCI`, H1 **`Odeća koja pristaje vama.`** (2 reda u `Bricolage`; drugi red u težini `430` — bez crvenog italika; zadržavamo postojeće obećanje proizvoda), kratki uvod od 2 rečenice iz postojećeg teksta, CTA par: **`Zakažite termin`** (`btn-primary` → `/kontakt`) i **`Pozovi 064 122 0286`** (`btn-outline` sa telefonom — direktna akcija umesto skoka 100px niže), ispod jedna mirna rečenica `Termini po dogovoru` (bez tri tačkice i „Bez obaveze” koja se ponavlja na svim stranicama).
   - Desno: `work-bride-window.jpg` u pravougaoniku `aspect-[4/5]`; uz levu ivicu ide animirana **kredena linija** (pokret 1, §6) sa malom `Spline Sans Mono` oznakom na Chalk traci: `šav 1 cm` (istinita standardna veličina šava, ne izmišljena mera klijenta).
   - **Mobilni 390×844 (obavezan kriterijum):** H1 `clamp(2.5rem, 11vw, 3.1rem)` u max 3 reda, uvod 2 reda, kompaktni razmaci (`mt-5`/`mt-6`), bez meta niza — **gornja ivica hero slike na `y ≤ 430px`** (da u prvom ekranu budu poruka, CTA i deo venčanice).
2. **Usluge — indeks sa živim prikazom** (`components/service-explorer.tsx`, zamena marquee + 2×2 kartica):
   - Zaglavlje: `USLUGE` + H2 `Četiri načina da komad postane vaš.` + desno link `Sve usluge ↗`. Nema marquee trake.
   - **Desktop (`5/7`):** levo 4 reda razdvojena `1px` linijama (naziv usluge u `Bricolage` `1.85rem`, okvirni rok u `Spline Sans Mono` npr. `6–10 nedelja`, 1 rečenica opisa i CTA link `Detalji usluge ↗` na `/usluge#slug` — bez obavijanja celog reda u jedan veliki `<a>`). Desno **jedan sticky panel slike (`aspect-[4/5]`, `top: calc(var(--header-h) + 1.5rem)`)** koji pri hover/focus/klik promeni sadržaja prikazuje **kroj-rez prelaz** (pokret 3, §6).
   - **Mobilni/touch:** redovi su čist akordeon (`aria-expanded`, `aria-controls`, prvi otvoren po defaultu) sa slikom/skicom, rokom i linkom unutar otvorenog reda — ništa se ne oslanja samo na hover.
3. **Izdvojeni radovi — `stone` pozadina, bez gradijenata i bez ponovljene slike:**
   - Mreža: 5 fotografija u dva editorial reda (`7/5` pa `4/4/4`), prirodne portretne kvadratne-osečene forme (`aspect-[4/5]` ili `aspect-[3/4]`), oštre ivice.
   - Ispod svake slike: kategorija (`12px` `muted`) i naslov (`Bricolage` `1.2rem`, `graphite`). Nema teksta preko fotografije i nema `scale(1.04)` „gumiranja” na hover — umesto toga blagi pomak `↗` linka ili `1px` okvir pri hoveru na linku.
   - Jedna kratka napomena u `12px` ispod mreže dok traju ilustrativne slike: `Fotografije su ilustrativne do objave autorskih radova ateljea.` (samo ovde i u galeriji — briše se iz footera i svuda drugde).
4. **Proces — „Konac koji se šije” na Graphite polju (bez fotografija, kao mirna tamna pauza):**
   - Pozadina `graphite`, a tekst u **punoj `chalk` boji bez alpha providnosti** (`--color-muted` je taman i ne koristi se na tamnom!): naslovi i opisi u `chalk` (opisi veličine `0.95rem` za razliku u hijerarhiji, ne posvetljivanjem), labele i markeri u `brass` (5.22–7.42:1 na tamnom).
   - Levo naslov i link `Ceo proces i rokovi` (`text-link` u `chalk`). Desno 5 koraka duž vertikalne isprekidane linije šava koja se iscrtava skrolom (pokret 4, §6), sa usjek markerima koji se pale kako linija prolazi. Bez `01–05` brojeva. Na mobilnom linija ide uz levu ivicu koraka (`pl-8`), uvek čitljivo.
   - **Zašto bez fotografija ovde:** na početnoj već imamo 8 različitih fotografija u hero-u, uslugama i radovima — miran, samo tipografski tamni pasus daje vizuelni odmor (pacing „gusti pa miran pasus”) i skraćuje stranicu za ~400px.
5. **FAQ (`faqTeaser`, 4 pitanja) + novi `SiteFooter`:**
   - Levo H2 i kratki link `Sva pitanja`, desno `FaqAccordion` u novom stilu. Bez „Zanat” 4 kartice sa ikonicama.

**Raspodela fotografija na početnoj (8 jedinstvenih slika, nijedna dva puta!):**

| Blok | Sadržaj |
|---|---|
| Hero | `work-bride-window.jpg` |
| Usluge indeks (4 reda) | Venčanice: `work-bride-back.jpg` · Prepravke: **SVG `PrepravkaSketch`** · Muška: `work-men-black.jpg` · Kostimi: **SVG `CostumeSketch`** (sve po `service.image`/`service.sketch` iz `lib/site.ts`) |
| Izdvojeni radovi (5 kartica) | `work-bride-floral.jpg` (naslov: `Venčanica dugih rukava`), `work-bride-bow.jpg`, `work-bride-hanger.jpg`, `work-suit-on-machine.jpg`, `work-bride-beads.jpg` — sve filtrirane iz čistog `galleryItems` niza po `id` |
| Proces i FAQ | Bez fotografija (tipografija, linija šava, pravi tekst) |

### 4.3 `/usluge` — detaljna ponuda bez kviza i rokova 4×

1. **Kompaktno zaglavlje + pregled u prvom viewportu:**
   - H1 zadržava postojeću ideju (`Sve što možete da zašijete na meru.` — setovano u `Bricolage` bez `font-light` i crvenog italika), uz 2-rečenični uvod i **jednu opštu napomenu** o rokovima („Okvirni rokovi zavise od modela, tkanine i broja proba; tačan rok potvrđujemo na konsultaciji.”).
   - **Brza traka od 4 skoka** (redizajn postojeće `app/usluge/page.tsx:39-57` — samo u novom stilu, sa rokom u `Spline Sans Mono` pored imena): korisnik već u prvom ekranu vidi sve 4 usluge i njihove rokove.
2. **Detalj po usluzi (`#slug`):**
   - Naizmeničan raspored tekst / medij (slika ili `ServiceSketch`), sve ošte forme (`rounded-none` ili `2px`, `aspect-[4/5]`).
   - `service.title` u `Bricolage`, odmah uz naslov **rok kao jasan podatak**: `Okvirni rok` labela + `Spline Sans Mono` `6–10 nedelja` (i **briše se** poseban blok „Okvirni rok” u `sm:grid-cols-2` koji ponavlja istu vrednost uz 4× istu napomenu). Preostali deo grida može biti `Šta uključuje` na punu širinu ili u dve kolone sa listom od 5 stavki (`Check` ikonica u `baize`, ne crvena).
   - Brišu se 4x ponovljena dugmad `Nisam siguran — vodič` i `href="#mini-vodic"`. U svakoj usluzi ostaje **primarno dugme** (`service.ctaLabel` → `/kontakt?usluga=${service.slug}`) i **jedan direktan WhatsApp link** sa gotovom porukom `whatsappHref("Zdravo! Zanima me: " + service.title + ". Želim da zakažem konsultaciju.")` (neutralno, bez rodnog oblika).
   - U `lib/site.ts` za `prepravke-i-sirenje` i `kostimi-i-uniforme` postaviti `sketch: "prepravke" | "kostimi"` umesto stock `image` putanje (tip `Service`: `image?: string`, `sketch?: "prepravke" | "kostimi"`).
3. **Na kraju stranice umesto `#mini-vodic` i `ServiceQuiz` — jedna mirna „nisam siguran” traka** (linija gore/dole, bez kartice i bez tabele rokova koja ponavlja gornje): naslov `Niste sigurni koja usluga je prava?`, 1 rečenica `Pošaljite nam šta imate ili fotografiju komada — odgovaramo lično i predlažemo rešenje.` + primarno dugme **„Piši na WhatsApp”** i tekst-link `ili popuni formu`. Ispod odmah novi `SiteFooter`.

### 4.4 `/proces` — pet koraka bez rupa, tabela rokova i checklista

1. Kompaktan `PageHero` (bez `meta` pilula).
2. **Tok izrade (`id="tok"`):** svih 5 koraka u rasporedu **sticky medij levo (5 kolona) + koraci desno (7 kolona)** kroz koje se šije linija (pokret 4). Time koraci 1 i 5 **više nemaju praznu desnu polovinu** (briše se uslov `lg:col-span-6 lg:col-start-4` na `app/proces/page.tsx:55`) i svaki od 5 koraka ima sliku.
   - **Ukloniti `step.short` ispis** ispod opisa (ponavlja prvu rečenicu opisa) i izbaciti `short` iz `ProcessStep` tipa ako ga više nijedna stranica ne koristi.
   - **Pet fotografija (po jednom na stranici, u sticky panelu koja menja sliku po aktivnom koraku):**
     1. Konsultacija → `atelier-tools.jpg` (traka, makaze, tkanina — početak razgovora i materijala)
     2. Mere i dizajn → `process-pattern.jpg` (krojna papirna šablon i makaze)
     3. Krojenje i šivenje → `process-sewing.jpg` (makro ručnog šivenja)
     4. Probe i korekcije → `process-fitting.jpg` u **užem kropu na lutku i ruke**: `aspect-[3/4] object-cover object-[40%_45%]` (proveren krop — prikazuje navlačenje muslina/kroja na lutku i metar oko vrata, bez „03” zida levo i bez druge osobe desno; prikazati posle zamene pravom fotografijom probe)
     5. Završna obrada i preuzimanje → `work-suit-on-machine.jpg` (završen sako na lutki)
3. **Jedinstvena tabela rokova (`id="rokovi"`, pozadina `stone`):** čista tabela od 4 reda (`Usluga` | `Okvirni rok` u `Spline Sans Mono` u `baize` | `Od čega zavisi` iz `note` polja) umesto 4 kartice i dodatne kutije `Imate čvrst datum događaja?` (`app/proces/page.tsx:164`). Tu frazu sačuvati kao jednu rečenicu ispod tabele: `Za čvrst datum događaja probe planiramo unazad od tog termina.`
4. **Priprema za prvi termin (`id="priprema"`, pozadina `graphite` ili `chalk` — odabrati `chalk` da se razlikuje od procesa i rokova):** **interaktivna checklista** od 6 stavki `processDeliverables` (pravi `<input type="checkbox">` + `<label>`, oštar kvadrat `20×20px` sa `accent-color: var(--color-baize)`, `min-h-11` na redu).
   - Čekirano stanje se čuva u `localStorage` pod ključem `mia-prep` (samo indeksi stavki — nula ličnih podataka).
   - Primarno dugme **„Pošalji spisak na WhatsApp”** (pozadina `baize`) sastavlja jednu prirodnu poruku bez rodnih oblika (koristeći `join(", ")` za listu čekiranih `processDeliverables` stavki):
     - kada je bar jedna stavka čekirana:
       `"Zdravo! Želim da zakažem termin. Već imam spremno: " + checkedItems.join(", ") + ". Ostalo želim da dogovorim sa vama."`
   - Ako ništa nije čekirano, dugme šalje običan upit za zakazivanje termina — nikad ne blokira korisnika praznom checklistom.
   - Sekundarno dugme **„Kopiraj spisak”** (za slanje u Viber porukom).
   - Pored checkliste **ne prikazivati opet `atelier-tools.jpg`** (već je u koraku 1 na istoj stranici!) — umesto slike staviti 3 činjenice u desnu kolonu: `Termini po dogovoru`, `Ugrinovci`, link na `/faq`.

### 4.5 `/galerija` („Radovi” u navigaciji) — čista rešetka i lupa za šav

1. Kompaktan uvod (`H1` + 1 rečenica) + filtri i prvi red fotografija **u prvom ekranu**.
2. **Čišćenje podataka i filtera (`lib/site.ts` + `GalleryGrid`):**
   - Ukloniti 3 stavke iz `galleryItems` čije slike brišemo (`prepravka-pantalona`, `merenje-za-prepravku`, `kostimi-radionica`). Ostaje **11 stavki**.
   - Objediniti `svecano` u `vencanice`: u `GalleryCategory` tipu i `galleryCategories` ukloniti `"svecano"`, postojećoj stavci `svecano-perle` promeniti `category` na `"vencanice"`, a labelu kategorije `vencanice` postaviti na **`"Venčanice i svečano"`**. Kategorije u `lib/site.ts` su tada: `vencanice` (7 stavki), `muska` (4 stavke), `prepravke` (0), `kostimi` (0).
   - Filteri se generišu dinamički: uvek **`Sve`** + samo kategorije koje imaju **bar 3 stavke** (`galleryItems.filter(i => i.category === c.id).length >= 3`). Rezultat danas: **tačno 3 filtera** — `Sve (11)`, `Venčanice i svečano (7)`, `Muška odeća (4)`. `Prepravke` i `Kostimi` se automatski vraćaju čim vlasnik doda po 3 autorske fotografije u te kategorije! Time se trajno rešava problem filtera koji sruši mrežu na 1 tile u praznom redu.
   - Dugmad filtera: minimalistički tab stil — `14px` `600`, `min-h-11`, aktivni tab ima `2px` donju liniju u `baize` i `graphite` tekst (ne puna crvena polja i kvadratni `border px-4`).
3. **Rešetka bez rupa i bez gradijenata:**
   - Zameniti `grid-flow-dense` + `row-span-2` (`components/gallery-grid.tsx:6-10` i 126) sa čistom CSS kolonskom mrežom (`columns-1 sm:columns-2 lg:columns-3 gap-5` i svaka kartica `break-inside-avoid mb-6`) koja poštuje prirodne razmere (`size: "portrait"` → `aspect-[3/4]`, `"landscape"` → `aspect-[4/3]`, `"square"` → `aspect-square`), oštre ivice.
   - Natpis **ispod** slike: naziv (`Bricolage` `1.25rem`) i tag kategorije (`12px` `muted`), bez teksta na slici i bez tamnog gradijenta. Hover ne zumira gumeno (`scale-[1.04]`), nego samo istakne `text-baize` na naslovu.
4. **Lightbox + 2× „Lupa za šav” (uz postojeću pristupačnost):**
   - Zadržati postojeći dobar kod u `components/gallery-grid.tsx` za `Escape`, `ArrowLeft`/`ArrowRight`, focus trap, povrat fokusa na otvorioca (`openerRef`) i zaključavanje skrola. Povećati minimalni cilj na `44px` (strelicama i zatvaranju).
   - Otvori/zatvori prelaz preko View Transitions (pokret 6, §6).
   - U traku lightbox-a dodati prekidač **„Detalj 2×”** (`aria-pressed`) — omogućava uvećanje slike 2× (na desktopu uz praćenje `transform-origin` pozicije miša, na touch uz prevlačenje zumirane slike preko `overflow: auto` kontejnera: kada je lupa uključena, slika je u kontejneru sa `overflow: auto` i prikazuje se u 2× prirodnih dimenzija pa je **skrolovanje/dovlačenje prstom radi nativno bez komplikovanih gesture handlera**! To je mnogo pouzdanije na telefonu od custom pan logike — odličan, jednostavan inženjerski izbor). Kad je lupa uključena, `Escape` najpre gasi lupu ili zatvara lightbox — definisati: `Escape` gasi lupu ako je aktivna, drugi `Escape` zatvara lightbox (zabeležiti u kodu i testu).
5. Jedna diskretna napomena `12px` ispod rešetke o ilustrativnim slikama (dok traju). Sekcija `BeforeAfter` i njeni linkovi u uvodu su obrisani (ažurirati i `intro` tekst koji trenutno obećava „uporedite stanje pre i posle prepravke” — novo `intro`: `Izbor fotografija koje pokazuju naš pristup kroju, tkanini i detalju. Otvorite fotografiju i zumirajte šav ili detalj.`).
   - Takođe na početnoj i `/o-nama` ne obećavati pre/posle nigde u metapodacima (`app/galerija/page.tsx` `description` metadata takođe srediti da ne pominje „poređenja pre i posle” dok pre/posle ne postoji!).

### 4.6 `/o-nama` — priča o čoveku i radionici, bez 3D lutke

1. **Brišu se:** 3D blok (`app/o-nama/page.tsx:118-140`) i `Atelier3DWrapper`; `principles` mreža kvadratnih kutija (`app/o-nama/page.tsx:159`) u starom obliku; sekcija sa `about-cutting.jpg` (`app/o-nama/page.tsx:177-200`) i `bg-blush` (koja je ista kao `linen`); potpis `Atelje Mia handmade / Ilustrativna fotografija` ispod stock fotografije.
2. **Nova struktura (3 bloka + footer):**
   - **Blok 1 — Priča i pristup (Chalk):** levo jedna oštra fotografija `process-pattern.jpg` (ruke pri radu na šnitelju, pošten `alt` bez tvrdnje da je naša osoba — dok je ilustrativna, potpis ispod je samo `Kroj i priprema šablona`, nikad „Atelje Mia handmade”). Desno H2 `Odeća nije samo veličina.` i postojećih 3 dobra pasusa priče (već su dobri u kodu — zadržati ih!). Ispod mali citat-blok na levoj `baize` liniji: `„Dobra odeća se ne primećuje prvo. Prvo se primeti kako se u njoj osećate.”` (postojeći tekst — vlasnik potvrđuje u Fazi 0).
   - **Blok 2 — Ko stoji iza komada (Stone pozadina, prostor za pravog čoveka):** mreža `5/7` — levo mesto za portret/radnu fotografiju osnivačice (dok vlasnik ne dostavi pravu fotografiju, prikazati makro `work-bride-beads.jpg` rada na perlicama sa neutralnim opisom, a u implementacionom kodu ostaviti jasno dokumentovan prop/polje za zamenu; **u prikazanom tekstu ne sme stajati izmišljeno ime niti „Ilustrativna fotografija” u uglu** — neutralan opis detalja je pošten). Desno: H2 `Zanat iza imena Mia handmade` (ili `Ko vodi atelje` — tek kada stigne potvrđeno ime postaje `Mia [Prezime — ime potvrditi]`); do dostave biografije prikazuju se **činjenice o načinu rada** (naziv ateljea, lokacija `postalAddress`, način zakazivanja po dogovoru, fokus na ručnu obradu i probe), bez izmišljanja godina iskustva, broja haljina ili diplome.
   - **Blok 3 — Jedini blok od 4 principa na celom sajtu (Chalk):** 4 kolone odvojene samo `1px` vertikalnim linijama na desktopu (bez kutija, pozadina i ikonica u krugovima) — spoj najboljeg iz `values` i `principles`:
     1. **Kroj po građi i držanju** — ne po tabeli veličina.
     2. **Tkanina se bira uživo** — pad i boja na pravoj svetlosti.
     3. **Probe bez žurbe** — korekcije dok sve ne legne.
     4. **Jasan rok i cena** — dogovor pre prvog šava.
     Na dnu odmah `SiteFooter` (bez dodatnog CTA bloka).

### 4.7 `/faq` — filter pitanja i jedan kontakt blok

1. Kompaktan `PageHero` bez `meta` pilula (briše se suvišno `meta={["Česta pitanja", "Jasni odgovori", "Bez obaveze"]}` koje samo ponavlja eyebrow).
2. Iznad liste dodati **klijentsko pretraživanje pitanja** (`input` `type="search"`, labela `Pretraži pitanja`, placeholder `npr. rok, tkanina, cena`): filtrira `faqs` po pitanju i odgovoru uz normalizaciju dijakritika (`čć→c`, `š→s`, `ž→z`, `đ`→`d`, `.toLowerCase()`), kako upit „cena” i „cena” daju isti rezultat. Pri 0 rezultata prikazati `To pitanje nije na listi — pitajte nas direktno.` + WhatsApp link.
3. `FaqAccordion` prelazi na kontrolisano stanje otvorenih stavki (`openItems: Set<string>` po tekstu pitanja, ili niz ključeva) uz prop `openFirst` (prvo pitanje otvoreno kada je pretraga prazna) i `openAll` prop. Kada je pretraga aktivna (`query.trim() !== ""`), komponenta otvara **sve filtrirane rezultate** (`openAll=true`) da posetilac odmah vidi odgovor bez dodatnog klika.
4. Desno postojeći sticky kontakt okvir ostaje, ali:
   - Pozadina `porcelain` sa `1px solid var(--color-line)`, `2px` radius, bez `bg-cream` i `bg-bone` nasleđa; `top: calc(var(--header-h) + 1.5rem)`.
   - Prvo dugme je **direktan WhatsApp** (`whatsappHref()` — `btn-primary`), drugo telefon (`btn-outline` sa brojem), treće email (kao `text-link` sa `break-all` da se dugačak mejl ne izlomi ružno, nego kao link ispod dugmadi — danas je email `.btn-outline break-all` `dmilinkovic9@gmail.com` što se lomi na dva reda u dugmetu!).
   - **`<CtaBand />` na dnu `/faq` se briše** — ostaje samo taj sticky kontakt okvir i novi footer bez gornjeg dupliranog CTA para? Napomena: na `/faq` novi `SiteFooter` prikazuje zatvarajući pasus („Vaš komad počinje razgovorom”), pa postoje **dva kontakt mesta** (sticky okvir u sadržaju i zatvarajući pasus na dnu stranice, razdvojeni razmakom), što je prirodno; uklonjen je treći (`CtaBand`) i preklapanje istog par dugmadi na 100px razmaka. To važi i za ostale stranice.
5. `faqJsonLd` (`FAQPage`) ostaje nepromenjen.

### 4.8 `/kontakt` — forma u prvom ekranu (najvažniji konverzioni fix)

1. **Briše se cela sadašnja hero sekcija** (`app/kontakt/page.tsx:55-117`, sa ogromnim naslovom, dugmadima i slikom makaza `atelier-tools.jpg` ispred forme). Takođe se brišu:
   - FAQ sekcija na dnu stranice (`app/kontakt/page.tsx:292-322` — ista 4 pitanja već su na početnoj i `/faq`),
   - ponovljeni blok „Šta da donesete na prvi termin” (`prepareItems` i kartica na `app/kontakt/page.tsx:188-204` — link na `/proces#priprema` premešta se kao jedan kratak link iznad ili ispod forme),
   - dve ponovljene kartice „Adresa” i „Termini” odmah uz mapu (`app/kontakt/page.tsx:244-260` — adresa i termini su već u kontakt koloni levo).
2. **Jedan glavni blok zakazivanja (`id="zakazivanje"`, odmah ispod headera, pozadina `chalk`):**
   - **Desktop `lg:grid-cols-12` (5/7):**
     - Levo (`lg:col-span-5`): eyebrow `KONTAKT`, H1 `Zakažite termin.` (`Bricolage`, 2 reda ili 1 veliki), 1–2 rečenice objašnjenja (forma sastavlja poruku i otvara WhatsApp; termin potvrđujemo lično porukom ili telefonom). Ispod **direktni kanali kao čista linijska lista** (bez kutija `rounded-2xl` i ikonica u crvenim krugovima — `min-h-16`, `1px` linije između redova):
       1. **WhatsApp** — `siteConfig.phoneDisplay` + napomena `Najbrži put do odgovora` → link na `whatsappHref()` (direktno i pre forme!).
       2. **Telefon** — `siteConfig.phoneDisplay` → `siteConfig.phoneHref` (napomena samo `siteConfig.hours`, bez „Radnim danima”).
       3. **Email** — `siteConfig.email` → `siteConfig.emailHref` (link u tekstu sa `break-all`, ne kvadratno dugme koje se lomi).
       4. **Lokacija** — `siteConfig.postalAddress` + mali link `Navigacija ↗` na `siteConfig.googleMapsUrl` (otvara novi tab).
       - *(Samo ako vlasnik potvrdi Viber u Fazi 0: dodati `viberHref` u `siteConfig` i Viber red u ovu listu.)*
     - Desno (`lg:col-span-7`): **`BookingForm` odmah vidljiv.** `Suspense` oko `useSearchParams` ostaje zbog Next build pravila, ali fallback je skeleton iste visine (`min-h-[30rem] card-surface` bez naslova koji skače pri učitavanju).
   - **Mobilni (390px):** redosled elemenata (`flex flex-col` ili `order-*`):
     1. Kompaktno zaglavlje (H1 + 1 rečenica) — visoko najviše ~200px ispod headera.
     2. Jedno primarno dugme **`Piši odmah na WhatsApp`** (ako korisnik ne želi formu).
     3. **`BookingForm`** — tako da na 390×844 ekranu barem naslov forme i polje `Ime` budu vidljivi **u prvom ekranu (početak forme `y < 560px`)**.
     4. Tek **ispod** forme redovi ostalih kanala (telefon, email, adresa, navigacija).
3. **`BookingForm` (`components/booking-form.tsx`) — funkcionalne i vizuelne ispravke:**
   - **Popraviti Enter i submit:** danas forma ima `onSubmit={(e) => e.preventDefault()}` (`components/booking-form.tsx:93`) i nijedan `type="submit"` element (primarno je `<a>` tag), pa Enter u polju ne radi ništa. Rešenje: primarno dugme je `<button type="submit" className="btn btn-primary ...">Pošalji na WhatsApp</button>`; `onSubmit` radi `event.preventDefault()`, poziva `validate()` i ako je validno otvara `window.open(waHref, "_blank", "noopener,noreferrer")`. Ako browser blokira popup (`window.open` vrati `null`), postaviti stanje `showDirectLink = true` koje ispod dugmeta prikazuje stalno vidljiv link `Otvori WhatsApp poruku` (isti `waHref`). Pri svakoj promeni bilo kog polja `showDirectLink` se resetuje na `false` da link uvek odgovara najnovijoj poruci.
   - **Od 5 na 4 polja (kraća forma, manje trenja):**
     - `Ime *` (ostaje kakvo jeste).
     - `Usluga *` — zadržati **native `<select>`** (najbolji za mobilni, tastaturu i čitače ekrana; ne graditi custom dropdown). Promeniti hex strelice u data-URI sa `%23191512` na `%23181B19` (`components/booking-form.tsx:203`). Podrška za `?usluga=` iz URL-a ostaje, uz `useEffect` koji ažurira `service` (i `poruka` u `message` samo pri inicijalnom dolasku ili promeni parametra) kada se `searchParams` promeni dok je korisnik već na `/kontakt`.
     - **`Tip odeće` (`garment`) se uklanja** — polje ponavlja izabranu uslugu (`Venčanice i svečane haljine` + `npr. venčanica`), a detalje pokriva `Poruka`.
     - **`Datum događaja ili rok` promeniti sa `type="date"` na `type="text"`** (`components/booking-form.tsx:251`). Danas `type="date"` ne dozvoljava „kraj maja” iako tekst na drugom mestu kaže da može okvirno! Novi placeholder: `npr. 20. jun ili kraj juna`. Poruka i dalje ide kao tekst u WhatsApp, pa oba zapisa funkcionišu.
     - `Poruka` (opciono `textarea`) — ostaje sa jasnim placeholderom `Ukratko opišite komad, šta treba da se menja ili šta želite da sašijete.` (ukloniti uputstvo „napišite okvirno” iz poruke jer sada samo polje roka to podržava — odnosno oboje može, poruka ostaje za ideju).
   - **Pregled poruke zadržati** (gradi poverenje i pokazuje šta se šalje) ali restylizovati: pozadina `stone` (`#E7E5DC`), leva linija `2px` u `baize`, `2px` radius, naslov `Pregled WhatsApp poruke` (bez `rounded-2xl rounded-tl-md` oblačića). Dugme `Kopiraj poruku` ostaje kao sekundarno (služi i za Viber!).
   - Greške koriste isključivo nove tokene od `--color-error` (bez hardkodiranih `#b3261e` i `#8f1d16` na linijama 121–130, 186, 223): tekst `text-error`, pozadina `color-mix(in srgb, var(--color-error) 7%, transparent)`, ivica `color-mix(in srgb, var(--color-error) 28%, transparent)`. Zadržati `role="alert"`, `aria-invalid`, `aria-describedby` i fokus na `summaryRef`.
   - Okvir forme: `card-surface` (`porcelain` pozadina, `1px` `line` ivica, `2px` radius, **bez** `shadow-soft` senke jer forma ne lebdi — stoji u toku stranice). Ukloniti pil oznaku u zaglavlju forme — dovoljan je `Bricolage` naslov `Pošaljite upit za nekoliko trenutaka` (bez italik crvenog `nekoliko trenutaka`).
4. **Mapa ispod (`ContactMap`):** okvir `1px` `line` i `2px` radius, bez `shadow-soft` i bez `rounded-[2.25rem]`; naslov bloka jednostavno `Lokacija i dolazak` sa `siteConfig.postalAddress` (jednom — bez duplikata pored mape), dugme `Otvori u Google mapama` (`.btn-outline`) i mapa preko `ContactMap` komponente. U `ContactMap` iframe stil promeniti u `filter: "grayscale(1) contrast(1.05)"` (sivkasta mapa ne svađa se sa Baize zelenom paletom), a fallback poruku unutar mape srediti bez `pill` i `font-display italic` starog stila.

---

## 5. Fotografije — konkretna odluka za svaki fajl + tehničke skice

### 5.1 Brišemo 12 fajlova sa diska (svi neupotrebljivi, loši ili nekonzistentni)

| Grupa | Fajlovi | Zašto |
|---|---|---|
| **A. Glavni kandidati za „ne sviđaju mi se slike” (5)** | `work-alter-pants.jpg` | Kiselkasto **neon-zelena traka** preko sivih šortsica na podu — DIY amaterska snimka koja juri i jede paletu, a danas zauzima najširi tile na početnoj. |
| | `service-alterations.jpg` | Čučeći muškarac meri ženu sa **roze-narandžastom uzorčastom torbom** na sebi, u gužvi tuđih ruku — ulična/pijačna snimka, a glavna je slika usluge „Prepravke”. |
| | `service-costumes.jpg` | **Magacinska/industrijska hala sa plavim policama** — izgleda kao veleprodajna fabrika odeće, a ne kostimi za scenu, film i nastupe. |
| | `service-bridal.jpg` | Lutka u venčanici **iza mutnog izloga sa crnim prečkama** koje seku haljinu — mutno, nizak kontrast. |
| | `service-menswear.jpg` | Muškarac u odelu **noću na otvorenom**, zamućeno i generički; u 4:5 kadru taman i neprirodan portret. |
| **B. Zastareli ili samo u mrtvom kodu (7)** | `about-cutting.jpg` | Žena u crveno-belom točkastom topu; netačan `alt` o kostimu, isečeno lice, poster 3D-a koji brišemo. |
| | `about-studio.jpg` | Žena u roze džemperu u neuređenoj radionici — stilski potpuno drugi svet od editorial venčanica, a potpisana je kao „Atelje Mia handmade”. Briše se iz prikaza i sa diska. |
| | `hero-bridal.jpg` | **Ista žena u istom točkastom topu** pored lutke — 0 referenci u kodu. |
| | `fabric-cloth.jpg` | Krivo snimljen siv pleteni materijal — 0 referenci u kodu. |
| | `fabric-lace.jpg`, `fabric-linen.jpg` | Povezani samo za mrtav `materials` / `FabricSwatches` koji brišemo; imamo mnogo bolje makro slike čipke u `work-bride-lace` i `work-bride-beads`. |
| | `sewing-machine.jpg` | Stara mašina u mraku — 0 referenci (imamo bolju `work-suit-on-machine.jpg`). |

Dodatno obrisati 5 neiskorišćenih Create Next App SVG-ova iz `public/`: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (provereno: 0 referenci u kodu).

### 5.2 Zadržavamo 15 fotografija (uz jasno dodeljena mesta i čišćenje `lib/site.ts`)

| Fajl | Gde ga koristimo u novom planu | Pravila / napomena |
|---|---|---|
| `work-bride-window.jpg` | **Početna hero** + galerija + nova OG kartica | Na početnoj **samo u herou** (ukloniti iz `featuredWorks` filtra na `app/page.tsx` — danas se ponavlja dva puta na istoj stranici!). Najbolji editorial kadar. |
| `work-bride-back.jpg` | `services[0].image` (venčanice — i početni indeks i `/usluge`) + galerija | Zamena za mutnu `service-bridal`. Ažurirati `imageAlt`: `Detalj leđa venčanice sa čipkom i perlicama`. |
| `work-men-black.jpg` | `services[2].image` (muška odeća — i početni indeks i `/usluge`) + galerija | Zamena za `service-menswear`. Ažurirati `imageAlt`: `Sakoi i odela od tvida na krojačkim lutkama`. Topao zanatski ton. |
| `work-suit-on-machine.jpg` | Početna izdvojeni radovi + `/proces` korak 5 + galerija | Odlično priča priču o radionici (sako + mašina). Na svakoj stranici samo 1×. |
| `work-bride-floral.jpg` | Početna izdvojeni radovi + galerija | Naslov ostaje `Venčanica dugih rukava`; ukloniti „floral/cvetnim” nazive u preostalim referencama (brišu se uz `beforeAfterPairs`). |
| `work-bride-bow.jpg` | Početna izdvojeni radovi + galerija | Makro mašne — odličan za lupu 2×. |
| `work-bride-hanger.jpg` | Početna izdvojeni radovi + galerija | Miran kadar za ritam mreže. |
| `work-bride-beads.jpg` | Početna izdvojeni radovi + `/o-nama` (blok 2, dok ne stigne portret) + galerija | Prebaciti u kategoriju `vencanice` (sad je jedina u `svecano`). Makro perli idealan za lupu. |
| `work-bride-lace.jpg` | Galerija | Makro čipke — u kategoriji `vencanice`. |
| `work-men-blue.jpg` | Samo galerija (`muska`) | Snažna plava boja i zlatni sat — zadržati manjeg formata u mreži, ne kao glavnu karticu usluge. |
| `work-men-detail.jpg` | Samo galerija (`muska`) | Detalj zakopčavanja sakoa — drugi mali detalj u `muska` kategoriji (čime `muska` ima tačno 4 stavke ≥ 3 za filter). |
| `atelier-tools.jpg` | `/proces` korak 1 (Konsultacija) | Ukloniti sa `/kontakt` hero-a i iz duplikata — na `/proces` prikazuje se 1×. |
| `process-pattern.jpg` | `/proces` korak 2 + `/o-nama` blok 1 | Na svakoj stranici po 1×. |
| `process-sewing.jpg` | `/proces` korak 3 | Makro šiva — na `/proces` 1× (na početnoj više nije potrebno kao mali preklop u herou). |
| `process-fitting.jpg` | Samo `/proces` korak 4 | Samo u **užem kropu** `object-[40%_45%]` na lutku i metar oko vrata (`aspect-[3/4]`); prvi u redu za zamenu pravom fotografijom probe. |

**Obavezno usklađivanje nizova u `lib/site.ts` i `featuredWorks` na početnoj:**
- `galleryItems`: ostaje **11 stavki** (7 u `vencanice` posle prebacivanja `svecano-perle`, 4 u `muska`); `GalleryCategory` više ne sadrži `"svecano"`.
- Home `featuredWorks` filtrira **novih 5 ID-jeva** iz `galleryItems`: `"vencanica-cvetna"`, `"vencanica-masna"`, `"vencanica-vesalica"`, `"sako-u-izradi"`, `"svecano-perle"` — ni jedan nije `vencanica-prozor` (hero!) niti slika iz indeksa usluga (`vencanica-cipka`/`work-bride-back` i `muska-kolekcija`/`work-men-black` nisu među ovih 5).
- Globalni invariant: **nijedan `src` fotografije se ne prikazuje u dva različita bloka na istoj stranici** (u uslugama je u sticky panelu vidljiva 1 od 4, i nijedna nije u Izdvojenim radovima ispod).

### 5.3 Tehničke skice umesto lošeg stocka (`components/service-sketch.tsx`)

Za Prepravke i Kostime (i kasnije kao stil uz „Pre/posle” bez laži) crtamo **tri čiste, autorske SVG tehničke ilustracije (krojački flats)** na `stone` (`#E7E5DC`) pozadini:

1. **`PrepravkaSketch` (za prepravke):** prednji tehnički crtež pantalone ili suknje/sakoa sa linijom struka, linijom dužine nogavice i strelicama korekcije u `baize` — posetilac **odmah vidi šta se meri i menja** kod sužavanja, širenja i skraćivanja. Uz crtež male tekstualne oznake u `Spline Sans Mono` (`struk`, `dužina`, `bok` — reči mera, bez izmišljenih cm brojeva!).
2. **`CostumeSketch` (za kostime i uniforme):** prednji tehnički crtež jakne sa reverima (krojački flat sa konstrukcijskim linijama i ovratnikom) uz levo mali šraf/suzbirak uzorka tkanja (CSS/SVG tkanje u dve nijanse `baize` i `stone`) — direktno vizuelizuje obećanje iz `lib/site.ts` *„Radimo po skici, fotografiji ili postojećem komadu”*.
3. Stil oba SVG-a: `stroke="var(--color-graphite)"` `stroke-width="1.25"` `fill="none"` za spoljne konture; `stroke="var(--color-baize)"` `stroke-dasharray="5 4"` za šavove i korekcije; mali trougaoni usjeci (`6px`) na bokovima kao znak šablona. Fajl je čista React komponenta `<svg role="img" aria-label={...}>` (~6–8 KB ukupno, nula biblioteka). Nema `clip-path` na okvirima koji prime fokus.

### 5.4 Za kasnije: kako da autorske fotografije vlasnice odmah budu skladne

1. **Svetlo sa prozora sa strane, bez žutog plafonskog svetla** (bela čipka ostaje bela, ne žuta).
2. **Jedna čista pozadina** (zid ili tamnozelena/siva suknena ploha stola) — bez polica, kablova i šarenih torbi u pozadini.
3. **Dve vrste kadra po radu:** portret `4:5` celog komada na osobi ili lutki + **makro `1:1`/`4:3` šava, čipke ili šlice** (za našu lupu 2×!).
4. **Pravi „Pre i posle” se sme vratiti tek** kao isti komad na istoj osobi/lutci, iz **istog ugla, iste visine (stativ) i istog svetla** — tada se ova komponenta gradi od nule kao studija slučaja, sa pravim opisom šta je promenjeno (npr. „sužen struk za 4 cm” — samo ako je istina).
5. Jedan isti minimalni ton obrade za svih 10–12 objavljenih fotografija, bez mešanja crno-belih i šarenih filtera.

---

## 6. Šest potpisa kretanja i UX interakcija (spec za kod)

### 6.1 Osnova kretanja (posle čišćenja)

- **Deinstalirati `lenis`** i obrisati `components/smooth-scroll.tsx` i `components/reveal-observer.tsx` (kao i sve `data-reveal` i `data-reveal-group` atribute u JSX-u). Zadržati CSS `html { scroll-behavior: smooth }` (koji se već gasi u `@media (prefers-reduced-motion: reduce)`).
- **Zadržati samo `gsap`** (uz `ScrollTrigger`) — koristi se za proces liniju (pokret 4), ne za fade-up svih kartica. Hero kreda linija i FAQ koriste CSS i WAAPI (lakše i ne čekaju GSAP).
- **Zlatno pravilo vidljivosti:** sadržaj je u osnovnom HTML/CSS-u **uvek vidljiv** — nikad ne postavljamo `opacity: 0` na tekst/karticu preko klase u JS-u pre nego što se animacija pokrene. Animacije ulaza koriste CSS `@keyframes` sa `from` stanjem, ili interakciju na korisnikovu akciju.
- **`prefers-reduced-motion: reduce`:** gasi canvas trag, wipe prelaze, scrub linije, View Transitions, auto-hide tranziciju i WAAPI visine — stranica ostaje kompletno upotrebljiva i statički smislena.

### 6.2 Specifikacija pokreta

| # | Pokret i gde | Tehnički spec | UX korist | Fallback (reduced-motion / touch / bez JS-a) |
|---|---|---|---|---|
| **1** | **Kredena linija u herou** (`/` hero) | SVG putanja kroja pored/uz levu ivicu fotografije: `pathLength="1"`, `stroke-dasharray="1"`, `@keyframes chalk-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }`, trajanje `1.2s`, `cubic-bezier(0.22, 1, 0.36, 1)`, bez `animation-fill-mode: backwards` skrivanja pri stranicama gde nije u prvom ekranu (na hero-u je odmah u viewportu pa `both` ne skriva ništa važno — linija je dekoracija). Linija u `baize` na svetlom delu i `chalk` na slici (dva odvojena segmenta ili linija izvan slike na `chalk` podlozi radi čistog kontrasta — **jednostavnije: linija ide po `chalk` pozadini uz levu ivicu okvira slike, u `baize` boji**). | U prvom ekranu odmah pokazuje jezik merenja i krojenja, bez teškog JS-a. | Uz reduced-motion linija je odmah statički nacrtana; dekorativna je (`aria-hidden="true"`), pa bez JS-a ništa ne nedostaje. |
| **2** | **Kreda za mišem** (`components/chalk-trail.tsx` — hero na `/`) | Client-only `<canvas aria-hidden="true">` pozicioniran apsolutno u hero sekciji **iza sadržaja** (`z-0`, a sadržajni wrapper `relative z-10`; canvas ima `pointer-events-none`). Prati samo `pointermove` u okviru hero sekcije, čuva ring-buffer poslednjih 24 tačke i crta tanku liniju u `rgba(29,59,46,0.18)` (`lineWidth: 1.5`, `lineCap: "round"`) koja se postepeno briše kako tačke stare — dovoljno bleda da kontrast `graphite` teksta (`15.76:1`) praktično ostaje nepromenjen. `requestAnimationFrame` petlja se **pokreće na `pointermove` i zaustavlja 500ms posle poslednjeg pomaka kursora** (nula stalnog CPU trošenja). Mount-uje se samo ako `matchMedia("(hover: hover) and (pointer: fine)").matches` i ne `prefers-reduced-motion`; pri `document.hidden` pauzira. | Trenutni fizički osećaj povlačenja krede po suknu — mali zanatski trenutak koji se pamti. | Na mobilnom, touch uređajima i uz reduced-motion komponenta uopšte ne renderuje `<canvas>`. |
| **3** | **Kroj-rez prelaz slika** (`ServiceExplorer` na `/` — pri promeni aktivne usluge) | Dva sloja slike u sticky okviru: donji zadržava prethodnu sliku, gornji prikazuje novu i animira `clip-path: polygon(...)` iz paralelograma širine `0%` (`polygon(0 0, 0 0, -12% 100%, -12% 100%)`) u punu površinu (`polygon(0 0, 115% 0, 100% 100%, 0 100%)`) — kosa ivica reza od ~7° nagiba, trajanje `480ms`, `cubic-bezier(0.65, 0, 0.35, 1)`. Po `onTransitionEnd` (ili `setTimeout` 520ms kao sigurnosna mreža) uklanja se donji stari sloj iz stanja pa u DOM-u ostaje samo 1 slika. **Ne koristimo `clip-path` na samom kontejneru ako u njemu ima fokusabilnih linkova — ovde je samo čista `<Image>` pozadina, a linkovi su izvan nje, pa je bezbedno.** | Prelaz vizuelno opisuje **sečenje tkanine** — vezuje interakciju za zanat umesto generičkog fade-a, a zadržana prethodna slika ispod sprečava prazni blink. | Uz reduced-motion menja se trenutno bez `clip-path` animacije. Na touch u mobilnom akordeonu nema wipe-a nego se slika otvori prirodno u redu. |
| **4** | **Ušivanje šava u procesu** (`/` proces pasus i `/proces` koraci) | Vertikalni SVG (`preserveAspectRatio="none"` ili apsolutno pozicionirana linija duž kolone koraka, `viewBox` sinhronizovan sa visinom liste): GSAP `ScrollTrigger` sa **`scrub: 0.5`, `start: "top 72%"`, `end: "bottom 62%"`** (bez `once: true` — linija ide napred i nazad sa skrolom!) animira `stroke-dashoffset` isprekidane putanje od `dužine` do `0`. Marker-usjci se aktiviraju preko istog progresa (`self.progress` upoređen sa pozicijom čvora). Na `/proces` gde ima sticky slika, aktivni korak određuje IntersectionObserver (`rootMargin: "-35% 0px -45% 0px"`) i crossfade-uje slike (`opacity` `260ms`, sve slike su u DOM-u složene apsolutno, aktivna ima `opacity-100`, ostale `opacity-0` — bez menjanja layouta!). Sve GSAP animacije u `gsap.context()` uz `ctx.revert()` u cleanup-u `useEffect`-a. | Skrol dosledno prikazuje **napredak komada kroz faze** — animacija objašnjava proces. Sticky slika daje svakom koraku vizuelni dokaz bez duge vertikalne reke slika. | Reduced-motion: linija statično iscrtana u punoj dužini, bez sticky crossfade-a — svaki korak dobija svoju sliku odmah ispod sebe u običnom toku (najjednostavnije i najčitljivije!). Bez JS-a svi naslovi i opisi su odmah vidljivi. |
| **5** | **Mekani FAQ akordeon (WAAPI)** (`FaqAccordion` svuda) | Kontrolisana klijentska komponenta: `<details open={isOpen}>` i `openItems: Set<string>` u React state-u; klik na `summary` radi `event.preventDefault()` i poziva `toggle(item.question)`. Unutrašnji panel (`.faq-panel`, `overflow: hidden` samo tokom animacije) animira se preko Web Animations API-ja: pri otvaranju `height: 0px → panel.scrollHeight px` (uz `opacity: 0 → 1`), pri zatvaranju obrnuto i brisanje iz `openItems` u `onfinish`. Trajanje `240ms`, easing `cubic-bezier(0.2, 0, 0, 1)`. Pre svake nove animacije na istom panelu poziva se `runningAnim?.cancel()` da brzi klikovi ne zaglave visinu; na kraju uvek postaviti `style.height = ""`. Puni tekst odgovora ostaje u DOM-u. Prop-ovi `openFirst` i `openAll` rade prema §4.7. `+` rotira za `45deg` u `×` (`200ms`), aktivni okvir `baize`. | Nema trzaja visine pri čitanju na telefonu, a brzi klikovi ne lome visinu panela. | Uz reduced-motion ili bez WAAPI podrške menja se samo `openItems` bez `.animate()`. U SSR HTML-u prvo pitanje (`openFirst`) ili sva pri aktivnom SSR stanju imaju `open` atribut — bez JS-a `<details>` i dalje radi nativno (kod nativnog ponašanja kada JS nije učitan: bez `onClick` `preventDefault()` browser sam prebacuje `open`, a pošto `open` kontroliše React samo posle hidratacije, pre hidratacije je native). |
| **6** | **View Transitions + lupa u galeriji + auto-hide header** | **View Transitions (samo u `GalleryGrid`):** wrapper funkcija `withViewTransition(update: () => void)`: ako `"startViewTransition" in document` i nije reduced-motion → `document.startViewTransition(() => { flushSync(update) })` (`flushSync` iz `react-dom` — obavezno da React sinhrono upiše novi DOM pre nego što browser uzme „after” sliku!), inače `update()`. Koristi se pri otvaranju/zatvaranju lightbox-a i pri promeni filtera. Za morph slike: tokom prelaza postaviti `viewTransitionName: "gallery-hero"` na **tačno jedan** vidljiv element (na kliknutoj kartici pre otvaranja, odnosno na velikoj slici u lightbox-u tokom prelaza zatvaranja — u stanju pratiti `transitionPhotoId` koji se postavi pre `startViewTransition` i očisti posle `transition.finished`). Na taj način nikad dva elementa u DOM-u nemaju isti `view-transition-name` u istom trenutku (inače browser tiho preskače prelaz!). **Lupa 2×:** u lightbox-u dugme `Detalj 2×` (`aria-pressed`) prekida prikaz sa `object-contain` slike na kontejner sa `overflow-auto` u kojem je `<img>` prikazan na `200%` širine kontejnera (`w-[200%] max-w-none`); korisnik na desktopu prevlači/skroluje a na telefonu **prirodno prevlači prstom** (`touch-action: pan-x pan-y` unutar lightbox-a kada je lupa aktivna, inače `pan-y`). `Escape` gasi prvo lupu, pa lightbox. **Header:** `translateY(-100%)` posle 120px skrola nadole, povrat na skrol nagore (`240ms ease-out`), uz 2px `.header-progress` bar na dnu headera koji čita `--scroll-progress` (ažuriran passive scroll listenerom koordinisanim preko `requestAnimationFrame`). | Lupa dokazuje kvalitet šava na ekranu (ono što prodaje zanat!), View Transitions čine galeriju fluidnom, auto-hide oslobađa 64–72px visine na telefonu. | Bez podrške za `startViewTransition` (stariji browseri) callback radi normalno — samo bez prelaza. Uz reduced-motion prelazi su isključeni, a lupa ostaje dostupna (jer je lupa funkcionalna alatka, ne dekoracija — samo bez tranzicija!). Header u reduced-motion se ne skriva (`transform` uvek `0`). |

**Provera Next 16 za `useSearchParams` / build:** pošto `BookingForm` koristi `useSearchParams`, zadržati ga u klijentskom bloku sa `<Suspense>` omotačem na stranici `app/kontakt/page.tsx` (kao danas), kako `npm run build` ne bi prijavio CSR bailout grešku pri prerenderu.

---

## 7. Plan implementacije u 5 faza (Outcome-Oriented Execution)

Princip **outcome-oriented izvođenja**: gradimo direktno ciljno stanje i **ne pravimo privremene kompatibilnosne slojeve** (lažne tokene, zadržane mrtve komponente „za svaki slučaj”, dvostruke dizajn sisteme u CSS-u). Privremena greška u međufazi je **svesno deklarisana, ograničena i dozvoljena** — a završetak svake faze ima strogu proveru.

### Faza 0 — Sadržajna istina i dokumentacija (pre diranja UI koda)

1. **Odobriti pravac „Kreda i sukno” iz ovog dokumenta.**
   - Tvoje izričito odobrenje ovog pravca predstavlja **pin vizuelnog pravca** — pri implementaciji se ne mora raditi roll novih svetova.
   - *(Opciono, samo ako pre koda želiš da vidiš još alternative vizuelno: tada se pre pisanja UI koda pokreće Impeccable decision page preko `concept-seed --scope direction --mode persuade` i `serve-question --start` — nikad tekstom u chatu kao zamena za decision page kad se radi roll.)*
2. **Ažurirati `PRODUCT.md` odmah (inače agenti vraćaju bordo):**
   - U `## Brand Commitments` zameniti stari pasus o Fraunces/DM Sans/Parchment/Burgundy i rečenicu o brojevima novim tekstom:
     > Naziv proizvoda i ateljea je Mia handmade. Vizuelni pravac je „Kreda i sukno” (plan: `docs/design-plan.md`): kredeno-bela i grafitna osnova, duboka zelena sukno (`baize`) boja za primarne akcije i zatvaranje stranice, Bricolage Grotesque naslovi, Hanken Grotesk telo, Spline Sans Mono samo za prave rokove i mere. Bordo/burgundy i velike crvene CTA površine nisu deo brenda.
   - U `Capabilities and Constraints` ažurirati adresu (`Krnjesevacka 27, Ugrinovci` već prikazana u kodu — označiti kao potvrđenu ili na proveri kod vlasnika, ne „u pripremi”).
3. **Oznaciti `docs/design-proposal.md` na vrhu kao `ZASTARELO — zamenjuje ga docs/design-plan.md`** (i u Fazi 4 ga obrisati), a `docs/content-todo.md` očistiti od stavki koje brišemo (lažni `testimonials` primeri se uklanjaju iz koda, mapa već postoji, materijali i 3D se uklanjaju).
4. **Tri potvrde od vlasnika** (ne sprečavaju Fazu 1, ali bez njih kod **ne sme izmišljati**):
   - Potvrda adrese `Krnjesevacka 27` i telefona `064 122 0286` + da li isti broj ima **Viber** (ako da, dodati `viberHref` u `siteConfig` i red u Kontakt).
   - Ime osnivačice/majstorke, kratka biografija i prava fotografija za blok 2 na `/o-nama` (do tada prikazujemo samo činjenice i neutralne makro kadrove, bez imena).
   - Potvrda okvirnih rokova i citata „Dobra odeća se ne primećuje prvo...”.

**Gate Faze 0:** `grep -nE "Burgundy|Parchment|Fraunces|DM Sans" PRODUCT.md` vraća 0 pogotka u Brand Commitments.

---

### Faza 1 — Tokeni, fontovi, brisanje starih komponenti i paketa

1. **Fizički obrisati fajlove:**
   - `components/service-quiz.tsx`, `components/before-after.tsx`, `components/atelier-3d-wrapper.tsx`, `components/atelier-3d-scene.tsx`, `components/fabric-swatches.tsx`, `components/smooth-scroll.tsx`, `components/reveal-observer.tsx`.
   - 12 slika iz §5.1 i 5 Next default SVG-ova iz `public/`.
2. **Deinstalirati pakete:**
   `npm uninstall three @react-three/fiber @react-three/drei lenis` i `npm uninstall -D @types/three`. U `package.json` mora ostati `gsap` (i postojeći framework paketi).
3. **Očistiti `lib/site.ts`:**
   - Obrisati `beforeAfterPairs` (+ tip), `materials` (+ tip), `testimonials` (+ tip), `atelierHotspots`, `quizOptions`, `step.short` (i `short` na `ProcessStep` tipu ako se više nigde ne čita).
   - Ažurirati `services`: `image` za `vencanice` → `/images/work-bride-back.jpg`, za `muska` → `/images/work-men-black.jpg` (sa tačnim `imageAlt` iz §5.2); za `prepravke` i `kostimi` ukloniti stari `image` (`image?: string`) i dodati `sketch: "prepravke" | "kostimi"`.
   - Ažurirati `galleryCategories`, tip `GalleryCategory` (bez `"svecano"`) i `galleryItems` (11 stavki, `svecano-perle` u `vencanice`) tačno po §4.5.
4. **Prepisati `app/globals.css` u čistu novu paletu i komponente (§3.2):**
   - `@theme inline` i `:root` samo sa novim tokenima i novim `--font-*` varijablama; nula starih aliasa.
   - Ostaju samo korisne zajedničke klase u novom obliku: `.wrap`, `.wrap-narrow`, `.section`, `.eyebrow`, `.label`, `.btn` i nove varijante, `.text-link`, `.input` (sa `line-control` ivicom i `baize` fokusom), `.field-label`, `.card-surface` (`2px` radius, bez senke), `.dark-section` (`bg-graphite text-chalk`), `.baize-section` (`bg-baize text-chalk`), `.header-progress`. Prilagoditi `--color-on-*` pravila za `:focus-visible` (`baize` na svetlom, `chalk` na `.dark-section`, `.baize-section`, `footer`).
   - Obrisati sav stari CSS (pilule, marquee, tape/ruler ticks, paper-dots, checker-stitch, `body::after`, `.tag-float`, stari `.scroll-progress` koji nije u DOM-u) i `font-light` slučajeve.
5. **Ažurirati `app/layout.tsx` fontove, `themeColor` i JSON-LD** (§3.2 i §4.1) i ukloniti `<SmoothScroll />` i njegov import. Postojeći `navLinks` u `lib/site.ts` prilagoditi ili filtrirati u headeru tačno prema novoj navigaciji (4 glavne stavke + FAQ za mobilni/footer).

**Planirano, dozvoljeno prolomno stanje (samo unutar prelaza između Faze 1 i 2):**
Posle Faze 1 `npx tsc --noEmit` **će prijaviti greške** na stranicama koje još uvoze obrisane komponente i tipove. **To je očekivano.** Zabranjeno je vraćanje aliasa ili privremenih stub-ova radi „zelenog” među-koraka. Fazu 1 i Fazu 2 radimo kao **jednu atomsku celinu na radnoj grani** i commit-ujemo tek kada obe završe i `tsc` prođe.

---

### Faza 2 — Atomska migracija svih stranica, chrome-a i forme

1. **Shared chrome i mediji:** izgraditi `SiteHeader` i `SiteFooter` (+ mali `FooterClose` client island za `/kontakt` izuzeće) prema §4.1, ažurirati `Logo`, `app/icon.svg`, `PageHero`, `FaqAccordion` (bazni markup i klase; WAAPI animacija stiže u Fazi 3), `WhatsAppFloat` i `app/not-found.tsx`.
2. **Sve 7 ruta prema §4.2–§4.8** — bez `CtaBand`, bez `RevealObserver` i `data-reveal*`, bez `font-light`, bez starih boja (`bone`, `cream`, `blush`, `coal`, `oxblood`, `rosewood`, `brass` na svetlom) i bez starih radiusa.
3. **Nove komponente:** `components/service-sketch.tsx` (`PrepravkaSketch`, `CostumeSketch`), `components/service-explorer.tsx` (bazno funkcionalan — desktop hover/focus/klik menja aktivnu sliku odmah ili preko CSS prelaza, mobilni akordeon radi već u Fazi 2; cut-wipe animacija se dodaje/polira u Fazi 3).
4. **`BookingForm` i `/kontakt` prema §4.8** (Enter submit + fallback link, 4 polja bez `garment`, `eventDate` kao tekst, `searchParams` `useEffect` sinhronizacija, `--color-error` tokeni, forma u prvom ekranu na desktopu i mobilnom, uklonjen FAQ teaser i `prepareItems` duplikat).
5. **Checklista na `/proces`** i **pretraga na `/faq`** (funkcionalne odmah u Fazi 2).
6. **Nove OG slike — ukloniti bordo pri deljenju linkova:**
   - Obrisati stare `app/opengraph-image.jpg` i `app/twitter-image.jpg` i njihove `.alt.txt` stare opise ažurirati, ili još bolje: preći na **`app/opengraph-image.tsx` (i `app/twitter-image.tsx` koji re-exportuje isti generator)** preko `ImageResponse` iz `next/og`.
   - Pre pisanja koda proveriti tačnu sintaksu u `node_modules/next/dist/docs` (pravilo projekta za Next 16): `size = { width: 1200, height: 630 }`, `contentType = "image/png"`, dizajn u novim bojama (`chalk` pozadina, `graphite` tekst, `baize` leva traka ili donji pojas, bez bordoa i monospace dekora, tekst: `Mia handmade` + `Atelje za šivenje i krojenje po meri` + `Ugrinovci · 064 122 0286`). Za font u `ImageResponse`: ili učitati lokalni `.ttf`/`.woff` font (preko `new URL(..., import.meta.url)` prema dokumentaciji Next 16 — ne dozvoljavati build pad zbog mreže ako font ne mora biti eksterni), ili koristiti ugrađeni sans default kako build uvek prolazi offline. Proveriti da `og` slika postoji na `/opengraph-image` bez greške.
   - Ažurirati `app/opengraph-image.alt.txt` i `app/twitter-image.alt.txt` (ili odgovarajuće `.alt` fajlove za `.tsx` — u Next konvenciji `opengraph-image.alt.txt` važi i za `opengraph-image.tsx`).

**Gate Faze 2 (obavezno sve zeleno pre Faze 3):**
- `npx tsc --noEmit` → 0 grešaka; `npm run lint` → 0 grešaka.
- **Grep invarijante u `app/`, `components/`, `lib/` moraju vratiti 0 pogotka:**
  - tokeni/klase: `oxblood|bone|blush|bg-coal|text-bone|text-coal|bg-cream|bg-thread|text-thread|border-thread|paper-dots|tape-ticks|stitch-rule|pill-dot|font-light`
  - hex-ovi starog brenda: `7a2030|7A2030|7A2632|bb2e1e|b3261e|8f1d16` (case-insensitive `grep -i`)
  - obrisane komponente/paketi: `CtaBand|ServiceQuiz|BeforeAfter|Atelier3D|FabricSwatches|SmoothScroll|RevealObserver|data-reveal|lenis|three|@react-three`
- Provera slika: svaki od 15 preostalih `.jpg` u `public/images/` postoji u kodu ili je svesno rezerva? — pravilo cilja: **nijedan fajl u `public/images/` nije bez ijedne reference u kodu** (`for f in public/images/*.jpg; ... grep` → 0 neiskorišćenih fajlova; proveriti i `work-men-blue`, `work-men-detail` — oba su u `galleryItems`, `work-bride-lace` u `galleryItems`, svih 15 su pokrivena!). I obrnuto: nijedna putanja u kodu ne pokazuje na obrisani fajl.

---

### Faza 3 — Namenski pokreti i interakcije (§6.2)

1. Ugraditi svih 6 pokreta: CSS hero kreda linija, `ChalkTrail` canvas (samo `pointer: fine` i ne reduced-motion, sa RAF pauzom pri neaktivnosti), `ServiceExplorer` cut-wipe (`clip-path` samo na sloju slike + timeout sigurnosna mreža), `ProcessStitch` GSAP `ScrollTrigger` scrub + sticky crossfade (sa reduced-motion statičnim prikazom slika uz korake), kontrolisani `FaqAccordion` sa WAAPI visinom (`openFirst` / `openAll` za FAQ pretragu), View Transitions sa `flushSync` u `GalleryGrid` + lupa 2× + header auto-hide i `.header-progress`.
2. Dodati CSS tranzicije samo na transform/opacity/clip-path/border-color/background-color — nikad animacije `width`/`height` u CSS-u (osim WAAPI panel visine izolovanog unutar `overflow: hidden`), i nikakav CLS (sve slike imaju rezervisan `aspect-*` omjer).

**Gate Faze 3:**
- Stranica je potpuno čitljiva i sadržaj vidljiv **sa isključenim JavaScript-om** (nijedan tekst ili kartica nije zaglavljen na `opacity: 0`).
- Sa `prefers-reduced-motion: reduce` nema canvas tragova, cut-wipe-a, scrub-a, View Transitions, header hide-a i WAAPI visina; na `/proces` sve slike koraka se vide u statičnom toku uz svoj korak.
- Sidra `/usluge#muska-odeca-po-meri`, `/proces#priprema`, `/kontakt#zakazivanje` padaju tačno ispod fiksiranog headera (bez Lenis konflikta).

---

### Faza 4 — Potpuna verifikacija, vizuelna kontrola i zatvaranje

1. **Statički i build testovi:**
   `npx tsc --noEmit` · `npm run lint` · `npm run build` — svi bez grešaka. U `.next` build statistici ili browser mreži proveriti da **nijedan `.js` chunk ne sadrži `three` / WebGL kod**.
2. **Renderovana provera svih ruta (1440×900 i 390×844):**
   - Pokrenuti server (`npm run dev` ili `npm start` posle build-a — proveriti prvo da li već radi na portu 3000 i ne gasiti tuđi server!).
   - Koristiti `.agents/skills/impeccable/scripts/impeccable shot '<url>' --viewport 1440x900,390x844 --full --out '/tmp/mia-final/<ruta>'` (za svaku rutu **poseban** `--out` podfolder jer alat upisuje fiksno ime `1440x900-full.png`!).
   - **Važno za izbegavanje lažnih artefakata:** full-page snimci uz uključene scroll animacije i fixed slojeve mogu imati horizontalne šavove i polu-providne blokove (video smo to i u ovoj reviziji). Zato puni snimci idu uz **emulaciju `prefers-reduced-motion: reduce`** (npr. preko Playwright skripte sa `reducedMotion: 'reduce'` — tada su naši pokreti po dizajnu statični i svaki piksel na snimku je stvarno stanje stranice!), a interaktivne stvari (otvoreni lightbox, lupa, filteri, hover stanja, mobilni meni, error stanje forme) snimaju se kao posebni viewport snimci.
3. **Merljive provere iz ovog plana:**
   - Početna 390×844: gornja ivica hero slike `y ≤ 430px`.
   - Kontakt 390×844: početak forme `y < 560px` i polje `Ime` u prvom ekranu.
   - Svi UI tekstovi `≥ 12px`; svi interaktivni ciljevi `≥ 44px`; nijedna slika nije 2× na istoj stranici.
4. **Tastatura, screen-reader osnove i kontrast:**
   - Skip link, mobilni meni (`Tab` trap + `Escape`), filteri (`aria-pressed`), lightbox (`Escape` gasi lupu pa lightbox, strelice, povrat fokusa na karticu), checklista (pravi checkbox-ovi), forma (`Enter` otvara validaciju/WhatsApp tok, error summary fokus, `aria-invalid`).
   - Provera kontrasta u browseru na svim kombinovanim bojama (posebno `brass` na `baize` = 5.22:1 i `muted` na `stone` = 5.77:1).
5. **SEO i deljenje:** otvoriti `/opengraph-image` u browseru i proveriti da je u novim bojama (bez bordoa); proveriti `app/icon.svg` na tabu, page-source JSON-LD (`streetAddress` bez ponovljenog grada/broja), `/sitemap.xml` (7 ruta) i metadata opis galerije (više ne obećava nepostojeće pre/posle).
6. **Dokumentacija i završni gate:**
   - Ažurirati `DESIGN.md` i `.impeccable/design.json` iz **izgrađenog** sistema (Impeccable `document` tok ili ručno, ali 1:1 sa kodom — bez spomena bordoa, `oxblood` aliasa i „Crveni konac” pravila).
   - Obrisati `docs/design-proposal.md`, osvežiti `docs/content-todo.md` (šta vlasnik još dostavlja: autorske fotografije, ime i biografiju, potvrdu rokova, eventualni Instagram/Viber). U `docs/design-plan.md` promeniti status u `Implementirano` sa datumom.
   - Pokrenuti Impeccable **`impeccable-finish-reviewer`** nad čistim capture snimcima i direction ugovorom pre finalnog završetka i rešiti sve što vrati kao obavezno.

---

## 8. Kratka uputstva za agenta koji implementira (za kasnije kopiranje)

> Implementiraj `docs/design-plan.md` (pravac „Kreda i sukno”, mode Persuade) kroz Faze 0–4, po principu Outcome-Oriented Execution: briši stare komponente, podatke i pakete odmah u Fazi 1 **bez zadržavanja ijednog legacy aliasa**. Privremeni `tsc` pad između Faze 1 i Faze 2 je planiran i dozvoljen — rešava se migriranjem svih 7 ruta i 404 u Fazi 2, a ne vraćanjem starih komponenti. Faza 1 i Faza 2 se commit-uju tek zajedno kada `tsc` i `lint` prođu. Zadrži svih 7 postojećih URL-ova, canonical linkove, FAQ JSON-LD, telefon `064 122 0286`, email i WhatsApp tok. Nema bordoa, nema crvenih CTA dugmadi ni velikih crvenih polja (`--color-error` je samo za greške u formi). Nema pil-pilula sa tačkicama, `paper-dots` pozadina, crvenih italik fraza u svakom naslovu, `01–05` indeksa, plutajućih bedževa niti gradijenata preko slika. `Bricolage_Grotesque` u Next 16 obavezno dobija `axes: ["opsz"]` (pored `latin-ext`). Ne izmišljaj ime osnivačice, radno vreme, cene, trajanje konsultacije niti recenzije. Na kraju Faze 2 i Faze 4 obavezno proveri `npx tsc --noEmit`, `npm run lint`, `npm run build`, grep invarijante iz plana (0 pogotka) i vizuelne snimke na 1440×900 i 390×844 (full-page sa `prefers-reduced-motion: reduce` radi čistih snimaka), pa završi ažuriranim `DESIGN.md` i Impeccable finish review-om.

---

## 9. Dopuna — početni foto-hero (2026-12-31)

Odluka vlasnika zamenjuje prvobitni hero sa dve kolone (tekst + portretna slika) foto-hero sekcijom preko cele visine ekrana. Fotografija `public/images/atelier-tools.jpg` pokriva prvi ekran (`min-h-svh`), preko nje je ravan `baize` veo od 78% bez gradijenta, a postojeći tekst i oba poziva stoje u donjem levom uglu u `chalk` boji. `DESIGN.md` i `.github/instructions/design-ui.instructions.md` nose ovo kao jedini izuzetak od pravila „tekst ispod slike”; ostale stranice i sekcije se ne menjaju.
