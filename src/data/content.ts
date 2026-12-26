export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
  isIllustrative: boolean;
  aspectClass: string;
  objectPosition?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  description: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_CONTENT = {
  eyebrow: 'Siuvimo ateljė · Kaunas',
  headline: 'Drabužių taisymas ir siuvimas su dėmesiu kiekvienai detalei',
  supportingText:
    'IDEALISTE ATELIER – vieta, kur drabužiams suteikiama tobulesnė forma. Kruopštus taisymas, individualus pritaikymas ir elegantiški siuvimo sprendimai Kauno centre.',
  primaryCta: 'Susisiekti dėl paslaugos',
  secondaryCta: 'Peržiūrėti paslaugas',
  locationLine: 'I. Kanto g. 18, Kaunas',
  imageSrc: '/src/assets/images/hero_atelier_scene_1798271038867.jpg',
  imageAlt:
    'Šviesi siuvimo ateljė su natūraliu lango apšvietimu, vilnos audiniu, žalvario žirklėmis ir drabužiu ant manekeno',
};

export const ABOUT_CONTENT = {
  eyebrow: 'Apie ateljė',
  heading: 'Apie IDEALISTE ATELIER',
  paragraph:
    'IDEALISTE ATELIER – drabužių taisymo ir siuvimo ateljė Kauno centre. Čia svarbus kiekvienas audinys, siūlė ir individualus drabužio pritaikymas. Padėsime įvertinti galimus taisymo sprendimus ir išsirinkti tinkamą variantą.',
  secondaryParagraph:
    'Kiekvieną užsakymą pradedame nuo ramios apžiūros ir aiškaus pokalbio: įvertiname drabužio konstrukciją, aptariame, kaip korekcija pakeis siluetą, ir sutariame praktišką sprendimą be nereikalingų pažadų.',
  values: [
    {
      title: 'Kruopštumas',
      description: 'Atidus darbas su siūlėmis, kraštais ir audinio kritimu.',
    },
    {
      title: 'Individualus pritaikymas',
      description: 'Korekcijos derinamos prie jūsų kūno proporcijų ir dėvėjimo įpročių.',
    },
    {
      title: 'Dėmesys audiniui',
      description: 'Parenkami siūlai ir apdirbimo būdai, tinkami konkrečiai medžiagai.',
    },
    {
      title: 'Aiški komunikacija',
      description: 'Sprendimai, kaina ir terminas aptariami prieš pradedant darbus.',
    },
  ],
  imageSrc: '/src/assets/images/about_tailor_working_1798271039208.jpg',
  imageAlt: 'Siuvėja kruopščiai formuoja ir prisega vilnonio švarko siluetą ant manekeno',
};

export const CRAFTSMANSHIP_CONTENT = {
  eyebrow: 'Darbo filosofija',
  heading: 'Meistrystė slypi detalėse',
  lead: 'Apgalvotas taisymas leidžia drabužiams patogiai priglusti ir prailgina mėgstamų daiktų tarnavimo laiką. Dažnai didžiausią skirtumą sukuria tiksli, beveik nematoma detalė.',
  items: [
    {
      id: 'audiniu-teksturos',
      index: '01',
      title: 'Audinių tekstūros',
      caption: 'Kiekviena medžiaga — nuo švelnios vilnos iki lino ar šilko — reikalauja skirtingo siūlo, adatos ir apdirbimo.',
      src: '/src/assets/images/craft_fabric_textures_1798271039532.jpg',
      alt: 'Natūralių vilnos, lino, šilko ir tvido audinių pavyzdžiai šiltoje dienos šviesoje',
    },
    {
      id: 'tikslios-siules',
      index: '02',
      title: 'Tikslios siūlės',
      caption: 'Tvarkingai išbaigta siūlė išsaugo drabužio charakterį ir padeda korekcijai atrodyti natūraliai.',
      src: '/src/assets/images/craft_precision_stitching_1798271039062.jpg',
      alt: 'Kruopšti rankinė siūlė šilko siūlu palei švelnaus vilnos palto kraštą',
    },
    {
      id: 'individualus-pritaikymas',
      index: '03',
      title: 'Individualus pritaikymas',
      caption: 'Šviesos ir matavimo metu tiksliai suderinamos proporcijos, kad drabužis nevaržytų judesių.',
      src: '/src/assets/images/service_dress_alteration_1798271039668.jpg',
      alt: 'Suknelės liemens ir silueto derinimas smeigtukais ant manekeno dienos šviesoje',
    },
  ],
};

