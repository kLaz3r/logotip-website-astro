# Logotip — website de prezentare

Website static de prezentare pentru **Logotip — print & graphics**. Construit cu Astro, Tailwind CSS, TypeScript și iconițe Lucide.

Nu include funcționalități de e-commerce: fără coș, checkout, plăți online sau conturi de client.

## Comenzi

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # verificare TypeScript + Astro
npm run build    # build de producție în dist/
npm run preview  # previzualizare build de producție
```

Necesită Node.js `>=22.23.4`.

## Configurare

Toate datele de afacere sunt centralizate în `src/data/site.ts`:

- telefon și WhatsApp;
- adresă, hartă și indicații;
- program;
- linkuri sociale;
- linkuri către paginile legale.

Datele confirmate sunt deja completate: telefonul, WhatsApp-ul (același număr), adresa din Bacău, programul, linkul Google Maps și profilurile Facebook/Instagram. Harta se deschide în Google Maps, iar datele structurate `LocalBusiness` sunt generate automat.

Dacă datele se schimbă, editează doar `src/data/site.ts`. Butoanele, harta și datele structurate se actualizează automat.

Catalogul complet de produse și servicii este în `src/data/services.ts`, organizat pe servicii și grupuri. Fiecare card duce la pagina serviciului (`/servicii/[slug]/`), cu descriere, secțiuni de produse și galerie. Mesajul WhatsApp este completat automat cu serviciul ales.

## Structură

```text
src/
├── components/       # secțiunile și componentele reutilizabile
├── data/             # servicii, portofoliu, date de contact
├── layouts/          # shell-ul paginii, meta SEO
├── pages/            # pagina principală, paginile serviciilor, pagini legale, 404, robots
├── styles/           # tema de brand și stilurile globale
└── assets/           # imagini optimizate la build
images/                # imaginile originale primite de la proprietar
scripts/               # utilitare pentru pregătirea imaginilor, iconițelor și OG image
```

## Stare și placeholders

- **Contact / locație:** date reale, program afișat și linkuri către Google Maps.
- **Portofoliu:** folosește imaginile furnizate de proprietar. Nu sunt afișate nume de clienți sau proiecte inventate.
- **Pagini legale:** șabloane publicate cu `noindex` până la textul final. Politica de cookies menționează linkurile externe către Google Maps și WhatsApp.
- **Domeniu:** `https://logotip.example` este placeholder în `astro.config.mjs`. Trebuie înlocuit înainte de lansare.
- **Analytics:** nu există ID-uri GA4 sau Search Console. Punctele de integrare sunt marcate în `src/layouts/MainLayout.astro`.

## Tipografie

Site-ul folosește **Gontserrat**, self-hosted din `public/fonts/` în format WOFF2 subsetat pentru latină extinsă și diacritice românești. Sunt incluse greutățile 400, 500, 600, 700 și 800. Licența OFL este disponibilă la `public/fonts/OFL.txt`.

Sursa originală este `gontserrat.zip`. Fonturile pot fi regenerate cu:

```bash
pip install fonttools brotli
PYFTSUBSET=pyftsubset bash scripts/prepare-fonts.sh
```

## Imagini

Imaginile sursă sunt în `images/`. Referințele vizuale primite de la echipa de design sunt păstrate în:

- `images/reference-landing-page.jpg`
- `images/reference-service-textile.jpg`
- `images/reference-service-signage.jpg` Pentru a regenera setul optimizat din `src/assets/images/`:

```bash
npm run prepare-images
```

Iconițele și imaginea Open Graph se pot regenera cu:

```bash
node scripts/generate-icons.cjs
node scripts/generate-og.cjs
```

Imaginile din `src/assets/` sunt transformate automat în AVIF/WebP și versiuni responsive la build.

## SEO

- titluri și descrieri unice pe pagini;
- canonical, Open Graph și Twitter metadata;
- ierarhie semantică de titluri;
- alt text descriptiv;
- sitemap generat la build;
- `robots.txt` generat dinamic;
- date structurate `WebSite` + `LocalBusiness`, inclusiv adresă, telefon, program, hartă și profiluri sociale;
- imagini optimizate și lazy loading sub fold.

Sitemap-ul exclude paginile legale cât timp acestea sunt șabloane. La finalizarea textelor, elimină filtrul din `astro.config.mjs` și meta `noindex` din paginile legale.
