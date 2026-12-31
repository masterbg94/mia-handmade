---
name: "Mia handmade"
description: "Kreda i sukno — kredeno-bela i grafitna osnova sa dubokom zelenom sukno bojom, oštrim oblicima i tipografskom hijerarhijom"
colors:
  chalk: "#f5f4ef"
  porcelain: "#fcfbf8"
  stone: "#e7e5dc"
  graphite: "#181b19"
  muted: "#535852"
  baize: "#1d3b2e"
  baize-deep: "#13291f"
  brass: "#c8a469"
  line: "#d5d2c7"
  line-control: "#858880"
  error: "#b42318"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 6.25rem)"
    fontWeight: 560
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0.08em"
  mono:
    fontFamily: "Spline Sans Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  control: "2px"
  input: "2px"
  card: "2px"
  media: "0px"
spacing:
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.baize}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.5rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.5rem"
  button-light:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.5rem"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.5rem"
  input:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.input}"
    height: "52px"
    padding: "0.85rem 1rem"
---

# Design System: Mia handmade

## Overview

**Creative North Star: „Kreda i sukno”**

Sajt čita kao miran, precizan portfolio ateljea u kojem se radi na krojačkom stolu. Osnova je čista kredeno-bela, tipografija grafitna i oštra, a duboka zelena sukno (`baize`) boja nosi primarne akcije i zaključak stranice. Toplina i dokaz dolaze iz pravih fotografija tkanine, šava, ruku i alata, ne iz ukrasnih bedževa ili zaobljenih okvira.

Krojački motivi su suzdržani: tanka linija reza, isprekidana linija šava, mali trougaoni usjek (notch) i tehnički crteži (flat sketches) za usluge bez fotografije.

**Ključne odlike:**
- `Chalk`, `Porcelain` i `Stone` površine sa `Graphite` tekstom i jednom `Baize` akcionom bojom
- Bricolage Grotesque naslovi, Hanken Grotesk telo i Spline Sans Mono samo za prave rokove i mere
- Oštre ivice (`2px` radius na kontrolama, `0` na slikama), bez senki na karticama
- Fotografije bez gradijenata; naslov i kategorija stoje ispod slike, osim početne hero fotografije preko cele visine sa ravnim `baize` veom i `chalk` tekstom
- Kretanje je namerno: kreda za mišem preko hero fotografije, kroj-rez prelaz slike, ušivanje linije šava skrolom, mekani FAQ i View Transitions za filtere galerije

## Colors

Paleta je četiri tonaliteta uz namenske uloge. Kontrasti su izmereni za WCAG 2.2 AA.

### Core
- **Baize** (`#1d3b2e`): primarne akcije, aktivni tabovi/filteri, završni pojas footer-a, akcentni tekst na svetlom. Sa `Chalk` tekstom **11.10:1**; na `Chalk` pozadini **11.10:1**, na `Stone` **9.69:1**.
- **Baize Deep** (`#13291f`): hover na tamnim površinama i dublji pojas unutar zelenog polja.
- **Graphite** (`#181b19`): glavni tekst, tamni pasus procesa, hover primarnog dugmeta. Na `Chalk` **15.76:1**.
- **Chalk** (`#f5f4ef`): osnovna pozadina i tekst na tamnom. **11.10:1** na `Baize`, **15.76:1** na `Graphite`.
- **Porcelain** (`#fcfbf8`): površine forme i podignuti paneli. `Graphite` **16.78:1**.
- **Stone** (`#e7e5dc`): naizmenična sekcija, pozadina tehničkih skica i map-panela. `Graphite` **13.76:1**, `Muted` **5.77:1**.
- **Muted** (`#535852`): sekundarni tekst u punoj boji (bez alpha providnosti). Na `Chalk` **6.61:1**.
- **Brass** (`#c8a469`): samo labele i mali detalji na tamnom polju. Na `Baize` **5.22:1**, na `Graphite` **7.42:1**. Nikada tekst na svetlom.
- **Line** (`#d5d2c7`): dekorativne `1px` linije i mreža.
- **Line Control** (`#858880`): ivica inputa, select-a i sekundarnog dugmeta; **3.27:1** na `Chalk` i **3.48:1** na `Porcelain` (WCAG 1.4.11).
- **Error** (`#b42318`): isključivo validacione greške u formi; **5.97:1** na `Chalk`, **6.35:1** na `Porcelain`.

**Pravilo jedne akcije boje.** `Baize` je jedina zasićena brend boja. Crvena (`--color-error`) postoji samo za greške. Nema bordo tokena, gradijenata preko slika, stakla, neona ni starih aliasa (`oxblood`, `bone`, `blush`, `thread`, `coal`).

