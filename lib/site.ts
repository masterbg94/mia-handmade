export const siteConfig = {
  name: "Mia handmade",
  legalName: "Mia handmade",
  tagline: "Atelje za šivenje i krojenje po meri",
  description:
    "Mia handmade je atelje za šivenje i krojenje po meri: venčanice i svečane haljine, prepravke i širenje garderobe, muška odeća po meri, kostimi i uniforme.",
  url: "https://miahandmade.rs",
  locale: "sr_RS",
  phoneDisplay: "064 122 0286",
  phoneIntlDisplay: "+381 64 122 0286",
  phoneHref: "tel:+381641220286",
  phoneIntl: "+381641220286",
  whatsappNumber: "381641220286",
  email: "dmilinkovic9@gmail.com",
  emailHref: "mailto:dmilinkovic9@gmail.com",
  address: "Krnjesevacka 27",
  postalAddress: "Krnjesevacka 27, 11277 Ugrinovci",
  city: "Ugrinovci",
  latitude: 44.87713638014079,
  longitude: 20.18240133029295,
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=44.87713638014079%2C20.18240133029295",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=44.87713638014079%2C20.18240133029295&z=15&output=embed",
  hours: "Termini po dogovoru",
  instagramHandle: "",
  instagramUrl: "",
  defaultWhatsAppMessage:
    "Zdravo! Zanima me termin u Mia handmade ateljeu.",
} as const

