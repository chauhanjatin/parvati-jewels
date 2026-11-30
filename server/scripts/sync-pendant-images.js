const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const SRC_PENDANT_DIR = path.join(__dirname, '..', '..', 'src', 'assets', 'dummy-data', 'pendant');
const PUB_PENDANT_DIR = path.join(__dirname, '..', '..', 'public', 'assets', 'dummy-data', 'pendant');
const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

function normalizeSlug(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

async function syncPendantImages() {
  console.log('[Sync Pendants] Starting pendant image sync...');

  fs.mkdirSync(PUB_PENDANT_DIR, { recursive: true });

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  const pendantProducts = productsJson.filter(p => p.category === 'pendants' || p.category === 'pendant');

  console.log(`Found ${pendantProducts.length} pendant products in products.json`);

  // Ensure files in SRC are copied to PUB if any
  if (fs.existsSync(SRC_PENDANT_DIR)) {
    const srcSubdirs = fs.readdirSync(SRC_PENDANT_DIR);
    for (const sub of srcSubdirs) {
      const srcSubPath = path.join(SRC_PENDANT_DIR, sub);
      if (!fs.statSync(srcSubPath).isDirectory()) continue;
      const items = fs.readdirSync(srcSubPath);
      for (const item of items) {
        const itemSrcPath = path.join(srcSubPath, item);
        if (!fs.statSync(itemSrcPath).isDirectory()) continue;
        const destItemPath = path.join(PUB_PENDANT_DIR, sub, item);
        fs.mkdirSync(destItemPath, { recursive: true });
        const files = fs.readdirSync(itemSrcPath).filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f));
        for (const f of files) {
          const destFile = path.join(destItemPath, f);
          if (!fs.existsSync(destFile)) {
            fs.copyFileSync(path.join(itemSrcPath, f), destFile);
          }
        }
      }
    }
  }

  // Also ensure files in PUB are copied to SRC if missing
  if (fs.existsSync(PUB_PENDANT_DIR) && fs.existsSync(SRC_PENDANT_DIR)) {
    const pubSubdirs = fs.readdirSync(PUB_PENDANT_DIR);
    for (const sub of pubSubdirs) {
      const pubSubPath = path.join(PUB_PENDANT_DIR, sub);
      if (!fs.statSync(pubSubPath).isDirectory()) continue;
      const items = fs.readdirSync(pubSubPath);
      for (const item of items) {
        const itemPubPath = path.join(pubSubPath, item);
        if (!fs.statSync(itemPubPath).isDirectory()) continue;
        const destItemPath = path.join(SRC_PENDANT_DIR, sub, item);
        fs.mkdirSync(destItemPath, { recursive: true });
        const files = fs.readdirSync(itemPubPath).filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f));
        for (const f of files) {
          const destFile = path.join(destItemPath, f);
          if (!fs.existsSync(destFile)) {
            fs.copyFileSync(path.join(itemPubPath, f), destFile);
          }
        }
      }
    }
  }

  const subdirs = fs.readdirSync(PUB_PENDANT_DIR);
  let totalFoundFolders = 0;
  let matchedCount = 0;
  let updatedImagesCount = 0;
  const unmatched = [];

  for (const sub of subdirs) {
    const subPath = path.join(PUB_PENDANT_DIR, sub);
    if (!fs.statSync(subPath).isDirectory()) continue;

    const items = fs.readdirSync(subPath);
    for (const item of items) {
      const itemPath = path.join(subPath, item);
      if (!fs.statSync(itemPath).isDirectory()) continue;

      totalFoundFolders++;

      const files = fs.readdirSync(itemPath)
        .filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

      // Find match among pendantProducts
      const normItem = normalizeSlug(item);
      let prod = pendantProducts.find(p => normalizeSlug(p.slug) === normItem);
      if (!prod) {
        prod = pendantProducts.find(p => normalizeSlug(p.sku) === normItem);
      }
      if (!prod) {
        prod = pendantProducts.find(p => normalizeSlug(p.name) === normItem);
      }

      if (!prod) {
        console.warn(`[Sync Pendants] NO MATCH for: ${sub} / ${item}`);
        unmatched.push(`${sub}/${item}`);
        continue;
      }

      matchedCount++;

      if (files.length === 0) {
        console.log(`[Sync Pendants] Folder "${sub}/${item}" has no images yet. Keeping current placeholder for ${prod.slug}`);
        continue;
      }

      const primaryImg = `/assets/dummy-data/pendant/${sub}/${item}/${files[0]}`;
      const additionalImgs = files.slice(1).map(f => `/assets/dummy-data/pendant/${sub}/${item}/${f}`);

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
        console.log(`[Sync Pendants] Updated DB & JSON for "${prod.slug}" (${sub}/${item}) -> ${files.length} images`);
      } else {
        console.log(`[Sync Pendants] Updated JSON only for "${prod.slug}" (${sub}/${item}) -> ${files.length} images`);
      }

      updatedImagesCount++;
    }
  }

  // Save products.json
  fs.writeFileSync(PRODUCTS_JSON_PATH, JSON.stringify(productsJson, null, 2), 'utf8');
  console.log(`[Sync Pendants] Saved ${PRODUCTS_JSON_PATH}`);

  // Invalidate cache
  try {
    await invalidateCache();
    console.log('[Sync Pendants] Catalog cache invalidated.');
  } catch (err) {
    console.warn('[Sync Pendants] Cache invalidation notice:', err.message);
  }

  console.log(`[Sync Pendants] Finished! Total folders: ${totalFoundFolders}, Matched: ${matchedCount}, Updated with images: ${updatedImagesCount}, Unmatched: ${unmatched.length}`);
  if (unmatched.length > 0) {
    console.warn('[Sync Pendants] Unmatched list:', unmatched);
  }
}

syncPendantImages()
  .catch(err => {
    console.error('[Sync Pendants] Fatal error:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