**Foto-hero veo.** Početni hero koristi ravan `baize` veo od **78%** preko fotografije (`.hero-cover-veil`, bez gradijenta). U najgorem slučaju, kada je pik ispod vea čist beli, `Chalk` tekst zadržava **5.63:1**, a `Graphite` na `Chalk` dugmetu **16.78:1**. Zato su eyebrow i sav tekst u hero-u `chalk`; `Brass` se ne koristi preko fotografije jer ne dostiže 4.5:1 na promenljivoj podlozi.

## Typography

**Display:** Bricolage Grotesque, varijabilni font sa `opsz` osom (`axes: ["opsz"]` u Next 16), težine `560`/`540`/`430`. **Body/UI:** Hanken Grotesk. **Mono:** Spline Sans Mono, isključivo za stvarne mere, rokove i telefonske blokove. Sifrovan `latin-ext` pokriva `č ć ž š đ`.

### Hierarchy
- **H1:** Bricolage `560`, `clamp(2.5rem, 6.2vw, 6.25rem)` (hero), interni H1 `clamp(2.5rem, 5.8vw, 5.5rem)`, line-height `0.96`, tracking `-0.035em`.
- **H2:** Bricolage `540`, `clamp(2rem, 3.8vw, 3.75rem)`, line-height `1`, tracking `-0.025em`.
- **H3:** Bricolage `540`, `1.4–1.85rem`.
- **Body:** Hanken Grotesk `400`, `1rem` mobilno / `1.0625rem` desktop, line-height `1.6`.
- **Eyebrow:** Hanken Grotesk `600`, `0.75rem`, uppercase, tracking `0.1em`, kratka linija `w-4 h-px` ispred; boja `baize` na svetlom, `brass` na tamnom, `chalk` na foto-hero veu.
- **Label:** Hanken Grotesk `600`, `0.75rem`, uppercase, tracking `0.08em`.
- **Mono:** Spline Sans Mono, `0.8–0.95rem` za rokove u tabelama i mernim oznakama.

**Pravilo bez ukrasnog italika.** Italik se koristi samo u jednom ljudskom citatu na `/o-nama`. Naslovi se ne prave crvenom italic frazom; hijerarhija dolazi iz težine i veličine. Minimální UI tekst je `12px`; `font-light` se ne koristi.

## Layout

Centrirani `wrap` je `min(100% - clamp(1.25rem, 5vw, 4.5rem), 88rem)`. Sekcije su `clamp(4.25rem, 8vw, 8rem)` bločnog paddinga, sa čestim `wrap`-om za naslove i `border-line` razdvajanjima.

Ritam površina na početnoj: foto-hero sa `baize` veom (prvi ekran) → Chalk (usluge na linijama) → Stone (izdvojeni radovi) → Graphite (proces) → Chalk (FAQ) → Baize (footer). Interno: PageHero uvek Chalk, sekcije naizmenično Chalk/Stone, tamni proces Graphite, footer Baize.

**Prvi ekran je obećanje.** Početni hero je visok `100svh`: fotografija preko cele širine i visine, sa `baize` veom, naslovom poruke, primarnim pozivom, direktnim telefonom i napomenom o terminima u donjem levom uglu. Na 390×844 sve to staje u prvi ekran bez skrola. Na `/kontakt` forma počinje pre `560px`, sa poljem `Ime` u prvom ekranu; direktan WhatsApp link stoji iznad forme, ostali kanali ispod.

## Shape & Depth

Kontrole, inputi i kartice koriste `2px` radius. Slike su oštre (`0px`) i nemaju gradijent. Tekst preko slike dozvoljen je samo na početnom hero-u: ravna fotografija preko cele visine, ravan `baize` veo od 78% i `chalk` sadržaj. Ostale fotografije drže naslov i kategoriju ispod sebe. Senke nema na karticama i sekcijama; jedini lebdeći slojevi su lightbox i fiksni desni WhatsApp taster.

**Flat by default.** Odvajanje dolazi od tonaliteta (`Chalk`/`Stone`/`Graphite`/`Baize`) i `1px` `line` linija. `Line Control` nosi ivice interaktivnih kontrola i mora ostati ≥3:1.

