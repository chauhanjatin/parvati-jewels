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

function makeSlug(rawCode) {
  return String(rawCode || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function inferStoneShapeFromCode(code) {
  const s = String(code || '').toUpperCase();
  if (s.includes('OV')) return 'Oval';
  if (s.includes('EM')) return 'Emerald';
  if (s.includes('PR')) return 'Princess';
  if (s.includes('ECU') || s.includes('CU')) return 'Cushion';
  if (s.includes('RAD') || s.includes('RA')) return 'Radiant';
  if (s.includes('DMQ') || s.includes('MQ')) return 'Marquise';
  if (s.includes('PE')) return 'Pear';
  if (s.includes('RD')) return 'Round';
  return 'Round';
}

async function syncPendantImages() {
  console.log('[Sync Pendants] Starting pendant image sync...');

  fs.mkdirSync(PUB_PENDANT_DIR, { recursive: true });

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  let nextJsonId = Math.max(0, ...productsJson.map(p => Number(p.id) || 0)) + 1;
  const pendantProducts = productsJson.filter(p => p.category === 'pendants' || p.category === 'pendant');

  console.log(`Found ${pendantProducts.length} pendant products in products.json`);

  // Copy all files from SRC to PUB if missing or updated
  if (fs.existsSync(SRC_PENDANT_DIR)) {
    const srcSubdirs = fs.readdirSync(SRC_PENDANT_DIR);
    for (const sub of srcSubdirs) {
      const srcSubPath = path.join(SRC_PENDANT_DIR, sub);
      if (!fs.statSync(srcSubPath).isDirectory()) continue;
      const items = fs.readdirSync(srcSubPath);
      for (const item of items) {
        if (item === 'PJP221 Pear' && fs.existsSync(path.join(srcSubPath, 'PJP221-Pear'))) {
          continue; // skip duplicate space variant when hyphenated folder exists
        }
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

  const allCategories = await withDbRetry(() => prisma.category.findMany());
  const catIdBySlug = new Map(allCategories.map(c => [c.slug, c.id]));

  const subdirs = fs.readdirSync(PUB_PENDANT_DIR);
  let totalFoundFolders = 0;
  let matchedCount = 0;
  let createdCount = 0;
  let updatedImagesCount = 0;

  for (const sub of subdirs) {
    const subPath = path.join(PUB_PENDANT_DIR, sub);
    if (!fs.statSync(subPath).isDirectory()) continue;

    const items = fs.readdirSync(subPath);
    for (const item of items) {
      if (item === 'PJP221 Pear' && fs.existsSync(path.join(subPath, 'PJP221-Pear'))) {
        continue;
      }
      const itemPath = path.join(subPath, item);
      if (!fs.statSync(itemPath).isDirectory()) continue;

      totalFoundFolders++;

      const files = fs.readdirSync(itemPath)
        .filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

      if (files.length === 0) {
        console.log(`[Sync Pendants] Folder "${sub}/${item}" has no images yet.`);
        continue;
      }

      const primaryImg = `/assets/dummy-data/pendant/${sub}/${item}/${files[0]}`;
      const additionalImgs = files.slice(1).map(f => `/assets/dummy-data/pendant/${sub}/${item}/${f}`);

      // Find match among pendantProducts
      const normItem = normalizeSlug(item);
      let prod = pendantProducts.find(p => normalizeSlug(p.sku) === normItem);
      if (!prod) {
        prod = pendantProducts.find(p => normalizeSlug(p.slug) === normItem);
      }
      if (!prod) {
        prod = pendantProducts.find(p => normalizeSlug(p.name) === normItem);
      }

      if (!prod) {
        // Create new pendant product for folder that isn't in products.json yet
        const slug = makeSlug(item);
        const stoneShape = inferStoneShapeFromCode(item);
        prod = {
          id: nextJsonId++,
          name: item,
          slug,
          category: 'pendants',
          subCategory: sub,
          isBestseller: false,
          isFeatured: false,
          price: 0,
          comparePrice: null,
          description: '',
          shortDescription: '',
          material: '',
          metal: '',
          brand: 'Parvati Jewels',
          rating: 0,
          reviewCount: 0,
          size: '',
          stock: 20,
          image: primaryImg,
          additionalImages: additionalImgs,
          specifications: {
            stone_shape: stoneShape,
          },
          productDetails: null,
          sku: item,
        };
        productsJson.push(prod);
        pendantProducts.push(prod);
        createdCount++;
        console.log(`[Sync Pendants] Created NEW product "${prod.slug}" (${sub}/${item}) -> ${files.length} images`);
      } else {
        matchedCount++;
        prod.image = primaryImg;
        prod.additionalImages = additionalImgs;
      }

      // Sync to PostgreSQL database
      let dbProduct = await withDbRetry(() =>
        prisma.product.findUnique({
          where: { slug: prod.slug },
        })
      );

      if (!dbProduct) {
        const categoryId = catIdBySlug.get(sub) || catIdBySlug.get('pendant');
        dbProduct = await withDbRetry(() =>
          prisma.product.create({
            data: {
              categoryId,
              name: prod.name,
              slug: prod.slug,
              brand: 'Parvati Jewels',
              isBestseller: Boolean(prod.isBestseller),
              isFeatured: Boolean(prod.isFeatured),
              status: true,
            },
          })
        );

        const variantSku = `${prod.slug}-default`;
        await withDbRetry(() =>
          prisma.productVariant.upsert({
            where: { sku: variantSku },
            update: { specifications: JSON.stringify(prod.specifications) },
            create: {
              productId: dbProduct.id,
              sku: variantSku,
              price: 0,
              stock: 20,
              specifications: JSON.stringify(prod.specifications),
            },
          })
        );
      }

      // Replace images in DB so real folder images replace any previous dummy images
      await withDbRetry(() =>
        prisma.productImage.deleteMany({
          where: { productId: dbProduct.id },
        })
      );

      await withDbRetry(() =>
        prisma.productImage.create({
          data: {
            productId: dbProduct.id,
            imageUrl: primaryImg,
            isPrimary: true,
            sortOrder: 1,
            altText: prod.name,
          },
        })
      );

      for (let i = 0; i < additionalImgs.length; i++) {
        await withDbRetry(() =>
          prisma.productImage.create({
            data: {
              productId: dbProduct.id,
              imageUrl: additionalImgs[i],
              isPrimary: false,
              sortOrder: i + 2,
              altText: `${prod.name} - ${i + 2}`,
            },
          })
        );
      }

      updatedImagesCount++;
    }
  }

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(productsJson, null, 2)}\n`, 'utf8');
  console.log(`[Sync Pendants] Saved ${PRODUCTS_JSON_PATH}`);

  try {
    await invalidateCache();
    console.log('[Sync Pendants] Catalog cache invalidated.');
  } catch (err) {
    console.warn('[Sync Pendants] Cache invalidation notice:', err.message);
  }

  console.log(`[Sync Pendants] Finished! Total folders: ${totalFoundFolders}, Matched: ${matchedCount}, Newly created: ${createdCount}, Updated with real folder images: ${updatedImagesCount}`);
}

syncPendantImages()
  .catch(err => {
    console.error('[Sync Pendants] Fatal error:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