export function whatsappHref(message?: string) {
  const text = message ?? siteConfig.defaultWhatsAppMessage
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const navLinks = [
  { href: "/", label: "Početna" },
  { href: "/usluge", label: "Usluge" },
  { href: "/galerija", label: "Galerija" },
  { href: "/proces", label: "Proces" },
  { href: "/o-nama", label: "O nama" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
] as const

export type ServiceSlug =
  | "vencanice-i-svecane-haljine"
  | "prepravke-i-sirenje"
  | "muska-odeca-po-meri"
  | "kostimi-i-uniforme"

export type Service = {
  slug: ServiceSlug
  title: string
  short: string
  description: string
  includes: string[]
  image: string
  imageAlt: string
  ctaLabel: string
}

export const services: Service[] = [
  {
    slug: "vencanice-i-svecane-haljine",
    title: "Venčanice i svečane haljine",
    short:
      "Od prve skice do poslednje probe. Haljina koja prati vaše telo, vašu priču i dan koji se ne ponavlja.",
    description:
      "Venčanica ili svečana haljina ne trpi približno. Zato svaki komad počinjemo razgovorom o prilici, silueti i tkanini, a zatim ga gradimo na vašim merama — kroz skicu, kroj i probe sve dok ne legne tačno tamo gde treba. Radimo i potpune prepravke i prilagođavanja postojećih venčanica.",
    includes: [
      "Razgovor, inspiracija i predlog modela",
      "Mere i kroj po vašoj građi",
      "Izbor tkanina, čipki i detalja",
      "Probe sa korekcijama do savršenog pada",
      "Ručna završna obrada i finalno peglanje",
    ],
    image: "/images/service-bridal.jpg",
    imageAlt: "Bela venčanica na krojačkoj lutki u izlogu ateljea",
    ctaLabel: "Zakažite konsultaciju za haljinu",
  },
  {
    slug: "prepravke-i-sirenje",
    title: "Prepravke i širenje",
    short:
      "Sužavanje, širenje, skraćivanje i prilagođavanje. Komad koji već volite, podešen da stoji kako treba.",
    description:
      "Komad koji volite treba da vam stoji — uvek. Sužavamo, širimo, skraćujemo i prilagođavamo garderobu svih vrsta: od pantalona i suknji do sakoa, kaputa i haljina. Zamenjujemo rajferšluse, postavljamo drukere, popravljamo postavu i osvežavamo starije komade.",
    includes: [
      "Skraćivanje i podvršivanje",
      "Sužavanje i širenje u struku, bokovima i rukavima",
      "Zamena rajferšlusa, dugmadi i postave",
      "Prilagođavanje po vašim merama",
      "Brze popravke po dogovoru",
    ],
    image: "/images/service-alterations.jpg",
    imageAlt: "Krojač uzima mere za prepravku garderobe",
    ctaLabel: "Zakažite termin za prepravku",
  },
  {
    slug: "muska-odeca-po-meri",
    title: "Muška odeća po meri",
    short:
      "Odela, sakoi, košulje i pantalone krojene po merama i tempu života koji vodite.",
    description:
      "Odelo po meri nije samo veličina — to je odnos ramena, struka i rukava, izbor tkanine i detalj koji ostaje. Šijemo odela, sakoe, pantalone, košulje i kapute, uz konsultaciju i probe dok komad ne postane vaš.",
    includes: [
      "Konsultacija i izbor modela",
      "Mere i kroj po vašoj građi",
      "Izbor tkanina, postave i detalja",
      "Probe i korekcije",
      "Završna obrada i saveti za održavanje",
    ],
    image: "/images/service-menswear.jpg",
    imageAlt: "Muškarac u tamnom odelu po meri",
    ctaLabel: "Zakažite termin za mušku odeću",
  },
  {
    slug: "kostimi-i-uniforme",
    title: "Kostimi i uniforme",
    short:
      "Kostimi za scenu, film i nastup, kao i uniforme i unikatni komadi za posebne prilike.",
    description:
      "Šijemo kostime za pozorište, film, spotove, cosplay i nastupe, kao i uniforme i radne komade za restorane, kafiće i druge prostore. Radimo po skici, fotografiji ili postojećem komadu — u dogovorenim količinama i rokovima.",
    includes: [
      "Kostimi po skici ili fotografiji",
      "Adaptacija postojećih komada",
      "Uniforme i radna odeća",
      "Pilot modeli i manje serije",
      "Dogovor o materijalu i roku",
    ],
    image: "/images/service-costumes.jpg",
    imageAlt: "Kostimi na lutkama u izložbenom prostoru",
    ctaLabel: "Zakažite razgovor o kostimu",
  },
]

export function getService(slug: ServiceSlug) {
  return services.find((service) => service.slug === slug)!
}

export type ProcessStep = {
  title: string
  short: string
  description: string
  image?: string
  imageAlt?: string
}

export const processSteps: ProcessStep[] = [
  {
    title: "Konsultacija",
    short: "Upoznavanje, ideja i prilika.",
    description:
      "Razgovaramo o tome šta vam treba, za koju priliku, kakav stil i rok imate. Donesite fotografije, skice ili komad koji volite — sve što vam pomaže da opišete ideju.",
  },
  {
    title: "Mere i dizajn",
    short: "Mere, kroj, tkanina i detalji.",
    description:
      "Uzimamo precizne mere i zajedno definišemo kroj, tkaninu, postavu i detalje. Ništa ne ostavljamo pretpostavci — svaki šav ima svoje mesto.",
    image: "/images/process-pattern.jpg",
    imageAlt: "Ruke kroje papirni šnit krojačkim makazama",
  },
  {
    title: "Krojenje i šivenje",
    short: "Ručni i mašinski rad.",
    description:
      "Krojimo tkaninu i gradimo komad korak po korak. Gde treba — ručno, gde je bolje — mašinski, ali uvek sa pažnjom prema svakom šavu.",
    image: "/images/process-sewing.jpg",
    imageAlt: "Ruke šiju belu tkaninu iglom i koncem",
  },
  {
    title: "Probe i korekcije",
    short: "Dok ne legne tačno.",
    description:
      "Na probi proveravamo pad, dužinu, struk, ramena i sve što utiče na osećaj kada obučete komad. Korekcije radimo bez žurbe, dok ne bude kako treba.",
    image: "/images/process-fitting.jpg",
    imageAlt: "Krojačice prilagođavaju haljinu na lutki",
  },
  {
    title: "Završna obrada i preuzimanje",
    short: "Poslednji šav, peglanje, predaja.",
    description:
      "Finalno peglanje, detalji, kontrola i predaja. Dobijate i savet kako da komad održavate da što duže izgleda kao prvog dana.",
  },
]

export const processDeliverables = [
  "Fotografije i inspiraciju, ako ih imate",
  "Tkaninu ako je imate (ili ćemo vas posavetovati pri izboru)",
  "Cipele i poddonene za probu kod haljina i odela",
  "Postojeći komad koji želite da prepravljate — čist i na vešalici",
  "Datum događaja ili okvirni rok",
  "Spisak detalja koje želite da sačuvate ili promenite",
]

export const timeframes = [
  {
    label: "Venčanice i svečane haljine",
    time: "6–10 nedelja",
    note: "Okvirno; zavisi od modela, tkanine i broja proba.",
  },
  {
    label: "Muška odeća po meri",
    time: "3–6 nedelja",
    note: "Okvirno; zavisi od izbora tkanine i složenosti modela.",
  },
  {
    label: "Prepravke",
    time: "3–10 dana",
    note: "Za jednostavne prepravke; hitne po dogovoru.",
  },
  {
    label: "Kostimi i uniforme",
    time: "Po dogovoru",
    note: "Rok definišemo prema broju komada i materijalu.",
  },
]

export type GalleryCategory =
  | "sve"
  | "vencanice"
  | "svecano"
  | "muska"
  | "prepravke"
  | "kostimi"

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "sve", label: "Sve" },
  { id: "vencanice", label: "Venčanice" },
  { id: "svecano", label: "Svečano" },
  { id: "muska", label: "Muška odeća" },
  { id: "prepravke", label: "Prepravke" },
  { id: "kostimi", label: "Kostimi i uniforme" },
]

