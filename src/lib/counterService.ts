/**
 * Counter Service for Global Real-time Views via Abacus API
 * Namespace: catalogo-madera-laser
 * High-speed parallel queries with concurrency pool (max 6 simultaneous),
 * 5s timeout, exponential backoff retries (1s, 2s, 4s), and non-blocking architecture.
 */

export const GLOBAL_COUNTER_NAMESPACE = 'catalogo-madera-laser';
const ABACUS_BASE_URL = 'https://abacus.jasoncameron.dev';
const REQUEST_TIMEOUT_MS = 5000;
const MAX_CONCURRENCY = 6;
const PENDING_HITS_KEY = 'catalog-pending-counter-hits';

export function slugifyCatalogName(name?: string): string {
  if (!name) return 'catalogo';
  const clean = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean || 'catalogo';
}

export function getCatalogNamespace(catalogName?: string): string {
  if (!catalogName) return GLOBAL_COUNTER_NAMESPACE;
  const slug = slugifyCatalogName(catalogName);
  return slug.startsWith('catalogo-') ? slug : `catalogo-${slug}`;
}

export function getCleanProductKey(productId: string): string {
  if (!productId) return 'general';
  return productId.replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase();
}

/**
 * Fetch with timeout using AbortController
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = REQUEST_TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, credentials: 'omit', signal: controller.signal });
    return res;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Fetch with Exponential Backoff (1s, 2s, 4s)
 */
async function fetchWithBackoff(url: string, options: RequestInit = {}, maxRetries = 2): Promise<Response> {
  let attempt = 0;
  let delay = 1000;

  while (true) {
    try {
      const res = await fetchWithTimeout(url, options);
      if (res.ok || res.status === 404) {
        return res;
      }
      if (res.status === 429 && attempt < maxRetries) {
        await new Promise(r => setTimeout(r, delay));
        delay *= 2;
        attempt++;
        continue;
      }
      return res;
    } catch (err: unknown) {
      if (attempt < maxRetries) {
        await new Promise(r => setTimeout(r, delay));
        delay *= 2;
        attempt++;
        continue;
      }
      throw err;
    }
  }
}

