# BRIGHTPATH_CONTEXT.md — Codebase Architecture & Integration Map

> **Repo:** `brightpath` (BrightPath / အလင်းလမ်း)  
> **Sibling Repo:** `brightpath-content-server` (external static/R2/Pages content host for `catalog.json`, packs, and `custom_mission` bundles)

---

## 1. Project Overview & Role
**BrightPath (အလင်းလမ်း)** is a zero-CDN, 100% offline-first bilingual (`my` Burmese + `en` English) STEM + Humanity learning Progressive Web App (PWA) for children aged 8–14 in low-connectivity or displaced communities using a shared family smartphone.

- **Core Loop:** Shared family sibling profiles (`localStorage`, no login/backend) → 30 built-in STEM + Humanity career missions (`10` personal Pack A + up to `20` P2P friend-imported Packs B & C) → `10` Dream Stars per mission (`20` for `hydro_engineer`) → Camp Canteen snacks, sibling gifting (`+1` Heart Point), and offline checksum NGO/teacher vouchers (`SNACK-XXXC`).
- **Offline Content Client:** Connects optionally on user tap to `brightpath-content-server` (or local `./catalog`) via `js/syncManager.js` to download storybooks, interactive cartoons, and standalone ES-module `custom_mission` packs into `IndexedDB` + `Cache API`.

---

## 2. Tech Stack & Dependencies
- **Language & Runtime:** Vanilla HTML5, CSS3, ES6+ JavaScript modules (`<script type="module" src="./js/app.js">`). Zero frameworks, zero bundlers, zero npm dependencies, zero external CDNs.
- **Styling:** Custom CSS (`css/styles.css`) in warm Dark Mode (`#0F172A`), `line-height: 1.75` for Myanmar Unicode, `>=48px` touch targets, responsive 1-col (`360px`) / 2-col (`>=640px`) / 3-col (`>=960px`) grid.
- **State & Persistence:**
  - `window.localStorage` (`brightpath_state_v1` in `js/storage.js`; `brightpath_server_base_url` in `js/syncManager.js`).
  - `IndexedDB` (`brightpath_content_db` v1, store `packs`, `keyPath: 'id'`).
  - Service Worker `Cache API` (`brightpath-v2` app shell in `sw.js`; `brightpath-content-v1` synced content in `js/syncManager.js` and `sw.js`).
- **Graphics & Audio:** Inline SVGs, HTML5 2D `<canvas>` physics, Web Audio API synthesized SFX, local MP3 playback, and `window.speechSynthesis` fallback (`js/audio.js`).

---

## 3. Directory Structure
```text
brightpath/
├── index.html                          # Entry HTML, sticky top bar, #app-main, #modal-root
├── manifest.json                       # PWA manifest (start_url: ./index.html, icons)
├── sw.js                               # Cache-First SW (brightpath-v2 + brightpath-content-v1)
├── _headers                            # Cloudflare Pages headers (/sw.js no-cache, /manifest.json MIME)
├── css/styles.css                      # Responsive dark-mode styles, animations, grids
├── js/
│   ├── app.js                          # Router (profiles|hub|mission|reader|custom_mission), modals, SDK
│   ├── storage.js                      # Sibling profiles, 10+20 limits, Dream Stars, Snack Shop & vouchers
│   ├── i18n.js                         # Complete my/en dictionary (DICTIONARY, t(key, lang))
│   ├── audio.js                        # MP3 manifest check -> Web Speech fallback -> Web Audio SFX
│   ├── syncManager.js                  # Configurable server URL, fetchCatalog, downloadPack, IDB + Cache API
│   ├── reader.js                       # Bilingual storybook & tap-bubble cartoon reader
│   └── missions/
│       ├── missionCatalog.js           # 30 missions across Packs A (1-10), B (11-20), C (21-30)
│       ├── engines.js                  # 4 reusable STEM engines: circuit, lab, physics, balancer
│       ├── solarEngineer.js            # Mission 1 custom implementation
│       ├── villageDoctor.js            # Mission 2 custom implementation
│       └── spaceExplorer.js            # Mission 3 custom implementation
├── catalog/
│   ├── catalog.json                    # Default local catalog (mirrors brightpath-content-server contract)
│   ├── packs/*.json                    # 4 sample book/cartoon packs (book_lantern, book_water, cartoon_solar, cartoon_seeds)
│   └── missions/hydro_engineer/        # Sample 3-stage custom_mission (meta.json + mission.js)
├── assets/
│   ├── audio/manifest.json             # Lists recorded keys {"my":[],"en":[]} to avoid 404 probes
│   └── icons/                          # icon.svg, icon-192.png, icon-512.png
└── AGENTS.md / SPEC.md / README.md / AUDIO_RECORDING_LIST.md / MISSION_CREATOR_GUIDE.md
```

