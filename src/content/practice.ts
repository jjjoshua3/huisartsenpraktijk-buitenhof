/**
 * Alle patiëntteksten op één plek.
 * Het team past dit bestand aan. De pagina's lezen hieruit.
 */

export const practice = {
  name: "Huisartsenpraktijk Buitenhof",
  shortName: "Buitenhof",
  phoneDisplay: "010 421 40 77",
  phoneTel: "+31104214077",
  email: "centraal@hapbuitenhof.nl",
  street: "Niels Bohrplaats 9",
  postalCode: "3068 JK",
  city: "Rotterdam",
  mapsUrl:
    "https://maps.google.com/?q=Niels+Bohrplaats+9,+3068+JK+Rotterdam",
  hoursLabel: "Werkdagen van 08:00 tot 17:00 uur",
  hoursShort: "08:00 tot 17:00",
  lunchTitle: "Lunchpauze",
  lunch:
    "Tussen 12:00 en 13:00 uur is de toegangsdeur gesloten. Voor spoed blijft de praktijk bereikbaar via het telefonisch keuzemenu.",
  hapName: "Huisartsenpost IJsselland",
  hapPlace: "Spoedplein IJsselland, bij het IJsselland Ziekenhuis",
  hapAddress: "Prins Constantijnweg 2, 2906 ZC Capelle aan den IJssel",
  hapPhoneDisplay: "010 279 92 62",
  hapPhoneTel: "+31102799262",
  hapUrl: "https://www.huisartsenpostenrijnmond.nl",
  hapUrlLabel: "huisartsenpostenrijnmond.nl",
  portalUrl: "https://www.mijngezondheid.net",
  portalLabel: "www.mijngezondheid.net",
} as const;

export const navItems = [
  { to: "/", label: "Home", exact: true },
  { to: "/mijn-gezondheid", label: "Afspraak", exact: false },
  { to: "/praktijk", label: "Praktijk", exact: false },
  { to: "/contact", label: "Contact", exact: false },
  { to: "/zorgmail", label: "Zorgmail", exact: false },
] as const;

export type TeamPerson = {
  name: string;
  role: string;
  note?: string;
  photo?: string;
};

export const doctorsVervat: TeamPerson[] = [
  {
    name: "Elleke Vervat",
    role: "Huisarts",
    photo: "/media/team/elleke.jpg",
  },
  {
    name: "Alwine Kist",
    role: "Waarnemend huisarts",
    photo: "/media/team/alwine.jpg",
    note: "Vanaf januari 2027 in een associatie tot maatschap met Elleke Vervat.",
  },
];

export const doctorsDeBont: TeamPerson[] = [
  {
    name: "Leonie de Bont",
    role: "Huisarts",
    photo: "/media/team/leonie.jpg",
    note: "Regelmatig afwezig vanwege een opleiding. Collega's nemen de zorg over.",
  },
  {
    name: "Lisa Nijland",
    role: "Waarnemend huisarts",
    photo: "/media/team/lisa.jpg",
    note: "Met zwangerschapsverlof tot begin april 2027. Cordula Felix neemt waar.",
  },
  {
    name: "Cordula Felix",
    role: "Waarnemend huisarts",
    note: "Bekend gezicht in de praktijk. Neemt waar tijdens het verlof van Lisa Nijland.",
  },
];

export const homeDoctors: TeamPerson[] = [
  doctorsVervat[0],
  doctorsVervat[1],
  doctorsDeBont[0],
  doctorsDeBont[1],
];

export const assistants: TeamPerson[] = [
  {
    name: "Evelien Huveneers",
    role: "Doktersassistente",
    photo: "/media/team/evelien.jpg",
  },
  { name: "Tamara", role: "Doktersassistente", photo: "/media/team/tamara.jpg" },
  {
    name: "Kim van Gent",
    role: "Doktersassistente",
    photo: "/media/team/kim.jpg",
  },
];

export const support: TeamPerson[] = [
  {
    name: "Patricia Ketting",
    role: "Praktijkondersteuner somatiek en praktijkmanager",
    photo: "/media/team/patricia.jpg",
  },
  {
    name: "Tamara Spruit",
    role: "Praktijkondersteuner somatiek",
    photo: "/media/team/tamara-spruit.jpg",
  },
  {
    name: "Hamda Sanders-Dahir",
    role: "Praktijkondersteuner geestelijke gezondheidszorg",
    photo: "/media/team/hamda.jpg",
  },
  {
    name: "Kim de Ruiter",
    role: "Praktijkondersteuner geestelijke gezondheidszorg",
    photo: "/media/team/kim-de-ruiter.jpg",
  },
  {
    name: "Henryke Hak",
    role: "Praktijkondersteuner geestelijke gezondheidszorg",
    photo: "/media/team/henryke.jpg",
  },
];

