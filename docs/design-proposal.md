# Predlog dizajn izmena — Mia handmade

Status: implementirano. Primenjena je preporučena topla paleta, Fraunces + DM
Sans bez monospace labela, uklonjeni su svi indeksni brojevi i brojke iz meta
podataka, a marquee traka je u Burgundy tonu.

## 1. Šta je već uklonjeno

Uklonjeni su svi indeksni brojevi tipa `01`, `02`, `03` iz interfejsa:

- mobilni meni i sekcije na početnoj, uslugama, procesu i o nama;
- brojevi na karticama usluga, izdvojenim radovima i galeriji;
- brojači u vodiču kroz usluge, izboru materijala i 3D panelu;
- brojač u lightbox-u je zadržan samo za čitače ekrana;
- `number` polja su uklonjena iz `lib/site.ts`.

Umesto brojeva ostaju tanke linije, tačke i tipografska hijerarhija. To čuva
ritam sekcija bez utiska tehničkog izveštaja.

## 2. Dijagnoza sadašnjeg dizajna

Dobro:

- Fraunces nosi editorial i zanatski karakter;
- pergament, ink i bordo već daju ozbiljan ton;
- asimetrične mreže, velike fotografije i tipografija dobro vode pogled;
- galerija, vodič, forma i 3D imaju jasnu svrhu.

Ono što deluje hladnije i tehničkije:

- previše sitnih mono labela (`9.6–10.7px`), koje podsjećaju na specifikaciju;
- JetBrains Mono uz brojeve daje developerski, a ne ateljejski osećaj;
- skoro crne sekcije (`#1C1916`) i hladniji neutralni tonovi malo guše toplinu;
- oxblood `#6E1E2A` je dobar, ali može biti bogatiji i topliji kao burgundy;
- paleta nema toplu međusekciju (blush/terakota ton) koja bi povezala fotografije
  i bordo akcenat.

## 3. Šta je dao `ui-ux-pro-max`

Upiti i relevantni rezultati:

- `editorial magazine warm serif` → stil **Editorial Grid / Magazine**:
  asimetrična mreža, velike fotografije, pull citati, print ritam.
- `warm minimal editorial organic craft` → stil **Nature Distilled**:
  prigušene zemljane boje, terakota, pesak, topli krem, ručna toplina.
- `burgundy cream wedding fashion` i `warm burgundy cream` →
  najbliži paletni obrazac je **Winery**: duboki burgundy + craft gold.
- Tipografija je nudila Playfair/Inter, Cormorant/Montserrat, Bodoni/Jost i
  Calistoga/Inter.

Prihvaćeno:

- toplina iz **Nature Distilled** (krem, pesak, terakota, ručni karakter);
- duboki burgundy i mesing iz **Winery** obrasca;
- editorial mreža i tipografski ritam.

Odbijeno:

- Liquid Glass i Swiss minimalizam kao previše hladni i generički;
- Playfair/Inter i Cormorant/Montserrat kao klasičan „luxury template”;
- roze wedding paleta kao previše slatka za zanatski atelje;
- cijan/plave i neonske akcente kao strane zanatskoj toplini.

## 4. Predlog palete

Cilj: topliji pergament, bogatiji burgundy, topli cocoa ton umesto skoro crne i
jedan novi blush sloj za ritam sekcija.

| Uloga | Sada | Predlog | Upotreba |
| --- | --- | --- | --- |
| Parchment | `#F4EEE4` | `#F4EBE1` | osnovna pozadina |
| Linen | `#FBF7F0` | `#FBF5EC` | kartice, forme, svetle sekcije |
| Blush | nema | `#F1E3D9` | nova alternativna sekcija |
| Espresso | `#1A1714` | `#241B18` | glavni tekst |
| Burgundy | `#6E1E2A` | `#7A2030` | primarni CTA, aktivna stanja |
| Deep Wine | `#551520` | `#55141F` | hover, tamni bordo akcenat |
| Rosewood | nema | `#A85C52` | dekorativne linije i tačke, ne sitan tekst |
| Antique Brass | `#B08A5A` | `#B58B58` | mesing na tamnom, detalji |
| Warm Oat Line | `#D9CFC1` | `#E1D2C2` | ivice i separatori |
| Cocoa Black | `#1C1916` | `#231917` | tamne sekcije i footer |
| Warm Taupe | `#6B6156` | `#74645A` | sekundarni tekst |

Kontrast (izmeren):

- Espresso na Parchment: `14.31:1`
- Warm Taupe na Parchment: `4.80:1`
- Warm Taupe na Linen: `5.22:1`
- Burgundy na Parchment: `8.58:1`
- Parchment na Burgundy: `8.58:1`
- Antique Brass na Cocoa: `5.56:1`
- Rosewood na Parchment: `4.13:1`, zato samo za dekoraciju i veće forme.

Raspodela sekcija:

