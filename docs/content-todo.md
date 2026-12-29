# Šta treba dopuniti pre objave sajta

Sajt je funkcionalan i spreman za pregled, ali pojedini podaci su namerno
postavljeni kao jasno označeni placeholderi. Ovaj dokument je kontrolna lista
svega što treba zameniti pravim sadržajem.

## 1. Podaci o poslovanju (obavezno)

Sve centralne informacije nalaze se u `lib/site.ts` (`siteConfig`).

| Stavka | Trenutno stanje | Šta zameniti |
| --- | --- | --- |
| Telefon / WhatsApp / Viber | `064 122 0286` / `+381 64 122 0286` | Potvrditi da je broj tačan i da je na njega vezan WhatsApp i Viber. |
| Email | `dmilinkovic9@gmail.com` | Potvrditi email adresu. |
| Adresa i grad | „Adresa ateljea — u pripremi” | Ulica, broj, grad, poštanski broj. Zatim dopuniti i `PostalAddress` u JSON-LD (`app/layout.tsx`). |
| Radno vreme | „Termini po dogovoru” | Dan i sati rada ili potvrda da se radi isključivo po zakazivanju. |
| Instagram | Polje prazno — ne prikazuje se | Link profila i „handle”. |
| Društvene mreže | Samo Instagram je predviđen | Facebook, TikTok, Pinterest — po potrebi dodati u `siteConfig` i footer/kontakt. |
| Domena | `https://miahandmade.rs` (u `siteConfig.url`) | Prava domena. Zatim proveriti canonical linkove, sitemap, robots i JSON-LD. |
| Naziv / pravni naziv | „Mia handmade” | Potvrda naziva i punog pravnog naziva ako se razlikuje. |
| Mapa / lokacija | Placeholder blok na `/kontakt` | Ugraditi mapu (Google Maps embed ili statičnu sliku mape) i smernice za dolazak. |

## 2. Autorski sadržaj (obavezno)

### Fotografije
Sve fotografije u `public/images/` su ilustrativne, preuzete iz slobodnih izvora
(27 fajlova, ~6,2 MB). Treba ih zameniti autorskim fotografijama radova ateljea.

Preporuka za zamenu: zadržati ista imena fajlova ili ažurirati putanje u
`lib/site.ts` (`services`, `galleryItems`, `beforeAfterPairs`, `materials`,
`processSteps`) i u stranicama gde su slike direktno navedene (`app/page.tsx`,
`app/o-nama/page.tsx`, `app/proces/page.tsx`).

| Fajl | Gde se koristi | Predlog prave fotografije |
| --- | --- | --- |
| `work-bride-window.jpg` | Hero na početnoj, OG slika, galerija, pre/posle | Glavni rad: venčanica na klijentkinji ili u ateljeu (portretna, dovoljno svetla). |
| `service-bridal.jpg` | Usluge: venčanice, pre/posle | Venčanica na lutki ili u izloženom prostoru. |
| `service-alterations.jpg` | Usluge: prepravke, galerija | Uzimanje mera / prepravka garderobe uživo. |
| `service-menswear.jpg` | Usluge: muška odeća | Muško odelo po meri na klijentu ili lutki. |
| `service-costumes.jpg` | Usluge: kostimi i uniforme, galerija | Kostimi ili uniforme izrađeni u ateljeu. |
| `work-bride-*.jpg` (7 fajlova) | Galerija, pre/posle, početna | Autorski detalji venčanica: čipka, leđa, mašna, vešalica, radovi. |
| `work-men-*.jpg`, `work-suit-on-machine.jpg` | Galerija, početna | Muška odeća i detalji sakoa. |
| `work-alter-pants.jpg` | Galerija, početna | Prepravka pantalona / detalj šava. |
| `about-studio.jpg`, `about-cutting.jpg` | O nama | Autentične fotografije ateljea i rada. |
| `process-pattern.jpg`, `process-sewing.jpg`, `process-fitting.jpg` | Početna, Proces | Faze rada: kroj, šivenje, proba. |
| `fabric-lace.jpg`, `fabric-linen.jpg`, `atelier-tools.jpg`, `work-men-detail.jpg` | Sekcija materijala | Uzorci tkanina i alat u ateljeu. |
| `hero-bridal.jpg`, `fabric-cloth.jpg`, `sewing-machine.jpg` | Trenutno se ne koriste na stranicama (rezerva) | Iskoristiti ili obrisati. |

Posle zamene fotografija:

- ažurirati `alt` tekstove u `lib/site.ts` i stranicama gde se slike navode;
- ukloniti napomene o ilustrativnim fotografijama: u `components/site-footer.tsx`,
  `app/page.tsx` (izdvojeni radovi), `app/galerija/page.tsx`,
  `app/o-nama/page.tsx` („Ilustrativna fotografija”), `app/kontakt/page.tsx`
  i napomenu u sekciji materijala po potrebi;