export type GalleryItem = {
  id: string
  title: string
  category: Exclude<GalleryCategory, "sve">
  image: string
  alt: string
  size: "portrait" | "landscape" | "square"
}

export const galleryItems: GalleryItem[] = [
  {
    id: "vencanica-prozor",
    title: "Venčanica na prozoru",
    category: "vencanice",
    image: "/images/work-bride-window.jpg",
    alt: "Mlada u beloj venčanici pored prozora",
    size: "portrait",
  },
  {
    id: "vencanica-cipka",
    title: "Čipkana venčanica",
    category: "vencanice",
    image: "/images/work-bride-back.jpg",
    alt: "Detalj čipkane venčanice sa otvorenim leđima",
    size: "portrait",
  },
  {
    id: "vencanica-lace",
    title: "Čipkasti detalj",
    category: "vencanice",
    image: "/images/work-bride-lace.jpg",
    alt: "Detalj čipke na ramenu venčanice",
    size: "landscape",
  },
  {
    id: "vencanica-vesalica",
    title: "Venčanica na vešalici",
    category: "vencanice",
    image: "/images/work-bride-hanger.jpg",
    alt: "Bela čipkana venčanica na drvenoj vešalici",
    size: "portrait",
  },
  {
    id: "vencanica-cvetna",
    title: "Venčanica dugih rukava",
    category: "vencanice",
    image: "/images/work-bride-floral.jpg",
    alt: "Mlada u dugoj beloj venčanici, pogled otpozadi",
    size: "portrait",
  },
  {
    id: "vencanica-masna",
    title: "Mašna na leđima",
    category: "vencanice",
    image: "/images/work-bride-bow.jpg",
    alt: "Detalj velike bele mašne na leđima venčanice",
    size: "square",
  },
  {
    id: "svecano-perle",
    title: "Ručno šiveni detalji",
    category: "svecano",
    image: "/images/work-bride-beads.jpg",
    alt: "Makro detalj perli i čipke na beloj haljini",
    size: "landscape",
  },
  {
    id: "musko-plavo",
    title: "Odelo po meri — plavo",
    category: "muska",
    image: "/images/work-men-blue.jpg",
    alt: "Zakopčavanje dugmeta na plavom odelu",
    size: "portrait",
  },
  {
    id: "muska-kolekcija",
    title: "Muška kolekcija",
    category: "muska",
    image: "/images/work-men-black.jpg",
    alt: "Sakoi i odela na krojačkim lutkama",
    size: "landscape",
  },
  {
    id: "muski-detalj",
    title: "Detalj sakoa",
    category: "muska",
    image: "/images/work-men-detail.jpg",
    alt: "Ruke zakopčavaju dugme na tamnom sakou",
    size: "landscape",
  },
  {
    id: "sako-u-izradi",
    title: "Sako u izradi",
    category: "muska",
    image: "/images/work-suit-on-machine.jpg",
    alt: "Sako na lutki pored šivaće mašine",
    size: "portrait",
  },
  {
    id: "prepravka-pantalona",
    title: "Prepravka pantalona",
    category: "prepravke",
    image: "/images/work-alter-pants.jpg",
    alt: "Krojački metar preko pantalona i tkanine",
    size: "landscape",
  },
  {
    id: "merenje-za-prepravku",
    title: "Merenje za prepravku",
    category: "prepravke",
    image: "/images/service-alterations.jpg",
    alt: "Krojač uzima mere na garderobi klijentkinje",
    size: "landscape",
  },
  {
    id: "kostimi-radionica",
    title: "Kostimi u radionici",
    category: "kostimi",
    image: "/images/service-costumes.jpg",
    alt: "Kostimi na lutkama u radionici",
    size: "landscape",
  },
]

