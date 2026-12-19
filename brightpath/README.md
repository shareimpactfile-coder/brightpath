# BrightPath (အလင်းလမ်း)

> **100% Offline-First Bilingual STEM + Humanity Learning PWA for Children Aged 8–14**  
> Built for the **Code for Humanity** Hackathon.

---

## Judge Quick-Test Guide (2-Minute Evaluation)

### Live Endpoints & Local Run
- **BrightPath Content Server (Live CORS Pack Host):** `https://brightpath-content-server-63e.pages.dev`
- **BrightPath PWA:** Deploy root folder to Cloudflare Pages (or run locally with `python -m http.server 8080` and open `http://localhost:8080`).
  - *Tip:* In **Get New Packs (`📚`)**, `https://brightpath-content-server-63e.pages.dev` is pre-configured by default (switchable to `./catalog` for local-only testing).

### 1. Verify 100% Airplane Mode (Offline-First)
1. Open the BrightPath PWA once while online and wait ~1 second for the top bar badge to turn green: **`Offline Ready ✓`** (`အော့ဖ်လိုင်း အသင့်ဖြစ်ပြီ ✓`).
2. Create or tap a sibling avatar (zero login/password).
3. *(Optional)* Open **Get New Packs (`📚`)** → tap **Download** on any remote mission, storybook, or cartoon (e.g., `Earthquake-Safe School Architect` or `The Solar Village Spark`) until it shows **`Saved Offline ✓`**.
4. Enable **Airplane Mode** (or **Chrome DevTools → Network → Offline**), reload the page, and launch any built-in mission, downloaded custom mission, AI Mentor (`🤖 Ask AI`), or storybook/cartoon—everything runs with zero network access.

### 2. Test `.bpack.json` Offline P2P Pack Relay
1. Ensure at least one remote pack is downloaded (**`Saved Offline ✓`**).
2. Open **Share Offline / Import Friend Pack (`📡`)** → scroll to **Offline Game & Story Relay** (or tap **📤 Share** directly on any Saved Offline Library card).
3. Tap **📤 Share File** to export a self-contained `<id>.bpack.json` bundle (uses Web Share API on Android or file download on desktop).
4. *(Optional)* Delete the pack via **🗑️ Delete**, then tap **📥 Import Pack File (`.bpack.json`)** in the P2P Share Hub to re-import it 100% offline into IndexedDB + Cache API (`brightpath-content-v1`).
5. Also test **✨ Demo: Load 2 Friends' Packs (B & C)** in the P2P Share Hub to unlock all `30 / 30` built-in missions (`10` personal Pack A + `20` friend-shared Packs B & C).

### 3. Test Offline Checksum Snack Vouchers (`SNACK-XXXC`)
1. From the Home Hub, open **🛒 Snack Shop** → switch to the **NGO / Teacher Voucher** tab.
2. Under **Teacher Verify (Offline)**, enter any of these mathematically valid checksum test codes (computed by `computeVoucherChecksum` in `js/storage.js`):
   - `SNACK-123Z`
   - `SNACK-456N`
   - `SNACK-789B`
3. Tap **Verify Code** → confirms **`Valid Voucher ✓`** completely offline, and blocks duplicate reuse if submitted a second time.

---

## The Problem
Children living in conflict zones, displacement camps, and rural low-connectivity areas often lose years of formal schooling and grow up in daily survival mode. Existing educational apps assume fast internet, large phone storage, and quiet classrooms—and focus only on rote memorization.