- ponovo generisati `app/opengraph-image.jpg` i `app/twitter-image.jpg`.

### Recenzije
U `lib/site.ts` (`testimonials`) nalaze se tri ilustrativna primera utisaka
(Marija J., Nikola P., Jelena R.). To su placeholderi, ne stvarne recenzije.

- Zameniti stvarnim citatima, imenima i uslugom uz saglasnost klijenata.
- Ukloniti napomenu „Primeri utisaka u pripremi” u `app/page.tsx`.
- Ako se dodaju ocene, ne unositi izmišljeni `aggregateRating` u JSON-LD.

### Priča, osnivač i iskustvo
- Dodati ime osnivačice / majstora i kratku biografiju na `/o-nama`.
- Po želji dodati godine iskustva, broj klijenata, školovanje i sertifikate —
  samo ako su tačni. Trenutno nijedan broj nije izmišljen.
- Potvrditi i proširiti tekstove usluga (`services[...].description`, `includes`)
  i proces (`processSteps`).

### Cene, rokovi i uslovi
- `timeframes` u `lib/site.ts` su okvirne procene (6–10 nedelja za venčanice,
  3–6 nedelja za mušku odeću, 3–10 dana za prepravke, po dogovoru za kostime).
  Potvrditi ih ili zameniti stvarnim rokovima.
- Odlučiti da li se negde prikazuju cenovnici, minimalne cene ili „cena po
  proceni”.
- Potvrditi politiku avansa, otkazivanja termina i hitnih prepravki.
- Proveriti sve odgovore u `faqs` (`lib/site.ts`) — naročito pitanja o
  rokovima, probama, hitnim prepravkama i merenju.

## 3. Brend i vizuelni identitet

- **Logo:** trenutno je korišćen privremeni monogram „M” (`components/logo.tsx`,
  `app/icon.svg`). Zameniti pravim logom ako postoji, u svetloj i tamnoj varijanti.
- **Boje i fontovi:** zadati u `app/globals.css` (`@theme inline` i `:root`) —
  po želji prilagoditi brendu.
- **Tekstovi na sajtu:** pročitati sve stranice i potvrditi ton i obećanja.
  Izmišljene tvrdnje o iskustvu, broju klijenata i ocenama nisu unošene.

## 4. Pravno i poslovno (preporuka)

- Pravne stranice: politika privatnosti (forma ne čuva podatke na sajtu, ali
  WhatsApp/Viber komunikacija prolazi kroz te servise), uslovi korišćenja,
  politika povraćaja/avansa — po potrebi.
- Cookie banner nije potreban dok nema analitike ili kolačića koji nisu
  neophodni.
- Ako se kasnije doda analitika (npr. Vercel Analytics), dodati napomenu u
  politiku privatnosti.

## 5. Tehnički follow-up (opciono)

- **Engleska verzija:** struktura je spremna za dodavanje jezika (sadržaj je
  centralizovan u `lib/site.ts`), ali prevod i jezički ruteri nisu u v1.
- **Slanje upita bez WhatsApp-a:** forma trenutno otvara WhatsApp sa gotovom
  porukom; nema backend-a, baze ni slanja emaila. Ako kasnije treba pravo
  slanje mejlom, potreban je servis (npr. Resend/Formspree) i zaštita od spama.
- **3D scena:** proceduralna je i lako se isključuje; ne učitava eksterne GLB
  modele. Na mobilnim uređajima i uz `prefers-reduced-motion` prikazuje se
  statična slika.
- **Domen i hosting:** povezati pravu domenu, proveriti `siteConfig.url`,
  `app/sitemap.ts` i `app/robots.ts`.
- **Analitika i Search Console:** dodati tek po postavljanju prave domene.
- **Obrisati rezervne slike** iz `public/images/` koje se ne koriste nakon
  zamene.

## 6. Brza checklista pre objave

- [ ] Adresa, grad, radno vreme i mapa uneti i potvrđeni
- [ ] Instagram i ostali linkovi uneti
- [ ] Prava domena uneta u `siteConfig.url`
- [ ] Autorske fotografije zamenile svih 27 placeholder slika
- [ ] Alt tekstovi ažurirani za nove fotografije
- [ ] Napomene o ilustrativnim fotografijama uklonjene
- [ ] Prave recenzije zamenile primer utisaka (ili sekcija uklonjena)
- [ ] Priča o osnivaču i ateljeu dopunjena
- [ ] Cene, rokovi i FAQ potvrđeni
- [ ] Logo zamenjen (ako postoji)
- [ ] OG slika regenerisana sa autorskom fotografijom
- [ ] Provera telefona, WhatsApp i Viber linkova na telefonu
- [ ] `npm run build` prošao bez grešaka