---

## 4. External & Content-Server Integration (`brightpath-content-server`)

### Base URL & Endpoints
- **Config Key:** `localStorage['brightpath_server_base_url']` (default `DEFAULT_SERVER_BASE = './catalog'` in `js/syncManager.js`).
- **URL Normalization:** `normalizeServerBase(raw)` strips trailing `/catalog.json` and trailing `/`; `getCatalogUrl(baseUrl)` appends `/catalog.json`.
- **Outgoing `fetch()` Calls (all unauthenticated `GET`, no API keys/auth headers):**
  1. `fetch(absCatalogUrl, { cache: 'no-cache' })` in `fetchCatalog()` (`js/syncManager.js:125`) — fetches `<SERVER_BASE_URL>/catalog.json`, caches response in `brightpath-content-v1`, falls back to `Cache API` when offline.
  2. `fetch(url)` in `fetchAndCacheAsset()` (`js/syncManager.js:173`) — called only on explicit user tap in `downloadPack()` to cache pack JSONs, `meta.json`, `mission.js`, and all assets listed in `files` / `meta.assets` into `brightpath-content-v1`.
  3. `fetch('./assets/audio/manifest.json')` in `ensureManifestLoaded()` (`js/audio.js:15`) — local-only audio index.
- **CORS Requirement on `brightpath-content-server`:** Cross-origin hosts (e.g., Cloudflare R2 / external Pages) must allow `GET`, `HEAD` via `Access-Control-Allow-Origin: *` (or app origin) so `fetch()`, `Cache API`, and `Blob` ES-module imports succeed.
- **Offline Cross-Origin SW Handling (`sw.js:58-66`):** `sw.js` intercepts cross-origin `GET` requests, checks `caches.open('brightpath-content-v1').then(c => c.match(request))`, and falls back to network `fetch(request)`.

### Expected Response Shapes (Data Contracts)
1. **`GET <SERVER_BASE_URL>/catalog.json` (`catalog/catalog.json`):**
   ```json
   {
     "version": "1.1.0",
     "updatedAt": "2026-12-06",
     "packs": [
       {
         "id": "hydro_engineer",
         "type": "custom_mission", // "storybook" | "cartoon" | "custom_mission"
         "version": "1.0.0",
         "sizeKB": 18,
         "icon": "🌊",
         "title": { "my": "...", "en": "..." },
         "description": { "my": "...", "en": "..." },
         "meta": "./missions/hydro_engineer/meta.json",   // custom_mission only
         "entry": "./missions/hydro_engineer/mission.js", // custom_mission only
         "files": ["./missions/hydro_engineer/meta.json", "./missions/hydro_engineer/mission.js"],
         "url": "./packs/book_lantern.json"               // storybook / cartoon only
       }
     ]
   }
   ```
   *(All relative paths in `url`, `meta`, `entry`, `files` resolve against `baseUrl` via `resolveCatalogAssetUrl()` in `js/syncManager.js:46-57`.)*
2. **Storybook / Cartoon JSON (`catalog/packs/*.json`):** `{ id, type, version, title:{my,en}, pages:[{ bg, accent, emoji, title:{my,en}, text:{my,en}, bubble?:{character, my, en} }] }`.
3. **Custom Mission `meta.json` (`catalog/missions/hydro_engineer/meta.json`):** `{ id, version, sizeKB, icon, estimatedMinutes, title:{my,en}, description:{my,en}, rewards:{stars, stemBadge, heartBadge}, assets:[...] }`. Extra `assets` paths resolve relative to `entryUrl`'s directory (`packBaseUrl`) and are cached automatically.
4. **Custom Mission `mission.js` Contract (`js/app.js:1767-1865`, `js/syncManager.js:256-280`):**
   - Loaded via `loadCustomMissionModule(pack)` (reads JS source from `brightpath-content-v1` → `Blob` URL `import()` so cross-origin R2 modules work offline).
   - Must `export function mountMission(container, sdk)` and may return `{ onLanguageChange(newLang), unmount() }`.
   - `sdk` API: `{ lang, pack, playSound(type), playAudio(relativeUrl, fallbackText), speakText(text, btnEl), completeMission({ stars, stemBadge, heartBadge }), exitToHub() }`.
