export interface LifestylePillar {
  id: string;
  number: string;
  title: string;
  shortText: string;
  detail: string;
  focusPoints: string[];
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_NAME = "Praktijk Sanitas";

export const PILLARS: LifestylePillar[] = [
  {
    id: "voeding",
    number: "01",
    title: "Voeding",
    shortText:
      "Onbewerkte, volwaardige voeding als brandstof voor herstel, energie en stofwisseling.",
    detail:
      "Voeding beïnvloedt dagelijks je bloedsuiker, darmgezondheid en ontstekingsniveau. Samen kijken we naar een voedingspatroon dat medisch onderbouwd is én past in je gewone week.",
    focusPoints: [
      "Meer vezels, groenten en onbewerkte producten zonder strenge diëten",
      "Stabiele energie en bloedsuikerregulatie door slimme maaltijdopbouw",
      "Aandacht voor darmgezondheid en eetritme",
    ],
  },
  {
    id: "beweging",
    number: "02",
    title: "Beweging",
    shortText: "Haalbare dagelijkse beweging voor spierkracht, conditie en een helder hoofd.",
    detail:
      "Regelmatig bewegen verlaagt het risico op hart- en vaatziekten, verbetert insulinegevoeligheid en ondersteunt je stemming. Het gaat niet om topsport, maar om duurzame opbouw.",
    focusPoints: [
      "Zittijd doorbreken met realistische momenten op de dag",
      "Balans tussen duurinspanning, krachttraining en herstel",
      "Opbouw afgestemd op belastbaarheid en eventuele klachten",
    ],
  },
  {
    id: "slaap",
    number: "03",
    title: "Slaap & herstel",
    shortText: "Diepe nachtrust als fundament voor hormoonbalans, weerstand en concentratie.",
    detail:
      "Tijdens de slaap herstelt het zenuwstelsel en reguleert het lichaam stress- en hongerhormonen. We onderzoeken wat jouw slaapkwaliteit verstoort en herstellen je biologische ritme.",
    focusPoints: [
      "Natuurlijk dag- en nachtritme met lichtblootstelling en vaste tijden",
      "Praktische avondroutine om het zenuwstelsel tot rust te brengen",
      "Inzicht in factoren zoals cafeïne, schermen en werkdruk",
    ],
  },
  {
    id: "stress",
    number: "04",
    title: "Stress & veerkracht",
    shortText:
      "Chronische spanning herkennen en de balans tussen inspanning en ontspanning herstellen.",
    detail:
      "Langdurige stress houdt het lichaam in een constante staat van paraatheid. Met concrete technieken en grenzen verlagen we de fysieke stressrespons stap voor stap.",
    focusPoints: [
      "Ademhaling en korte herstelmomenten tijdens werkdagen",
      "Herkennen van vroege signalen van overbelasting",
      "Haalbare keuzes rond agenda, prikkels en rust",
    ],
  },
  {
    id: "verbinding",
    number: "05",
    title: "Sociale verbinding",
    shortText: "Betekenisvolle relaties en zingeving als bewezen beschermfactor voor gezondheid.",
    detail:
      "Onderzoek laat zien dat sociale steun en zingeving net zo zwaar wegen voor gezond ouder worden als lichamelijke factoren. We staan stil bij wat jou energie en steun geeft.",
    focusPoints: [
      "In kaart brengen van steun in werk- en privéomgeving",
      "Ruimte maken voor contacten en activiteiten die opladen",
      "Gewoonteverandering makkelijker maken samen met je omgeving",
    ],
  },
  {
    id: "middelen",
    number: "06",
    title: "Middelen & gewoonten",
    shortText: "Bewust omgaan met alcohol, roken, cafeïne en andere belastende patronen.",
    detail:
      "Kleine aanpassingen in middelengebruik leveren vaak verrassend snel winst op voor slaap, bloeddruk en herstel. We werken zonder oordeel aan haalbare alternatieven.",
    focusPoints: [
      "Inzicht in de invloed van alcohol en cafeïne op slaap en energie",
      "Begeleide afbouw of vervanging van hardnekkige gewoonten",
      "Duurzame gedragsverandering in kleine, werkbare stappen",
    ],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "Stap 1",
    title: "Kennismaking & volledige anamnese",
    description:
      "We nemen de tijd voor je medische voorgeschiedenis, klachten, energieverloop en dagelijkse realiteit.",
  },
  {
    step: "Stap 2",
    title: "Persoonlijk leefstijlplan",
    description:
      "Op basis van de zes pijlers kiezen we twee tot drie concrete aandachtspunten met de grootste gezondheidswinst.",
  },
  {
    step: "Stap 3",
    title: "Begeleiding & bijsturen",
    description:
      "In vervolgconsulten evalueren we wat werkt, meten we voortgang en passen we het plan aan je leven aan.",
  },
];

export type StepPlace = "locatie" | "online" | "email";

export interface TrackStep {
  number: number;
  title: string;
  places: StepPlace[];
  duration?: string;
  points: string[];
  /** Toon een link naar Fidlab bij deze stap */
  fidlab?: boolean;
}

export interface CareTrack {
  id: string;
  title: string;
  audience: string;
  intro: string;
  steps: TrackStep[];
}

export interface SingleConsultation {
  title: string;
  duration: string;
  places: StepPlace[];
  summary: string;
  note?: string;
}

export const FIDLAB_URL = "https://www.fidlab.be";

export const INTRO_CONSULTATION: SingleConsultation = {
  title: "Een oriënterende kennismaking",
  duration: "20 minuten",
  places: ["online"],
  summary:
    "Een kort gesprek, online of telefonisch, om je hulpvraag te bespreken en samen te bekijken of mijn aanpak past bij jouw situatie.",
};

export const CARE_TRACKS: CareTrack[] = [
  {
    id: "preventief",
    title: "Het preventief traject",
    audience: "Voor volwassenen vanaf 18 jaar",
    intro: "Je voelt je goed, maar wilt weten hoe je je gezondheid kunt optimaliseren.",
    steps: [
      {
        number: 1,
        title: "Gezondheidsvragenlijst",
        places: ["email"],
        points: ["Je vult vooraf een gezondheidsvragenlijst in, die je via e-mail ontvangt."],
      },
      {
        number: 2,
        title: "Eerste raadpleging",
        places: ["locatie"],
        duration: "30 minuten",
        points: [
          "We bespreken de ingevulde vragenlijst en voeren het nuchtere bloedonderzoek uit.",
          "Meestal werk ik hier met de Healthcheck van Fidlab.",
        ],
        fidlab: true,
      },
      {
        number: 3,
        title: "Tweede raadpleging",
        places: ["locatie", "online"],
        duration: "60 minuten",
        points: ["We bespreken de resultaten en vertalen ze naar gerichte adviezen."],
      },
    ],
  },
  {
    id: "uitgebreid",
    title: "Het uitgebreide begeleidingstraject",
    audience: "Voor volwassenen vanaf 18 jaar",
    intro: "Je hebt chronische klachten of een chronische ziekte en wilt hier dieper op ingaan.",
    steps: [
      {
        number: 1,
        title: "Voorbereiding",
        places: ["email"],
        points: [
          "Je vult een gezondheidsvragenlijst in en voegt, indien mogelijk, beschikbare onderzoeksresultaten toe, zoals recente laboresultaten, verslagen van specialisten en beeldvorming.",
        ],
      },
      {
        number: 2,
        title: "Eerste raadpleging",
        places: ["locatie"],
        duration: "45 tot 60 minuten",
        points: [
          "We bespreken de vragenlijst en je klachten.",
          "Blijkt het uit de voorafgaande analyse nodig of nuttig, dan voeren we de Healthcheck van Fidlab uit via een nuchter bloedonderzoek.",
        ],
        fidlab: true,
      },
      {
        number: 3,
        title: "Tweede raadpleging",
        places: ["locatie", "online"],
        duration: "60 minuten",
        points: ["We bespreken alle resultaten en maken haalbare doelen concreet."],
      },
    ],
  },
];

export interface TariffConsultation {
  label: string;
  amount: number;
  optional?: boolean;
}

export interface TariffTrack {
  id: string;
  title: string;
  description: string;
  consultations: TariffConsultation[];
  totals: {
    consultations: number;
    amount: number;
  }[];
}

export const TARIFF_TRACKS: TariffTrack[] = [
  {
    id: "preventief",
    title: "Preventief traject",
    description: "Een eerste kennismaking en gerichte begeleiding.",
    consultations: [
      { label: "Eerste raadpleging", amount: 30 },
      { label: "Tweede raadpleging", amount: 50 },
      { label: "Derde raadpleging", amount: 50, optional: true },
    ],
    totals: [
      { consultations: 2, amount: 80 },
      { consultations: 3, amount: 130 },
    ],
  },
  {
    id: "uitgebreid",
    title: "Uitgebreid begeleidingstraject",
    description: "Meer ruimte voor persoonlijke begeleiding en opvolging.",
    consultations: [
      { label: "Eerste raadpleging", amount: 75 },
      { label: "Tweede raadpleging", amount: 75 },
      { label: "Derde raadpleging", amount: 75, optional: true },
    ],
    totals: [
      { consultations: 2, amount: 150 },
      { consultations: 3, amount: 225 },
    ],
  },
];

export const TARIFF_INCLUDED = [
  "De voorbereiding van de raadpleging, waaronder het verwerken van de ingevulde medische vragenlijst en de vooraf bezorgde medische informatie.",
  "De gereserveerde tijd voor de persoonlijke raadpleging.",
  "De administratieve verwerking en opvolging van jouw dossier in een beveiligde medische omgeving.",
];

export const TARIFF_PAYMENT_PARAGRAPHS = [
  "Er wordt gewerkt volgens de derdebetalersregeling. Het vermelde tarief is het bedrag dat je zelf betaalt (remgeld en eventuele supplementen).",
  "De mutualiteit voorziet geen bijkomende terugbetaling van deze raadplegingen. Het aangerekende bedrag is dus volledig ten laste van jezelf.",
];

export const TARIFF_EXCLUSIONS = [
  {
    title: "Diagnostische onderzoeken:",
    description:
      "bijvoorbeeld bloedonderzoek. Deze kosten worden rechtstreeks door het labo aan jou aangerekend.",
  },
  {
    title: "Supplementen:",
    description:
      "eventuele voorgestelde voedingssupplementen of andere producten die je zelf aankoopt.",
  },
];

export const FOLLOW_UP_CONSULTATION: SingleConsultation = {
  title: "De vervolgraadpleging",
  duration: "30 tot 60 minuten",
  places: ["locatie", "online"],
  summary:
    "We bespreken de voortgang, lossen obstakels op en verankeren nieuwe stappen, zodat verandering blijvend wordt.",
  note: "Voor een vervolgraadpleging neem je zelf contact op.",
};

export const ON_SITE_NOTE =
  "‘Op locatie’ betekent in de praktijk of, als de afstand het toelaat, bij jou thuis.";

export const FAQS: FaqItem[] = [
  {
    question: "Wat is het verschil tussen integratieve geneeskunde en reguliere zorg?",
    answer:
      "Integratieve geneeskunde is een wetenschappelijk onderbouwde medische benadering die de oorzaak van chronische klachten aanpakt. Het vervangt reguliere zorg niet, maar vult deze aan — waar mogelijk in afstemming met je huisarts of specialist.",
  },
  {
    question: "Heb ik een verwijzing van de huisarts nodig?",
    answer:
      "Nee, je kunt zonder verwijzing een kennismaking of intake aanvragen. Als je al onder behandeling bent bij een arts, stemmen we veranderingen rond medicatie altijd zorgvuldig af.",
  },
  {
    question: "Voor welke klachten of doelen is integratieve geneeskunde geschikt?",
    answer:
      "Mensen komen onder meer voor vermoeidheid, slaapproblemen, langdurige stress, verhoogde bloeddruk of bloedsuiker, gewichtsbeheersing of preventief om vitaal te blijven.",
  },
  {
    question: "Kan ik ook online een consult volgen?",
    answer:
      "Ja. Zowel het kennismakingsgesprek als de intake en vervolgconsulten kunnen plaatsvinden op de praktijk of via een beveiligd videogesprek.",
  },
];

export const PRACTICE_INFO = {
  doctor: "Dokter Kaat Rosselle",
  address: "Heidekruidstraat 20, 8420 De Haan",
  phone: "",
  email: "dokterkaat@praktijksanitas.be",
  hours: "Maandag t/m vrijdag, op afspraak",
};

export const ABOUT_PARAGRAPHS: string[] = [
  "Ik was gedurende 36 jaar met volle overgave werkzaam als huisarts in Izegem (1985–2021). Met hart en ziel heb ik in deze lange en intensieve periode een brede klinische ervaring opgebouwd en vele patiënten mogen begeleiden in uiteenlopende levensfasen. De vertrouwensrelatie met mijn patiënten en de continuïteit van zorg stonden daarbij steeds centraal.",
  "Na mijn actieve loopbaan als huisarts groeide mijn interesse in de integratieve geneeskunde. Deze benadering richt zich niet uitsluitend op het onderdrukken van symptomen, maar tracht vooral de onderliggende oorzaken van klachten te begrijpen. Hierbij wordt de patiënt benaderd als een geheel, met aandacht voor lichamelijke, psychische en omgevingsfactoren.",
  "Deze verruimde kijk op gezondheid vormt vandaag een belangrijke aanvulling op mijn klassieke medische achtergrond en bepaalt mijn huidige manier van denken en werken binnen de geneeskunde.",
];

export const ABOUT_WORKING_NOTE =
  "Ik werk met deze visie zowel vanuit een praktijk als online. Het is wel nuttig dat in ieder geval het eerste contact in de praktijk kan doorgaan. Dit geeft de mogelijkheid om uw ID in te lezen, en enkele standaardparameters (gewicht, bloeddruk, buikomtrek,…) in uw dossier op te nemen.";
/** Keuzes in het contactformulier; namen gelijk aan de vormen van begeleiding op Aanpak. */
export const CONTACT_TOPICS = [
  "Algemene vraag",
  "Een oriënterende kennismaking",
  "Het preventief traject",
  "Het uitgebreide begeleidingstraject",
  "De vervolgraadpleging",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];
