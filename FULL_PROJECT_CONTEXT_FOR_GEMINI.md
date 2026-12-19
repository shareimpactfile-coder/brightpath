# BrightPath (`brightpath`) + Content Server (`brightpath-content-server`) — Unified Project Context

## 1. Unified Project Overview & Architecture

**BrightPath (အလင်းလမ်း)** is a zero-CDN, zero-backend, 100% offline-first bilingual (`my` Burmese + `en` English) STEM + Humanity Progressive Web App (PWA) for children aged 8–14 in low-connectivity or displaced communities sharing a single family smartphone.

The workspace contains two decoupled static repositories that work together over CORS:

1. **`brightpath/` (PWA Frontend & Offline Runtime):**
   - Pure Vanilla HTML5, CSS3, and ES6+ modules (`<script type="module" src="./js/app.js">`), zero npm/bundler/CDN dependencies.
   - Manages local sibling profiles (`localStorage` key `brightpath_state_v1`), 30 built-in STEM + Humanity missions (10 personal Pack A + up to 20 friend-imported Packs B & C via `.brightpath.json`), Dream Stars (`10` per built-in mission, custom per external mission), Camp Canteen snacks, sibling gifting (`+1` Heart Point), and offline checksum teacher/NGO snack vouchers (`SNACK-XXXC`).
   - Includes a game-aware offline FSM AI Mentor (`js/aiMentor.js` / `window.BrightPathAI`), dual-layer audio (`assets/audio/{lang}/{key}.mp3` → `speechSynthesis` → Web Audio API SFX), a bilingual storybook/cartoon reader (`js/reader.js`), and an offline pack downloader/P2P bundle relayer (`js/syncManager.js`).

2. **`brightpath-content-server/` (Static Remote Content & Catalog Repository):**
   - Zero-build static repository deployed to Cloudflare Pages (`https://brightpath-content-server.pages.dev`) with permissive CORS (`_headers`).
   - Exposes `catalog.json` plus downloadable packs: standalone ES-module `custom_mission` games (`missions/<slug>/meta.json` + `mission.js`), illustrated JSON `storybook` packs (`books/*.json`), and interactive `cartoon` packs (`cartoons/*.json`).
   - Includes a self-contained dark-mode status & preview dashboard (`index.html` + `styles.css`) that checks live `Access-Control-Allow-Origin` headers, copies the server URL for BrightPath, and previews any hosted pack using a mock `sdk`.

### End-to-End Runtime Flow
```text
[brightpath PWA (Pages / Localhost)]
  ├─ App Shell cached in SW Cache `brightpath-v6` (`sw.js`)
  ├─ User taps "Get New Packs" -> `syncManager.fetchCatalog(baseUrl)`
  │     └─ GET <baseUrl>/catalog.json (`cache: 'no-cache'`, saved to `brightpath-content-v1`)
  ├─ User taps "Download" -> `syncManager.downloadPack(packMeta, baseUrl)`
  │     ├─ Fetches & caches `meta.json`, `mission.js`, `files[]`, `meta.assets[]` into Cache `brightpath-content-v1`
  │     └─ Stores normalized pack record in IndexedDB (`brightpath_content_db` -> store `packs`)
  ├─ User plays Custom Mission offline -> `syncManager.loadCustomMissionModule(pack)`
  │     └─ Reads `mission.js` from `brightpath-content-v1` -> creates Blob URL -> dynamic `import(blobUrl)`
  │        -> calls `mod.mountMission(mountRoot, sdk)` (with `sdk.ai = window.BrightPathAI`)
  └─ User relays pack P2P offline -> `exportPackBundle()` / `importPackBundle()` (`.bpack.json`)
```

---

## 2. Complete Directory Tree

