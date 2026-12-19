// Builds optimised web assets for the Excel Constructions website.
// Originals are preserved in .website-factory/assets/original/ (source: https://excelconstruction.in/wp-content/uploads/).
// Usage: node scripts/build-assets.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire('C:/Users/harsh/Work/Nudge AI/06. Skills/website-recreation/package.json');
const sharp = require('sharp');

const root = process.cwd();
const src = path.join(root, '.website-factory/assets/original');
const out = path.join(root, 'public/images');
const portfolioOut = path.join(out, 'portfolio');
fs.mkdirSync(portfolioOut, { recursive: true });

const webp = (file, name, width, quality = 78, dir = out) =>
  sharp(path.join(src, file))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(path.join(dir, name));

const singles = [
  ['Excel-1.webp', 'hero.webp', 1920],
  ['Excel-Projects-11.jpg', 'page-hero.webp', 1920],
  ['Excel-Projects-36.jpg', 'about-1.webp', 1200],
  ['Excel-Projects-15.jpg', 'about-2.webp', 900],
  ['Excel-Projects-29.jpg', 'cta-bg.webp', 1920],
  ['Excel-Projects-10.jpg', 'how-we-work-bg.webp', 1920],
  ['Excel-Projects-13.jpg', 'founder.webp', 1200],
  ['turnkey-projects1.jpg', 'service-turnkey.webp', 1000],
  ['bunglow.jpg', 'service-bungalow.webp', 1000],
  ['civinl-work.jpg', 'service-civil.webp', 1000],
  ['furniture-works-2.jpg', 'service-furniture.webp', 1000],
  ['false-ceiling.jpg', 'service-false-ceiling.webp', 1000],
  ['kitchen-trolly.jpg', 'service-modular-kitchen.webp', 1000],
  ['vastu-shashtra.jpg', 'service-vastu.webp', 1200],
  ['trolly.jpg', 'service-tandem.webp', 800],
];
for (const [from, to, w] of singles) await webp(from, to, w);

fs.copyFileSync(path.join(src, 'excel-constructions.png'), path.join(out, 'excel-logo.png'));

const galleries = {
  living: ['Excel-1.webp','Excel-3.webp','Excel-14.webp','Excel-Projects-6.jpg','Excel-Projects-7.jpg','Excel-Projects-9.jpg','Excel-Projects-10.jpg','Excel-Projects-11.jpg','Excel-Projects-13.jpg','Excel-Projects-14.jpg','Excel-Projects-20.jpg','Excel-Projects-26.jpg','Excel-Projects-29.jpg','Excel-Projects-30.jpg','Excel-Projects-34.jpg','Excel-Projects-36.jpg'],
  bedroom: ['Excel-9.webp','Excel-10.webp','Excel-13.webp','Excel-Projects-1.jpg','Excel-Projects-2.jpg','Excel-Projects-3.jpg','Excel-Projects-5.jpg','Excel-Projects-8.jpg','Excel-Projects-17.jpg','Excel-Projects-19.jpg','Excel-Projects-22.jpg','Excel-Projects-23.jpg','Excel-Projects-24.jpg','Excel-Projects-25.jpg','Excel-Projects-31.jpg','Excel-Projects-37.jpg'],
  kitchen: ['Excel-4.webp','Excel-6.webp','Excel-8.webp','Excel-15.webp','Excel-Projects-4.jpg','Excel-Projects-16.jpg','Excel-Projects-32.jpg'],
  furniture: ['Excel-16.webp','Excel-18.webp','Excel-Projects-15.jpg','Excel-Projects-21.jpg','Excel-Projects-27.jpg','Excel-Projects-28.jpg','Excel-Projects-33.jpg','Excel-Projects-35.jpg'],
  renovation: ['bunglow.jpg','civinl-work.jpg','false-ceiling.jpg','furniture-works-2.jpg','kitchen-trolly.jpg','trolly.jpg','turnkey-projects1.jpg','vastu-shashtra.jpg'],
};

// Consistent alt text is built from the gallery it belongs to.
const alt = {
  living: 'Living room interior project by Excel Constructions, Pune',
  bedroom: 'Bedroom interior project by Excel Constructions, Pune',
  kitchen: 'Modular kitchen project by Excel Constructions, Pune',
  furniture: 'Custom furniture and wardrobe work by Excel Constructions, Pune',
  renovation: 'Construction and renovation work by Excel Constructions, Pune',
};

const urlByFile = Object.fromEntries(fs.readFileSync(path.join(root, '.website-factory/assets/source-urls.txt'),'utf8').trim().split(String.fromCharCode(10)).map(u => [decodeURIComponent(u.split('/').pop()), u]));
const manifest = [];
for (const [category, files] of Object.entries(galleries)) {
  let i = 0;
  for (const file of files) {
    i += 1;
    const name = `${category}-${String(i).padStart(2, '0')}.webp`;
    await webp(file, name, 900, 74, portfolioOut);
    manifest.push({ src: '/images/portfolio/' + name, category, alt: alt[category], sourceUrl: urlByFile[file] || null });
  }
}
fs.mkdirSync(path.join(root, 'lib'), { recursive: true });
fs.writeFileSync(path.join(root, 'lib/gallery.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('Built', singles.length + 1, 'core images and', manifest.length, 'portfolio images');
