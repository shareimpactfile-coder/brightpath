# `brightpath-content-server` — Architecture & Context Reference

## 1. Server Overview & Role
`brightpath-content-server` is a standalone static **Remote Content & Custom Mission Server** for the sibling **BrightPath (အလင်းလမ်း)** offline-first PWA (`brightpath`).
- **Role:** Serves the pack index (`catalog.json`), downloadable ES-module STEM/Humanity missions (`type: "custom_mission"`), bilingual illustrated JSON storybooks (`type: "storybook"`), and interactive bilingual cartoons (`type: "cartoon"`) over permissive CORS so `brightpath` can fetch and cache pack `files` locally (Service Worker `brightpath-content-v1` + IndexedDB) for 100% offline Airplane Mode playback.
- **Landing UI:** `index.html` provides a self-contained dark-mode status & pack directory page with live CORS header detection, `EN`/`MY` language switching, a 1-click **Copy Server URL** button for BrightPath's **Get New Packs** screen, and an interactive **Preview Pack** modal with a mock `sdk`.

---

## 2. Tech Stack & Dependencies
- **Hosting / Edge Middleware:** Cloudflare Pages static hosting + `_headers` response-header rules (no Workers/Functions, no `wrangler.toml`, no `package.json`).
- **Storage:** File-based static assets on disk (Git-backed Cloudflare Pages; `SPEC.md` also notes Cloudflare R2 as an alternative static host). Zero databases (no SQL/KV/R2 bindings in repo).
- **Client Runtime & Assets:** Zero external CDN or npm dependencies. Pure HTML5, CSS3, ES2020+ Modules, inline `<svg>`, HTML5 `<canvas>`, plus browser Web Audio API and `window.speechSynthesis` (in `index.html` preview mock SDK).
- **External Libraries:** None (`node_modules` does not exist).

---

## 3. Directory Structure
```text
brightpath-content-server/
├── _headers                              # Cloudflare Pages CORS & Cache-Control rules
├── .gitignore                            # Ignores .playwright-mcp/, .wrangler/, .env*, logs
├── catalog.json                          # Root pack registry fetched by BrightPath PWA (11 hosted packs)
├── index.html                            # Status dashboard, CORS check, pack list & preview modal
├── styles.css                            # Dark-mode styling for index.html
├── SPEC.md                               # Compatibility & content specification for BrightPath PWA
├── HOW_TO_ADD_MISSIONS.md                # Pack authoring, sizing, local test & Cloudflare deploy guide
├── CONTENT_SERVER_CONTEXT.md             # Server architecture & inventory reference
├── books/
│   └── stars_of_hope.json                # 5-page bilingual storybook with inline SVG per page
├── cartoons/
│   └── solar_village_cartoon.json        # 5-panel bilingual cartoon with bg/accent, dialogue bubbles & SVG
└── missions/                             # 9 standalone ES-module custom_mission packs
    ├── earthquake_architect/             # meta.json + mission.js (3-stage seismic school lab)
    ├── clean_water_lab/                  # meta.json + mission.js (3-stage bio-sand & solar UV lab)
    ├── solar_tug_duo/                    # meta.json + mission.js (2-player shared-screen solar game)
    ├── orbital_rescue_3d/                # meta.json + mission.js (3D orbital relay satellite rescue)
    ├── valley_ranger_world/              # meta.json + mission.js (open-world river valley repairs)
    ├── clinic_grid_sim/                  # meta.json + mission.js (10-day blueprint clinic microgrid)
    ├── robo_rescue_lab/                  # meta.json + mission.js (robot assembly + coding missions)
    ├── firefly_solar_story/              # meta.json + mission.js (6-chapter animated parallax storybook)
    └── monsoon_bridge_rescue/            # meta.json + mission.js (3-stage 2D Verlet truss physics builder)
```

---

## 4. API Contract & Endpoints

All endpoints are static file routes (no authentication, no cookies, no query/body parameters, no server-side redirects or custom error handlers).

### 4.1 Global CORS & Cache Rules (`_headers`)
Applied by Cloudflare Pages to every route:
- `/*`
  - `Access-Control-Allow-Origin: *`
  - `Access-Control-Allow-Methods: GET, HEAD, OPTIONS`
  - `Access-Control-Allow-Headers: Content-Type`
