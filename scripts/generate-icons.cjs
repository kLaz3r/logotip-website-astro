const sharp = require("sharp");
const fs = require("fs");

(async () => {
  const source = await sharp("images/Logotip - logo vertical color.png")
    .extract({ left: 0, top: 0, width: 870, height: 978 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = source;
  let minX = info.width;
  let minY = info.height;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      const alpha = data[(y * info.width + x) * 4 + 3];
      if (alpha > 12) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  const bounds = {
    left: minX,
    top: minY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  };
  console.log(bounds);

  const mark = await sharp("images/Logotip - logo vertical color.png")
    .extract({ left: 0, top: 0, width: 870, height: 978 })
    .extract(bounds)
    .png()
    .toBuffer();

  const makeIcon = async (size, markRatio, fileName) => {
    const markSize = Math.round(size * markRatio);
    const resizedMark = await sharp(mark)
      .resize(markSize, markSize, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toBuffer();

    const background = Buffer.from(
      `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${size}" height="${size}" rx="${Math.round(size * 0.22)}" fill="#F6F2E9"/>
      </svg>`,
    );

    await sharp(background)
      .composite([{ input: resizedMark, gravity: "centre" }])
      .png()
      .toFile(fileName);
  };

  fs.mkdirSync("public", { recursive: true });
  await makeIcon(64, 0.7, "public/favicon.png");
  await makeIcon(180, 0.7, "public/apple-touch-icon.png");
  await makeIcon(512, 0.7, "public/icon-512.png");
})();
