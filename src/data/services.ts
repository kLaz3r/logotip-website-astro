import type { ImageMetadata } from "astro";
import notebooksImage from "../assets/images/portfolio-gifts-1.jpg";
import identityImage from "../assets/images/portfolio-invitations-1.jpg";
import horecaImage from "../assets/images/portfolio-invitations-2.jpg";
import stampImage from "../assets/images/portfolio-stamps-1.jpg";
import stampImage2 from "../assets/images/portfolio-stamps-2.jpg";
import textileGreen from "../assets/images/portfolio-textile-1.jpg";
import textileBw from "../assets/images/portfolio-textile-3.jpg";
import textileRack from "../assets/images/hero-textile.jpg";
import capsDark from "../assets/images/portfolio-caps-1.jpg";
import capsPerson from "../assets/images/portfolio-caps-2.jpg";
import workwear from "../assets/images/portfolio-workwear-1.jpg";
import notebooksImage2 from "../assets/images/portfolio-gifts-2.jpg";
import invitationClassic from "../assets/images/portfolio-invitations-3.jpg";

export type ServiceTone = "purple" | "teal" | "yellow" | "orange" | "white" | "cream";

export type ServiceLayout = "feature" | "standard" | "wide";

export type ServiceIcon =
  | "printer"
  | "shirt"
  | "mail"
  | "gift"
  | "megaphone"
  | "stamp"
  | "trophy"
  | "frame"
  | "signpost"
  | "sticker"
  | "pen"
  | "sparkles"
  | "flag";

export interface ServiceGroup {
  title: string;
  items: string[];
  description?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  tone?: "purple" | "teal" | "yellow" | "orange";
  visualIcon?: ServiceIcon;
}

export interface ServiceGalleryImage {
  image: ImageMetadata;
  alt: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: ServiceIcon;
  tone: ServiceTone;
  layout: ServiceLayout;
  highlights: string[];
  groups: ServiceGroup[];
  heroImage?: ImageMetadata;
  heroImageAlt?: string;
  gallery?: ServiceGalleryImage[];
  image?: ImageMetadata;
  imageAlt?: string;
}

