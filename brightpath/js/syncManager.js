// BrightPath (အလင်းလမ်း) — Offline Content Sync Manager (IndexedDB + Cache API)
// Supports brightpath-content-server (data.items) AND local ./catalog/catalog.json (data.packs).
// Never auto-downloads packs on page load to protect mobile data; downloads only on user tap.

const DB_NAME = 'brightpath_content_db';
const DB_VERSION = 1;
const STORE_NAME = 'packs';
const CONTENT_CACHE = 'brightpath-content-v1';
const SERVER_URL_STORAGE_KEY = 'brightpath_server_base_url';
export const DEFAULT_SERVER_BASE = 'https://brightpath-content-server-63e.pages.dev';
export const LOCAL_CATALOG_BASE = './catalog';

export function getServerBaseUrl() {
  try {
    const saved = window.localStorage.getItem(SERVER_URL_STORAGE_KEY);
    return saved && saved.trim() ? saved.trim() : DEFAULT_SERVER_BASE;
  } catch {
    return DEFAULT_SERVER_BASE;
  }
}

export function setServerBaseUrl(rawUrl) {
  const cleaned = normalizeServerBase(rawUrl);
  try {
    window.localStorage.setItem(SERVER_URL_STORAGE_KEY, cleaned);
  } catch {
    // ignore storage errors
  }
  return cleaned;
}

export function resetServerBaseUrl() {
  return setServerBaseUrl(DEFAULT_SERVER_BASE);
}

export function normalizeServerBase(raw) {
  let val = String(raw || '').trim();
  if (!val) return DEFAULT_SERVER_BASE;
  val = val.replace(/\/catalog\.json$/i, '').replace(/\/+$/, '');
  return val || DEFAULT_SERVER_BASE;
}

export function getCatalogUrl(baseUrl = getServerBaseUrl()) {
  const norm = normalizeServerBase(baseUrl);
  return `${norm}/catalog.json`;
}

