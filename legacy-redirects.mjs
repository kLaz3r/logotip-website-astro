/**
 * Legacy URL map for the WordPress -> Astro migration.
 *
 * Old URLs are 301-redirected to the closest new page. The high-value
 * editorial URLs (`/servicii/`, `/despre/`, `/contact/`, `/texte/`,
 * `/comunicat-de-presa/`) are recreated at their original addresses and are
 * intentionally not listed here.
 *
 * Keep this file as the single source of truth. `npm run redirects`
 * regenerates `public/_redirects` and `public/.htaccess` from it.
 */
export const legacyRedirects = {
  // Service pages that moved under /servicii/
  "/imprimare-scanare-copiere/": "/servicii/print-copiere-scanare/",
  "/stampile/": "/servicii/stampile/",
  "/tablouri-canvas/": "/servicii/tablouri-canvas-postere/",
  "/prelucrare-grafica/": "/servicii/creatie-grafica/",
  "/servicii-aditionale/": "/servicii/alte-servicii/",
  "/servicii-aditionale/elevi-studenti/": "/servicii/alte-servicii/#elevi-si-studenti",
  "/tipizate-personalizate-pe-hartie-autocopiativa/":
    "/servicii/print-copiere-scanare/#tipizate-personalizate",
  "/obiecte-promotionale-si-cadouri-personalizate/": "/servicii/promotionale/",
  "/cadouri-personalizate/": "/servicii/cadouri-personalizate/",

  // Invitations and event stationery
  "/invitatii-si-accesorii-de-nunta-si-botez/": "/servicii/invitatii-evenimente/",
  "/invitatii-de-nunta/": "/servicii/invitatii-evenimente/#invitatii-de-nunta",
  "/invitatii-de-botez/": "/servicii/invitatii-evenimente/#invitatii-de-botez",
  "/invitatii-de-nunta/colectia-emma-2017-2018/":
    "/servicii/invitatii-evenimente/#invitatii-de-nunta",
  "/invitatii-de-nunta/colectia-clara-2016-2017/":
    "/servicii/invitatii-evenimente/#invitatii-de-nunta",
  "/invitatii-de-nunta/colectia-alice/":
    "/servicii/invitatii-evenimente/#invitatii-de-nunta",
  "/invitatii-de-nunta/total-happy/":
    "/servicii/invitatii-evenimente/#invitatii-de-nunta",

  // Display, signage and print systems
  "/sisteme-de-afisare-informare-si-promovare/":
    "/servicii/sisteme-afisare-semnalistica/",
  "/sisteme-de-afisare-informare-si-promovare/rame-click/":
    "/servicii/sisteme-afisare-semnalistica/#rame-si-afisare",
  "/sisteme-de-afisare-informare-si-promovare/holdere/":
    "/servicii/sisteme-afisare-semnalistica/#rame-si-afisare",
  "/sisteme-de-afisare-informare-si-promovare/panouri/":
    "/servicii/sisteme-afisare-semnalistica/#rame-si-afisare",
  "/sisteme-de-afisare-informare-si-promovare/semnalistica/":
    "/servicii/sisteme-afisare-semnalistica/#semnalistica",
  "/sisteme-de-afisare-informare-si-promovare/display-uri-meniu/":
    "/servicii/sisteme-afisare-semnalistica/#standuri-si-expunere",
  "/sisteme-de-afisare-informare-si-promovare/panouri-info-stand/":
    "/servicii/sisteme-afisare-semnalistica/#standuri-si-expunere",
  "/sisteme-de-afisare-informare-si-promovare/panouri-stradale/":
    "/servicii/sisteme-afisare-semnalistica/#standuri-si-expunere",
  "/sisteme-de-afisare-informare-si-promovare/suporti-brosuri/":
    "/servicii/sisteme-afisare-semnalistica/#standuri-si-expunere",
  "/sisteme-de-afisare-informare-si-promovare/suporti-pliante/":
    "/servicii/sisteme-afisare-semnalistica/#standuri-si-expunere",

  // Editorial / company pages that now live on a new URL
  "/clientii-si-prietenii-nostri/": "/portofoliu/",
  "/cod-invitatie/": "/servicii/invitatii-evenimente/",

  // Old Yoast sitemap URLs still registered in Search Console
  "/sitemap_index.xml": "/sitemap-index.xml",
  "/page-sitemap.xml": "/sitemap-index.xml",
  "/post-sitemap.xml": "/sitemap-index.xml",
  "/attachment-sitemap.xml": "/sitemap-index.xml",
  "/attachment-sitemap2.xml": "/sitemap-index.xml",
  "/category-sitemap.xml": "/sitemap-index.xml",
  "/author-sitemap.xml": "/sitemap-index.xml",
  "/wp-sitemap.xml": "/sitemap-index.xml",
};

/**
 * Legacy pages with no useful content. They were indexed by mistake and
 * should return 410 Gone, not a redirect to the homepage.
 */
export const legacyGone = ["/in-constructie/", "/test/", "/test-test/"];

/**
 * Old WordPress posts were automatically generated. `/text-N/` posts are
 * invitation texts and are redirected to the matching anchor on /texte/;
 * the remaining numeric posts are empty invitation-model entries and are
 * redirected to the invitations service.
 */
export const legacyPostPatterns = [
  {
    kind: "text",
    regex: "^text-([0-9]+)/?$",
    target: "/texte/#text-$1",
  },
  {
    kind: "numeric",
    regex: "^[0-9]+(?:-[0-9]+)*/?$",
    target: "/servicii/invitatii-evenimente/",
  },
  {
    kind: "category",
    regex: "^category/.*$",
    target: "/texte/",
  },
  {
    kind: "author",
    regex: "^author/.*$",
    target: "/texte/",
  },
];
