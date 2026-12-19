# MISSION_CREATOR_GUIDE.md — Custom Offline Mission & Content Server Guide

BrightPath (အလင်းလမ်း) lets you build completely custom, multi-stage interactive missions (with your own Vanilla JS, HTML5 Canvas physics, SVGs, and MP3 voice clips), host them on **Cloudflare R2** or **Cloudflare Pages**, and let students download and play them **100% offline**.

---

## 1. Content Server Folder Structure

Upload a `catalog/` folder (or place `catalog.json` at the root of your Cloudflare R2 bucket / Cloudflare Pages site):

```text
your-server-root/
├── catalog.json
├── packs/
│   ├── book_lantern.json
│   └── cartoon_solar.json
└── missions/
    └── hydro_engineer/
        ├── meta.json
        ├── mission.js          (required ES module exporting mountMission)
        ├── diagram.svg         (optional extra assets)
        └── audio/
            ├── intro_my.mp3    (optional Burmese voice)
            └── intro_en.mp3    (optional English voice)
```

---

## 2. `catalog.json` Format

All asset paths inside `catalog.json` are resolved relative to the `catalog.json` URL, so the exact same files work both locally (`./catalog`) and on an external Cloudflare R2 / Pages domain!

```json
{
  "version": "1.1.0",
  "updatedAt": "2026-12-06",
  "packs": [
    {
      "id": "hydro_engineer",
      "type": "custom_mission",
      "version": "1.0.0",
      "sizeKB": 18,
      "icon": "🌊",
      "title": {
        "my": "ရေအားလျှပ်စစ် အင်ဂျင်နီယာ",
        "en": "Hydro-Power Dam Engineer"
      },
      "description": {
        "my": "အဆင့် ၃ ဆင့်ပါ ရေအားလျှပ်စစ် မစ်ရှင်",
        "en": "3-stage penstock diagnosis, Canvas turbine control, and flood ethics."
      },
      "meta": "./missions/hydro_engineer/meta.json",
      "entry": "./missions/hydro_engineer/mission.js",
      "files": [
        "./missions/hydro_engineer/meta.json",
        "./missions/hydro_engineer/mission.js"
      ]
    }
  ]
}
```

### Supported `type` Values
- `"custom_mission"`: Downloads and caches `meta`, `entry` (`mission.js`), all `files`, and any extra paths listed in `meta.json`'s `"assets"` array into `Cache API` (`brightpath-content-v1`), and saves metadata in `IndexedDB`.
- `"storybook"` / `"cartoon"`: Downloads a JSON book/cartoon via `"url"` for the built-in Bilingual Reader.

---

## 3. `meta.json` Format (Optional Extra Assets)

If your mission uses extra local SVGs or MP3 audio clips, list them in `meta.json` under `"assets"` (relative to `mission.js`) so the downloader pre-caches them for Airplane Mode:

```json
{
  "id": "hydro_engineer",
  "version": "1.0.0",
  "sizeKB": 18,
  "icon": "🌊",
  "title": { "my": "...", "en": "..." },
  "assets": [
    "./diagram.svg",
    "./audio/intro_my.mp3",
    "./audio/intro_en.mp3"
  ]
}
```

---

## 4. `mission.js` & `mountMission(container, sdk)` API

Your `mission.js` must export `mountMission(container, sdk)`. Keep all JS self-contained (zero external CDNs, zero external npm imports) so it runs offline via `Cache API` / `Blob` module loading.

```js
export function mountMission(container, sdk) {
  let lang = sdk.lang; // 'my' or 'en'

  function render() {
    container.innerHTML = `
      <section class="card card-accent-stem">
        <h2>${lang === 'my' ? 'မင်္ဂလာပါ' : 'Hello Engineer!'}</h2>
        <button id="done-btn" class="btn btn-emerald">Finish</button>
      </section>
    `;

    container.querySelector('#done-btn').addEventListener('click', () => {
      sdk.playSound('celebrate');
      sdk.completeMission({
        stars: 20,
        stemBadge: {
          id: 'my_stem_badge',
          icon: '⚙️',
          my: 'သိပ္ပံတံဆိပ်',
          en: 'STEM Master'
        },
        heartBadge: {
          id: 'my_heart_badge',
          icon: '💗',
          my: 'မေတ္တာတံဆိပ်',
          en: 'Kind Leader'
        }
      });
      sdk.exitToHub();
    });
  }

  render();

  // Optional lifecycle hooks (recommended!)
  return {
    onLanguageChange(newLang) {
      lang = newLang;
      render(); // Re-render in new language without resetting mission state
    },
    unmount() {
      // Cancel requestAnimationFrame / timers if user exits early
    }
  };
}
```

### `sdk` Reference
| Property / Method | Description |
|---|---|
| `sdk.lang` | Active UI language: `'my'` or `'en'`. |
| `sdk.pack` | The saved pack metadata object from `IndexedDB`. |
| `sdk.playSound(type)` | Plays built-in Web Audio SFX: `'tap'`, `'step'`, `'success'`, `'circuit'`, `'water'`, `'launch'`, `'alert'`, `'celebrate'`. |
| `sdk.playAudio(relativeUrl, fallbackText)` | Plays a cached MP3 relative to `mission.js` (e.g. `'./audio/intro_my.mp3'`), falling back gracefully to `speechSynthesis` if not cached. |
| `sdk.speakText(text, buttonEl)` | Speaks `text` aloud using the active language and animates `buttonEl`. |
| `sdk.completeMission({ stars, stemBadge, heartBadge })` | Saves completion offline in `localStorage`, awards `stars` Dream Stars (first completion), and unlocks both badges on the child's profile. |
| `sdk.exitToHub()` | Cleanly unmounts the custom mission and returns to the Home Hub. |

---

## 5. Hosting on Cloudflare R2 or Cloudflare Pages

1. Upload your `catalog.json`, `packs/`, and `missions/` files to a **Cloudflare Pages** project or a public **Cloudflare R2** bucket.
2. **If using Cloudflare R2 (cross-origin):** Add a CORS policy allowing `GET` from your BrightPath app origin (or `*`):
   ```json
   [
     {
       "AllowedOrigins": ["*"],
       "AllowedMethods": ["GET", "HEAD"],
       "AllowedHeaders": ["*"]
     }
   ]
   ```
3. Open BrightPath → tap **Get New Packs (`📚`)** → paste your server URL (e.g. `https://your-content.pages.dev` or `https://pub-xxx.r2.dev`) → tap **Connect & Refresh**.
4. Tap **Download** on any pack. Once it shows **Saved Offline ✓**, the student can switch on Airplane Mode and play anytime!