- `/catalog.json`
  - `Cache-Control: no-cache, no-store, must-revalidate`

### 4.2 HTTP Routes
| Method | Path | Response Content-Type | Status Codes | Purpose & Response Shape |
|---|---|---|---|---|
| `GET`, `HEAD`, `OPTIONS` | `/` or `/index.html` | `text/html; charset=utf-8` | `200` | Server Status & Pack Directory UI; loads `./catalog.json` via `fetch('./catalog.json', { cache: 'no-store' })` |
| `GET`, `HEAD` | `/styles.css` | `text/css; charset=utf-8` | `200`, `304` | Stylesheet for `index.html` |
| `GET`, `HEAD`, `OPTIONS` | `/catalog.json` | `application/json` | `200` | Root catalog JSON (`serverVersion`, `updatedAt`, `items[]`); uncached |
| `GET`, `HEAD`, `OPTIONS` | `/missions/<id>/meta.json` | `application/json` | `200`, `404` | Mission metadata JSON for each of the 9 `custom_mission` packs |
| `GET`, `HEAD`, `OPTIONS` | `/missions/<id>/mission.js` | `application/javascript` | `200`, `404` | Dynamic-importable ES module exporting `mountMission(container, sdk)` |
| `GET`, `HEAD`, `OPTIONS` | `/books/<id>.json` | `application/json` | `200`, `404` | Storybook JSON (`stars_of_hope.json`) |
| `GET`, `HEAD`, `OPTIONS` | `/cartoons/<id>.json` | `application/json` | `200`, `404` | Cartoon JSON (`solar_village_cartoon.json`) |

### 4.3 Custom Mission ES Module Plugin Contract (`mission.js`)
Imported dynamically by the `brightpath` host (via Cache API → `Blob` URL `import()`) and by `index.html` (via `import(item.entryUrl)`):

- **Export:** `export function mountMission(container, sdk = {})`
- **Return handle:** `{ onLanguageChange(newLang), unmount() }`
  - `onLanguageChange(newLang)`: switches `'my' | 'en'` and re-renders active stage without losing state.
  - `unmount()`: sets `unmounted = true`, cancels `requestAnimationFrame` / timers, calls `sdk.ai?.clearContext()`, removes injected `<style data-mission-style="...">` from `document.head`, clears `container.innerHTML`.
- **Host `sdk` interface consumed:**
  - `sdk.lang`: `'my' | 'en'`
  - `sdk.ai`: optional offline FSM AI Mentor (`registerContext()`, `reportState({ stage, lastError, mistakeCount })`, `clearContext()`) — wired into all 9 `custom_mission` modules.
  - `sdk.playSound(type)`: `'tap' | 'success' | 'warning' | 'celebrate'`
  - `sdk.playAudio(relativeUrl, fallbackText)`: documented in `SPEC.md` & mocked in `index.html`
  - `sdk.speakText(text, btnEl)`: triggered by `🔊` buttons on prompts/options
  - `sdk.completeMission({ stars, stemBadge, heartBadge })`: awards stars and unlocks badges
  - `sdk.exitToHub()`: invoked by header Exit button

---

## 5. Data Models & Hosted Pack Inventory

All content is static UTF-8 JSON/JS stored in git. Bilingual strings use `{ "my": string, "en": string }`.

### 5.1 Root Catalog (`./catalog.json`)
`serverVersion: "2.0.0"`, `items[]` (11 hosted packs: `9` `custom_mission`, `1` `storybook`, `1` `cartoon`):

