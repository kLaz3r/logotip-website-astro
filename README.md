# Logotip — website de prezentare

Website static de prezentare pentru **Logotip — print & graphics**. Construit cu Astro, Tailwind CSS, TypeScript și iconițe Lucide.

Nu include funcționalități de e-commerce: fără coș, checkout, plăți online sau conturi de client.

## Comenzi

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # verificare TypeScript + Astro
npm run redirects # regenerează public/_redirects și public/.htaccess
npm run build    # build de producție în dist/ (rulează și redirects)
npm run verify:redirects # verifică acoperirea URL-urilor vechi
npm run verify:vercel # verifică structura vercel.json
npm run preview  # previzualizare build de producție
```

Necesită Node.js `24.x`.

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
scripts/               # utilitare pentru imagini, redirect-uri și verificări
vercel.json            # configurare deployment Vercel (generată)
.vercelignore          # fișiere excluse din upload-ul Vercel
```

## Stare și placeholders

- **Contact / locație:** date reale, program afișat și linkuri către Google Maps.
- **Portofoliu:** folosește imaginile furnizate de proprietar. Nu sunt afișate nume de clienți sau proiecte inventate.
- **Pagini legale:** șabloane publicate cu `noindex` până la textul final. Politica de cookies menționează linkurile externe către Google Maps și WhatsApp.
- **Domeniu:** producția folosește `https://www.logotip.ro/`, cu slash final, în `astro.config.mjs`.
- **Analytics:** verificarea Google Search Console este deja inclusă în layout. Adaugă un ID GA4 în `site.analytics.ga4MeasurementId` din `src/data/site.ts`; ID-ul Universal Analytics vechi (`UA-76167400-1`) nu mai colectează date.
- **Google Business Profile / citări:** aliniază adresa și programul la `Str. Libertății nr. 1, Bacău` și la programul confirmat, pentru consistență cu datele structurate.
- **Media veche:** fișierele din `wp-content/uploads/` nu au fost migrate. Dacă vrei să păstrezi traficul din Google Images, copiază directorul de uploads de pe WordPress pe același path înainte de lansare.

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
- `images/reference-service-signage.jpg`

Pentru a regenera setul optimizat din `src/assets/images/`:

```bash
npm run prepare-images
```

Iconițele și imaginea Open Graph se pot regenera cu:

```bash
node scripts/generate-icons.cjs
node scripts/generate-og.cjs
```

Imaginile din `src/assets/` sunt transformate automat în AVIF/WebP și versiuni responsive la build.

## SEO și migrarea de pe WordPress

- titluri și descrieri unice pe pagini, păstrând focusul de cuvinte-cheie al paginilor vechi;
- canonical, Open Graph și Twitter metadata;
- canonical host `https://www.logotip.ro/` și slash final;
- sitemap generat la build (19 URL-uri publice, fără pagini legale, redirect-uri sau 404);
- `robots.txt` generat dinamic;
- date structurate `WebSite` + `LocalBusiness`, inclusiv adresă, telefon, program, hartă și profiluri sociale;
- verificare Google Search Console prin meta tag;
- date structurate `Service`, `FAQPage`, `Article` și `ItemList` pe paginile relevante;
- imagini optimizate și lazy loading sub fold.

### URL-uri vechi păstrate

Următoarele URL-uri au fost recreate la aceleași adrese, pentru continuitate:

- `/servicii/`
- `/despre/`
- `/contact/`
- `/texte/` (64 de texte pentru invitații, păstrate din arhiva veche)
- `/comunicat-de-presa/`

### Redirect-uri 301

Paginile de servicii vechi sunt redirecționate către URL-urile noi din `/servicii/.../`. Harta completă este în `legacy-redirects.mjs`:

```bash
npm run redirects
```

Comanda regenerează:

- `public/_redirects` pentru Netlify / Cloudflare Pages;
- `public/.htaccess` pentru Apache / LiteSpeed, inclusiv regulile de host canonical, slash final și 404.

Redirect-urile sunt intenționat la nivel de server, nu meta-refresh. Dacă hostingul nu citește `_redirects` sau `.htaccess`, configurează aceleași reguli în panoul hostului (sau într-un `vercel.json`) înainte de lansare.

Pagini vechi fără conținut (`/in-constructie/`, `/test/`, `/test-test/`) returnează `410 Gone` pe Apache/LiteSpeed și Netlify; pe Vercel returnează `404`, deoarece acolo nu este configurabil ca redirect cu 410. Postările WordPress `/text-N/` sunt redirecționate către textul corespunzător din `/texte/`, iar postările numeric goale către pagina de invitații.

## Deploy pe Vercel

Proiectul este pregătit pentru Vercel prin `vercel.json`:

- framework `astro`, Node.js `24.x`, `npm ci`, output `dist/`;
- `trailingSlash: true`, pentru URL-uri canonice cu slash final;
- 1.230 de redirect-uri 301 generate din `legacy-redirects.mjs`;
- headere pentru cache-ul asset-urilor și securitate de bază;
- `.htaccess` și `_redirects` sunt eliminate din output-ul Vercel de `postbuild`, pentru că Vercel folosește exclusiv `vercel.json`.

Deploy:

```bash
npx vercel        # preview deployment
npx vercel --prod # producție
```

Alternativ, conectează repository-ul Git în dashboard-ul Vercel; setările de build sunt preluate din `vercel.json`.

După deploy:

1. Adaugă `www.logotip.ro` ca domeniu principal în Vercel.
2. Adaugă `logotip.ro` și setează redirect către `www.logotip.ro`.
3. Verifică HTTPS-ul și redirect-urile vechi pe deployment-ul de preview înainte de producție.

`vercel.json` este generat. Nu îl edita manual: modifică `legacy-redirects.mjs`, rulează `npm run redirects`, apoi commit `vercel.json`. Vercel are o limită de 2.048 de redirect-uri; configurația actuală are 1.230. Dacă limita este depășită pe viitor, mută redirect-urile simple în `bulkRedirectsPath`.

### Înainte de lansare

1. Exportă din Google Search Console: Pages, Queries, Links, Indexing și Sitemaps (ultimele 16 luni).
2. Fă backup la baza de date WordPress și la `wp-content/uploads/`.
3. Rulează `npm run check`, `npm run build` și `npm run redirects`.
4. Testează pe staging toate URL-urile din `scripts/legacy/page-sitemap.xml` și un eșantion din `post-sitemap.xml`.
5. Publică `dist/` pe hosting și păstrează `_redirects` / `.htaccess` în rădăcină. Pe Netlify/Cloudflare, setează `www.logotip.ro` ca domeniu principal și forțează HTTPS.
6. Trimite din nou sitemap-ul în Search Console și monitorizează Coverage + Performance 8–12 săptămâni.

Sitemap-ul exclude paginile legale cât timp acestea sunt șabloane. La finalizarea textelor, elimină filtrul din `astro.config.mjs` și meta `noindex` din paginile legale.