- Početna: hero cocoa overlay → Parchment → Blush trust strip → Parchment
  usluge → Linen vodič → Parchment radovi → Cocoa proces → Parchment materijali
  → Blush utisci → Parchment FAQ → Burgundy CTA → Cocoa footer.
- Usluge, Proces, O nama: naizmenično Parchment i Linen, sa Cocoa za tamne
  blokove i Burgundy za CTA.
- Galerija: Parchment pozadina, filteri i aktivna dugmad u Burgundy.
- Kontakt: Linen forma, Blush ili Parchment kontakt kartice.

## 5. Predlog tipografije

Preporuka: **Fraunces + DM Sans**, bez monospace fonta u interfejsu.

- **Fraunces** ostaje display font. Topliji je i karakterističniji od Playfair i
  Cormorant, a italic daje zanatski i autorski ton.
- **DM Sans** zamenjuje Manrope za telo, navigaciju i dugmad. Oblici su mekši i
  topliji, a podržava srpsku latinicu (`latin-ext`).
- **JetBrains Mono se uklanja iz UI labela.** Nove oznake su DM Sans 600,
  uppercase, `11.5–12px`, tracking `0.12em`. Time nestaje tehnički izgled i
  sitan tekst postaje čitljiviji.
- Eyebrow oznake zadržavaju kratku Rosewood/Burgundy liniju. Fraunces italic se
  koristi samo za editorial akcenat, ne za dugmad i labele.
- Minimalna veličina teksta u interfejsu: `12px`. Body `16–17px`, line-height
  `1.65`.

Rezervna opcija ako želiš manju promenu: zadržati Manrope, ukloniti samo
JetBrains Mono i podići labele na `12px`.

## 6. Detalji po sekcijama

### Header i meni

- Mobitel: solidan Parchment header, tamni logo i ikona, bez transparentnosti.
- Desktop: transparentan preko hero-a sa gornjim Cocoa gradijentom; aktivna
  stavka dobija Burgundy liniju, a na tamnom hero-u Brass liniju.
- Mobilni meni: čista lista bez brojeva, veći razmak, CTA u Burgundy, kontakt
  blok na dnu. Fokus i Escape ostaju kako su sada.

### Hero

- Gornji sloj preko fotografije prelazi u topli Cocoa gradijent.
- Eyebrow koristi Brass/Rosewood liniju i čitljiviji tekst.
- Hero strip na dnu: „Venčanice i svečano” i telefon, bez indeksa.
- Primarno dugme Burgundy, sekundarno outline sa toplijom ivicom.

### Marquee

- Traka prelazi sa skoro crne na duboki Burgundy ili Deep Wine, sa Parchment
  tekstom i Brass zvezdicom. To je najveći vizuelni dobitak u toplini, a i dalje
  ostaje diskretna.

### Kartice, usluge, proces

- Bez brojeva i badge-ova na slikama.
- Tanka linija iznad naslova zamenjuje broj.
- Više vazduha između naslova i opisa, veći body tekst.
- Proces na tamnom: Cocoa pozadina, Brass linije, bez „Korak 01”.

### Galerija i lightbox

- Bez indeksa na karticama i bez vidljivog brojača u lightbox-u.
- Gradijenti na fotografijama prelaze sa crne u Cocoa/Burgundy ton.
- Aktivni filter Burgundy, neaktivni Linen sa toplom ivicom.

### 3D i materijali

- Bez brojeva u listi tačaka i bez „Materijal 01 / 04”.
- Tamna pozadina Cocoa, mesingani akcenti, svila u nijansi Burgundy radi
  povezanosti sa brendom.
- Zadržati postojeći poster fallback i reduced-motion ponašanje.

### Footer i CTA

- Footer Cocoa sa tankom Burgundy linijom na vrhu.
- CTA sekcija Burgundy sa Parchment tekstom i Brass detaljem.
- Bez povećanja broja elemenata; akcenat je na toplini i čitljivosti.

## 7. Odluke i primena

1. Paleta: primenjena je topla paleta Parchment + Burgundy + Blush + Cocoa, sa
   Rosewood linijama i Warm Taupe sekundarnim tekstom.
2. Fontovi: Fraunces ostaje display, DM Sans zamenjuje Manrope, JetBrains Mono je
   uklonjen iz interfejsa. Sve labels su DM Sans 600, minimalno 12px.
3. Brojke: uklonjeni su indeksni brojevi i brojke iz meta podataka. Preostale su
   samo poslovne informacije kao što su rokovi i telefoni.
4. Marquee: traka je u Burgundy tonu sa Parchment tekstom i Brass zvezdicom.

Sekcije su raspoređene po planu: Blush trust strip i utisci, Linen vodič i forme,
Cocoa tamne sekcije, Burgundy CTA i marquee, Cocoa footer sa Burgundy linijom.

Provera: `tsc`, lint, build, kontrast audit i browser provera svih stranica na
390px i 1440px.
