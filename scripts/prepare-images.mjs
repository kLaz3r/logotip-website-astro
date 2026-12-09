import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceDir = path.join(root, "images");
const targetDir = path.join(root, "src", "assets", "images");
const brandDir = path.join(root, "src", "assets", "brand");

const images = {
  "hero-textile.jpg": "Logotip - tricouri  2.jpg",
  "about-studio.jpg": "Logotip - echipament lucru  1.jpg",
  "portfolio-textile-1.jpg": "Logotip - tricouri  1.jpg",
  "portfolio-textile-3.jpg": "Logotip - tricouri  4.jpg",
  "portfolio-caps-1.jpg": "Logotip - sepci 3.jpg",
  "portfolio-caps-2.jpg": "Logotip - sepci 2.jpg",
  "portfolio-gifts-1.jpg": "Logotip - agende 1.jpg",
  "portfolio-gifts-2.jpg": "Logotip - agende 2.jpg",
  "portfolio-invitations-1.jpg": "Logotip - invitatii & meniuri nunta 2.jpg",
  "portfolio-invitations-2.jpg": "Logotip - invitatii & meniuri nunta 3.jpg",
  "portfolio-invitations-3.jpg": "Logotip - invitatii & meniuri nunta 1.jpg",
  "portfolio-stamps-1.jpg": "Logotip - stampile 1.jpg",
  "portfolio-stamps-2.jpg": "Logotip - stampile  2.jpg",
  "portfolio-workwear-1.jpg": "Logotip - echipament lucru  2.jpg",
};

const logos = {
  "logo-horizontal-color.png": "Logotip - logo orizontal color.png",
  "logo-horizontal-white.png": "Logotip - logo orizontal white.png",
  "logo-vertical-color.png": "Logotip - logo vertical color.png",
  "logo-vertical-white.png": "Logotip - logo vertical white.png",
};

await mkdir(targetDir, { recursive: true });
await mkdir(brandDir, { recursive: true });

for (const [target, source] of Object.entries(images)) {
  const sourcePath = path.join(sourceDir, source);
  const targetPath = path.join(targetDir, target);

  await sharp(sourcePath)
    .rotate()
    .resize({
      width: 2200,
      height: 2200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(targetPath);

  console.log(`prepared ${target}`);
}

for (const [target, source] of Object.entries(logos)) {
  await copyFile(path.join(sourceDir, source), path.join(brandDir, target));
  console.log(`copied ${target}`);
}
