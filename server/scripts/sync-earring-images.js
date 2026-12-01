const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const SRC_EARRING_DIR = path.join(__dirname, '..', '..', 'src', 'assets', 'dummy-data', 'earring');
const PUB_EARRING_DIR = path.join(__dirname, '..', '..', 'public', 'assets', 'dummy-data', 'earring');
const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

const SPECIAL_EARRING_TO_SLUG = {
  'PJE-66-Bug': 'pje-66-bag',
  'PJE-68-Bug': 'pje-68-bag',
  'GER-50V-34': 'ger-5ov-34',
};

function normalizeSlug(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

async function syncEarringImages() {
  console.log('[Sync Earrings] Starting earring image sync...');

  fs.mkdirSync(PUB_EARRING_DIR, { recursive: true });

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  const earringProducts = productsJson.filter(p => p.category === 'earrings');

  console.log(`Found ${earringProducts.length} earring products in products.json`);

  const subdirs = fs.readdirSync(SRC_EARRING_DIR);
  let totalFoundFolders = 0;
  let matchedCount = 0;
  let updatedImagesCount = 0;
  const unmatched = [];

  for (const sub of subdirs) {
    const subPath = path.join(SRC_EARRING_DIR, sub);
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
      const destItemPath = path.join(PUB_EARRING_DIR, sub, item);
      fs.mkdirSync(destItemPath, { recursive: true });
      for (const f of files) {
        fs.copyFileSync(path.join(itemPath, f), path.join(destItemPath, f));
      }

      // Find match among earringProducts
      let prod = null;
      if (SPECIAL_EARRING_TO_SLUG[item]) {
        prod = earringProducts.find(p => p.slug === SPECIAL_EARRING_TO_SLUG[item]);
      }

      const normItem = normalizeSlug(item);
      if (!prod) {
        prod = earringProducts.find(p => normalizeSlug(p.slug) === normItem);
      }
      if (!prod) {
        prod = earringProducts.find(p => normalizeSlug(p.sku) === normItem);
      }
      if (!prod) {
        prod = earringProducts.find(p => normalizeSlug(p.name) === normItem);
      }
      if (!prod) {
        prod = earringProducts.find(p => p.image && normalizeSlug(p.image).includes(normItem));
      }

      if (!prod) {
        console.warn(`[Sync Earrings] NO MATCH for: ${sub} / ${item}`);
        unmatched.push(`${sub}/${item}`);
        continue;
      }

      matchedCount++;

      if (files.length === 0) {
        console.log(`[Sync Earrings] Folder "${sub}/${item}" has no images yet. Keeping current placeholder for ${prod.slug}`);
        continue;
      }

      const primaryImg = `/assets/dummy-data/earring/${sub}/${item}/${files[0]}`;
      const additionalImgs = files.slice(1).map(f => `/assets/dummy-data/earring/${sub}/${item}/${f}`);
      const desiredImgs = [primaryImg, ...additionalImgs];

      // Update in database only if changed
      const dbProduct = await withDbRetry(() =>
        prisma.product.findUnique({
          where: { slug: prod.slug },
          include: { images: { orderBy: { sortOrder: 'asc' } } },
        })
      );

      const jsonMatches =
        prod.image === primaryImg &&
        JSON.stringify(prod.additionalImages || []) === JSON.stringify(additionalImgs);
      const dbMatches =
        dbProduct &&
        dbProduct.images.length === desiredImgs.length &&
        dbProduct.images.every((img, idx) => img.imageUrl === desiredImgs[idx]);

      if (jsonMatches && dbMatches) {
        updatedImagesCount++;
        continue;
      }

      // Update in products.json
      prod.image = primaryImg;
      prod.additionalImages = additionalImgs;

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
        console.log(`[Sync Earrings] Updated DB & JSON for "${prod.slug}" (${sub}/${item}) -> ${files.length} images`);
      } else {
        console.log(`[Sync Earrings] Updated JSON only for "${prod.slug}" (${sub}/${item}) -> ${files.length} images`);
      }

      updatedImagesCount++;
    }
  }

  // Save products.json
  fs.writeFileSync(PRODUCTS_JSON_PATH, JSON.stringify(productsJson, null, 2), 'utf8');
  console.log(`[Sync Earrings] Saved ${PRODUCTS_JSON_PATH}`);

  // Invalidate cache
  try {
    await invalidateCache();
    console.log('[Sync Earrings] Catalog cache invalidated.');
  } catch (err) {
    console.warn('[Sync Earrings] Cache invalidation notice:', err.message);
  }

  console.log(`[Sync Earrings] Finished! Total folders: ${totalFoundFolders}, Matched: ${matchedCount}, Updated with images: ${updatedImagesCount}, Unmatched: ${unmatched.length}`);
  if (unmatched.length > 0) {
    console.warn('[Sync Earrings] Unmatched list:', unmatched);
  }
}

syncEarringImages()
  .catch(err => {
    console.error('[Sync Earrings] Fatal error:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
