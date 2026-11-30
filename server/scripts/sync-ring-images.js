const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const SRC_RING_DIR = path.join(__dirname, '..', '..', 'src', 'assets', 'dummy-data', 'ring');
const PUB_RING_DIR = path.join(__dirname, '..', '..', 'public', 'assets', 'dummy-data', 'ring');
const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

const SPECIAL_RING_TO_SLUG = {
  'PJR-605-Round-Full-Et-Double': 'pjr-605-round-full-eternity',
};

function normalizeSlug(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

async function syncRingImages() {
  console.log('[Sync Rings] Starting ring image sync...');

  fs.mkdirSync(PUB_RING_DIR, { recursive: true });

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  const ringProducts = productsJson.filter(p => p.category === 'rings');

  console.log(`Found ${ringProducts.length} ring products in products.json`);

  const subdirs = fs.readdirSync(SRC_RING_DIR);
  let totalFoundFolders = 0;
  let matchedCount = 0;
  const unmatched = [];

  for (const sub of subdirs) {
    const subPath = path.join(SRC_RING_DIR, sub);
    if (!fs.statSync(subPath).isDirectory()) continue;

    const items = fs.readdirSync(subPath);
    for (const item of items) {
      const itemPath = path.join(subPath, item);
      if (!fs.statSync(itemPath).isDirectory()) continue;

      totalFoundFolders++;

      const files = fs.readdirSync(itemPath)
        .filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

      // Copy files to public
      const destItemPath = path.join(PUB_RING_DIR, sub, item);
      fs.mkdirSync(destItemPath, { recursive: true });
      for (const f of files) {
        fs.copyFileSync(path.join(itemPath, f), path.join(destItemPath, f));
      }

      // Find match among ringProducts
      let prod = null;
      if (SPECIAL_RING_TO_SLUG[item]) {
        prod = ringProducts.find(p => p.slug === SPECIAL_RING_TO_SLUG[item]);
      }

      const normItem = normalizeSlug(item);
      if (!prod) {
        prod = ringProducts.find(p => normalizeSlug(p.slug) === normItem);
      }

      if (!prod) {
        prod = ringProducts.find(p => normalizeSlug(p.sku) === normItem);
      }
      if (!prod) {
        prod = ringProducts.find(p => normalizeSlug(p.name) === normItem);
      }
      if (!prod) {
        // Match by image path containing item name
        prod = ringProducts.find(p => p.image && normalizeSlug(p.image).includes(normItem));
      }

      if (!prod) {
        console.warn(`[Sync Rings] NO MATCH for: ${sub} / ${item}`);
        unmatched.push(`${sub}/${item}`);
        continue;
      }

      if (files.length === 0) {
        console.warn(`[Sync Rings] No images found in: ${sub} / ${item}`);
        continue;
      }

      const primaryImg = `/assets/dummy-data/ring/${sub}/${item}/${files[0]}`;
      const additionalImgs = files.slice(1).map(f => `/assets/dummy-data/ring/${sub}/${item}/${f}`);

      // Update in products.json
      prod.image = primaryImg;
      prod.additionalImages = additionalImgs;

      // Update in database
      const dbProduct = await withDbRetry(() =>
        prisma.product.findUnique({
          where: { slug: prod.slug }
        })
      );

      if (dbProduct) {
        // Delete old images
        await withDbRetry(() =>
          prisma.productImage.deleteMany({
            where: { productId: dbProduct.id }
          })
        );

        // Insert primary
        await withDbRetry(() =>
          prisma.productImage.create({
            data: {
              productId: dbProduct.id,
              imageUrl: primaryImg,
              isPrimary: true,
              sortOrder: 1,
              altText: prod.name
            }
          })
        );

        // Insert additional
        for (let i = 0; i < additionalImgs.length; i++) {
          await withDbRetry(() =>
            prisma.productImage.create({
              data: {
                productId: dbProduct.id,
                imageUrl: additionalImgs[i],
                isPrimary: false,
                sortOrder: i + 2,
                altText: `${prod.name} - ${i + 2}`
              }
            })
          );
        }
        console.log(`[Sync Rings] Updated DB & JSON for "${prod.slug}" (${sub}/${item}) -> ${files.length} images`);
      } else {
        console.log(`[Sync Rings] Updated JSON only for "${prod.slug}" (${sub}/${item}) -> ${files.length} images`);
      }

      matchedCount++;
    }
  }

  // Save products.json
  fs.writeFileSync(PRODUCTS_JSON_PATH, JSON.stringify(productsJson, null, 2), 'utf8');
  console.log(`[Sync Rings] Saved ${PRODUCTS_JSON_PATH}`);

  // Invalidate cache
  try {
    await invalidateCache();
    console.log('[Sync Rings] Catalog cache invalidated.');
  } catch (err) {
    console.warn('[Sync Rings] Cache invalidation notice:', err.message);
  }

  console.log(`[Sync Rings] Finished! Total folders: ${totalFoundFolders}, Matched & Updated: ${matchedCount}, Unmatched: ${unmatched.length}`);
  if (unmatched.length > 0) {
    console.warn('[Sync Rings] Unmatched list:', unmatched);
  }
}

syncRingImages()
  .catch(err => {
    console.error('[Sync Rings] Fatal error:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