export function resolveCatalogAssetUrl(assetPath, baseUrl = getServerBaseUrl()) {
  if (!assetPath) return '';
  if (/^https?:\/\//i.test(assetPath)) return assetPath;

  const normBase = normalizeServerBase(baseUrl);
  // Handle legacy ./catalog/... paths when pointing at local ./catalog
  if (normBase === LOCAL_CATALOG_BASE && assetPath.startsWith('./catalog/')) {
    return assetPath;
  }
  const baseWithSlash = normBase.endsWith('/') ? normBase : `${normBase}/`;
  if (/^https?:\/\//i.test(normBase)) {
    return new URL(assetPath, baseWithSlash).href;
  }
  const cleanRel = assetPath.replace(/^\.\//, '').replace(/^\//, '');
  return new URL(cleanRel, new URL(baseWithSlash, window.location.href)).href;
}

function defaultIconForType(type, id = '') {
  if (type === 'custom_mission') {
    return /hydro|water|flood|ocean/i.test(id) ? '🌊' : '🚀';
  }
  if (type === 'cartoon') return '🎬';
  return '📖';
}

export function normalizeCatalogItem(item) {
  if (!item || typeof item !== 'object') return null;
  const type = item.type || 'storybook';
  const meta = item.meta || item.metaUrl || null;
  const entry = item.entry || item.entryUrl || null;
  const url = item.url || item.entryUrl || item.metaUrl || null;

  return {
    ...item,
    id: item.id,
    type,
    version: item.version ? String(item.version) : '1.0.0',
    sizeKB: item.sizeKB || 4,
    icon: item.icon || defaultIconForType(type, item.id),
    title: item.title || item.id,
    description: item.description || '',
    meta,
    entry,
    url,
    files: Array.isArray(item.files) ? [...item.files] : []
  };
}

function extractCatalogList(data) {
  const rawList = Array.isArray(data?.packs)
    ? data.packs
    : Array.isArray(data?.items)
      ? data.items
      : [];
  return rawList.map(normalizeCatalogItem).filter(Boolean);
}

function openContentDb() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function savePackToIndexedDb(packData) {
  const db = await openContentDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put({
      ...packData,
      savedAt: Date.now()
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getSavedPack(packId) {
  try {
    const db = await openContentDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(packId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function deletePackFromIndexedDb(packId) {
  const db = await openContentDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(packId);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function removeDownloadedPack(packId) {
  if (!packId) return { removed: false, deletedUrlsCount: 0 };

  const saved = await getSavedPack(packId);
  const urlsToDelete = new Set();

  if (saved) {
    if (Array.isArray(saved.cachedFiles)) {
      saved.cachedFiles.forEach((u) => {
        if (u) urlsToDelete.add(u);
      });
    }
    if (saved.entryUrl) urlsToDelete.add(saved.entryUrl);
    if (saved.metaUrl) urlsToDelete.add(saved.metaUrl);
    if (saved.url) urlsToDelete.add(saved.url);
    if (saved.meta && Array.isArray(saved.meta.assets) && saved.baseUrl) {
      saved.meta.assets.forEach((a) => {
        try {
          const resolved = /^https?:\/\//i.test(a)
            ? a
            : new URL(a.replace(/^\.\//, ''), saved.baseUrl).href;
          urlsToDelete.add(resolved);
        } catch {
          // ignore malformed asset URL
        }
      });
    }
  }

  let deletedUrlsCount = 0;
  if ('caches' in window && urlsToDelete.size > 0) {
    try {
      const cache = await caches.open(CONTENT_CACHE);
      for (const url of urlsToDelete) {
        const deleted = await cache.delete(url);
        if (deleted) deletedUrlsCount += 1;
      }
    } catch {
      // ignore Cache API cleanup errors
    }
  }

  await deletePackFromIndexedDb(packId);
  return { removed: true, deletedUrlsCount };
}

export async function listSavedPacks() {
  try {
    const db = await openContentDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function fetchCatalog(baseUrl = getServerBaseUrl()) {
  const catalogUrl = getCatalogUrl(baseUrl);
  const absCatalogUrl = new URL(catalogUrl, window.location.href).href;

  try {
    const res = await fetch(absCatalogUrl, { cache: 'no-cache' });
    if (res.ok) {
      const copy = res.clone();
      if ('caches' in window) {
        caches.open(CONTENT_CACHE).then((c) => c.put(absCatalogUrl, copy)).catch(() => {});
      }
      const data = await res.json();
      return {
        online: true,
        error: false,
        catalogUrl: absCatalogUrl,
        baseUrl: normalizeServerBase(baseUrl),
        packs: extractCatalogList(data)
      };
    }
  } catch {
    // Offline or unreachable server fallback below
  }

  if ('caches' in window) {
    try {
      const cache = await caches.open(CONTENT_CACHE);
      const cached = (await cache.match(absCatalogUrl)) || (await caches.match(absCatalogUrl));
      if (cached) {
        const data = await cached.json();
        return {
          online: false,
          error: false,
          catalogUrl: absCatalogUrl,
          baseUrl: normalizeServerBase(baseUrl),
          packs: extractCatalogList(data)
        };
      }
    } catch {
      // ignore
    }
  }

  return {
    online: false,
    error: true,
    catalogUrl: absCatalogUrl,
    baseUrl: normalizeServerBase(baseUrl),
    packs: []
  };
}

async function fetchAndCacheAsset(cache, url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`Failed to fetch asset: ${url}`);
  }
  const copy = res.clone();
  if (cache) {
    await cache.put(url, copy);
  }
  return res;
}

export async function downloadPack(rawPackMeta, baseUrl = getServerBaseUrl()) {
  const packMeta = normalizeCatalogItem(rawPackMeta);
  const cache = 'caches' in window ? await caches.open(CONTENT_CACHE) : null;

  // Type: custom_mission (caches meta.json, mission.js, SVGs, MP3s, and saves normalized metadata in IndexedDB)
  if (packMeta.type === 'custom_mission') {
    const entryRef = packMeta.entry || (packMeta.baseUrl ? `${packMeta.baseUrl}mission.js` : null);
    const entryUrl = entryRef ? resolveCatalogAssetUrl(entryRef, baseUrl) : '';
    const metaRef = packMeta.meta || (packMeta.baseUrl ? `${packMeta.baseUrl}meta.json` : null);
    const metaUrl = metaRef ? resolveCatalogAssetUrl(metaRef, baseUrl) : null;
    const primaryUrl = packMeta.url ? resolveCatalogAssetUrl(packMeta.url, baseUrl) : null;

    let metaJson = {};
    if (metaUrl) {
      const metaRes = await fetchAndCacheAsset(cache, metaUrl);
      metaJson = await metaRes.json();
    }

    const packBaseUrl = entryUrl
      ? entryUrl.slice(0, entryUrl.lastIndexOf('/') + 1)
      : (metaUrl ? metaUrl.slice(0, metaUrl.lastIndexOf('/') + 1) : '');
    const fileList = new Set();
    if (entryUrl) fileList.add(entryUrl);
    if (primaryUrl) fileList.add(primaryUrl);

    if (Array.isArray(packMeta.files)) {
      packMeta.files.forEach((f) => {
        const resolved = resolveCatalogAssetUrl(f, baseUrl);
        if (resolved) fileList.add(resolved);
      });
    }
    if (Array.isArray(metaJson.assets)) {
      metaJson.assets.forEach((a) => {
        const resolved = /^https?:\/\//i.test(a)
          ? a
          : (packBaseUrl ? new URL(a.replace(/^\.\//, ''), packBaseUrl).href : resolveCatalogAssetUrl(a, baseUrl));
        if (resolved) fileList.add(resolved);
      });
    }

    // Fetch and cache every deduplicated file (skip metaUrl already cached)
    for (const fileUrl of fileList) {
      if (fileUrl === metaUrl) continue;
      await fetchAndCacheAsset(cache, fileUrl);
    }

    const cachedFiles = [...new Set([...fileList, ...(metaUrl ? [metaUrl] : [])])];
    const record = {
      id: packMeta.id,
      type: 'custom_mission',
      version: String(packMeta.version || metaJson.version || '1.0.0'),
      sizeKB: packMeta.sizeKB || metaJson.sizeKB || 15,
      icon: packMeta.icon || metaJson.icon || defaultIconForType('custom_mission', packMeta.id),
      title: packMeta.title || metaJson.title,
      description: packMeta.description || metaJson.description,
      entryUrl,
      metaUrl,
      baseUrl: packBaseUrl,
      meta: metaJson,
      cachedFiles
    };

    await savePackToIndexedDb(record);
    return record;
  }

  // Standard storybook or cartoon JSON pack (also caches any listed packMeta.files)
  const packUrl = resolveCatalogAssetUrl(packMeta.url, baseUrl);
  const res = await fetchAndCacheAsset(cache, packUrl);
  const data = await res.json();

  const extraFiles = new Set([packUrl]);
  if (Array.isArray(packMeta.files)) {
    for (const f of packMeta.files) {
      const resolved = resolveCatalogAssetUrl(f, baseUrl);
      if (resolved && !extraFiles.has(resolved)) {
        extraFiles.add(resolved);
        await fetchAndCacheAsset(cache, resolved);
      }
    }
  }

  const record = {
    ...data,
    id: data.id || packMeta.id,
    type: data.type || packMeta.type,
    version: String(packMeta.version || data.version || '1.0.0'),
    icon: packMeta.icon || data.icon || defaultIconForType(packMeta.type, packMeta.id),
    sizeKB: packMeta.sizeKB || data.sizeKB || 4,
    description: packMeta.description || data.description || '',
    cachedFiles: [...extraFiles]
  };
  await savePackToIndexedDb(record);
  return record;
}

// Load a downloaded custom_mission's mission.js cleanly both online and in Airplane Mode
export async function loadCustomMissionModule(pack) {
  if (!pack || !pack.entryUrl) {
    throw new Error('Missing custom mission entryUrl');
  }

  // Prefer reading from Cache API first when available so cross-origin modules work 100% offline via Blob URL
  if ('caches' in window) {
    try {
      const cache = await caches.open(CONTENT_CACHE);
      const cached = await cache.match(pack.entryUrl);
      if (cached) {
        const jsSource = await cached.text();
        const blobUrl = URL.createObjectURL(new Blob([jsSource], { type: 'application/javascript' }));
        try {
          return await import(blobUrl);
        } finally {
          setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
        }
      }
    } catch {
      // Fall back to direct ESM import below
    }
  }

  return await import(pack.entryUrl);
}

// ---------------- P2P OFFLINE PACK BUNDLE EXPORT & IMPORT (.bpack.json) ----------------
function inferContentType(urlOrPath) {
  const lower = String(urlOrPath || '').toLowerCase();
  if (lower.endsWith('.js') || lower.endsWith('.mjs')) return 'application/javascript';
  if (lower.endsWith('.json')) return 'application/json';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.mp3')) return 'audio/mpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.css')) return 'text/css';
  if (lower.endsWith('.html')) return 'text/html';
  return 'application/octet-stream';
}

function isTextContentType(contentType, urlOrPath) {
  const ct = String(contentType || '').toLowerCase();
  if (ct.startsWith('text/') || ct.includes('javascript') || ct.includes('json') || ct.includes('svg')) {
    return true;
  }
  const lower = String(urlOrPath || '').toLowerCase();
  return /\.(js|mjs|json|svg|txt|css|html|md)$/i.test(lower);
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toBundleRelativeKey(fileUrl, pack) {
  if (pack.baseUrl && fileUrl.startsWith(pack.baseUrl)) {
    const rel = fileUrl.slice(pack.baseUrl.length).replace(/^\/+/, '');
    return `./${rel}`;
  }
  try {
    const u = new URL(fileUrl);
    const seg = u.pathname.split('/').filter(Boolean).pop() || 'asset.json';
    return `./${seg}`;
  } catch {
    return `./${String(fileUrl).replace(/^\.\//, '')}`;
  }
}

function makeResponseFromBundleContent(filePath, value) {
  if (typeof value === 'string' && value.startsWith('data:') && value.includes(';base64,')) {
    const commaIdx = value.indexOf(',');
    const header = value.slice(5, commaIdx);
    const mime = header.split(';')[0] || inferContentType(filePath);
    const b64 = value.slice(commaIdx + 1);
    const bytes = base64ToUint8Array(b64);
    return new Response(bytes, { status: 200, headers: { 'Content-Type': mime } });
  }
  const contentType = inferContentType(filePath);
  return new Response(String(value ?? ''), { status: 200, headers: { 'Content-Type': contentType } });
}

export async function exportPackBundle(packId, lang = 'my') {
  const saved = await getSavedPack(packId);
  if (!saved) {
    throw new Error(`Pack not found in IndexedDB: ${packId}`);
  }

  const urls = new Set();
  if (Array.isArray(saved.cachedFiles)) {
    saved.cachedFiles.forEach((u) => { if (u) urls.add(u); });
  }
  if (saved.entryUrl) urls.add(saved.entryUrl);
  if (saved.metaUrl) urls.add(saved.metaUrl);
  if (saved.url) urls.add(saved.url);

  const filesMap = {};
  if ('caches' in window && urls.size > 0) {
    const cache = await caches.open(CONTENT_CACHE);
    for (const url of urls) {
      const match = await cache.match(url);
      if (!match) continue;
      const key = toBundleRelativeKey(url, saved);
      const ctype = match.headers.get('Content-Type') || inferContentType(url);
      if (isTextContentType(ctype, url)) {
        filesMap[key] = await match.text();
      } else {
        const buf = await match.arrayBuffer();
        const mime = ctype.split(';')[0].trim() || inferContentType(url);
        filesMap[key] = `data:${mime};base64,${arrayBufferToBase64(buf)}`;
      }
    }
  }

  // Fallback for storybook/cartoon packs if cache entry was pruned
  if (Object.keys(filesMap).length === 0 && saved.type !== 'custom_mission') {
    filesMap[`./${saved.id}.json`] = JSON.stringify(saved, null, 2);
  }

  const bundle = {
    format: 'brightpath-pack-bundle',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    pack: { ...saved },
    files: filesMap
  };

  const fileName = `${saved.id}.bpack.json`;
  const jsonText = JSON.stringify(bundle, null, 2);
  const blob = new Blob([jsonText], { type: 'application/json' });
  const titleObj = saved.title;
  const packTitle = typeof titleObj === 'string'
    ? titleObj
    : (titleObj?.[lang] || titleObj?.en || titleObj?.my || saved.id);

  let method = 'download';
  if (navigator.share && typeof navigator.canShare === 'function') {
    try {
      const shareFile = new File([blob], fileName, { type: 'application/json' });
      if (navigator.canShare({ files: [shareFile] })) {
        await navigator.share({
          files: [shareFile],
          title: packTitle
        });
        return { ok: true, method: 'share', fileName, fileCount: Object.keys(filesMap).length };
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { ok: false, aborted: true, fileName };
      }
      // Fall through to anchor download if share sheet fails on desktop
    }
  }

  const dlUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = dlUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(dlUrl), 4000);
  return { ok: true, method, fileName, fileCount: Object.keys(filesMap).length };
}

export async function importPackBundle(file) {
  if (!file) {
    throw new Error('No bundle file provided');
  }
  const text = await file.text();
  const parsed = JSON.parse(text);

  if (!parsed || parsed.format !== 'brightpath-pack-bundle' || !parsed.pack || !parsed.pack.id) {
    throw new Error('Invalid .bpack.json bundle format');
  }

  const rawPack = parsed.pack;
  const isCustom = rawPack.type === 'custom_mission';
  const relDir = isCustom
    ? `./catalog/missions/${encodeURIComponent(rawPack.id)}/`
    : `./catalog/packs/${encodeURIComponent(rawPack.id)}/`;
  const targetBaseUrl = new URL(relDir, window.location.href).href;

  const filesObj = parsed.files && typeof parsed.files === 'object' ? parsed.files : {};
  const cache = 'caches' in window ? await caches.open(CONTENT_CACHE) : null;
  const cachedUrls = [];

  for (const [relKey, content] of Object.entries(filesObj)) {
    const cleanRel = String(relKey).replace(/^\.\//, '');
    const canonicalUrl = /^https?:\/\//i.test(relKey)
      ? relKey
      : new URL(cleanRel, targetBaseUrl).href;
    if (cache) {
      await cache.put(canonicalUrl, makeResponseFromBundleContent(canonicalUrl, content));
    }
    cachedUrls.push(canonicalUrl);
  }

  const findMatchedUrl = (origUrl, fallbackName) => {
    if (origUrl && rawPack.baseUrl && origUrl.startsWith(rawPack.baseUrl)) {
      const rel = origUrl.slice(rawPack.baseUrl.length).replace(/^\/+/, '');
      return new URL(rel, targetBaseUrl).href;
    }
    if (fallbackName) {
      const hit = cachedUrls.find((u) => u.endsWith(`/${fallbackName}`));
      if (hit) return hit;
    }
    return cachedUrls[0] || '';
  };

  const record = {
    ...rawPack,
    baseUrl: targetBaseUrl,
    entryUrl: isCustom ? findMatchedUrl(rawPack.entryUrl, 'mission.js') : rawPack.entryUrl,
    metaUrl: isCustom && rawPack.metaUrl ? findMatchedUrl(rawPack.metaUrl, 'meta.json') : rawPack.metaUrl,
    url: !isCustom ? (cachedUrls[0] || rawPack.url) : rawPack.url,
    cachedFiles: cachedUrls,
    savedAt: Date.now()
  };

  await savePackToIndexedDb(record);
  return record;
}
