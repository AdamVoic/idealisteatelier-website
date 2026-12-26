export type ServiceMotif =
  | 'mending'
  | 'tapering'
  | 'hemming'
  | 'dress'
  | 'suit'
  | 'bespoke'
  | 'outerwear'
  | 'zipper';

export interface AtelierService {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  /**
   * Internal editorial flag for the atelier owner to confirm exact scope before publishing.
   * Not displayed as a technical badge to website visitors.
   */
  requiresOwnerConfirmation: boolean;
  availabilityNote?: string;
  featured: boolean;
  image?: string;
  imageAlt?: string;
  imageObjectPosition?: string;
  motif: ServiceMotif;
  examples: string[];
  whatToBring: string[];
}

export const ATELIER_SERVICES: AtelierService[] = [
  {
    id: 'drabuziu-taisymas',
    index: '01',
    title: 'Drabužių taisymas',
    shortDescription: 'Siūlių atnaujinimas, smulkių įplyšimų sutvarkymas ir kruopštus dėvimos aprangos atstatymas.',
    fullDescription:
      'Kiekvienas drabužis apžiūrimas individualiai, įvertinant audinio struktūrą, nusidėvėjimo pobūdį ir geriausią estetinį taisymo būdą. Tikslas – kad pataisyta vieta atrodytų tvarkingai, o drabužis vėl džiugintų kasdien.',
    requiresOwnerConfirmation: false,
    featured: true,
    image: '/src/assets/images/craft_precision_stitching_1798271039062.jpg',
    imageAlt: 'Rankomis atliekama subtili siūlė šilko siūlu taisant vilnonį drabužį',
    imageObjectPosition: 'center center',
    motif: 'mending',
    examples: [
      'Prasiirusių ar susilpnėjusių siūlių tvarkymas',
      'Smulkių įplyšimų ir dėvėjimo žymių taisymas',
      'Sagų, kabliukų ir kitų smulkių detalių tvirtinimas',
      'Pamušalo atnaujinimas ar dalinis taisymas',
    ],
    whatToBring: [
      'Švarų, sausą drabužį, kad būtų patogu tiksliai įvertinti audinį',
      'Atsargines sagas ar originalias detales, jei jas išsaugojote',
      'Trumpą pastabą, kurios vietos jums atrodo probleminės',
    ],
  },
  {
    id: 'sukneliu-taisymas',
    index: '02',
    title: 'Suknelių taisymas',
    shortDescription: 'Kasdienių ir proginių suknelių ilgio reguliavimas, pritaikymas figūrai ir silueto korekcijos.',
    fullDescription:
      'Suknelės forma priklauso nuo milimetrų. Ateljė kruopščiai įvertiname audinio kritimą, siūlių linijas bei petnešėlių ilgį, kad suknelė natūraliai priglustų ir išliktų patogi judant.',
    requiresOwnerConfirmation: true,
    availabilityNote: 'Dėl sudėtingo dekoro, nėrinių ar proginių suknelių taisymo kviečiame iš anksto pasitarti su ateljė.',
    featured: true,
    image: '/src/assets/images/service_dress_alteration_1798271039668.jpg',
    imageAlt: 'Šviesaus šilko suknelė ant manekeno ruošiama individualiam pritaikymui',
    imageObjectPosition: 'center 25%',
    motif: 'dress',
    examples: [
      'Suknelės ilgio trumpinimas išlaikant originalų kritimą',
      'Liemens ir krūtinės srities pritaikymas figūrai',
      'Petnešėlių ir rankovių ilgio koregavimas',
      'Smulkios silueto korekcijos išlaikant proporcijas',
    ],
    whatToBring: [
      'Būtinai atsineškite avalynę, kurią planuojate avėti su suknele',
      'Apatinius drabužius, su kuriais suknelę vilkėsite progos metu',
      'Diržą ar kitus aksesuarus, jei jie keičia liemens aukštį',
    ],
  },
  {
    id: 'kostiumu-koregavimas',
    index: '03',
    title: 'Kostiumų koregavimas',
    shortDescription: 'Švarkų ir kostiumų rankovių, liemens bei bendros proporcijos tikslus pritaikymas.',
    fullDescription:
      'Gerai pritaikytas kostiumas išsiskiria švaria pečių linija, tvarkingu rankovių ilgiu ir subalansuotu siluetu. Prieš pradedant darbus, detaliai aptariame galimas korekcijas ir drabužio konstrukcijos ypatumus.',
    requiresOwnerConfirmation: true,
    availabilityNote: 'Sudėtingesnės pečių ar atvartų korekcijos vertinamos individualiai atvykus į ateljė.',
    featured: true,
    image: '/src/assets/images/service_suit_tailoring_1798271040113.jpg',
    imageAlt: 'Tamsios vilnos švarkas ant siuvimo stalo su daigstymo siūlėmis ir žalvario žirklėmis',
    imageObjectPosition: 'center center',
    motif: 'suit',
    examples: [
      'Švarko rankovių ilgio koregavimas',
      'Švarko liemens siaurinimas arba švelnus praplatinimas',
      'Kostiuminių kelnių ilgio ir pločio pritaikymas',
      'Smulkūs pamušalo bei sagų tvarkymo darbai',
    ],
    whatToBring: [
      'Marškinius, kuriuos dažniausiai dėvite po švarku',
      'Batus, su kuriais avėsite kostiumą',
      'Visą kostiumo komplektą, kad proporcijos būtų vertinamos kartu',
    ],
  },
  {
    id: 'individualus-siuvimas',
    index: '04',
    title: 'Individualus siuvimas',
    shortDescription: 'Konsultacijos dėl individualaus drabužių siuvimo, fasono parinkimo ir audinio pritaikymo.',
    fullDescription:
      'Individualus siuvimas leidžia sukurti drabužį, tiksliai atitinkantį jūsų kūno proporcijas ir kasdienius ar proginius poreikius. Susitikimo metu aptariame norimą siluetą, audinio savybes ir galimus įgyvendinimo žingsnius.',
    requiresOwnerConfirmation: true,
    availabilityNote: 'Dėl konkretaus gaminio siuvimo galimybės ir audinio tinkamumo kviečiame pasikonsultuoti telefonu arba ateljė.',
    featured: true,
    image: '/src/assets/images/about_tailor_working_1798271039208.jpg',
    imageAlt: 'Siuvėjos rankos prisega vilnonio švarko detales ant lininio manekeno',
    imageObjectPosition: 'center 20%',
    motif: 'bespoke',
    examples: [
      'Pirminė modelio ir proporcijų konsultacija',
      'Audinio savybių įvertinimas pasirinktam fasonui',
      'Drabužio matavimai ir pritaikymo etapai',
      'Klasikinių siluetų kūrimas pagal individualų poreikį',
    ],
    whatToBring: [
      'Idėjų pavyzdžius ar nuotraukas, jei turite konkrečią viziją',
      'Savo audinį, jei jau jį įsigijote (arba pasitarkite prieš perkant)',
      'Mėgstamą panašaus stiliaus drabužį, kurio patogumas jums patinka',
    ],
  },
  {
    id: 'drabuziu-siaurinimas-platinimas',
    index: '05',
    title: 'Drabužių siaurinimas ir platinimas',
    shortDescription: 'Silueto koregavimas pagal jūsų figūros proporcijas išlaikant tvarkingą drabužio formą.',
    fullDescription:
      'Net ir kokybiškas drabužis ne visada tiksliai atitinka figūrą. Siaurinant ar platinant įvertiname siūlių atsargas ir audinio elastingumą, kad pakeitimas atrodytų natūraliai ir nevaržytų judesių.',
    requiresOwnerConfirmation: false,
    featured: false,
    motif: 'tapering',
    examples: [
      'Liemens ir klubų srities siaurinimas',
      'Šoninių siūlių koregavimas palaidinėms, sijonams ir kelnėms',
      'Dalinis praplatinimas, kai leidžia siūlės užlaida',
      'Rankovių pločio pritaikymas',
    ],
    whatToBring: [
      'Drabužį švarų, pasiruošusį matavimui',
      'Įprastus apatinius drabužius, kuriuos dėvite su šiuo gaminiu',
      'Avalynę, jei korekcija susijusi su bendra proporcija',
    ],
  },
  {
    id: 'kelniu-trumpinimas',
    index: '06',
    title: 'Kelnių trumpinimas',
    shortDescription: 'Tikslus klasikinių, kasdienių kelnių bei džinsų ilgio reguliavimas išlaikant tvarkingą apačią.',
    fullDescription:
      'Tinkamas kelnių ilgis suteikia visam deriniui švarumo ir elegancijos. Parenkame apačios apdirbimo būdą pagal audinį – nuo nematomos rankinės siūlės iki tvarkingo originalaus krašto išsaugojimo.',
    requiresOwnerConfirmation: false,
    featured: false,
    motif: 'hemming',
    examples: [
      'Klasikinių vilnonių ir kostiuminių kelnių trumpinimas',
      'Džinsų ir medvilninių kelnių ilgio koregavimas',
      'Apačios užlenkimo būdo parinkimas pagal audinio storį',
      'Laisvo ar siaurėjančio krašto proporcijų išlaikymas',
    ],
    whatToBring: [
      'Batus, su kuriais dažniausiai avėsite šias kelnes',
      'Diržą, jei jis keičia kelnių nusileidimą ant liemens',
      'Kitas puikiai tinkančio ilgio kelnes, jei norite palyginti',
    ],
  },
  {
    id: 'paltu-ir-striukiu-taisymas',
    index: '07',
    title: 'Paltų ir striukių taisymas',
    shortDescription: 'Viršutinių drabužių rankovių, ilgio, pamušalo ir prigludimo koregavimas.',
    fullDescription:
      'Viršutiniai drabužiai turi išlaikyti struktūrą ir patogumą dėvint sluoksniais. Apžiūrime audinio tankį, pašiltinimą ir pamušalą bei pasiūlome praktišką taisymo sprendimą.',
    requiresOwnerConfirmation: true,
    availabilityNote: 'Dėl pūkinių striukių, odos ar storų žieminių paltų taisymo galimybės teiraukitės iš anksto.',
    featured: false,
    motif: 'outerwear',
    examples: [
      'Palto rankovių ir apačios trumpinimas',
      'Pamušalo atstatymas arba pakeitimas',
      'Prasiirusių kišenių ir siūlių sutvarkymas',
      'Sagų sutvirtinimas ir bendras pritaikymas figūrai',
    ],
    whatToBring: [
      'Megztinį ar švarką, kurį dažniausiai vilkite po paltu',
      'Atsargines sagas ar audinio gabalėlį, jei turite',
      'Švarų, sausą viršutinį drabužį',
    ],
  },
  {
    id: 'uztrauktuku-keitimas',
    index: '08',
    title: 'Užtrauktukų keitimas',
    shortDescription: 'Sugedusių užtrauktukų pakeitimas naujais, pritaikytais prie drabužio audinio ir paskirties.',
    fullDescription:
      'Sugedęs užtrauktukas dar nereiškia, kad drabužį reikia atidėti į šalį. Parinkus tinkamo ilgio ir atspalvio furnitūrą, užtrauktukas įsiuvamas tvarkingai ir harmoningai dera prie originalios siūlės.',
    requiresOwnerConfirmation: true,
    availabilityNote: 'Dėl konkretaus užtrauktuko tipo ir spalvos parinkimo geriausia pasitarti atnešus drabužį.',
    featured: false,
    motif: 'zipper',
    examples: [
      'Klasikinių ir džinsinių kelnių užtrauktukų keitimas',
      'Sijonų ir suknelių paslėptų užtrauktukų keitimas',
      'Striukių bei megztinių užtrauktukų atnaujinimas',
      'Įvertinimas, ar pakanka pakeisti slankiklį',
    ],
    whatToBring: [
      'Drabužį su originaliu užtrauktuku, kad būtų tiksliai parinktas ilgis',
      'Naują užtrauktuką, jei jau įsigijote tinkamą spalvą ir tipą',
      'Trumpą paaiškinimą, kaip užtrauktukas sugedo',
    ],
  },
];

export const INQUIRY_SERVICE_OPTIONS = [
  'Drabužių taisymas',
  'Siaurinimas',
  'Trumpinimas',
  'Suknelės koregavimas',
  'Kostiumo koregavimas',
  'Individualus siuvimas',
  'Kita',
] as const;