export const services: Service[] = [
  {
    slug: "print-copiere-scanare",
    title: "Print / Copiere / Scanare",
    short:
      "Print, copiere, scanare, finisare și print de mari dimensiuni, într-un singur loc.",
    description:
      "De la planșe tehnice și documente la identitate de firmă, publicații, fotografii și print de mari dimensiuni. Acoperim întregul flux de print, copiere, scanare și finisare, cu soluții clare pentru fiecare proiect.",
    icon: "printer",
    tone: "teal",
    layout: "feature",
    highlights: ["Print A3–A6", "Identitate de firmă", "Mare format & finisare"],
    heroImage: notebooksImage,
    heroImageAlt: "Carnete și materiale tipărite pe masă",
    groups: [
      {
        title: "Print și copiere",
        description:
          "Printuri clare, alb-negru sau color, pe formate de la A3 la A6. Realizăm și planșe pentru arhitectură, desen tehnic și inginerie.",
        items: [
          "Planșe arhitectură, desen tehnic și planșe inginerie",
          "Print și copiere alb-negru și color, format A3–A6",
        ],
      },
      {
        title: "Identitate de firmă",
        description:
          "Materiale pentru prezența ta profesională: de la cărți de vizită și ecusoane la mape de prezentare, cataloage, tipizate și tipizate autocopiative.",
        items: [
          "Cărți de vizită",
          "Ecusoane",
          "Legitimații",
          "Flyere",
          "Pliante",
          "Mape de prezentare",
          "Cataloage",
          "Table tent",
          "Wobblere",
          "Postere / afișe",
          "Tipizate",
          "Tipizate autocopiative",
          "Etichete",
        ],
        image: identityImage,
        imageAlt: "Papetărie și materiale de identitate vizuală",
        tone: "yellow",
      },
      {
        title: "Tipizate personalizate",
        description:
          "Tipizate personalizate pe hârtie autocopiativă, alb-negru sau color, cu sigla companiei, pentru nevoile administrative ale afacerii tale.",
        items: [
          "Tipizate autocopiative",
          "Tipizate alb-negru sau color",
          "Tipizate cu sigla companiei",
        ],
        tone: "teal",
        visualIcon: "printer",
      },
      {
        title: "Publicații și documente",
        description:
          "Broșuri, cărți, reviste, prezentări și rapoarte, finisate îngrijit pentru utilizare internă sau externă.",
        items: [
          "Broșuri",
          "Cărți",
          "Reviste",
          "Prezentări",
          "Rapoarte",
          "Licențe",
          "Proiecte",
          "Fotografii",
          "Diplome",
        ],
      },
      {
        title: "Print de mari dimensiuni",
        description:
          "Bannere, mesh-uri, autocolant și printuri de mari dimensiuni pentru interior și exterior, adaptate suprafeței proiectului tău.",
        items: [
          "Print A0+ până la 1100 mm lățime",
          "Print pe material",
          "Autocolant",
          "Postere de mari dimensiuni",
          "Bannere",
          "Mesh-uri",
          "Floor graphics",
          "Tapet personalizat",
          "Window graphics",
          "Canvas print",
        ],
        tone: "orange",
        visualIcon: "sticker",
      },
      {
        title: "Scanare și finisare",
        description:
          "Scanare, arhivare electronică și finisaje care completează proiectul tău de print.",
        items: [
          "Scanare format mare A0+",
          "Scanare la 200–600 dpi",
          "Arhivare electronică",
          "Servicii de finisare",
        ],
      },
      {
        title: "HORECA",
        description:
          "Meniuri, table tent-uri și suporturi pentru carduri de acces, gândite pentru spațiile HORECA.",
        items: ["Meniuri", "Table tent", "Suport card acces", "Print UV card acces"],
        image: horecaImage,
        imageAlt: "Meniu și accesorii pentru mese, pregătite pentru evenimente",
        tone: "teal",
      },
    ],
    gallery: [
      { image: notebooksImage, alt: "Carnete tipărite pe masă" },
      { image: identityImage, alt: "Invitație și materiale tipărite" },
      { image: horecaImage, alt: "Meniu și accesorii pentru evenimente" },
      { image: notebooksImage2, alt: "Carnet tipărit cu peniță" },
      { image: stampImage, alt: "Ștampilă personalizată" },
    ],
    image: notebooksImage,
    imageAlt: "Carnete și materiale tipărite, pregătite pentru personalizare",
  },
  {
    slug: "imprimare-broderie-textila",
    title: "Imprimare și broderie textilă",
    short: "Tricouri, echipamente de lucru și sportive, șepci și sepci.",
    description:
      "Tricouri, echipamente de lucru și sportive, șepci și sepci, personalizate prin print textil sau broderie. Soluții potrivite pentru echipe, firme și evenimente.",
    icon: "shirt",
    tone: "teal",
    layout: "standard",
    highlights: ["Tricouri", "Echipament de lucru", "Print & broderie"],
    heroImage: textileBw,
    heroImageAlt: "Tricouri pe umerașe, pregătite pentru personalizare",
    groups: [
      {
        title: "Tricouri",
        description:
          "Tricouri personalizate prin print textil sau broderie, pentru echipe, evenimente și proiecte personale.",
        items: [],
        image: textileRack,
        imageAlt: "Tricouri colorate pe umerașe",
        tone: "yellow",
      },
      {
        title: "Echipamente de lucru",
        description:
          "Echipamente de lucru personalizate cu logo, pentru o prezență unitară și profesionistă a echipei.",
        items: [],
      },
      {
        title: "Echipament sportiv",
        description:
          "Ținute sportive personalizate pentru echipe, competiții și evenimente.",
        items: [],
        tone: "teal",
        visualIcon: "shirt",
      },
      {
        title: "Șepci / sepci",
        description:
          "Șepci și sepci personalizate, potrivite pentru echipe, branduri și evenimente.",
        items: [],
      },
    ],
    gallery: [
      { image: textileGreen, alt: "Tricouri verzi pe umerașe" },
      { image: textileBw, alt: "Tricouri personalizate, văzute în showroom" },
      { image: textileRack, alt: "Tricouri colorate pe umerașe" },
      { image: capsDark, alt: "Șapcă personalizată" },
      { image: capsPerson, alt: "Persoană purtând o șapcă personalizată" },
      { image: workwear, alt: "Echipament de lucru personalizat" },
    ],
  },
  {
    slug: "invitatii-evenimente",
    title: "Invitații de nuntă, botez și evenimente",
    short: "Papetărie fină pentru momentele importante.",
    description:
      "Invitații de nuntă și botez, împreună cu papetăria și accesoriile care completează atmosfera evenimentului. Construim un set coerent, pornind de la stilul tău.",
    icon: "mail",
    tone: "yellow",
    layout: "standard",
    highlights: ["Nuntă", "Botez", "Evenimente"],
    heroImage: invitationClassic,
    heroImageAlt: "Invitații de nuntă așezate pe material textil",
    groups: [
      {
        title: "Invitații de nuntă",
        description:
          "Invitații și seturi de papetărie pentru nuntă, realizate într-un stil coerent cu atmosfera evenimentului.",
        items: [],
        image: invitationClassic,
        imageAlt: "Invitație clasică de nuntă",
        tone: "yellow",
      },
      {
        title: "Invitații de botez",
        description:
          "Invitații de botez personalizate prin culoare, material și finisaje, pentru un moment de neuitat.",
        items: [],
        tone: "purple",
        visualIcon: "mail",
      },
      {
        title: "Papetărie și accesorii",
        description:
          "Meniuri, table tent-uri și accesorii pentru masă care completează setul de invitații.",
        items: ["Meniuri", "Table tent", "Accesorii pentru evenimente"],
        image: horecaImage,
        imageAlt: "Meniu de eveniment pe masă",
        tone: "teal",
      },
    ],
    gallery: [
      { image: invitationClassic, alt: "Invitații clasice de nuntă" },
      { image: identityImage, alt: "Invitație de eveniment în tonuri calde" },
      { image: horecaImage, alt: "Meniuri și accesorii pentru evenimente" },
    ],
  },
  {
    slug: "cadouri-personalizate",
    title: "Cadouri personalizate",
    short: "Obiecte care transformă un cadou într-o amintire.",
    description:
      "Un cadou personalizat rămâne mai aproape de suflet. Alegem obiectul potrivit și îl adaptăm cu nume, logo sau un mesaj special, pentru orice ocazie.",
    icon: "gift",
    tone: "purple",
    layout: "standard",
    highlights: ["Bebeluși & copii", "Familie & prieteni", "Pensionare & evenimente"],
    heroImage: notebooksImage,
    heroImageAlt: "Agende și carnete personalizate pe masă",
    groups: [
      {
        title: "Cadouri pentru",
        description:
          "Idei de cadouri pentru bebeluși, copii, parteneri, colegi, prieteni, părinți și familie, adaptate persoanei și ocaziei.",
        items: [
          "Bebeluși și copii",
          "Iubit / iubită",
          "Colegi și prieteni",
          "Părinți și familie",
          "Pensionare și evenimente",
        ],
      },
      {
        title: "Idei de cadouri",
        description:
          "Agende, carnete și obiecte personalizate cu nume, logo sau un mesaj special.",
        items: ["Agende și carnete", "Obiecte personalizate"],
        image: notebooksImage2,
        imageAlt: "Carnet cu peniță pe masă de lemn",
        tone: "purple",
      },
    ],
    gallery: [
      { image: notebooksImage, alt: "Agende colorate, pregătite pentru personalizare" },
      { image: notebooksImage2, alt: "Carnet personalizat cu peniță" },
    ],
  },
  {
    slug: "promotionale",
    title: "Promoționale",
    short: "Obiecte utile care duc numele afacerii tale mai departe.",
    description:
      "Obiecte promoționale utile, alese și personalizate cu identitatea afacerii tale. Îți prezentăm opțiunile potrivite proiectului tău.",
    icon: "megaphone",
    tone: "teal",
    layout: "standard",
    highlights: ["Obiecte promoționale", "Personalizare cu logo", "Afaceri & evenimente"],
    heroImage: capsPerson,
    heroImageAlt: "Persoană purtând o șapcă personalizată",
    groups: [
      {
        title: "Promoționale",
        description:
          "Obiecte promoționale utile, personalizate cu logo, pentru campanii, evenimente și cadouri pentru echipă.",
        items: [
          "Obiecte promoționale personalizate",
          "Personalizare cu logo",
          "Soluții pentru afaceri și evenimente",
        ],
        image: capsDark,
        imageAlt: "Șapcă promoțională personalizată",
        tone: "teal",
      },
    ],
    gallery: [
      { image: capsDark, alt: "Șapcă promoțională personalizată" },
      { image: capsPerson, alt: "Persoană purtând o șapcă personalizată" },
    ],
  },
  {
    slug: "stampile",
    title: "Ștampile",
    short: "Ștampile de firmă, dată și semnătură.",
    description:
      "Ștampilele sunt esențiale în activitatea de zi cu zi. Realizăm ștampile de firmă, dată sau semnătură, cu modele clare și funcționale.",
    icon: "stamp",
    tone: "orange",
    layout: "standard",
    highlights: ["Firmă", "Dată", "Semnătură"],
    heroImage: stampImage,
    heroImageAlt: "Ștampilă personalizată, văzută în prim-plan",
    groups: [
      {
        title: "Ștampile",
        description:
          "Ștampile de firmă, dată sau semnătură, inclusiv modele Colop și Trodat, ștampile ecologice, portabile și cu set de litere.",
        items: [
          "Ștampile de firmă",
          "Ștampile de dată",
          "Ștampile de semnătură",
          "Ștampile Colop și Trodat",
          "Ștampile ecologice",
          "Ștampile portabile",
          "Ștampile cu set de litere",
          "Cifre și datiere manuale",
          "Pixuri și stilouri cu ștampilă",
          "Clinge pentru embosare",
          "Modele personalizate",
        ],
        image: stampImage2,
        imageAlt: "Ștampilă și accesorii pe un birou",
        tone: "orange",
      },
    ],
    gallery: [
      { image: stampImage, alt: "Ștampilă de firmă cu gravură" },
      { image: stampImage2, alt: "Ștampilă și accesorii de birou" },
    ],
    image: stampImage,
    imageAlt: "Ștampilă personalizată, văzută în prim-plan",
  },
  {
    slug: "cupe-medalii-trofee",
    title: "Cupe / Medalii / Trofee / Plachete",
    short: "Recunoaștere care se vede.",
    description:
      "Recunoașterea merită să se vadă. Cupele, medaliile și plachetele personalizate marchează rezultate, aniversări și momente de sărbătoare.",
    icon: "trophy",
    tone: "yellow",
    layout: "standard",
    highlights: ["Cupe", "Medalii", "Trofee / plachete"],
    groups: [
      {
        title: "Recunoaștere și premii",
        description:
          "Cupe, medalii, trofee și plachete personalizate pentru competiții, aniversări și momente de recunoaștere.",
        items: ["Cupe", "Medalii", "Trofee", "Plachete personalizate"],
        tone: "yellow",
        visualIcon: "trophy",
      },
    ],
  },
  {
    slug: "tablouri-canvas-postere",
    title: "Tablouri canvas / Postere",
    short: "Imagini mari pentru spații care contează.",
    description:
      "Transformăm imaginile preferate în tablouri canvas sau postere. Sunt potrivite pentru decor, cadouri și spații de prezentare.",
    icon: "frame",
    tone: "yellow",
    layout: "wide",
    highlights: ["Canvas", "Postere", "Decor & cadouri"],
    groups: [
      {
        title: "Print decorativ",
        description:
          "Tablouri canvas, postere și printuri personalizate pentru decor, cadouri și spații de prezentare.",
        items: ["Tablouri canvas", "Postere personalizate", "Printuri pentru decor și cadouri"],
        tone: "yellow",
        visualIcon: "frame",
      },
    ],
  },
  {
    slug: "sisteme-afisare-semnalistica",
    title: "Sisteme de afișare și semnalistică",
    short: "Standuri, rame și semnalistică pentru spații clare.",
    description:
      "Sisteme de expunere, rame și semnalistică pentru spații clare și bine organizate. De la roll-up și pop-up la plăcuțe, stickere și panouri de șantier.",
    icon: "signpost",
    tone: "teal",
    layout: "standard",
    highlights: ["Roll-up & pop-up", "Rame click", "Semnalistică"],
    groups: [
      {
        title: "Rame și afișare",
        description:
          "Rame click și sisteme de expunere pentru postere, ușor de schimbat și potrivite pentru spații comerciale sau birouri.",
        items: [
          "Rame click 20–45 mm",
          "Rame click securizate",
          "Holdere și suporturi pentru afișe",
          "Panouri magnetice, plută și write-on board",
          "Rame stretch și poster clamp",
        ],
        tone: "orange",
        visualIcon: "frame",
      },
      {
        title: "Semnalistică",
        description:
          "Semnalistică și elemente de orientare pentru spații clare, de la plăcuțe pentru uși la stickere de atenționare și panouri de șantier.",
        items: [
          "Semnalistică",
          "Plăcuțe pentru uși",
          "Stickere de atenționare",
          "Panou de șantier",
        ],
      },
      {
        title: "Steaguri",
        description:
          "Steaguri personalizate pentru promovare, evenimente și spații exterioare.",
        items: ["Steaguri"],
        tone: "purple",
        visualIcon: "flag",
      },
      {
        title: "Standuri și expunere",
        description:
          "Standuri și pop-up de prezentare, roll-up-uri, people stopper și sisteme de expunere de dimensiuni mici.",
        items: [
          "Standuri și pop-up de prezentare",
          "Sisteme de expunere tip roll-up",
          "Sistem pliabil pentru afișaj tip people stopper",
          "Display-uri meniu",
          "Panouri info stand",
          "Panouri stradale tip A",
          "Suporturi pentru broșuri",
          "Suporturi pentru pliante",
          "Sisteme de expunere de dimensiuni mici",
        ],
      },
    ],
  },
  {
    slug: "colantari-productie-publicitara",
    title: "Colantări și producție publicitară",
    short: "Autocolant, bannere, mesh-uri și ambientări publicitare.",
    description:
      "Producție publicitară pentru interior și exterior: colantări, autocolant, bannere, mesh-uri și ambientări de mari dimensiuni.",
    icon: "sticker",
    tone: "orange",
    layout: "wide",
    highlights: ["Autocolant & bannere", "Colantări ambientale", "Interior & exterior"],
    groups: [
      {
        title: "Producție publicitară",
        description:
          "Autocolant, postere de mari dimensiuni, bannere și mesh-uri pentru campanii și spații comerciale.",
        items: ["Autocolant", "Postere de mari dimensiuni", "Bannere", "Mesh-uri"],
        tone: "orange",
        visualIcon: "sticker",
      },
      {
        title: "Colantări și ambient",
        description:
          "Colantări pentru interior și exterior: print pe material, floor graphics, tapet personalizat și window graphics.",
        items: [
          "Print pe material",
          "Floor graphics",
          "Tapet personalizat",
          "Window graphics",
        ],
      },
    ],
  },
  {
    slug: "creatie-grafica",
    title: "Creație grafică",
    short: "Identitate, layout și artă vizuală pentru brandul tău.",
    description:
      "De la o idee la un material coerent vizual. Conceperea grafică pune ordine în mesaj, pregătește materialele pentru print și ajută brandul să fie recunoscut.",
    icon: "pen",
    tone: "purple",
    layout: "standard",
    highlights: ["Identitate vizuală", "Machete & layout", "Pregătire pentru print"],
    groups: [
      {
        title: "Servicii grafice",
        description:
          "Identitate vizuală, machete, layout și materiale de comunicare pregătite pentru print.",
        items: [
          "Identitate vizuală",
          "Machete și layout",
          "Materiale de comunicare",
          "Pregătire pentru tipar",
        ],
        tone: "purple",
        visualIcon: "pen",
      },
    ],
  },
  {
    slug: "alte-servicii",
    title: "Alte servicii",
    short: "Fotografiere, finisaje și soluții personalizate la cerere.",
    description:
      "Uneori proiectul tău nu se încadrează într-o categorie. Povestește-ne ce ai în minte, iar noi căutăm soluția tehnică și creativă potrivită.",
    icon: "sparkles",
    tone: "purple",
    layout: "wide",
    highlights: ["Fotografiere", "Finisaje", "Proiecte la cerere"],
    groups: [
      {
        title: "Alte servicii",
        description:
          "Fotografiere, finisaje și soluții speciale pentru proiecte care nu se încadrează într-o categorie standard.",
        items: [
          "Fotografiere",
          "Finisaje și soluții speciale",
          "Proiecte personalizate la cerere",
        ],
        tone: "purple",
        visualIcon: "sparkles",
      },
      {
        title: "Elevi și studenți",
        description:
          "Servicii pentru elevi, studenți și profesori: print cursuri, copertare lucrări, plastifiere, indosariere și print planșe.",
        items: [
          "Print cursuri, cărți și manuale",
          "Copertare lucrări de atestat, licență și doctorat",
          "Plastifiere și indosariere",
          "Print planșe, hărți și diplome",
        ],
        tone: "teal",
        visualIcon: "printer",
      },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(
  services.map((service) => [service.slug, service]),
) as Record<string, Service>;