// Local offline pending hits queue
function getPendingHits(namespace = GLOBAL_COUNTER_NAMESPACE): Record<string, number> {
  try {
    const raw = localStorage.getItem(`${PENDING_HITS_KEY}-${namespace}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function savePendingHits(hits: Record<string, number>, namespace = GLOBAL_COUNTER_NAMESPACE) {
  try {
    localStorage.setItem(`${PENDING_HITS_KEY}-${namespace}`, JSON.stringify(hits));
  } catch {}
}

export function queuePendingHit(key: string, namespace = GLOBAL_COUNTER_NAMESPACE) {
  const hits = getPendingHits(namespace);
  hits[key] = (hits[key] || 0) + 1;
  savePendingHits(hits, namespace);
}

/**
 * Obtener y guardar el valor máximo observado de vistas para un producto.
 * Garantiza que el contador NUNCA retroceda ni se devuelva por condiciones de carrera.
 */
export function getMaxObservedViews(productId: string, namespace = GLOBAL_COUNTER_NAMESPACE): number {
  try {
    const key = `cat_max_views_${namespace}_${getCleanProductKey(productId)}`;
    const val = localStorage.getItem(key);
    return val ? parseInt(val, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

export function recordMaxObservedViews(productId: string, count: number, namespace = GLOBAL_COUNTER_NAMESPACE): number {
  const currentMax = getMaxObservedViews(productId, namespace);
  const highest = Math.max(currentMax, count || 0);
  try {
    const key = `cat_max_views_${namespace}_${getCleanProductKey(productId)}`;
    localStorage.setItem(key, String(highest));
  } catch {}
  return highest;
}

/**
 * Get current counter value without incrementing
 */
export async function getProductViews(productId: string, namespace = GLOBAL_COUNTER_NAMESPACE): Promise<number | null> {
  const key = getCleanProductKey(productId);
  const targetNamespace = namespace || GLOBAL_COUNTER_NAMESPACE;
  const stored = getMaxObservedViews(productId, targetNamespace);
  const url = `${ABACUS_BASE_URL}/get/${encodeURIComponent(targetNamespace)}/${encodeURIComponent(key)}`;
  try {
    const res = await fetchWithBackoff(url, { method: 'GET' });
    if (!res.ok) {
      return stored > 0 ? stored : null;
    }
    const data = await res.json();
    if (typeof data.value === 'number') {
      const highest = Math.max(data.value, stored);
      return recordMaxObservedViews(productId, highest, targetNamespace);
    }
    return stored > 0 ? stored : null;
  } catch (err) {
    return stored > 0 ? stored : null;
  }
}

/**
 * Increment counter and return new value
 */
export async function incrementProductViews(productId: string, namespace = GLOBAL_COUNTER_NAMESPACE): Promise<number | null> {
  const key = getCleanProductKey(productId);
  const targetNamespace = namespace || GLOBAL_COUNTER_NAMESPACE;
  const currentMax = getMaxObservedViews(productId, targetNamespace);
  const expectedNew = currentMax + 1;
  recordMaxObservedViews(productId, expectedNew, targetNamespace);

  const url = `${ABACUS_BASE_URL}/hit/${encodeURIComponent(targetNamespace)}/${encodeURIComponent(key)}`;
  try {
    const res = await fetchWithBackoff(url, { method: 'GET' });
    if (!res.ok) {
      queuePendingHit(key, targetNamespace);
      return expectedNew;
    }
    const data = await res.json();
    if (typeof data.value === 'number') {
      const highest = Math.max(data.value, expectedNew, getMaxObservedViews(productId, targetNamespace));
      return recordMaxObservedViews(productId, highest, targetNamespace);
    }
    return expectedNew;
  } catch (err) {
    queuePendingHit(key, targetNamespace);
    return expectedNew;
  }
}

/**
 * Flush any offline queued pending hits in parallel
 */
export async function flushPendingHits(namespace = GLOBAL_COUNTER_NAMESPACE): Promise<void> {
  const targetNamespace = namespace || GLOBAL_COUNTER_NAMESPACE;
  const hits = getPendingHits(targetNamespace);
  const keys = Object.keys(hits);
  if (keys.length === 0) return;

  const remaining: Record<string, number> = {};

  await runInParallel(keys, async (key) => {
    const count = hits[key];
    for (let i = 0; i < count; i++) {
      const url = `${ABACUS_BASE_URL}/hit/${encodeURIComponent(targetNamespace)}/${encodeURIComponent(key)}`;
      try {
        const res = await fetchWithBackoff(url, { method: 'GET' }, 1);
        if (!res.ok) {
          remaining[key] = (remaining[key] || 0) + 1;
        }
      } catch {
        remaining[key] = (remaining[key] || 0) + 1;
      }
    }
  }, MAX_CONCURRENCY);

  savePendingHits(remaining, targetNamespace);
}

/**
 * High-speed parallel runner with max concurrency limit.
 * Runs tasks without sequential delays, immediately picking up the next item.
 */
export async function runInParallel<T>(
  items: T[],
  workerFn: (item: T) => Promise<void>,
  concurrency = MAX_CONCURRENCY
): Promise<void> {
  if (!items || items.length === 0) return;

  let currentIndex = 0;

  async function worker() {
    while (currentIndex < items.length) {
      const index = currentIndex++;
      try {
        await workerFn(items[index]);
      } catch (e) {
        // Non-blocking: failures in one item do not stop other items
      }
    }
  }

  const pool = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(pool);
}

/**
 * High-speed batch update of all product counters in parallel.
 * Updates views in the callback as each product finishes.
 */
export async function fetchAllProductViewsParallel(
  productIds: string[],
  onUpdate: (productId: string, views: number) => void,
  namespace = GLOBAL_COUNTER_NAMESPACE
): Promise<void> {
  if (!productIds || productIds.length === 0) return;

  await runInParallel(
    productIds,
    async (id) => {
      const views = await getProductViews(id, namespace);
      if (views !== null && views >= 0) {
        const storedMax = getMaxObservedViews(id, namespace);
        const guaranteedMax = Math.max(storedMax, views);
        recordMaxObservedViews(id, guaranteedMax, namespace);
        onUpdate(id, guaranteedMax);
      }
    },
    MAX_CONCURRENCY
  );
}