```text
brightpath_hackthon/
├── brightpath/                                  # Offline-first STEM + Humanity PWA frontend
│   ├── index.html                               # Entry shell: sticky top bar, #app-main, #modal-root, module ./js/app.js
│   ├── manifest.json                            # PWA manifest (start_url: ./index.html, standalone, #0F172A, icons)
│   ├── sw.js                                    # Service Worker (brightpath-v6 shell + brightpath-content-v1 content)
│   ├── _headers                                 # Cloudflare Pages headers (/sw.js no-cache, /manifest.json MIME)
│   ├── AGENTS.md                                # Non-negotiable engineering constraints & offline/i18n/audio rules
│   ├── SPEC.md                                  # Core product & technical spec (profiles, 3 core missions, UI theme)
│   ├── BRIGHTPATH_CONTEXT.md                    # Earlier frontend architecture summary
│   ├── MISSION_CREATOR_GUIDE.md                 # Authoring & hosting guide for custom_mission, storybook, and cartoon packs
│   ├── AUDIO_RECORDING_LIST.md                  # 61 bilingual audio keys & scripts for voice recording
│   ├── README.md                                # Hackathon overview, problem statement, and local setup guide
│   ├── .gitignore                               # Git ignore rules
│   ├── css/
│   │   └── styles.css                           # Dark-mode responsive CSS (#0F172A, >=48px targets, Myanmar line-height)
│   ├── js/
│   │   ├── app.js                               # SPA router (profiles|hub|mission|reader|custom_mission), modals, custom SDK
│   │   ├── storage.js                           # localStorage (brightpath_state_v1), 10+20 limits, Stars, Snacks, Vouchers
│   │   ├── i18n.js                              # Complete my/en dictionary (`DICTIONARY`, `t(key, lang)`)
│   │   ├── audio.js                             # Dual-layer audio: MP3 manifest -> Web Speech API -> Web Audio SFX
│   │   ├── aiMentor.js                          # Offline FSM AI Mentor (`BrightPathAIMentor`, `window.BrightPathAI`)
│   │   ├── syncManager.js                       # Server config, `fetchCatalog`, `downloadPack`, IDB + Cache API, `.bpack.json` P2P
│   │   ├── reader.js                            # Multi-page bilingual storybook & tap-bubble cartoon reader
│   │   └── missions/
│   │       ├── missionCatalog.js                # 30 built-in missions across Pack A (1-10), Pack B (11-20), Pack C (21-30)
│   │       ├── engines.js                       # 4 reusable STEM engines: circuit (5), lab (9), physics (5), balancer (8)
│   │       ├── solarEngineer.js                 # Mission 1 custom STEM+Humanity implementation
│   │       ├── villageDoctor.js                 # Mission 2 custom STEM+Humanity implementation
│   │       └── spaceExplorer.js                 # Mission 3 custom STEM+Humanity implementation
│   ├── catalog/                                 # Built-in fallback local catalog (selectable via `./catalog`)
│   │   ├── catalog.json                         # Local catalog (`version` + `packs[]`: 1 custom_mission, 2 books, 2 cartoons)
│   │   ├── packs/
│   │   │   ├── book_lantern.json                # 3-page bilingual storybook sample
│   │   │   ├── book_water.json                  # 3-page bilingual storybook sample
│   │   │   ├── cartoon_seeds.json               # 3-panel bilingual cartoon with dialogue bubbles
│   │   │   └── cartoon_solar.json               # 3-panel bilingual cartoon with dialogue bubbles
│   │   └── missions/hydro_engineer/             # Sample 3-stage custom_mission (`meta.json` + `mission.js`)
│   └── assets/
│       ├── audio/
│       │   ├── manifest.json                    # Recorded MP3 key index `{"my":[],"en":[]}` (prevents 404 probes)
│       │   ├── my/.gitkeep                      # Drop folder for Burmese `.mp3` clips
│       │   └── en/.gitkeep                      # Drop folder for English `.mp3` clips
│       └── icons/                               # PWA icons: `icon.svg`, `icon-192.png`, `icon-512.png`
│
└── brightpath-content-server/                   # Remote static content & custom mission repository
    ├── _headers                                 # Global CORS (`Access-Control-Allow-Origin: *`) & uncached `/catalog.json`
    ├── catalog.json                             # Remote registry (`serverVersion: "2.0.0"`, `items[]`: 10 hosted packs)
    ├── index.html                               # Live health/CORS dashboard, copy URL button, and mock-SDK pack previewer
    ├── styles.css                               # Dark-mode styling for `index.html` and preview modal
    ├── SPEC.md                                  # Compatibility rules & original server specification
    ├── HOW_TO_ADD_MISSIONS.md                   # Guide for authoring packs, sizing KB, local `wrangler` test, and deploy
    ├── CONTENT_SERVER_CONTEXT.md                # Earlier server context doc (pre-cartoon/pre-6 newer missions)
    ├── .gitignore                               # Git ignore rules
    ├── books/
    │   └── stars_of_hope.json                   # 5-page bilingual storybook with inline SVG per page
    ├── cartoons/
    │   └── solar_village_cartoon.json           # 5-panel bilingual cartoon with `bg`, `accent`, `bubble`, and inline SVG
    └── missions/                                # 8 standalone ES-module `custom_mission` packs (`meta.json` + `mission.js`)
        ├── earthquake_architect/                # 3-stage seismic foundation, Canvas shake-table, shelter ethics (25⭐)
        ├── clean_water_lab/                     # 3-stage water diagnosis, bio-sand/UV lab, rationing ethics (25⭐)
        ├── solar_tug_duo/                       # 1-stage 2-player shared-screen solar microgrid game (25⭐)
        ├── orbital_rescue_3d/                   # 1-stage 3D orbital relay satellite alignment game (30⭐)
        ├── valley_ranger_world/                 # 1-stage open-world river valley exploration & 4 repairs (35⭐)
        ├── clinic_grid_sim/                     # 10-day blueprint solar/battery/bio-sand clinic microgrid sim (30⭐)
        ├── robo_rescue_lab/                     # 2-stage 5-module robot assembly + coding rescue missions (40⭐)
        └── firefly_solar_story/                 # 6-page animated parallax storybook mission with procedural chimes (25⭐)
```

