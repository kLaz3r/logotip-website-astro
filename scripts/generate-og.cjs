const sharp = require("sharp");

(async () => {
  const width = 1200;
  const height = 630;

  const base = await sharp("src/assets/images/hero-textile.jpg")
    .resize(width, height, { fit: "cover", position: "centre" })
    .toBuffer();

  const overlay = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="#FFFFFF" opacity="0.10"/>
        </pattern>
        <linearGradient id="photoShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#340C3F" stop-opacity="0.88"/>
          <stop offset="0.55" stop-color="#340C3F" stop-opacity="0.28"/>
          <stop offset="1" stop-color="#340C3F" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#photoShade)"/>
      <path d="M0 0 H805 L705 ${height} H0 Z" fill="#4C155C"/>
      <path d="M0 0 H805 L795 60 H0 Z" fill="#006D69" opacity="0.7"/>
      <rect x="0" y="0" width="805" height="${height}" fill="url(#dots)"/>
      <path d="M0 552 H190 L135 ${height} H0 Z" fill="#F4D000"/>
      <circle cx="735" cy="86" r="42" fill="none" stroke="#F4D000" stroke-width="10" opacity="0.9"/>
      <circle cx="735" cy="86" r="16" fill="#F4D000" opacity="0.9"/>
      <text x="64" y="292" font-family="Liberation Sans, Arial, sans-serif" font-size="59" font-weight="700" letter-spacing="-2.4" fill="#FFFFFF">Transformăm ideile</text>
      <text x="64" y="357" font-family="Liberation Sans, Arial, sans-serif" font-size="59" font-weight="700" letter-spacing="-2.4" fill="#FFFFFF">tale în produse</text>
      <text x="64" y="422" font-family="Liberation Sans, Arial, sans-serif" font-size="59" font-weight="700" letter-spacing="-2.4" fill="#F4D000">vizibile.</text>
      <text x="230" y="565" font-family="Liberation Sans, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="3.4" fill="#F4D000">PRINT &amp; GRAPHICS · DIN 2004</text>
      <rect x="64" y="475" width="52" height="5" rx="2.5" fill="#006D69"/>
      <rect x="126" y="475" width="52" height="5" rx="2.5" fill="#F4D000"/>
      <rect x="188" y="475" width="52" height="5" rx="2.5" fill="#F0781B"/>
    </svg>
  `);

  const withOverlay = await sharp(base)
    .composite([{ input: overlay, top: 0, left: 0 }])
    .png()
    .toBuffer();

  const logo = await sharp("src/assets/brand/logo-horizontal-white.png")
    .resize({ width: 300 })
    .png()
    .toBuffer();

  await sharp(withOverlay)
    .composite([{ input: logo, top: 44, left: 64 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile("public/og-image.jpg");

  console.log("public/og-image.jpg created");
})();
