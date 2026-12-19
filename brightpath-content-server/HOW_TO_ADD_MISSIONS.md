# How to Add New Missions & Content Packs

Follow these steps to author a new offline-compatible mission or storybook and publish it to Cloudflare Pages for the **BrightPath (အလင်းလမ်း)** PWA.

---

## 1. Create a New Mission Folder

Create a folder under `missions/<your_mission_slug>/` containing:

- `meta.json` — pack metadata (title, description, stage count, rewards, files)
- `mission.js` — ES module implementing `export function mountMission(container, sdk)`

### Required `mission.js` Plugin Interface

```js
export function mountMission(container, sdk) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';

  // Render UI inside `container` using inline SVG, Canvas, and scoped CSS
  // (Zero external CDN URLs so it works 100% offline!)

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      // Re-render text in the new language while preserving mission progress
    },
    unmount() {
      // Cancel any requestAnimationFrame loops, remove injected <style>, clear container
    }
  };
}
```

Available `sdk` methods:
- `sdk.lang` (`"my"` or `"en"`)
- `sdk.playSound(type)` (`"tap" | "success" | "warning" | "celebrate"`)
- `sdk.playAudio(relativeUrl, fallbackText)`
- `sdk.speakText(text, btnEl)`
- `sdk.completeMission({ stars, stemBadge, heartBadge })`
- `sdk.exitToHub()`

---

## 2. Adding a Storybook (`storybook`) or Cartoon (`cartoon`)

Storybooks live under `books/<slug>.json` and cartoons live under `cartoons/<slug>.json`. Both use inline `<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg">` illustrations so they work 100% offline.

- **Storybook page object (`books/<slug>.json`):**
  - `pageNumber`, `title: { my, en }`, `text: { my, en }`, `svg`
- **Cartoon panel object (`cartoons/<slug>.json`):**
  - `pageNumber`, `bg` (hex background), `accent` (hex accent), `emoji`, `title: { my, en }`, `text: { my, en }`, `bubble: { character, my, en }`, `svg`

---

## 3. Check Offline Size & Register in `catalog.json`

1. Sum the byte size of all files in your pack (`meta.json`, `mission.js`, or `.json` pack file and any local assets) and convert to KB (`bytes / 1024`, rounded to 1 decimal).
2. Add an entry to the `items` array in `catalog.json` (include `icon`, `metaUrl`, `entryUrl`, and `url` for `storybook` and `cartoon` packs):

```json
{
  "id": "your_pack_slug",
  "type": "custom_mission",
  "version": "1.0.0",
  "icon": "🌟",
  "sizeKB": 42.0,
  "title": {
    "my": "မြန်မာခေါင်းစဉ်",
    "en": "English Title"
  },
  "description": {
    "my": "မြန်မာအကျဉ်းချုပ်",
    "en": "Short description of the pack."
  },
  "metaUrl": "./missions/your_pack_slug/meta.json",
  "entryUrl": "./missions/your_pack_slug/mission.js",
  "files": [
    "./missions/your_pack_slug/meta.json",
    "./missions/your_pack_slug/mission.js"
  ]
}
```

For `storybook` or `cartoon` packs, also include `"url": "./books/<slug>.json"` or `"url": "./cartoons/<slug>.json"`.

3. Update `updatedAt` in `catalog.json` to the current ISO timestamp.

---

## 4. Test Locally with CORS on Port 8092

Test with Cloudflare Wrangler (which reads `_headers` automatically):

```bash
npx wrangler pages dev . --port 8092
```

Or open `http://localhost:8092` in your browser, confirm **`CORS Enabled ✓`** appears, and click **Preview Pack** on your new card to verify all stages, language switching (`EN` / `MY`), and zero console errors.

---

## 5. Deploy Updates to Cloudflare Pages

### Option A: Git Push (Recommended)
Commit and push to your connected repository branch:

```bash
git add .
git commit -m "Add new mission: your_mission_slug"
git push origin main
```

Cloudflare Pages automatically builds (no build command needed; output directory is `.`) and applies `_headers` for full CORS support.

### Option B: Direct CLI Deploy

```bash
npx wrangler pages deploy . --project-name=brightpath-content-server
```