## Motifs
- **Linije reza i šava:** puna `1px` linija i isprekidana `stroke-dasharray: 5 4` u `baize` (na tamnom `brass`/`chalk`).
- **Krojački usjek (notch):** mali rotirani kvadrat/trougao kao marker procesa koji se pali kako linija šava prolazi.
- **Kreda za mišem:** tanak `chalk` trag na canvas-u preko hero fotografije, samo na uređajima sa finim pokazivačem i bez `prefers-reduced-motion`.
- **Tehničke skice:** SVG flats za prepravke (pantalone sa linijama struka, boka i dužine) i kostime (jakna sa krojom i uzorkom tkanja) na `stone` pozadini.

## Motion
- **Hero kreda:** na fino pokazivanje uređajima lagani `chalk` trag miša na canvas-u preko hero fotografije koji se gasi 500ms posle poslednjeg pomeraja; nema ga na touch uređajima ni uz `prefers-reduced-motion`.
- **Kroj-rez:** nova slika usluge ulazi `clip-path` paralelogram wipe-om (`480ms`, `cubic-bezier(0.65, 0, 0.35, 1)`) preko prethodne.
- **Proces:** GSAP ScrollTrigger `scrub: 0.5` upravlja linijom šava; sticky slika na `/proces` menja se `IntersectionObserver` crossfade-om (`260ms`).
- **FAQ:** kontrolisani `<details>` sa WAAPI animacijom visine panela `240ms cubic-bezier(0.2, 0, 0, 1)`.
- **Galerija:** View Transitions (`flushSync` + `document.startViewTransition`) samo za promenu filtera; otvaranje lightbox-a je CSS fade (`220ms cubic-bezier(0.2, 0, 0, 1)`) sa blagim scale-om slike (`260ms cubic-bezier(0.22, 1, 0.36, 1)`), bez morph-a preko stranice. Sliku menjaju bočne strelice i tasteri `←`/`→`; `Escape` zatvara i vraća fokus.
- **Header:** skriva se pri skrolu nadole posle 120px i vraća pri skrolu nagore (`200ms`); dno nosi stvarni 2px progres bar.

Sav pokret se gasi pod `prefers-reduced-motion: reduce`: nema canvas-a, CSS animacija, wipe-a, scrub-a, View Transitions ni WAAPI visine; sadržaj je u osnovnom HTML/CSS-u uvek vidljiv.

## Components

### Buttons
`.btn` je `48px` dugme sa `2px` radiusom, `padding: 0.8rem 1.5rem`, Hanken Grotesk `600` `0.925rem`. Varijante: `.btn-primary` (`baize`, hover `graphite`), `.btn-outline` (transparent, `line-control` ivica, hover `graphite`), `.btn-light` (`chalk` na tamnom, hover `porcelain`), `.btn-ghost-light` (transparent sa `chalk` ivicom). Na tamnom polju `.btn-primary`/`.btn-light` se koriste u svetloj varijanti. Fokus je `2px solid baize` na svetlom i `chalk` na tamnom.

### Home hero
Početna počinje foto-hero sekcijom `.hero-cover`: `min-h-svh`, fotografija `atelier-tools.jpg` preko cele širine i visine (`object-cover`, fokus na makazama i traci), ravan `.hero-cover-veil` u `baize` 78% i sadržaj u donjem levom uglu unutar `.wrap`. Naslov, uvod, dva dugmeta (`btn-light` za termin, `btn-ghost-light` sa `chalk/70` ivicom za telefon) i napomena `Termini po dogovoru` su `chalk`. Fokus prsten u hero-u je `chalk`. Ispod `sm` pregiba sadržaj ostaje u prvom ekranu; na užim i nižim ekranima sekcija raste sa sadržajem umesto da ga odseče.

### Header & Footer
Header je fiksiran, visina `4.5rem` desktop / `4rem` mobilni, `chalk` pozadina sa `line` donjom linijom, 7 glavnih stavki (`Početna`, `Usluge`, `Radovi`, `Proces`, `O ateljeu`, `FAQ`, `Kontakt`) i `Zakaži termin` dugme. Mobilni meni je ceo `chalk` sa svim stranicama, focus trap-om i `Escape` povratkom.

Footer je `baize-section`: gornji zatvarajući pasus `Vaš komad počinje razgovorom.` sa `Piši na WhatsApp` i telefonom (ne prikazuje se na `/kontakt`), ispod informativni pojas sa logom, Instagram ikonom u `44px` kvadratu, kolonama `Usluge`, `Sajt`, `Kontakt` i copyright trakom. Na mobilnom je pojas u dve kolone: `Usluge` i `Sajt` jedna pored druge, `Kontakt` preko cele širine u dva stupca; sekcije dele tanka `chalk/15` gornja linija. Na `lg` prelazi u 12-kolonsku mrežu (`4/3/2/3`). Kolone nose `brass` naslove i `chalk` linkove; redovi linkova su kompaktni (`min-h-9`), sekcije `pt-4`, mreža `gap-x-8` na `lg`.

