# SPEC.md — BrightPath External Content Server (`brightpath-content-server`)

## 1. Purpose & Architecture
This repository is the standalone **Remote Content & Custom Mission Server** for the **BrightPath (အလင်းလမ်း)** offline-first PWA.
It hosts downloadable multi-stage STEM + Humanity custom missions (`type: "custom_mission"`), illustrated bilingual storybooks (`type: "storybook"`), and interactive cartoons (`type: "cartoon"`) on **Cloudflare Pages** (or Cloudflare R2), allowing the main BrightPath app to fetch `catalog.json` over CORS and cache packs for 100% offline use in Airplane Mode.

## 2. Critical Compatibility Rules with BrightPath PWA
1. **CORS Enabled Everywhere (`_headers`):**
   - Create a `_headers` file in the root directory so any origin (localhost or `*.pages.dev`) can fetch `catalog.json`, `meta.json`, `mission.js`, SVGs, and audio files:
     ```text
     /*
       Access-Control-Allow-Origin: *
       Access-Control-Allow-Methods: GET, HEAD, OPTIONS
     /catalog.json
       Cache-Control: no-cache, no-store, must-revalidate
     ```
2. **Zero External CDN Dependencies:**
   - All custom missions and books must use inline SVGs, HTML5 Canvas, and Web Audio API / local assets so they work 100% offline once cached by BrightPath's Service Worker (`brightpath-content-v1`).
3. **Exact `catalog.json` Schema:**
   - Root `catalog.json` must expose:
     - `serverVersion`: string (e.g., `"2.0.0"`)
     - `updatedAt`: ISO date string
     - `items`: array of pack objects, each with:
       - `id`: unique slug string
       - `type`: `"custom_mission"` | `"storybook"` | `"cartoon"`
       - `version`: `"1.0.0"`
       - `sizeKB`: accurate numeric size
       - `title`: `{ "my": "...", "en": "..." }`
       - `description`: `{ "my": "...", "en": "..." }`
       - `metaUrl`: relative path (e.g., `"./missions/earthquake_architect/meta.json"`)
       - `entryUrl`: relative path (e.g., `"./missions/earthquake_architect/mission.js"`)
       - `files`: array of all relative files required offline
4. **Exact Custom Mission Plugin Interface (`mission.js`):**
   - Every `mission.js` must export `mountMission(container, sdk)` and optionally return `{ onLanguageChange(newLang), unmount() }`.
   - Use the `sdk` object provided by BrightPath:
     - `sdk.lang` (`'my'` or `'en'`)
     - `sdk.playSound(type)` (`'tap'`, `'success'`, `'warning'`, `'celebrate'`)
     - `sdk.playAudio(relativeUrl, fallbackText)`
     - `sdk.speakText(text, btnEl)`
     - `sdk.completeMission({ stars, stemBadge, heartBadge })`
     - `sdk.exitToHub()`

## 3. Content to Build in This Server Repository

### 3.1 Server Status & Preview Landing Page (`index.html`)
- Build a clean, dark-mode status page (`index.html` + `styles.css`) so visiting the server URL directly in a browser displays:
  - Server health & CORS status (`CORS Enabled ✓`)
  - Live list of all hosted packs from `./catalog.json` with sizes and versions
  - A 1-click **"Copy Server URL"** button so the user can easily paste it into BrightPath's **Get New Packs** screen.

### 3.2 Two Brand-New Deep 3-Stage Custom Missions
1. **Mission A: Earthquake-Safe School Architect (`missions/earthquake_architect/`)**
   - **Stage 1 — Soil & Foundation Inspection:** Tap 3 underground soil probes (Soft Mud, Loose Sand, Solid Bedrock) and select deep reinforced pilings to prevent liquefaction.
   - **Stage 2 — Interactive Canvas Shake-Table Simulator:** Drag/toggle steel cross-braces and tuned mass dampers onto a 2-story school frame, then run a real-time HTML5 Canvas seismic wave test (Magnitude 6.8) keeping structural sway under safe limits.
   - **Stage 3 — Humanity Emergency Shelter Choice:** After the quake, choose how to organize the reinforced school hall to shelter displaced neighbors, elderly villagers, and stray animals fairly.
   - **Rewards:** `25` Dream Stars, STEM Badge `Seismic Engineer`, Humanity Badge `Safe Haven Builder`.

2. **Mission B: Solar Water Purifier & Outbreak Prevention (`missions/clean_water_lab/`)**
   - **Stage 1 — River Contamination Diagnosis:** Test 3 water samples (Turbidity, Bacteria level, pH) using interactive lab meters.
   - **Stage 2 — Bio-Sand Filter & Solar UV Disinfection Lab:** Layer gravel, fine sand, and activated charcoal in the right order, then adjust solar reflector angle to reach safe UV disinfection dosage.
   - **Stage 3 — Humanity Fair Water Rationing Choice:** During a dry week, decide how to share limited clean water between the clinic, infant mothers, and neighboring displaced families.
   - **Rewards:** `25` Dream Stars, STEM Badge `Water Scientist`, Humanity Badge `Life Spring Guardian`.

### 3.3 One Illustrated Bilingual Storybook (`books/stars_of_hope.json`)
- A 5-page bilingual (`my` + `en`) illustrated storybook titled **"Stars Over the Valley / တောင်ကြားပေါ်က မျှော်လင့်ချက်ကြယ်များ"** with inline SVG illustrations on every page about a displaced girl who builds a telescope from scrap lenses and teaches her friends astronomy.

### 3.4 Authoring Guide (`HOW_TO_ADD_MISSIONS.md`)
- Short step-by-step instructions showing how to add new mission folders, register them in `catalog.json`, and deploy updates to Cloudflare Pages.