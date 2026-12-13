/**
 * Search metadata for the pages that inherited rankings from the old
 * WordPress site. Titles keep the established keyword focus, while the
 * descriptions stay natural and accurate.
 */
export interface ServiceSeo {
  title: string;
  description: string;
  h1: string;
}

export const serviceSeo: Record<string, ServiceSeo> = {
  "print-copiere-scanare": {
    title: "Centru imprimare, scanare și copiere în Bacău | Logotip",
    description:
      "Centru de imprimare, scanare și copiere în Bacău: tipar digital alb-negru sau color, planșe, documente, identitate de firmă și print de mari dimensiuni.",
    h1: "Imprimare, scanare și copiere",
  },
  "imprimare-broderie-textila": {
    title: "Imprimare și broderie textilă în Bacău | Logotip",
    description:
      "Imprimare și broderie textilă în Bacău: tricouri, șepci, echipamente de lucru și sportive personalizate pentru echipe și afaceri.",
    h1: "Imprimare și broderie textilă",
  },
  "invitatii-evenimente": {
    title: "Invitații de nuntă și botez personalizate în Bacău | Logotip",
    description:
      "Invitații de nuntă și botez personalizate prin culoare, material și finisaje, împreună cu papetărie și accesorii pentru evenimente.",
    h1: "Invitații de nuntă și botez",
  },
  "cadouri-personalizate": {
    title: "Cadouri personalizate în Bacău | Logotip Print & Graphics",
    description:
      "Cadouri personalizate în Bacău: obiecte transformate prin personalizare în amintiri pentru familie, prieteni sau colegi.",
    h1: "Cadouri personalizate",
  },
  promotionale: {
    title: "Obiecte promoționale personalizate în Bacău | Logotip",
    description:
      "Obiecte promoționale personalizate pentru promovarea afacerii tale, realizate în Bacău: articole de birou, textile, cadouri de brand și materiale de prezentare.",
    h1: "Obiecte promoționale",
  },
  stampile: {
    title: "Ștampile personalizate în Bacău | Logotip Print & Graphics",
    description:
      "Ștampile personalizate în Bacău: ștampile de firmă, dată sau semnătură, realizate cu modele clare și funcționale.",
    h1: "Ștampile personalizate",
  },
  "cupe-medalii-trofee": {
    title: "Cupe, medalii și trofee personalizate în Bacău | Logotip",
    description:
      "Cupe, medalii, trofee și plachete personalizate în Bacău, pentru competiții, aniversări și momente de recunoaștere.",
    h1: "Cupe, medalii și trofee",
  },
  "tablouri-canvas-postere": {
    title: "Tablouri canvas și postere personalizate în Bacău | Logotip",
    description:
      "Tablouri canvas și postere personalizate în Bacău, pentru decor, cadouri și spații de prezentare. Transformăm imaginile preferate în obiecte de interior.",
    h1: "Tablouri canvas și postere",
  },
  "sisteme-afisare-semnalistica": {
    title: "Sisteme de afișare și semnalistică în Bacău | Logotip",
    description:
      "Sisteme de afișare și semnalistică în Bacău: rame click, standuri, roll-up, panouri, semnalistică și steaguri pentru spații clare și bine organizate.",
    h1: "Sisteme de afișare și semnalistică",
  },
  "colantari-productie-publicitara": {
    title: "Colantări și producție publicitară în Bacău | Logotip",
    description:
      "Colantări și producție publicitară în Bacău: autocolant, bannere, mesh, window graphics și print de mari dimensiuni pentru interior și exterior.",
    h1: "Colantări și producție publicitară",
  },
  "creatie-grafica": {
    title: "Creație, prelucrare și machetare grafică în Bacău | Logotip",
    description:
      "Creație grafică, prelucrare și machetare în Bacău: identitate vizuală, materiale publicitare și pregătirea proiectelor pentru tipar.",
    h1: "Creație și prelucrare grafică",
  },
  "alte-servicii": {
    title: "Arhivare, tehnoredactare, copertare și plastifiere | Logotip",
    description:
      "Servicii adiționale în Bacău: arhivare, tehnoredactare, indosariere, copertare lucrări, plastifiere, fotografiere și soluții personalizate.",
    h1: "Servicii adiționale",
  },
};

export const pageSeo = {
  home: {
    title:
      "Centru printare, scanare, copiere și producție publicitară în Bacău | LOGOTIP",
    description:
      "Niciun PROIECT, prea mic, niciun PRINT prea mare. Logotip Bacău: print, copiere, scanare, textilă personalizată, cadouri și publicitate, din 2004.",
  },
  servicii: {
    title: "Servicii de print, personalizare și publicitate în Bacău | Logotip",
    description:
      "Serviciile Logotip din Bacău: print și copiere, textilă personalizată, invitații, cadouri, promoționale, ștampile, tablouri canvas, semnalistică și grafică.",
  },
  despre: {
    title: "Despre Logotip — print & graphics în Bacău, din 2004",
    description:
      "Din 2004, la Bacău: un laborator de idei pentru print, personalizare și publicitate. Află povestea Logotip, valorile noastre și cum lucrăm.",
  },
  contact: {
    title: "Contact Logotip Bacău — Str. Libertății nr. 1 | Telefon și program",
    description:
      "Contactează Logotip Bacău: Str. Libertății nr. 1, telefon +40 730 098 615, WhatsApp. Program: luni–vineri 09:00–18:00, sâmbătă 09:30–13:00.",
  },
  portofoliu: {
    title: "Portofoliu Logotip — lucrări de print și personalizare în Bacău",
    description:
      "O selecție de lucrări Logotip: textile personalizate, cadouri, obiecte promoționale, invitații și ștampile realizate în Bacău.",
  },
  texte: {
    title: "Texte pentru invitații de nuntă și botez | Logotip Print & Graphics",
    description:
      "Texte pentru invitații de nuntă și botez. Logotip Print & Graphics realizează invitații și mărturii personalizate pentru evenimentele tale.",
  },
  comunicat: {
    title: "Comunicat de presă — dotarea Logotip Copy Center S.R.L. | Logotip",
    description:
      "Comunicat de presă privind finalizarea proiectului „Achiziție de echipamente la Logotip Copy Center S.R.L.”, finanțat prin Programul Regional Nord-Est 2021–2027.",
  },
} as const;