export const WHY_US_ITEMS = [
  {
    index: '01',
    title: 'Individualus požiūris',
    description:
      'Kiekvienas drabužis turi savo konstrukciją, o kiekvienas klientas — skirtingus poreikius. Sprendimą parenkame apžiūrėję gaminį gyvai.',
  },
  {
    index: '02',
    title: 'Kruopštus atlikimas',
    description:
      'Siekis — tvarkingos siūlės, išlaikytos proporcijos ir pagarba originaliam drabužio dizainui bei audiniui.',
  },
  {
    index: '03',
    title: 'Praktiniai sprendimai',
    description:
      'Jei tam tikras taisymas nėra tikslingas ar gali pažeisti audinį, atvirai tai pasakome ir aptariame alternatyvas.',
  },
  {
    index: '04',
    title: 'Patogi vieta Kauno centre',
    description:
      'Ateljė įsikūrusi I. Kanto g. 18, todėl drabužius patogu atnešti pakeliui į darbus ar kasdienius susitikimus.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Susisiekite',
    description: 'Paskambinkite arba trumpai aprašykite, kokį drabužį norėtumėte pataisyti ar pritaikyti.',
  },
  {
    number: '02',
    title: 'Atvykite į ateljė',
    description: 'Atsineškite drabužį apžiūrai ir matavimui. Prireikus kartu su juo turėkite avalynę ar derinamą aprangą.',
  },
  {
    number: '03',
    title: 'Suderinkite darbus',
    description: 'Aptarsime galimus sprendimus, darbo apimtį, preliminarią kainą ir atlikimo terminą.',
  },
  {
    number: '04',
    title: 'Atsiimkite drabužį',
    description: 'Sutartu laiku atsiimkite tvarkingai pataisytą ir jūsų proporcijoms pritaikytą drabužį.',
  },
];

