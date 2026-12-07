// Lists every image/icon address the site looks for, and whether the file is there yet.
// Run: npm run assets
import { existsSync, readFileSync } from 'node:fs';

const cat = JSON.parse(readFileSync('public/data/catalogue.json', 'utf8'));
const groups = {
  'Logo and brand': ['brand/wordmark-header.png', 'brand/wordmark-light.png', 'brand/wordmark-dark.png', 'brand/og.jpg', 'brand/favicon-32.png', 'brand/icon.svg', '../favicon.ico', 'brand/apple-touch-icon.png'],
  'Hero carousel': ['hero/bg.jpg', 'hero/ir6575.png', 'hero/ir5075.png', 'hero/rent.png', 'hero/toner.png', 'hero/service.png'],
  'Home page': ['home/refurbished.jpg', 'home/new.jpg', 'home/buy.jpg', 'home/rent.jpg'],
  'About / trust': ['about/team.jpg', 'about/workshop.jpg', 'about/stock.jpg', 'about/shopfront.jpg'],
  'Category tiles': ['bw-copiers', 'colour-copiers', 'printers', 'toner-spares', 'rent', 'repair-amc'].map(n => `categories/${n}.jpg`),
  'Brand logos': ['brands/canon.svg', 'brands/konica-minolta.svg', 'brands/kyocera.svg'],
  'Icons': ['cat-bw-copiers', 'cat-colour-copiers', 'cat-printers', 'cat-toner-spares', 'cat-rent', 'cat-repair-amc', 'menu', 'close', 'search', 'chevron-down', 'categories', 'inquiry', 'home', 'machines', 'whatsapp', 'arrow-right', 'school', 'legal', 'shop', 'office', 'hotel'].map(n => `icons/${n}.svg`),
};
groups['Machine photos'] = cat.machines.flatMap(m => [1, 2, 3, 4].map(n => `machines/${m.id}/${n}.jpg`));

let have = 0, total = 0;
for (const [g, files] of Object.entries(groups)) {
  console.log(`\n${g}`);
  for (const f of files) { const ok = existsSync('public/assets/' + f); total++; if (ok) have++; console.log(`  ${ok ? '✅' : '⬜'} public/assets/${f}`); }
}
console.log(`\n${have} of ${total} in place`);