export type BeforeAfterPair = {
  id: string
  title: string
  category: string
  before: string
  after: string
  altBefore: string
  altAfter: string
}

export const beforeAfterPairs: BeforeAfterPair[] = [
  {
    id: "vencanica",
    title: "Venčanica",
    category: "Prilagođavanje po meri",
    before: "/images/service-bridal.jpg",
    after: "/images/work-bride-window.jpg",
    altBefore: "Venčanica na lutki pre prilagođavanja",
    altAfter: "Venčanica nakon prilagođavanja, nošena na mladoj",
  },
  {
    id: "odelo",
    title: "Muško odelo",
    category: "Krojenje i prepravka",
    before: "/images/work-suit-on-machine.jpg",
    after: "/images/work-men-blue.jpg",
    altBefore: "Sako na lutki u radionici",
    altAfter: "Muškarac u gotovom odelu",
  },
  {
    id: "svecana",
    title: "Svečana haljina",
    category: "Izrada po meri",
    before: "/images/process-sewing.jpg",
    after: "/images/work-bride-floral.jpg",
    altBefore: "Ručno šivenje bele tkanine",
    altAfter: "Gotova bela haljina sa cvetnim detaljima",
  },
]

export type Material = {
  name: string
  color: string
  image: string
  alt: string
  description: string
}

export const materials: Material[] = [
  {
    name: "Svila",
    color: "#7A2632",
    image: "/images/atelier-tools.jpg",
    alt: "Makaze na sjajnoj svilenoj tkanini",
    description:
      "Lagana, sjajna i zahtevna. Za venčanice, svečane haljine i detalje koji treba da se prelivaju na svetlosti.",
  },
  {
    name: "Čipka",
    color: "#D9CFC1",
    image: "/images/fabric-lace.jpg",
    alt: "Bela čipka sa cvetnim motivima",
    description:
      "Bira se po motivu i gustoći. Koristimo je kao glavni materijal ili završni sloj koji daje teksturu i dubinu.",
  },
  {
    name: "Lan",
    color: "#BBA98E",
    image: "/images/fabric-linen.jpg",
    alt: "Prirodna lanena tkanina",
    description:
      "Prirodan, prozračan i otporan. Odličan za košulje, pantalone i komade koji se nose često.",
  },
  {
    name: "Vuna",
    color: "#3E4B46",
    image: "/images/work-men-detail.jpg",
    alt: "Detalj vunenog sakoa",
    description:
      "Za sakoe, odela i kapute. Biramo granulaciju i težinu prema sezoni i nameni komada.",
  },
]

export type Testimonial = {
  quote: string
  name: string
  service: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Haljina je legla kao da je pravljena na moje telo — jer jeste. Prvi put da se na probi ne osećam kao da nešto treba popravljati.",
    name: "Marija J.",
    service: "Venčanica po meri",
  },
  {
    quote:
      "Odelo je bolje od svega što sam probao u radnjama. Mirna konsultacija, jasni rokovi i detalji kojih se niko ne bi setio.",
    name: "Nikola P.",
    service: "Odelo po meri",
  },
  {
    quote:
      "Prepravka je bila toliko čista da se ne vidi gde je počela. Kaput sada stoji kako treba.",
    name: "Jelena R.",
    service: "Prepravka kaputa",
  },
]

