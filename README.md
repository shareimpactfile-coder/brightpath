# BrightPath (အလင်းလမ်း) — Unified Monorepo

> **100% Offline-First Bilingual (`မြန်မာ / EN`) STEM + Humanity Learning PWA & Remote Content Server**  
> Built for the **Code for Humanity** Hackathon.

---

## Project Overview

**BrightPath (အလင်းလမ်း)** helps children aged 8–14 in conflict zones, displacement camps, and low-connectivity communities learn STEM and empathy on **one shared low-end family smartphone**—working 100% in **Airplane Mode** after first load with zero CDNs, zero logins, and zero backend servers.

### Key Capabilities
- **30 Built-In STEM + Humanity Missions:** `10` personal Pack A missions + up to `20` friend-shared Packs B & C via offline `.brightpath.json` P2P exchange (`4` interactive engines + `3` flagship custom missions).
- **10 Downloadable Remote Packs (`brightpath-content-server`):** `8` standalone ES-module `custom_mission` games (2D Canvas, 3D orbit, open-world, coding lab, microgrid simulator, animated storybook), `1` illustrated `storybook`, and `1` interactive `cartoon`.
- **Offline `.bpack.json` P2P Pack Relay:** Export any downloaded mission, book, or cartoon into a self-contained `.bpack.json` bundle to share via Bluetooth, Nearby Share, or USB and import offline into IndexedDB + Cache API.
- **Shared-Phone Sibling Profiles & Dream Stars Economy:** Avatar-based local profiles (`localStorage`), Camp Canteen snack rewards, sibling gifting (`+1` Heart Point), and offline checksum teacher/NGO vouchers (`SNACK-XXXC`).
- **Offline Game-Aware AI Mentor (`🤖`):** Built-in bilingual finite-state-machine mentor (`brightpath/js/aiMentor.js`) offering hints, science concepts, and mistake diagnosis completely offline.

---

## Repository Layout

| Directory / File | Role | Key Entry / Docs |
|---|---|---|
| [`./brightpath/`](./brightpath/) | Offline-first PWA frontend (`sw.js`, `manifest.json`, Vanilla JS, IndexedDB + Cache API) | [Judge Quick-Test Guide & Test Voucher Codes](./brightpath/README.md) · [Engineering Rules](./brightpath/AGENTS.md) |
| [`./brightpath-content-server/`](./brightpath-content-server/) | Static CORS pack registry (`catalog.json`), 8 `custom_mission` bundles, books & cartoons | [Server Dashboard & Mock Previewer](./brightpath-content-server/index.html) · [Authoring Guide](./brightpath-content-server/HOW_TO_ADD_MISSIONS.md) |
| [`./FULL_PROJECT_CONTEXT_FOR_GEMINI.md`](./FULL_PROJECT_CONTEXT_FOR_GEMINI.md) | Unified architecture, schemas, caching, and integration reference | — |

> **For Judges:** See [`./brightpath/README.md`](./brightpath/README.md) for the **2-Minute Judge Quick-Test Guide**, Airplane Mode steps, `.bpack.json` relay walkthrough, and valid offline test voucher codes (`SNACK-123Z`, `SNACK-456N`, `SNACK-789B`).

---

## Cloudflare Pages Monorepo Deployment

Deploy both apps independently from this single GitHub repository by creating **two Cloudflare Pages projects** with separate root directories:

| Project | Root Directory | Build Command | Build Output Directory | Notes / Live URL |
|---|---|---|---|---|
| **Project 1: BrightPath PWA** | `brightpath` | *(empty)* | `/` *(or `.`)* | Respects `brightpath/_headers` (`/sw.js` `no-cache`, `/manifest.json` MIME) |
| **Project 2: Content Server** | `brightpath-content-server` | *(empty)* | `/` *(or `.`)* | Project name `brightpath-content-server` (`https://brightpath-content-server-63e.pages.dev`), applies `_headers` CORS (`Access-Control-Allow-Origin: *`) |

### Local Development
- **Run BrightPath PWA (`:8080`):**
  ```bash
  cd brightpath
  python -m http.server 8080
  ```
- **Run Content Server with CORS `_headers` (`:8092`):**
  ```bash
  cd brightpath-content-server
  npx wrangler pages dev . --port 8092
  ```