### Booking form
`card-surface` bez senke, naslov `Pošaljite upit za nekoliko trenutaka`, 4 polja (`Ime *`, `Usluga *` kao pristupačan custom combobox sa listbox panelom unutar kartice, tekstualni `Datum događaja ili rok`, `Poruka`). Combobox ima `role="combobox"`, `aria-expanded`, `aria-activedescendant`, strelice gore/dole, Home/End, Enter/Space, Escape, typeahead i klik van panela za zatvaranje; panel je `card-surface` sa `border-line-control`, opcije `min-h-11`, aktivna red je `stone`, izabrana ima `Check` u `baize`. Pregled WhatsApp poruke je na `stone` sa levom `baize` linijom. Primary dugme je `type="submit"` (Enter radi); `window.open` otvara WhatsApp, a ako popup bude blokiran prikazuje se `Otvori WhatsApp poruku` link. Greške koriste `--color-error`, fokusiraju error summary i nose `aria-invalid`.

### FAQ
Kontrolisana `<details>` lista: pitanje u Bricolage `500`, `+` u `36px` kvadratu (`group-open` rotacija `45deg`, `baize` popuna). Na `/faq` postoji pretraga koja normalizuje dijakritiku i otvara sve rezultate; zatvara se bez trzaja WAAPI-jem.

### Gallery
CSS kolonska mreža bez rupa, filteri samo za kategorije sa najmanje 3 rada (trenutno `Sve`, `Venčanice i svečano`, `Muška odeća`), tab podvlačenje u `baize`. Lightbox ima fokus trap, bočne strelice (Prethodna/Sledeća), `Escape`, klik na pozadinu i povrat fokusa; nema 2× lupe.

### Contact map
Sivi Google Maps embed sa filterom `grayscale(1) contrast(1.05)`, centriran na koordinate ateljea (`z=16`), `iframe` se učitava direktno bez probe; fallback u `stone` sa adresom bez pilula. Na `< 1024px` mapa ide do ivica ekrana (`mobile-bleed`, bez bočnih ivica i radijusa); na `lg` okvir `1px line`, `2px` radius.

## Accessibility
- WCAG 2.2 AA kontrasti za sve tekst/pozadinu parove (vidi Colors).
- Vidljiv `:focus-visible` outline `2px` sa `3px` offsetom; boja `baize` na svetlom, `chalk` na tamnom/`baize`/footeru. Nema `clip-path` na fokusabilnim kontrolama.
- Skip link, jedan `h1` po stranici, semantičke sekcije, povezane labele, `aria-pressed` na filterima, `aria-expanded` na akordeonu, error summary sa fokusom, `44px`+ ciljevi za glavne akcije; kompaktni footer linkovi su `36px` (iznad WCAG 2.2 AA minimuma od `24px`).
- `prefers-reduced-motion` isključuje canvas, animacije, scrub, View Transitions i tranzicije.
- Dekorativni motivi su `aria-hidden`; tehničke skice imaju `role="img"` i `aria-label`.

## Do's and Don'ts

### Do:
- **Do** use `Chalk`/`Stone`/`Graphite`/`Baize` bands with one `Baize` accent.
- **Do** use Bricolage Grotesque for headlines and one weight accent at most.
- **Do** use sharp image edges, `2px` controls, and text below images outside the home hero.
- **Do** keep the home hero's flat `baize` veil at 78% and all hero text in `chalk`.
- **Do** keep copy lean and factual; preserve real business details from `lib/site.ts`.
- **Do** stop all motion under reduced-motion and keep focus visible.

### Don't:
- **Don't** reintroduce bordo/burgundy, red CTA buttons, large red surfaces, parchment archive styling, or legacy tokens (`oxblood`, `bone`, `blush`, `thread`, `coal`).
- **Don't** use `Brass` for small text on light surfaces.
- **Don't** put text over photographs or use dark gradients over images, except the home hero's full-height photograph with the flat `baize` veil. Never use a gradient scrim.
- **Don't** use pill buttons, rounded image balloons (`2.25rem`), `paper-dots`, `tape-ticks`, marquee, or `font-light`.
- **Don't** use decorative `01, 02, 03` indexes; numbers are reserved for real timeframes and measurements.
- **Don't** invent prices, reviews, founder details, availability, or address details.
