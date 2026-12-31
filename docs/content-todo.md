# Šta treba dopuniti pre objave sajta

Sajt je implementiran u pravcu „Kreda i sukno” (`docs/design-plan.md`). Vizuelni sistem je kompletan; sledeći sadržaj vlasnik treba da potvrdi ili zameni pre javne objave.

## 1. Podaci o poslovanju (obavezno)

Sve centralne informacije nalaze se u `lib/site.ts` (`siteConfig`).

| Stavka | Trenutno stanje | Šta zameniti |
| --- | --- | --- |
| Telefon / WhatsApp | `064 122 0286` / `+381 64 122 0286` | Potvrditi da je broj tačan i da je na njega vezan WhatsApp. |
| Viber | Nije prikazan na sajtu | Ako isti broj prima Viber poruke, potvrditi i dodati `viberHref` u `siteConfig` i Viber red u kontakt listu. |
| Email | `dmilinkovic9@gmail.com` | Potvrditi email adresu. |
| Adresa i grad | `Krnjesevacka 27, 11277 Ugrinovci` | Potvrditi ulicu, broj, grad i poštanski broj. Proveriti i JSON-LD (`app/layout.tsx`). |
| Radno vreme | „Termini po dogovoru” | Potvrditi da se radi isključivo po zakazivanju ili uneti dan i sate. |
| Instagram | Polje prazno — ne prikazuje se | Link profila i „handle”. |
| Društvene mreže | Samo Instagram je predviđen | Facebook, TikTok, Pinterest — po potrebi dodati u `siteConfig` i footer/kontakt. |
| Domena | `https://miahandmade.rs` (`siteConfig.url`) | Prava domena. Zatim proveriti canonical linkove, sitemap, robots, JSON-LD i OG slike. |
| Naziv / pravni naziv | „Mia handmade” | Potvrda naziva i punog pravnog naziva ako se razlikuje. |
| Mapa / lokacija | Google Maps embed na `/kontakt` | Potvrditi koordinate i da embed radi na produkciji. |

## 2. Autorski sadržaj (obavezno)

### Fotografije

U `public/images/` je sada **15 fotografija**; 12 starih stock slika je uklonjeno iz koda i sa diska. Sve preostale su još ilustrativne i treba ih zameniti autorskim fotografijama ateljea.

| Fajl | Gde se koristi | Predlog prave fotografije |
| --- | --- | --- |
| `work-bride-window.jpg` | Hero na početnoj, galerija | Glavni rad: venčanica na klijentkinji ili u ateljeu (svetlo sa prozora, portretno 4:5). |
| `work-bride-back.jpg` | Usluge: venčanice; početna indeks; galerija | Venčanica na lutki ili klijentkinji, detalj leđa i kroja. |
| `work-men-black.jpg` | Usluge: muška odeća; početna indeks; galerija | Muško odelo ili sakoi po meri na lutkama (topao zanatski ton). |
| `work-suit-on-machine.jpg` | Početna izdvojeni radovi; `/proces` korak 5; galerija | Sako u ateljeu pored šivaće mašine. |
| `work-bride-floral.jpg` | Početna izdvojeni radovi; galerija | Venčanica dugih rukava, celi kadar. |
| `work-bride-bow.jpg` | Početna izdvojeni radovi; galerija | Detalj mašne na leđima. |
| `work-bride-hanger.jpg` | Početna izdvojeni radovi; galerija | Venčanica na vešalici u ateljeu. |
| `work-bride-beads.jpg` | Početna izdvojeni radovi; `/o-nama` blok „Iza imena”; galerija | Makro ručne obrade (perle/čipka) ili zameniti pravim portretom osnivačice na `/o-nama`. |
| `work-bride-lace.jpg` | Galerija | Makro čipke na ramenu. |
| `work-men-blue.jpg` | Galerija | Odelo po meri ili detalj dugmadi. |
| `work-men-detail.jpg` | Galerija | Detalj zakopčavanja sakoa. |
| `atelier-tools.jpg` | `/proces` korak 1 | Krojačka traka, makaze, konac i tkanina na radnom stolu. |
| `process-pattern.jpg` | `/proces` korak 2; `/o-nama` blok 1 | Ruke pri krojenju papirnog šablona. |
| `process-sewing.jpg` | `/proces` korak 3 | Makro ručnog šivenja iglom i koncem. |
| `process-fitting.jpg` | `/proces` korak 4 (uži krop) | Prilagođavanje muslina na krojačkoj lutki; prva u redu za zamenu. |

**Preporuka za snimanje:**
1. Svetlo sa prozora sa strane, bez žutog plafonskog svetla.
2. Čista, mirna pozadina bez kutija, kablova i šarenih torbi u kadru.
3. Za svaki rad: portretni kadar 4:5 + makro detalj 1:1/4:3 šava, čipke ili dugmeta (za lupu 2×).
4. Pravi „pre i posle” samo kao isti komad na istoj osobi/lutki, iz istog ugla, iste visine (stativ) i istog svetla.
5. Jedan isti minimalni ton obrade za svih 10–12 objavljenih fotografija.

Posle zamene fotografija:
- ažurirati `alt` tekstove u `lib/site.ts` i `app/o-nama/page.tsx`;
- ukloniti napomene o ilustrativnim fotografijama iz `app/page.tsx` (izdvojeni radovi) i `app/galerija/page.tsx`;
- ponovo proveriti da nijedna slika nije iskorišćena dva puta na istoj stranici;
- nove `app/opengraph-image.tsx` i `app/twitter-image.tsx` generišu karticu bez fotografije; po želji dodati autorsku fotografiju.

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
- **Logo:** trenutno je monogram `M` u krugu (`components/logo.tsx`, `app/icon.svg`). Zameniti pravim logom u svetloj (`chalk`) i tamnoj/zelena varijanti ako postoji.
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
- [ ] Instagram i ostali linkovi uneti (ako postoje)
- [ ] Prava domena uneta u `siteConfig.url`
- [ ] Autorske fotografije zamenile svih 15 ilustrativnih slika
- [ ] Alt tekstovi ažurirani za nove fotografije
- [ ] Napomene o ilustrativnim fotografijama uklonjene sa `/` i `/galerija`
- [ ] Ime, biografija i portret osnivačice dodati na `/o-nama`
- [ ] Cene, rokovi i FAQ potvrđeni
- [ ] Logo zamenjen (ako postoji)
- [ ] OG kartica proverena na Viber/WhatsApp/Facebook deljenju
- [ ] Telefon, WhatsApp i eventualno Viber linkovi provereni na telefonu
- [ ] `npm run build` prošao bez grešaka