---

## 3. Data Contracts & Schemas

### 3.1 Catalog Index (`catalog.json`) & Normalization
`js/syncManager.js` supports **both** the remote `brightpath-content-server` schema (`items[]`, `metaUrl`, `entryUrl`) and the local `brightpath/catalog/catalog.json` schema (`packs[]`, `meta`, `entry`) via `extractCatalogList()` and `normalizeCatalogItem()`.

**Remote (`brightpath-content-server/catalog.json`):**
```json
{
  "serverVersion": "2.0.0",
  "updatedAt": "2026-12-07T18:40:58.000Z",
  "items": [
    {
      "id": "earthquake_architect",
      "type": "custom_mission | storybook | cartoon",
      "version": "1.1.0",
      "icon": "🏗️",
      "sizeKB": 54.0,
      "title": { "my": "...", "en": "..." },
      "description": { "my": "...", "en": "..." },
      "url": "./books/<slug>.json",
      "metaUrl": "./missions/<slug>/meta.json",
      "entryUrl": "./missions/<slug>/mission.js",
      "files": ["./missions/<slug>/meta.json", "./missions/<slug>/mission.js"]
    }
  ]
}
```
- **Local (`brightpath/catalog/catalog.json`)** uses `"version": "1.1.0"`, `"updatedAt": "2026-12-06"`, `"packs": [...]`, with `"meta"` / `"entry"` for `custom_mission` and `"url"` for `storybook`/`cartoon`.
- **Frontend parsing (`syncManager.js`):**
  - `normalizeServerBase(raw)` strips `/catalog.json` and trailing slashes.
  - `resolveCatalogAssetUrl(assetPath, baseUrl)` resolves relative paths against `baseUrl` (preserving legacy `./catalog/...` prefixes when `baseUrl === './catalog'`).
  - `normalizeCatalogItem(item)` unifies `meta = item.meta || item.metaUrl`, `entry = item.entry || item.entryUrl`, `url = item.url || item.entryUrl || item.metaUrl`, and guarantees string `version`, numeric `sizeKB`, fallback `icon`, and `files[]`.

