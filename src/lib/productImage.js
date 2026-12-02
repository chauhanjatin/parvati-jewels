export const IMAGEKIT_ENDPOINT = 'https://ik.imagekit.io/l3pq8stbq';
const MAIN_FOLDERS = new Set(['ring', 'earring', 'bracelet', 'necklace', 'pendant']);

function appendImageKitTransform(url, { width = 800, quality = 80 } = {}) {
  if (!url.startsWith(IMAGEKIT_ENDPOINT)) return url;
  if (/[?&]tr=/.test(url)) return url;
  const trParts = ['f-auto', `q-${quality}`];
  if (width) trParts.push(`w-${width}`);
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}tr=${trParts.join(',')}`;
}

/** Paths under ImageKit CDN, public/products (and public/assets/dummy-data). */
export function productImageUrl(url, options) {
  if (!url) return '';
  let normalized = url.replace(/\\/g, '/').trim();

  if (normalized.startsWith(IMAGEKIT_ENDPOINT)) {
    return appendImageKitTransform(normalized, options);
  }

  // If path starts with /src/assets/ or src/assets/
  if (normalized.startsWith('/src/assets/')) {
    normalized = normalized.replace('/src/assets/', '/assets/');
  } else if (normalized.startsWith('src/assets/')) {
    normalized = normalized.replace('src/assets/', '/assets/');
  }

  // Handle relative ../assets/ or ./assets/
  if (normalized.startsWith('../assets/')) {
    normalized = normalized.replace('../assets/', '/assets/');
  } else if (normalized.startsWith('./assets/')) {
    normalized = normalized.replace('./assets/', '/assets/');
  }

  // Convert local 5-category asset paths cleanly to ImageKit CDN
  const ikMatch = normalized.match(/^\/?assets\/dummy-data\/([^/]+)\/(.+)$/i);
  if (ikMatch && MAIN_FOLDERS.has(ikMatch[1].toLowerCase())) {
    const subpath = `${ikMatch[1].toLowerCase()}/${ikMatch[2]}`
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
    return appendImageKitTransform(`${IMAGEKIT_ENDPOINT}/assets/${subpath}`, options);
  }

  // Handle public/products
  if (normalized.includes('public/products')) {
    const idx = normalized.indexOf('/products/');
    if (idx !== -1) return normalized.slice(idx);
  }

  // If it contains dummy-data/ but wasn't prefixed with /assets/
  if (normalized.includes('dummy-data/') && !normalized.startsWith('/assets/')) {
    const idx = normalized.indexOf('dummy-data/');
    return `/assets/${normalized.slice(idx)}`;
  }

  if (normalized.startsWith('/') && !normalized.startsWith('//')) {
    return normalized;
  }

  return normalized;
}

/** Category-aware dummy image fallback when a product has no image yet. */
export function getDummyFallbackImage(category) {
  const cat = String(category || '').toLowerCase();
  if (cat.includes('pendant')) return '/assets/dummy-data/pendant1.webp';
  if (cat.includes('earring')) return '/assets/dummy-data/earring1.webp';
  if (cat.includes('bracelet')) return '/assets/dummy-data/bracelet1.webp';
  if (cat.includes('necklace')) return '/assets/dummy-data/necklace1.webp';
  return '/assets/dummy-data/ring1.webp';
}