## The Solution: BrightPath (အလင်းလမ်း)
**BrightPath** is an ultra-lightweight, zero-CDN Progressive Web App designed for **one shared low-end Android smartphone per household**:
- **100% True Offline-First:** Pre-caches all HTML, CSS, JS, SVG, and audio assets via a Cache-First Service Worker (`sw.js`, `brightpath-v7`). Works completely in **Airplane Mode** after the very first load.
- **Zero Login, Zero Backend:** Sibling profiles use icon avatars (`🚀`, `🩺`, `🔧`, `🌱`, `⭐`, `📚`) and optional nicknames stored locally in `localStorage`.
- **30 Built-In Missions + Expandable Content Packs:** 10 personal Pack A missions + up to 20 P2P friend-imported missions (Packs B & C) across 4 interactive STEM engines (`circuit`, `lab`, `physics`, `balancer`) and 3 flagship custom missions, plus downloadable remote ES-module missions, storybooks, and cartoons.
- **Offline Game-Aware AI Mentor (`🤖`):** Built-in finite-state-machine mentor (`js/aiMentor.js`) provides bilingual hints, science concepts, and mistake diagnosis 100% offline.
- **Instant Bilingual Toggle (`မြန်မာ / EN`):** Switch seamlessly between natural Burmese (Myanmar Unicode with `1.75` line-height) and English on any screen—even mid-simulation—without losing progress.
- **Audio-First for Non-Readers:** Every card, simulation prompt, and moral choice has a large `🔊` speaker button powered by a dual-layer audio engine (local `.mp3` clips first, Web Speech API + gentle Web Audio API sound effects as fallback).
- **Calm Dark Mode:** Battery-saving `#0F172A` palette with `>=48x48px` touch targets optimized for 360px+ screens.
- **No School Grade Numbers:** Uses encouraging mission ranks (`Explorer` → `Builder` → `Mission Lead`).

---

## Flagship STEM + Humanity Missions

Each mission pairs hands-on STEM simulation with an empathy & ethics choice, awarding Dream Stars (`⭐`) and dual badges:

1. **Solar Engineer (`ဆိုလာ အင်ဂျင်နီယာ`)** — Interactive SVG solar circuit wiring (**Solar Panel → Charge Controller → Battery → LED Lamp**) + sunlight intensity meters + clinic vs. study tent priority dilemma.
2. **Village Doctor (`ကျေးလက် ဆရာဝန်`)** — Fever measurement (`38.8°C`) + interactive ORS ratio mixing (`1 L Water + ½ spoon Salt + 6 spoons Sugar`) + inclusive care dilemma.
3. **Space Explorer (`အာကာသယာဉ်မှူး`)** — 2D Canvas orbital gravity launch simulator (`Launch Angle` + `Fuel Thrust`) + shared-resource water rationing dilemma.
4. **27 More Missions Across Packs A, B & C (`js/missions/missionCatalog.js`)** — Powered by 4 reusable engines in `js/missions/engines.js` (`circuit`, `lab`, `physics`, `balancer`), plus downloadable remote missions (`Earthquake-Safe School Architect`, `Solar Water Purifier`, `Robot Assembly & Coding Lab`, `Rural Clinic Microgrid`, `3D Orbital Relay Rescue`, `Valley Ranger Open-World`, `Solar Microgrid Duo`, `Firefly Lantern Storybook`).

---

## Project Structure

```text
brightpath/
├── AGENTS.md
├── SPEC.md
├── MISSION_CREATOR_GUIDE.md
├── AUDIO_RECORDING_LIST.md
├── README.md
├── index.html
├── manifest.json
├── sw.js
├── _headers
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── i18n.js
│   ├── audio.js
│   ├── aiMentor.js
│   ├── syncManager.js
│   ├── reader.js
│   └── missions/
│       ├── missionCatalog.js
│       ├── engines.js
│       ├── solarEngineer.js
│       ├── villageDoctor.js
│       └── spaceExplorer.js
├── catalog/
│   ├── catalog.json
│   ├── packs/
│   └── missions/hydro_engineer/
└── assets/
    ├── icons/
    │   ├── icon.svg
    │   ├── icon-192.png
    │   └── icon-512.png
    └── audio/
        ├── manifest.json
        ├── my/
        └── en/
```

---

## Local Demo & Offline Verification Guide

### 1. Run Locally
Serve the folder over HTTP (required for Service Workers and ES6 modules):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in Chrome or Edge.

### 2. Adding Human Voice Recordings (Optional)
See [AUDIO_RECORDING_LIST.md](./AUDIO_RECORDING_LIST.md) for all Burmese and English voice lines. Drop recorded `.mp3` clips into `assets/audio/my/` and `assets/audio/en/` and list their keys in `assets/audio/manifest.json`.