### 3.2 Custom Mission Metadata (`missions/<slug>/meta.json`)
```json
{
  "id": "clean_water_lab",
  "type": "custom_mission",
  "version": "1.1.0",
  "icon": "💧",
  "title": { "my": "...", "en": "..." },
  "description": { "my": "...", "en": "..." },
  "stages": 3,
  "estimatedMinutes": 8,
  "rewards": {
    "stars": 25,
    "stemBadge": "Water Scientist",
    "heartBadge": "Life Spring Guardian"
  },
  "entry": "./mission.js",
  "files": ["./meta.json", "./mission.js"],
  "assets": [],
  "author": "BrightPath Content Team",
  "minAppVersion": "2.0.0"
}
```
- `downloadPack()` fetches `metaUrl`, parses `metaJson`, resolves every entry in `packMeta.files` (relative to `baseUrl`) and `metaJson.assets` (relative to `entryUrl`'s directory `packBaseUrl`), caches all into `brightpath-content-v1`, and stores `{ id, type, version, sizeKB, icon, title, description, entryUrl, metaUrl, baseUrl, meta, cachedFiles, savedAt }` in IndexedDB.
- Note: `rewards.stemBadge` and `rewards.heartBadge` may be either strings (as in all 8 `brightpath-content-server` `meta.json` files) or `{ id, icon, my, en }` objects (as in `brightpath/catalog/missions/hydro_engineer/meta.json`); `sdk.completeMission()` handles both shapes.

### 3.3 Custom Mission ES Module Contract (`mission.js`) & Host SDK
Each `mission.js` must export `mountMission(container, sdk)` and return `{ onLanguageChange(newLang), unmount() }`.
- `unmount()` must cancel `requestAnimationFrame` / timers, remove injected `<style>` tags from `document.head`, clear `container`, and call `sdk.ai?.clearContext()`.
- **Host `sdk` injected by `brightpath/js/app.js` (`renderCustomMissionShell`):**
  - `sdk.lang`: `'my' | 'en'`
  - `sdk.pack`: IndexedDB pack record
  - `sdk.ai`: `window.BrightPathAI` (`BrightPathAIMentor` instance) with:
    - `registerContext({ missionId, title, goal, scienceConcept, hintTier1, hintTier2, realWorld, mistakes, customIntents })`
    - `reportState({ stage, lastError, mistakeCount })` (triggers alert dot & auto-diagnoses when `mistakeCount >= 2` or `lastError` is set)
    - `clearContext()`
  - `sdk.playSound(type)`: `'tap' | 'step' | 'circuit' | 'success' | 'water' | 'launch' | 'warning' | 'alert' | 'celebrate'`
  - `sdk.playAudio(relativeUrl, fallbackText)`: checks Cache `brightpath-content-v1` for `relativeUrl` resolved against `pack.baseUrl`; plays cached Blob audio or falls back to `speak()` / `playSfx('step')`
  - `sdk.speakText(text, btnEl)`: calls `speak(null, text, sdk.lang, btnEl)`
  - `sdk.completeMission({ stars, stemBadge, heartBadge })`: awards `stars` (first completion only) and saves badges to `localStorage`
  - `sdk.exitToHub()`: stops audio, unmounts mission, clears AI context, returns to Hub

### 3.4 Storybook & Cartoon JSON Schemas
Consumed by `brightpath/js/reader.js` (`renderReaderView`) and `brightpath-content-server/index.html`:
```json
{
  "id": "solar_village_cartoon",
  "type": "storybook | cartoon",
  "version": "1.0.0",
  "icon": "☀️",
  "title": { "my": "...", "en": "..." },
  "description": { "my": "...", "en": "..." },
  "author": "BrightPath Storytellers",
  "pages": [
    {
      "pageNumber": 1,
      "bg": "#0b132b",
      "accent": "#f59e0b",
      "emoji": "🌒",
      "title": { "my": "...", "en": "..." },
      "text": { "my": "...", "en": "..." },
      "svg": "<svg viewBox=\"0 0 480 280\" xmlns=\"http://www.w3.org/2000/svg\">...</svg>",
      "bubble": {
        "character": "Ko Thura",
        "my": "...",
        "en": "..."
      }
    }
  ]
}
```
- `reader.js` renders `page.svg` directly when present, and falls back to generating an inline `<svg viewBox="0 0 360 190">` from `bg`, `accent`, `emoji`, and interactive `#cartoon-bubble-trigger` when `page.svg` is omitted (as in `brightpath/catalog/packs/*.json`).
- Note: In `reader.js`, if `page.svg` is provided (like `solar_village_cartoon.json`), `bubble` is still rendered via the separate `#cartoon-bubble-trigger` button below the SVG (`reader_tap_bubble` -> reveals dialogue banner with speaker button).

### 3.5 Built-in Mission, LocalState & P2P Schemas
- **Built-in Mission (`js/missions/missionCatalog.js`):** 30 missions (`Pack A`: 1–10, `Pack B`: 11–20, `Pack C`: 21–30). Missions 1–3 use custom modules (`solar`, `doctor`, `space`); Missions 4–30 use `defineMission()` across 4 engines (`circuit`, `lab`, `physics`, `balancer`) with `{ id, pack, number, engine, emoji, accentColor, title, tagline, stemBadge, humanityBadge, intro[2], sim, humanity, reward }`.
- **Profile State (`localStorage` key `brightpath_state_v1`):**
  `{ lang, voiceAutoRead, activeProfileId, verifiedVoucherCodes, profiles: [{ id, avatarId, emoji, name, fallbackNumber, completedMissions, stemBadges, humanityBadges, customBadges, personalMissionIds (max 10), friendMissionIds (max 20), dreamStars, heartPoints, snacksOwned, giftsReceived, vouchers, createdAt }] }`.
- **Built-in P2P Mission Share (`.brightpath.json`):**
  `{ format: "brightpath-p2p-v1", senderName, senderAvatar, missionIds: string[], exportedAt }`.
- **Offline Content Relay Bundle (`.bpack.json`):**
  `{ format: "brightpath-pack-bundle", schemaVersion: 1, exportedAt, pack: <IDB record>, files: { "./relPath": "<utf8 text | data:<mime>;base64,...>" } }`.
  On import (`importPackBundle()`), files are rehydrated into Cache `brightpath-content-v1` under `./catalog/missions/<id>/` or `./catalog/packs/<id>/` and saved to IndexedDB.

---

## 4. Offline-First & Caching Strategy

### 4.1 App Shell (`brightpath/manifest.json` & `brightpath/sw.js`)
- **`manifest.json`:** `start_url: "./index.html"`, `scope: "./"`, `display: "standalone"`, `orientation: "portrait-primary"`, `background_color: "#0F172A"`, `theme_color: "#0F172A"`, `lang: "my"`, icons `192x192`, `512x512`, and `icon.svg`.
- **Service Worker (`sw.js`) — Two Caches:**
  1. `CACHE_VERSION = 'brightpath-v6'`: Pre-caches 23 core app-shell files on `install` (`index.html`, `manifest.json`, `css/styles.css`, all `js/*.js`, `js/missions/*.js`, `./catalog/catalog.json`, `assets/audio/manifest.json`, icons) and calls `self.skipWaiting()`.
  2. `brightpath-content-v1`: Preserved across SW upgrades (`activate` deletes old caches except `CACHE_VERSION` and `'brightpath-content-v1'`, then broadcasts `{ type: 'OFFLINE_READY', cache: CACHE_VERSION }`).
- **Fetch Routing in `sw.js`:**
  - **Network-First (`catalog.json` or `request.cache === 'no-cache'`):** Fetches network; on `200`, updates `brightpath-content-v1`; on failure, falls back to `caches.match(request)`.
  - **Cross-Origin `GET` (`url.origin !== self.location.origin`):** Checks `brightpath-content-v1` first; falls back to network `fetch(request)`.
  - **Navigation (`request.mode === 'navigate'`):** Serves cached `./index.html`, falling back to network.
  - **Same-Origin Assets:** Cache-First across caches (`caches.match(request)`), caching `200` network responses into `brightpath-v6`.

### 4.2 Cross-Origin Module Execution Offline
Because `import('https://...')` across origins can fail or bypass SW caching cleanly in some contexts, `loadCustomMissionModule(pack)` reads `pack.entryUrl` text directly from `brightpath-content-v1`, wraps it in `new Blob([jsSource], { type: 'application/javascript' })`, and runs `import(blobUrl)` (revoking the URL after 5s). This requires custom missions to be self-contained single-file modules with zero relative ES imports inside `mission.js`.

### 4.3 Hosting Headers & CORS (`_headers`)
- **`brightpath/_headers`:**
  - `/sw.js` → `Cache-Control: no-cache, no-store, must-revalidate` (ensures immediate SW updates).
  - `/manifest.json` → `Content-Type: application/manifest+json`.
- **`brightpath-content-server/_headers`:**
  - `/*` → `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: GET, HEAD, OPTIONS`, `Access-Control-Allow-Headers: Content-Type`.
  - `/catalog.json` → `Cache-Control: no-cache, no-store, must-revalidate`.

---

## 5. Key Workflows & Rules

### 5.1 Creating & Publishing a Content Pack (`brightpath-content-server`)
1. **Custom Mission:** Create `missions/<slug>/meta.json` and `missions/<slug>/mission.js` exporting `mountMission(container, sdk)` with `{ onLanguageChange, unmount }`. Scope injected CSS (e.g., unique class prefix + `data-mission-style` attribute), use inline SVG / HTML5 Canvas / Web Audio only, and hook `sdk.ai?.registerContext()` / `reportState()` / `clearContext()` if AI Mentor support is desired.
2. **Storybook / Cartoon:** Create `books/<slug>.json` or `cartoons/<slug>.json` with inline `<svg viewBox="0 0 480 280">` per page (`cartoons` also include `bg`, `accent`, `emoji`, `bubble: { character, my, en }`).
3. **Register in `catalog.json`:** Sum file bytes into `sizeKB`, add entry to `items[]` with `id`, `type`, `version`, `icon`, `sizeKB`, `title`, `description`, `metaUrl`/`entryUrl`/`url`, `files[]`, and update `updatedAt`.
4. **Local Test with CORS:** `npx wrangler pages dev . --port 8092` (plain `python -m http.server` does not apply `_headers`, causing CORS warnings in `index.html` and cross-origin failures).
5. **Deploy:** Push to Cloudflare Pages (`output: .`, no build command) or run `npx wrangler pages deploy . --project-name=brightpath-content-server`.

### 5.2 Consuming, Updating & Relaying Packs (`brightpath`)
1. User opens **Get New Packs (`openSyncModal`)**, keeps default `https://brightpath-content-server.pages.dev` or enters custom URL (or `./catalog`), and taps **Connect & Refresh**.
2. User taps **Download** (`downloadPack()`). If a saved pack's `version` differs from `catalog.json`, the UI shows an **Update (`data-sync-update`)** button to re-download.
3. Downloaded packs appear in the Home Hub's Saved Offline Library with **Play/Read**, **Share (`.bpack.json`)**, and **Delete (`removeDownloadedPack`)** actions.

### 5.3 Engineering Rules (`brightpath/AGENTS.md`)
- **Zero External CDNs / Libraries:** All HTML, CSS, JS, SVG, and audio must be local/self-contained; app must run in Airplane Mode after first load.
- **Ultra-Lightweight & Mobile-First:** `<5 MB` target, min width `360px`, touch targets `>=48x48px`, dark mode (`#0F172A`), `line-height: 1.7`+ for Myanmar Unicode.
- **No School Grade Numbers:** Never show grade levels ("Grade 3", etc.); use neutral ranks (`Explorer`, `Builder`, `Mission Lead`).
- **No Hardcoded Strings in Core UI:** Store core UI `my`/`en` strings in `js/i18n.js` (external `custom_mission` packs carry their own internal `TEXT` dictionary).
- **Dual-Layer Audio:** Every screen/step/choice needs a `🔊` button; `audio.js` checks `assets/audio/manifest.json` before attempting `.mp3` fetches so missing recordings never generate 404 console errors.

---

## 6. Current Status & Integration Points

- **Default Remote Server URL:** `brightpath/js/syncManager.js` sets `DEFAULT_SERVER_BASE = 'https://brightpath-content-server.pages.dev'` (`localStorage` key `brightpath_server_base_url`), with `LOCAL_CATALOG_BASE = './catalog'` as fallback.
- **Schema Alignment Between Repos:**
  - `brightpath-content-server/catalog.json` hosts **10 packs** (`8` `custom_mission`, `1` `storybook`, `1` `cartoon`) using root key `items[]` and `metaUrl`/`entryUrl`.
  - `brightpath/catalog/catalog.json` hosts **5 sample packs** (`hydro_engineer`, `book_lantern`, `book_water`, `cartoon_solar`, `cartoon_seeds`) using root key `packs[]` and `meta`/`entry`. `syncManager.js` normalizes both transparently.
  - Note: `brightpath-content-server/CONTENT_SERVER_CONTEXT.md` is outdated (lists only 3 packs and says `cartoons/` does not exist); `catalog.json` on disk has all 10 packs including `cartoons/solar_village_cartoon.json`.
- **Unrecorded Voice Assets:** `brightpath/assets/audio/manifest.json` is currently `{"my":[],"en":[]}`. Until MP3 clips matching the 61 keys in `AUDIO_RECORDING_LIST.md` are recorded and listed in `manifest.json`, voice playback uses `speechSynthesis` (and Web Audio chimes on devices without a `my` voice).
- **Unused `sdk.playAudio` Hook in Remote Missions:** `brightpath/js/app.js` implements `sdk.playAudio(relativeUrl, fallbackText)` (reading cached MP3s from `brightpath-content-v1`), and `brightpath-content-server/index.html` mocks it, but none of the 8 `mission.js` files in `brightpath-content-server/missions/` currently call `sdk.playAudio` (all use `sdk.playSound` + `sdk.speakText`).
- **AI Mentor Integration (`window.BrightPathAI`):** `brightpath/js/app.js` passes `ai: window.BrightPathAI` in `sdk`. Six of the 8 remote missions (`clean_water_lab`, `clinic_grid_sim`, `earthquake_architect`, `orbital_rescue_3d`, `robo_rescue_lab`, `valley_ranger_world`) call `sdk.ai?.registerContext()` / `reportState()` / `clearContext()`; `solar_tug_duo`, `firefly_solar_story`, and local `hydro_engineer` do not wire `sdk.ai` (they remain compatible).
- **Minor UI/Integration Notes:**
  - `brightpath/js/i18n.js` (`hub_missions_title`) still displays `"3"` in one label string even though `missionCatalog.js` contains 30 missions (`10 + 20`).
  - `brightpath/js/app.js` sibling snack gifting defaults to `otherSiblings[0]` if the user doesn't pick a sibling pill (when 2+ other profiles exist, a sibling selector is rendered in the Snack Shop modal—verified via `selectedGiftSiblingId` in `appState`).
  - `brightpath-content-server/catalog.json` `sizeKB` and `updatedAt` are maintained manually (no build script).
  - Local `.playwright-mcp/` output directories may exist in `brightpath-content-server/` from browser testing (check `.gitignore` before committing).
