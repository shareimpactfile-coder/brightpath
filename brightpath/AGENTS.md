# AGENTS.md — Engineering Rules & Constraints

You are building **BrightPath (အလင်းလမ်း)**, an offline-first STEM + Humanity learning Progressive Web App (PWA) for children aged 8–14 in warzones, refugee camps, and rural low-connectivity areas, submitted to the **Code for Humanity** hackathon.

## Non-Negotiable Technical Constraints
1. **100% True Offline-First (Zero Runtime CDN Dependencies):**
   - Do NOT use external CDNs (no Tailwind CDN, no Google Fonts CDN, no external icon libraries, no external JS libraries).
   - Every HTML, CSS, JS, SVG, and audio asset must be local and pre-cached by `sw.js` (Service Worker) using a Cache-First strategy.
   - The app must work completely in **Airplane Mode** after the very first load.
2. **Ultra-Lightweight Stack:**
   - Use pure Vanilla HTML5, CSS3, and ES6+ JavaScript (or a zero-bloat build that outputs static files under 5MB total).
   - Optimize for low-end Android smartphones (360px width minimum, low RAM, touch-first).
3. **No Login, No Backend Required:**
   - All sibling profiles, badges, language preference, and mission progress must be saved locally in `localStorage`.
4. **Battery-Saving & Accessible UI:**
   - Default to a warm, calm **Dark Mode** palette to save battery on phones with unreliable electricity.
   - Use **Icon-First** design with large touch targets (at least 48x48px) so non-readers can navigate intuitively.
   - **Never display school grade numbers** (e.g., never write "Grade 3" or "Grade 5"). Use neutral mission ranks: *Explorer*, *Builder*, *Mission Lead*.
5. **Bilingual Architecture (`my` + `en`):**
   - Never hardcode display text inside HTML or JS logic. Store all Burmese (`my`) and English (`en`) strings in `js/i18n.js`.
   - Use clean UTF-8 Myanmar Unicode text with proper line-height (`1.7` for Burmese script) so stacked characters never clip.
6. **Dual-Layer Audio Engine:**
   - Every screen, mission step, and choice must have a prominent Speaker button (`🔊`).
   - Audio playback priority:
     1. First attempt to play local audio file `assets/audio/{lang}/{key}.mp3`.
     2. If the file does not exist yet, gracefully fall back to browser `speechSynthesis` (Web Speech API) AND play gentle Web Audio API synthesized sound effects (chimes, clicks, alerts, celebration) so the app never throws errors or feels silent.

## Workflow & Quality Rules
- Read `SPEC.md` completely before writing any code.
- Build incrementally in clean, modular files. Keep code readable, well-commented, and free of console errors.
- Generate an `AUDIO_RECORDING_LIST.md` file listing every `key`, Burmese text, and English text needed so the author can record human voice clips and drop them into `assets/audio/my/` and `assets/audio/en/`.
- After building, verify:
  - Mobile responsiveness (360px–430px) and desktop layout.
  - Instant `မြန်မာ / EN` switching on every screen without losing mission progress.
  - Service Worker registration and offline caching.
  - All 3 interactive missions are completable end-to-end with zero dead ends.