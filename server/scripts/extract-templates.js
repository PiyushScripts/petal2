/**
 * Copies the template catalogue out of the React frontend
 * (../client/src/data/templates.js → INITIAL_TEMPLATES) into src/data/templates.json,
 * the seed file for MongoDB.
 *
 * Run again after adding templates there:  npm run extract-templates
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const serverRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceFile = path.resolve(serverRoot, '../client/src/data/templates.js');
const outFile = path.join(serverRoot, 'src/data/templates.json');

// Pricing rule for the seeded catalogue (amounts in paise): wedding & luxury designs are premium
const PREMIUM_PRICE = 9900; // ₹99
const TRENDING_COUNT = 8; // the homepage "Trending" strip shows the first 8 templates
const isPremium = (t) => t.category === 'Wedding' || t.style === 'Luxury';

// templates.js is a plain ES module that only exports data, so it can be imported directly
const { INITIAL_TEMPLATES: templates } = await import(pathToFileURL(sourceFile).href);
if (!Array.isArray(templates)) {
  console.error('Could not find INITIAL_TEMPLATES in client/src/data/templates.js');
  process.exit(1);
}

const seed = templates.map((t, index) => {
  const premium = isPremium(t);
  return {
    slug: t.id,
    title: t.title,
    category: t.category,
    style: t.style,
    color: t.color,
    orientation: t.orientation || 'Portrait',
    tags: (t.tags || []).map((tag) => String(tag).toLowerCase()),
    bg: t.bg,
    elements: t.elements,
    isPremium: premium,
    price: premium ? PREMIUM_PRICE : 0,
    currency: 'INR',
    isPublished: true,
    isTrending: index < TRENDING_COUNT,
    sortOrder: index
  };
});

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(seed, null, 2)}\n`);
console.log(`Wrote ${seed.length} templates (${seed.filter((t) => t.isPremium).length} premium) to ${path.relative(serverRoot, outFile)}`);