/**
 * Gallery uses illustrative editorial photographs until genuine client-approved
 * atelier portfolio images are supplied. Replace `src`, `caption`, and set
 * `isIllustrative: false` as real photos are added.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'galerija-kostiumas',
    src: '/src/assets/images/service_suit_tailoring_1798271040113.jpg',
    alt: 'Iliustracinė nuotrauka: vilnonis švarkas su daigstymo siūlėmis ant siuvimo stalo',
    title: 'Kostiumų koregavimas ir proporcijos',
    category: 'Kostiumai',
    caption: 'Rankovių, liemens ir atvartų linijos derinimas. Iliustracinė redakcinė nuotrauka.',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'galerija-suknele',
    src: '/src/assets/images/service_dress_alteration_1798271039668.jpg',
    alt: 'Iliustracinė nuotrauka: šilkinė suknelė ant lininio manekeno',
    title: 'Suknelių pritaikymas',
    category: 'Suknelės',
    caption: 'Audinio kritimo ir liemens linijos formavimas. Iliustracinė redakcinė nuotrauka.',
    isIllustrative: true,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 25%',
  },
  {
    id: 'galerija-siules',
    src: '/src/assets/images/craft_precision_stitching_1798271039062.jpg',
    alt: 'Iliustracinė nuotrauka: rankinis drabužio apačios siuvimas',
    title: 'Smulkios rankinės siūlės',
    category: 'Meistrystė',
    caption: 'Subtilus drabužio krašto sutvarkymas šilko siūlu. Iliustracinė redakcinė nuotrauka.',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'galerija-svarkas',
    src: '/src/assets/images/about_tailor_working_1798271039208.jpg',
    alt: 'Iliustracinė nuotrauka: švarko matavimas ant manekeno',
    title: 'Švarko silueto formavimas',
    category: 'Siuvimas',
    caption: 'Pečių ir atvartų tikrinimas prieš galutinį susiuvimą. Iliustracinė redakcinė nuotrauka.',
    isIllustrative: true,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 20%',
  },
  {
    id: 'galerija-audiniai',
    src: '/src/assets/images/craft_fabric_textures_1798271039532.jpg',
    alt: 'Iliustracinė nuotrauka: natūralių audinių pavyzdžiai',
    title: 'Natūralių audinių parinkimas',
    category: 'Audiniai',
    caption: 'Kašmyras, linas, vilna ir tvidas neutralioje paletėje. Iliustracinė redakcinė nuotrauka.',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'galerija-atelje',
    src: '/src/assets/images/hero_atelier_scene_1798271038867.jpg',
    alt: 'Iliustracinė nuotrauka: siuvimo ateljė atmosfera dienos šviesoje',
    title: 'Ateljė darbo aplinka',
    category: 'Ateljė',
    caption: 'Rami darbo erdvė su matavimo juosta ir siuvėjo įrankiais. Iliustracinė redakcinė nuotrauka.',
    isIllustrative: true,
    aspectClass: 'aspect-[16/9]',
  },
];

/**
 * Optional Before & After section stays hidden until authentic paired photos
 * of completed atelier alterations are provided here.
 */
export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'kaina',
    question: 'Kiek kainuoja drabužių taisymas?',
    answer:
      'Kaina priklauso nuo drabužio tipo, audinio sudėtingumo ir reikalingų darbų apimties. Tikslią kainą visada aptariame apžiūrėję drabužį ateljė, prieš pradedant taisymo darbus.',
  },
  {
    id: 'kelnys',
    question: 'Ar galima sutrumpinti kelnes?',
    answer:
      'Taip, kelnių trumpinimas yra viena dažniausių paslaugų. Rekomenduojame atsinešti avalynę, su kuria dažniausiai dėvite kelnes, kad ilgį nustatytume tiksliai.',
  },
  {
    id: 'sukneles',
    question: 'Ar taisote vakarines sukneles?',
    answer:
      'Suknelių taisymo galimybės priklauso nuo audinio, sluoksnių ir dekoro (pavyzdžiui, nėrinių ar karoliukų). Kviečiame paskambinti arba atvykti su suknele, kad įvertintume konkretų modelį.',
  },
  {
    id: 'kostiumas',
    question: 'Ar galima pakoreguoti kostiumą?',
    answer:
      'Taip, galimos įvairios švarko ir kostiuminių kelnių korekcijos. Sudėtingesnių pakeitimų (pavyzdžiui, pečių linijos) galimybę įvertiname gyvos apžiūros metu.',
  },
  {
    id: 'trukme',
    question: 'Kiek laiko trunka drabužių taisymas?',
    answer:
      'Darbų trukmė priklauso nuo taisymo sudėtingumo ir esamo ateljė užimtumo. Orientacinį atsiėmimo laiką visada suderiname priimdami užsakymą.',
  },
  {
    id: 'vizitas',
    question: 'Ar reikia iš anksto susitarti dėl vizito?',
    answer:
      'Užsukti galite nurodytu darbo laiku, tačiau dėl ilgesnės konsultacijos, individualaus siuvimo ar proginio drabužio matavimo rekomenduojame iš anksto paskambinti.',
  },
  {
    id: 'audinys',
    question: 'Ar galima atvykti su savo audiniu?',
    answer:
      'Taip, galite atvykti su turimu audiniu arba pasitarti prieš jį įsigyjant. Apžiūrėję medžiagą padėsime įvertinti, ar ji tinkama jūsų sumanytam drabužio modeliui.',
  },
];