1. `earthquake_architect` (`custom_mission`, `v1.1.0`, `55.2 KB`, 2 files) — `25 ⭐`, `Seismic Engineer` / `Safe Haven Builder`
2. `clean_water_lab` (`custom_mission`, `v1.1.0`, `55.3 KB`, 2 files) — `25 ⭐`, `Water Scientist` / `Life Spring Guardian`
3. `stars_of_hope` (`storybook`, `v1.0.0`, `12.9 KB`, 1 file) — `./books/stars_of_hope.json` (5 pages)
4. `solar_village_cartoon` (`cartoon`, `v1.0.0`, `15.5 KB`, 1 file) — `./cartoons/solar_village_cartoon.json` (5 panels)
5. `solar_tug_duo` (`custom_mission`, `v1.1.0`, `31.6 KB`, 2 files) — `25 ⭐`, `Solar Grid Captain` / `Sibling Teammate`
6. `orbital_rescue_3d` (`custom_mission`, `v1.1.0`, `46.9 KB`, 2 files) — `30 ⭐`, `Orbital 3D Navigator` / `Signal Lifesaver`
7. `valley_ranger_world` (`custom_mission`, `v1.1.0`, `48.2 KB`, 2 files) — `35 ⭐`, `Valley Field Explorer` / `Community Guardian`
8. `clinic_grid_sim` (`custom_mission`, `v2.1.0`, `59.6 KB`, 2 files) — `30 ⭐`, `Systems Simulation Engineer` / `Resilient Care Planner`
9. `robo_rescue_lab` (`custom_mission`, `v1.1.0`, `65.7 KB`, 2 files) — `40 ⭐`, `Robotics Systems Engineer` / `Rescue Automation Builder`
10. `firefly_solar_story` (`custom_mission`, `v1.1.0`, `41.1 KB`, 2 files) — `25 ⭐`, `Light & Energy Dreamer` / `Storybook Explorer`
11. `monsoon_bridge_rescue` (`custom_mission`, `v1.0.0`, `67.0 KB`, 2 files) — `45 ⭐`, `Structural Bridge Engineer` / `Lifeline Builder`

### 5.2 Mission Metadata (`./missions/<id>/meta.json`)
Fields: `id`, `type` (`"custom_mission"`), `version`, `icon` (optional), `title` (`{my, en}`), `description` (`{my, en}`), `stages`, `estimatedMinutes`, `rewards` (`{ stars: number, stemBadge: string, heartBadge: string }`), `entry` (`"./mission.js"`), `files` (`["./meta.json", "./mission.js"]`), `author`, `minAppVersion` (`"2.0.0"`).

### 5.3 Storybook (`./books/stars_of_hope.json`) & Cartoon (`./cartoons/solar_village_cartoon.json`)
- **Storybook (`pages[]`, 5 items):** `{ pageNumber, title: {my, en}, text: {my, en}, svg }`
- **Cartoon (`pages[]`, 5 items):** `{ pageNumber, bg, accent, emoji, title: {my, en}, text: {my, en}, bubble: { character, my, en }, svg }`

---

## 6. Configuration & Scripts
- **Environment Variables (`.env`):** None required (`0` env vars used).
- **Default Local Port:** `8092` (documented in `HOW_TO_ADD_MISSIONS.md`).
- **Build Step:** None (static root `.` deployed directly).
- **Commands:**
  - **Local dev with `_headers` CORS support (recommended):**
    ```bash
    npx wrangler pages dev . --port 8092
    ```
  - **Deploy to Cloudflare Pages (CLI):**
    ```bash
    npx wrangler pages deploy . --project-name=brightpath-content-server
    ```
  - **Deploy via Git:** Push to `main` on a connected Cloudflare Pages repository (build command: empty; output directory: `.`).

---

## 7. Current State & Notes
- **No `package.json` or `wrangler.toml`:** `wrangler` commands in `HOW_TO_ADD_MISSIONS.md` rely on `npx wrangler`. Plain `python -m http.server` does **not** read `_headers` and will show `CORS Header Missing (_headers)` in `index.html`.
- **Unused `sdk.playAudio` Hook:** `SPEC.md` specifies `sdk.playAudio(relativeUrl, fallbackText)` and `index.html` mocks it, while the 9 `mission.js` modules currently use `sdk.playSound` + `sdk.speakText`.
- **Manual `sizeKB` & `updatedAt` Maintenance:** `catalog.json` `sizeKB` and `updatedAt` are static values updated manually per `HOW_TO_ADD_MISSIONS.md` (no automated build/CI script).
- **Ignored Test Artifacts:** `.playwright-mcp/` is listed in `.gitignore` so browser verification outputs remain untracked.