export const buildingPartners = [
  {
    name: "Fysio4you",
    people: "Michiel Mentink, Jelle Visser en Anne van Duin, fysiotherapeuten",
  },
  {
    name: "Fit for Foodies",
    people: "Femke van Liere, diëtist",
  },
  {
    name: "Podotherapie Hermanns",
    people: "Podotherapie in hetzelfde gebouw",
  },
];

export type NewsItem = {
  id: string;
  when: string;
  title: string;
  body: string;
};

export const news: NewsItem[] = [
  {
    id: "maatschap",
    when: "Januari 2027",
    title: "Praktijk Vervat wordt Vervat en Kist",
    body: "Vanaf januari 2027 gaat Huisartsenpraktijk Vervat verder onder de naam Huisartsenpraktijk Vervat en Kist. Elleke Vervat en Alwine Kist werken al lang samen. Die samenwerking wordt dan officieel een associatie tot maatschap. Voor u verandert er weinig. Beide huisartsen blijven de zorg doen, op hetzelfde adres.",
  },
  {
    id: "lunch",
    when: "Elke werkdag",
    title: "Deur dicht tijdens de lunch",
    body: "Tussen 12:00 en 13:00 uur blijft de toegangsdeur dicht, zodat de medewerkers kunnen pauzeren. Belt of komt u voor iets dat kan wachten, doe dat dan op een ander moment. Bij spoed blijft de praktijk telefonisch bereikbaar. Volg het keuzemenu.",
  },
  {
    id: "lisa",
    when: "Tot begin april 2027",
    title: "Zwangerschapsverlof Lisa Nijland",
    body: "Lisa Nijland is met zwangerschapsverlof tot begin april 2027. Zij verwacht eind december haar tweede dochter. Cordula Felix neemt de zorg waar. Cordula is een bekend gezicht in de praktijk.",
  },
  {
    id: "leonie",
    when: "Komende tijd",
    title: "Leonie de Bont volgt een opleiding",
    body: "Leonie de Bont volgt een opleiding bij het NHG over supervisie en coaching. Daardoor is zij ongeveer twee en een half jaar regelmatig afwezig, voor bijeenkomsten en stages. De zorg gaat naar collega's die u kent. De praktijk blijft bereikbaar.",
  },
];

export const patientActions = [
  {
    id: "afspraak",
    title: "Afspraak maken",
    text: "Voor de huisarts of het assistentespreekuur, als het kan wachten. U plant zelf een moment via MijnGezondheid.net, met DigiD.",
  },
  {
    id: "uitslagen",
    title: "Uitslagen bekijken",
    text: "Laboratoriumuitslagen staan online zodra een arts ze heeft bekeken en vrijgegeven.",
  },
  {
    id: "medicatie",
    title: "Herhaalmedicatie aanvragen",
    text: "Vraag medicatie aan die u al gebruikt. Doe dit op tijd, niet op de dag dat de voorraad op is.",
  },
  {
    id: "dossier",
    title: "Medische gegevens inzien",
    text: "Bekijk adviezen, uitslagen en uw medicijnlijst. Handig als voorbereiding op een gesprek.",
  },
] as const;

export const goodToKnow = [
  {
    title: "Afspraak",
    text: "Een bezoek duurt 15 minuten. Denkt u meer tijd nodig te hebben, zeg dat dan bij het maken van de afspraak. Kunt u niet komen, meld u dan zo snel mogelijk af.",
  },
  {
    title: "Huisbezoek",
    text: "Kunt u om medische redenen niet naar de praktijk komen, vraag de assistente dan of de huisarts langskomt. Bel daarvoor vóór 11:00 uur. Het bezoek is tussen 12:00 en 14:30 uur.",
  },
  {
    title: "Urine",
    text: "Inleveren kan elke werkdag vóór 11:00 uur, in een potje dat u gratis bij de praktijk ophaalt. Lever ook het formulier van de balie in, met uw naam, geboortedatum en klachten. Voor de uitslag belt u na 14:00 uur.",
  },
  {
    title: "Herhaalrecept",
    text: "Via het keuzemenu van 010 421 40 77, of via MijnGezondheid.net. De medicatie ligt na twee werkdagen klaar bij uw apotheek.",
  },
  {
    title: "Vragen die kunnen wachten",
    text: "Die stelt u niet meer per gewone mail, maar als e-consult via MijnGezondheid.net of de app MedGemak. Zo kunt u ook een uitslag opvragen.",
  },
  {
    title: "Bij de assistente",
    text: "Uitstrijkjes en kleine ingrepen gaan alleen op bepaalde dagen. Zeg dat bij het maken van de afspraak. De assistentes doen ook injecties, oren uitspuiten en bloedsuiker meten, op afspraak.",
  },
] as const;

export const subjects = [
  { value: "afspraak", label: "Afspraak of spreekuur" },
  { value: "medicatie", label: "Herhaalmedicatie" },
  { value: "administratie", label: "Administratie" },
  { value: "anders", label: "Andere vraag die kan wachten" },
] as const;

export type SubjectValue = (typeof subjects)[number]["value"];