export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: "Kako da zakažem termin?",
    answer:
      "Najbrže kroz formu na stranici Kontakt: popunite osnovne podatke, a sajt otvara WhatsApp sa gotovom porukom koju samo pošaljete. Možete nas pozvati i telefonom ili pisati na email.",
  },
  {
    question: "Koliko traje izrada po meri?",
    answer:
      "Zavisi od modela, tkanine i broja proba. Okvirno: venčanice i svečane haljine 6–10 nedelja, muška odeća 3–6 nedelja, jednostavne prepravke 3–10 dana. Tačan rok dobijate na konsultaciji.",
  },
  {
    question: "Da li mogu da donesem svoju tkaninu?",
    answer:
      "Da. Ako imate tkaninu koju volite, donesite je na prvi termin. Ako nemate, pomažemo pri izboru materijala, boje i količine koja je potrebna za model.",
  },
  {
    question: "Koliko proba je potrebno?",
    answer:
      "Najčešće dve do tri probe, zavisno od složenosti komada. Cilj je da svaki detalj legne tačno pre finalne obrade — bolje je uraditi korekciju na vreme nego žuriti.",
  },
  {
    question: "Radite li hitne prepravke?",
    answer:
      "Po dogovoru. Ako imate događaj za nekoliko dana, javite se što pre kako bismo proverili da li smo u mogućnosti da prihvatimo termin.",
  },
  {
    question: "Kako se formira cena?",
    answer:
      "Cena zavisi od modela, utrošene tkanine, složenosti kroja i broja proba. Okvirnu procenu dobijate posle konsultacije, a konačnu potvrdu pre početka izrade.",
  },
  {
    question: "Da li radite po postojećem komadu?",
    answer:
      "Da. Možemo da napravimo kopiju komada koji vam odgovara, prilagodimo ga drugoj tkanini ili prepravimo postojeći komad po vašim merama.",
  },
  {
    question: "Da li popravljate rajferšluse i postavu?",
    answer:
      "Da, u okviru usluga prepravke. Zamenjujemo rajferšluse, dugmad, postavu i sitne delove, kao i druge popravke koje produžavaju život komada.",
  },
  {
    question: "Šta da donesem na prvi termin?",
    answer:
      "Fotografije i inspiraciju ako ih imate, tkaninu ukoliko je već imate, cipele i poddonene za probu, kao i datum događaja ili okvirni rok.",
  },
  {
    question: "Da li se mere uzimaju uživo?",
    answer:
      "Mere se najčešće uzimaju u ateljeu, jer je to najsigurniji način da komad dobro legne. Za posebne okolnosti možemo da se dogovorimo o drugom načinu na konsultaciji.",
  },
]

export const faqTeaser = faqs.slice(0, 4)

export const atelierHotspots = [
  {
    id: "tkanina",
    label: "Tkanina",
    position: [0.46, 0.66, 0.5] as [number, number, number],
    title: "Tkanina koja se pamti",
    text: "Svila, čipka, vuna ili lan — materijal biramo prema prilici, godišnjem dobu i načinu na koji želite da se komad ponaša. Uzorke gledamo i dodirujemo uživo, na svetlosti koja je najbliža onoj u kojoj ćete ga nositi.",
  },
  {
    id: "kroj",
    label: "Kroj",
    position: [-0.44, -0.12, 0.62] as [number, number, number],
    title: "Kroj koji prati telo",
    text: "Mere nisu samo brojevi. Pratimo držanje, ramena, struk i način na koji se krećete. Zato svaki komad dobija svoj kroj — i zato probe nisu formalnost, već deo izrade.",
  },
  {
    id: "ruka",
    label: "Ručni rad",
    position: [0.32, -0.72, 0.68] as [number, number, number],
    title: "Vreme u svakom šavu",
    text: "Deo posla radi mašina, ali završna obrada, detalji i mesta koja se ne vide rade se rukom. To je razlika između komada koji traje i komada koji samo izgleda dobro na prvi pogled.",
  },
] as const

export const quizOptions = {
  service: [
    {
      id: "vencanice-i-svecane-haljine" as ServiceSlug,
      label: "Venčanica ili svečana haljina",
      hint: "Za dan koji se pamti",
    },
    {
      id: "prepravke-i-sirenje" as ServiceSlug,
      label: "Prepravka ili širenje",
      hint: "Da omiljeni komad legne kako treba",
    },
    {
      id: "muska-odeca-po-meri" as ServiceSlug,
      label: "Muška odeća po meri",
      hint: "Odela, sakoi, košulje, pantalone",
    },
    {
      id: "kostimi-i-uniforme" as ServiceSlug,
      label: "Kostim ili uniforma",
      hint: "Scena, film, nastup, ugostiteljstvo",
    },
  ],
  deadline: [
    { id: "vreme", label: "Imam vremena", hint: "Dva meseca ili više" },
    { id: "mesec", label: "Mesec do dva", hint: "Umeren rok" },
    { id: "hitno", label: "Hitno mi je", hint: "Do dve nedelje" },
  ],
  fabric: [
    { id: "svoja", label: "Imam svoju tkaninu", hint: "Donesite je na termin" },
    { id: "savet", label: "Treba mi savet", hint: "Pomažemo pri izboru" },
    { id: "termin", label: "Odlučiću na terminu", hint: "Razgovaramo uživo" },
  ],
} as const