5. **P2P Offline Export/Import File (`.brightpath.json`, `js/storage.js:228-236`):**
   - `{ format: "brightpath-p2p-v1", senderName, senderAvatar, missionIds: string[], exportedAt }`.

---

## 5. Core Logic, Routing & Key Files
- **`index.html` & `js/app.js`:** Single-page client router controlled by `appState.view` (`'profiles' | 'hub' | 'mission' | 'reader' | 'custom_mission'`). Manages sticky top bar (`မြန်မာ/EN`, `🔊 ON/OFF`, `Offline Ready ✓`, `beforeinstallprompt` Install button, profile switcher), modals (`openP2PShareModal`, `openSnackShopModal`, `openSyncModal`, `openDeleteProfileModal`), and `buildMissionUiHelpers()`.
- **`js/storage.js`:** Manages `brightpath_state_v1` (`lang`, `voiceAutoRead`, `activeProfileId`, `profiles`, `verifiedVoucherCodes`). Enforces `MAX_PERSONAL_MISSIONS = 10` (defaults to `PACK_A_IDS`), `MAX_FRIEND_MISSIONS = 20`, `STARS_PER_MISSION = 10`, `VOUCHER_COST = 20`, `SNACK_CATALOG`, and `SNACK-XXXC` checksum generation/verification (`verifyVoucherCode()`).
- **`js/missions/missionCatalog.js` & `engines.js`:** Exports `MISSIONS` (30 items), `PACK_A_IDS`, `PACK_B_IDS`, `PACK_C_IDS`, `getMissionById()`. Missions 1–3 use `solarEngineer.js`, `villageDoctor.js`, `spaceExplorer.js`; Missions 4–30 use `createGenericMissionState()` and `renderGenericMission()` across 4 engines (`circuit`, `lab`, `physics`, `balancer`).
- **`js/audio.js`:** Checks `assets/audio/manifest.json`; plays `./assets/audio/{lang}/{key}.mp3` if listed, else uses `speechSynthesis` (`en` or device `my` voice) + Web Audio API synthesized SFX (`tap`, `step`, `circuit`, `water`, `launch`, `alert`, `celebrate`).
- **`js/reader.js`:** Multi-page bilingual reader for downloaded `storybook` and `cartoon` packs with interactive speech-bubble reveal.

---

## 6. Configuration & Scripts
- **Environment Variables:** None (`0` `.env` files, `0` build-time env vars). All runtime configuration uses `localStorage` (`brightpath_state_v1`, `brightpath_server_base_url`).
- **Install / Build:** None required (pure static files).
- **Local Dev Server:** `python -m http.server 8080` (serve over HTTP/HTTPS for ES modules and Service Worker).
- **Deploy (Cloudflare Pages):** Deploy root directory directly; `_headers` configures `Cache-Control: no-cache, no-store, must-revalidate` for `/sw.js` and `Content-Type: application/manifest+json` for `/manifest.json`.

---

## 7. Current State & Issues
- **No `TODO`/`FIXME` comments** exist in the codebase.
- **Unrecorded Voice Clips:** `assets/audio/manifest.json` is currently `{"my":[],"en":[]}` (`AUDIO_RECORDING_LIST.md` lists `61` target keys); until `.mp3` files are recorded and registered there, voice playback relies on `speechSynthesis` (and Web Audio chimes on devices lacking a Burmese `my` TTS voice).
- **Hardcoded Defaults / Minor Quirks:**
  - `js/syncManager.js:8` defaults `DEFAULT_SERVER_BASE = './catalog'`; `js/i18n.js:279,563` uses placeholder `'https://your-content.pages.dev'`.
  - `openSyncModal()` in `js/app.js` marks already-downloaded packs as `Saved Offline ✓` without an explicit "Check for Update / Re-download" button if a remote pack's `version` increments on `brightpath-content-server`.
  - `js/app.js:343` `"Gift to Sibling"` targets `otherSiblings[0]` (the first other sibling profile) rather than showing a recipient selector if `3+` profiles exist on the phone.
  - `sdk.playAudio(relativeUrl)` in `js/app.js:1780` only plays MP3s present in `brightpath-content-v1` (Cache API) and falls back to `speak()` otherwise, so custom mission `.mp3` assets must be listed in `meta.json` `assets` or `catalog.json` `files` and downloaded first.
