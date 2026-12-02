const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');
const IMAGEKIT_ENDPOINT = 'https://ik.imagekit.io/l3pq8stbq';
const MAIN_FOLDERS = new Set(['ring', 'earring', 'bracelet', 'necklace', 'pendant']);

function toImageKitUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return s;
  if (s.startsWith(IMAGEKIT_ENDPOINT)) return s;

  const normalized = s.replace(/\\/g, '/').replace(/^(\.\.)?\/+/, '/');
  const match = normalized.match(/^\/assets\/dummy-data\/([^/]+)\/(.+)$/i);
  if (!match) return s;

  const folder = match[1].toLowerCase();
  if (!MAIN_FOLDERS.has(folder)) return s;

  const subpath = `${folder}/${match[2]}`
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');

  return `${IMAGEKIT_ENDPOINT}/assets/${subpath}`;
}

async function main() {
  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  let jsonUpdated = 0;

  for (const product of productsJson) {
    let changed = false;
    if (product.image) {
      const next = toImageKitUrl(product.image);
      if (next !== product.image) {
        product.image = next;
        changed = true;
      }
    }
    if (Array.isArray(product.additionalImages)) {
      const nextAdditional = product.additionalImages.map((img) => toImageKitUrl(img));
      if (nextAdditional.some((v, idx) => v !== product.additionalImages[idx])) {
        product.additionalImages = nextAdditional;
        changed = true;
      }
    }
    if (changed) jsonUpdated++;
  }

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(productsJson, null, 2)}\n`, 'utf8');
  console.log(`Updated ${jsonUpdated} products in ${PRODUCTS_JSON_PATH} to ImageKit CDN URLs.`);

  const dbImages = await withDbRetry(() => prisma.productImage.findMany());
  const updates = [];
  for (const img of dbImages) {
    const nextUrl = toImageKitUrl(img.imageUrl);
    if (nextUrl && nextUrl !== img.imageUrl) {
      updates.push({ id: img.id, imageUrl: nextUrl });
    }
  }

  console.log(`Updating ${updates.length} ProductImage rows in PostgreSQL...`);
  const chunkSize = 40;
  let updatedDbCount = 0;
  for (let i = 0; i < updates.length; i += chunkSize) {
    const chunk = updates.slice(i, i + chunkSize);
    await withDbRetry(() =>
      prisma.$transaction(
        chunk.map((u) =>
          prisma.productImage.update({
            where: { id: u.id },
            data: { imageUrl: u.imageUrl },
          })
        )
      )
    );
    updatedDbCount += chunk.length;
    console.log(`  Committed DB chunk ${updatedDbCount}/${updates.length}`);
  }

  try {
    await invalidateCache();
    console.log('In-process cache invalidated.');
  } catch (e) {
    console.warn('Cache invalidation note:', e.message);
  }
}

main()
  .catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
