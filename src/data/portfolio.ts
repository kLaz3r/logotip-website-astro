import type { ImageMetadata } from "astro";
import heroTextile from "../assets/images/hero-textile.jpg";
import textile3 from "../assets/images/portfolio-textile-3.jpg";
import caps1 from "../assets/images/portfolio-caps-1.jpg";
import caps2 from "../assets/images/portfolio-caps-2.jpg";
import gifts1 from "../assets/images/portfolio-gifts-1.jpg";
import gifts2 from "../assets/images/portfolio-gifts-2.jpg";
import invitations1 from "../assets/images/portfolio-invitations-1.jpg";
import invitations2 from "../assets/images/portfolio-invitations-2.jpg";
import invitations3 from "../assets/images/portfolio-invitations-3.jpg";
import stamps1 from "../assets/images/portfolio-stamps-1.jpg";
import stamps2 from "../assets/images/portfolio-stamps-2.jpg";
import workwear1 from "../assets/images/portfolio-workwear-1.jpg";

export type PortfolioCategory =
  | "textile"
  | "cadouri"
  | "promotionale"
  | "invitatii"
  | "stampile";

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  image: ImageMetadata;
  alt: string;
}

export const portfolioCategories: Array<{
  slug: PortfolioCategory | "toate";
  label: string;
}> = [
  { slug: "toate", label: "Toate" },
  { slug: "textile", label: "Textile" },
  { slug: "cadouri", label: "Cadouri" },
  { slug: "promotionale", label: "Promoționale" },
  { slug: "invitatii", label: "Invitații" },
  { slug: "stampile", label: "Ștampile" },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "print-textil-echipe",
    title: "Print textil pentru echipe",
    category: "textile",
    categoryLabel: "Textile",
    image: heroTextile,
    alt: "Tricouri colorate, agățate pe umerașe",
  },
  {
    id: "sepci-personalizate",
    title: "Sepci personalizate",
    category: "promotionale",
    categoryLabel: "Promoționale",
    image: caps2,
    alt: "Persoană purtând o șapcă personalizată",
  },
  {
    id: "agende-carnete",
    title: "Agende și carnete",
    category: "cadouri",
    categoryLabel: "Cadouri",
    image: gifts1,
    alt: "Agende colorate, pregătite pentru personalizare",
  },
  {
    id: "papetarie-evenimente",
    title: "Papetărie pentru evenimente",
    category: "invitatii",
    categoryLabel: "Invitații",
    image: invitations1,
    alt: "Invitație de eveniment în tonuri calde, cu accente de portocală",
  },
  {
    id: "sepci-brodate",
    title: "Sepci brodate",
    category: "promotionale",
    categoryLabel: "Promoționale",
    image: caps1,
    alt: "Șapcă maro cu personalizare brodată",
  },
  {
    id: "stampile-accesorii",
    title: "Ștampile și accesorii",
    category: "stampile",
    categoryLabel: "Ștampile",
    image: stamps2,
    alt: "Ștampilă neagră pe un birou de lemn, lângă un plic",
  },
  {
    id: "echipament-lucru",
    title: "Echipament de lucru personalizat",
    category: "textile",
    categoryLabel: "Textile",
    image: workwear1,
    alt: "Veste reflectorizante și căști de protecție personalizate",
  },
  {
    id: "meniuri-evenimente",
    title: "Meniuri și accesorii de masă",
    category: "invitatii",
    categoryLabel: "Invitații",
    image: invitations2,
    alt: "Meniu de eveniment pe masă, cu accesorii decorative",
  },
  {
    id: "carnete-personalitate",
    title: "Carnete cu personalitate",
    category: "cadouri",
    categoryLabel: "Cadouri",
    image: gifts2,
    alt: "Carnet verde cu peniță pe o masă de lemn",
  },
  {
    id: "tricouri-echipa",
    title: "Tricouri pentru echipă",
    category: "textile",
    categoryLabel: "Textile",
    image: textile3,
    alt: "Tricouri personalizate, agățate într-un showroom",
  },
  {
    id: "invitatii-clasice",
    title: "Invitații clasice de nuntă",
    category: "invitatii",
    categoryLabel: "Invitații",
    image: invitations3,
    alt: "Invitații de nuntă albe, așezate pe material textil",
  },
  {
    id: "stampile-firma",
    title: "Ștampile de firmă",
    category: "stampile",
    categoryLabel: "Ștampile",
    image: stamps1,
    alt: "Ștampilă de firmă cu gravură, în prim-plan",
  },
];
