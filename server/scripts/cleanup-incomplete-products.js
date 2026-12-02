const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');
const PUBLIC_DIR = path.join(__dirname, '..', '..', 'public');

// Categories requested for strict cleanup (keep necklaces untouched until its sheet is provided)
const TARGET_CATEGORIES = new Set(['rings', 'earrings', 'bracelets', 'pendants']);
const TARGET_DB_CATEGORY_SLUGS = new Set([
  'rings', 'ring',
  'earrings', 'earring',
  'bracelets', 'bracelet',
  'pendants', 'pendant',
]);

const DUMMY_IMAGE_PATTERN = /\/assets\/dummy-data\/(ring|earring|bracelet|necklace|pendant)\d+\.webp$/i;

function hasRealImage(product) {
  const img = String(product.image || '').trim();
  if (!img || DUMMY_IMAGE_PATTERN.test(img)) return false;
  const rel = img.replace(/^\/+/, '');
  return fs.existsSync(path.join(PUBLIC_DIR, rel));
}

function hasProductDetails(product) {
  const info = product?.productDetails?.productInformation;
  return Boolean(info && typeof info === 'object' && Object.keys(info).length > 0);
}

async function main() {
  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));

  const keptProducts = [];
  const removedByCategory = {};

  for (const product of productsJson) {
    if (!TARGET_CATEGORIES.has(product.category)) {
      keptProducts.push(product);
      continue;
    }

    if (hasRealImage(product) && hasProductDetails(product)) {
      keptProducts.push(product);
    } else {
      if (!removedByCategory[product.category]) removedByCategory[product.category] = [];
      removedByCategory[product.category].push({
        slug: product.slug,
        subCategory: product.subCategory,
        image: product.image,
        hasDetails: hasProductDetails(product),
      });
    }
  }

  const keptTargetSlugs = new Set(
    keptProducts.filter((p) => TARGET_CATEGORIES.has(p.category)).map((p) => p.slug)
  );

  const dbProducts = await withDbRetry(() =>
    prisma.product.findMany({
      include: {
        category: {
          include: { parent: true },
        },
      },
    })
  );

  const dbProductsToDelete = dbProducts.filter((p) => {
    const catSlug = (p.category?.slug || '').toLowerCase();
    const parentSlug = (p.category?.parent?.slug || '').toLowerCase();
    const inTargetCategory =
      TARGET_DB_CATEGORY_SLUGS.has(catSlug) || TARGET_DB_CATEGORY_SLUGS.has(parentSlug);
    if (!inTargetCategory) return false;
    return !keptTargetSlugs.has(p.slug);
  });

  const idsToDelete = dbProductsToDelete.map((p) => p.id);
  console.log(`JSON kept total: ${keptProducts.length} / ${productsJson.length}`);
  for (const [cat, list] of Object.entries(removedByCategory)) {
    console.log(`  Removed from JSON [${cat}]: ${list.length}`);
  }
  console.log(`DB products to delete: ${idsToDelete.length}`);

  if (idsToDelete.length > 0) {
    await withDbRetry(() =>
      prisma.inquiry.updateMany({
        where: { productId: { in: idsToDelete } },
        data: { productId: null },
      })
    );
    const delImgs = await withDbRetry(() =>
      prisma.productImage.deleteMany({
        where: { productId: { in: idsToDelete } },
      })
    );
    const delVars = await withDbRetry(() =>
      prisma.productVariant.deleteMany({
        where: { productId: { in: idsToDelete } },
      })
    );
    const delProds = await withDbRetry(() =>
      prisma.product.deleteMany({
        where: { id: { in: idsToDelete } },
      })
    );
    console.log(
      `DB deleted -> ProductImage: ${delImgs.count}, ProductVariant: ${delVars.count}, Product: ${delProds.count}`
    );
  }

  const jesusCat = await withDbRetry(() =>
    prisma.category.findUnique({
      where: { slug: 'jesus-pendant' },
      include: { _count: { select: { products: true } } },
    })
  );
  if (jesusCat && jesusCat._count.products === 0) {
    await withDbRetry(() =>
      prisma.category.delete({ where: { id: jesusCat.id } })
    );
    console.log('Deleted empty DB category: jesus-pendant');
  }

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(keptProducts, null, 2)}\n`, 'utf8');
  console.log(`Saved cleaned ${PRODUCTS_JSON_PATH}`);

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
