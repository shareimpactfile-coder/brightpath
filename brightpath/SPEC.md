# SPEC.md — BrightPath (အလင်းလမ်း) Product & Technical Specification

## 1. Mission & Vision
Children in conflict zones and displaced communities often lose years of schooling and live in daily survival mode. Existing learning platforms assume stable internet, high storage, and quiet classrooms—and only teach rote school subjects.
**BrightPath** is a <5MB, 100% offline PWA designed for a **shared family smartphone**. It helps children aged 8–14 rediscover future dreams through hands-on **STEM mini-simulations** paired with **Humanity & Ethics choices**, ensuring they grow not only in skill, but in empathy and leadership.

## 2. Target User Context
- **Device:** One shared low-end Android phone per household, unstable electricity, zero or rare internet.
- **Users:** Siblings aged 8–14, including children who missed years of school or cannot read fluently yet.
- **Session Length:** 5–10 minute bite-sized missions with automatic progress saving.

## 3. Core Features

### 3.1 Top Persistent Bar
- **Language Toggle (`မြန်မာ / EN`):** One-tap instant switch across the entire UI.
- **Voice Auto-Read Toggle (`🔊 ON/OFF`):** Lets non-readers hear each card automatically or tap any speaker button to replay.
- **Offline Ready Badge:** Shows live cache status (`Offline Ready ✓` / `အော့ဖ်လိုင်း အသင့်ဖြစ်ပြီ ✓`) once Service Worker caches assets.
- **Profile Switcher:** Tap current avatar to switch siblings immediately.

### 3.2 Shared Family Phone Profile Picker (Landing Screen)
- Zero login, zero email, zero password.
- Children pick or create a local profile using an icon avatar (🚀 Rocket, 🩺 Stethoscope, 🔧 Wrench, 🌱 Sprout, ⭐ Star, 📚 Book) and an optional short nickname.
- Each profile stores independently in `localStorage`:
  - Completed missions
  - **STEM Badges** earned
  - **Humanity Badges** earned
  - Current rank (`Explorer` → `Builder` → `Mission Lead`)

### 3.3 Home Hub (Dream Explorer Map)
- Large visual cards for **3 Career Missions** (each showing custom inline SVG illustration, title in active language, speaker icon, and STEM + Humanity completion stars).
- Progress showcase showing earned STEM Badges and Humanity Badges side-by-side ("Mind + Heart").
- Subtle "How to Share Offline" info modal explaining how teachers/camps can distribute the app offline via local Wi-Fi or file share.

### 3.4 Three Interactive STEM + Humanity Missions
Each mission follows a 4-stage loop:
1. **Story Intro** (2 short illustrated cards with audio: what this career does and why it helps the world).
2. **Hands-On STEM Simulation** (Interactive mini-game teaching real scientific principles—NO boring multiple-choice quiz as the main activity).
3. **Humanity & Empathy Choice** (A realistic moral dilemma tied to the mission; no harsh lecturing—shows warm visual & narrative consequences of empathy, fairness, and cooperation).
4. **Reward & Dream Reflection** (Unlocks both a STEM Badge and a Humanity Badge, displays a simple "Real-World Takeaway", and saves progress).

#### Mission 1: Solar Engineer (ဆိုလာ အင်ဂျင်နီယာ)
- **STEM Interactive Task — Build a Village Solar Circuit:**
  - Interactive SVG/Canvas circuit board with 4 components: Solar Panel, Charge Controller, Battery, and LED Lamp.
  - Child taps terminals in the right order (or toggles switches/wires) to complete a safe closed circuit.
  - Show animated glowing energy particles flowing through the wires when correctly connected.
  - Include a Sun Brightness slider so the child can experiment with sunlight vs. charging speed and see real-time voltage/charge meters.
- **Humanity Dilemma — Who Gets Light Tonight?**
  - Night falls and the battery only has enough power to light **one** building tonight:
    - Option A: **Village Clinic** (a sick child needs urgent care)
    - Option B: **Community Study Tent** (children preparing for exams)
    - Option C: **Only My Own House**
  - Each choice triggers an illustrated consequence scene explaining how engineers use power to protect the most vulnerable first, encouraging empathy without shaming.
- **Badges:** `Circuit Builder` (STEM) + `Light Sharer` (Humanity).

#### Mission 2: Village Doctor (ကျေးလက် ဆရာဝန်)
- **STEM Interactive Task — Fever Check & Safe ORS Mixing Lab:**
  - Step 1: Child drags/taps a thermometer onto a tired patient to measure fever (`38.8°C`) and checks hydration symptoms visually.
  - Step 2: Interactive mixing pitcher to prepare life-saving **Oral Rehydration Solution (ORS)**. Child taps buttons to add Clean Water (1 Liter), Salt (½ small spoon), and Sugar (6 small spoons) with visual fill level and ratio bar.
  - If ratio is too salty or unbalanced, show a gentle visual warning explaining why exact measurement protects the body, and let them rinse and retry.
- **Humanity Dilemma — A Stranger Arrives:**
  - A frightened displaced child from another village/group arrives with a scraped knee and thirst.
  - Choices: Welcome warmly with clean water and bandage / Ask them to wait outside / Turn them away.
  - Shows consequence highlighting universal human dignity and a doctor's oath to help everyone equally.
- **Badges:** `Care Scientist` (STEM) + `Compassionate Healer` (Humanity).

#### Mission 3: Space Explorer (အာကာသယာဉ်မှူး)
- **STEM Interactive Task — Orbital Launch Physics Simulator:**
  - Interactive HTML5 Canvas rocket launchpad with Earth and an Orbital Space Station target ring.
  - Child adjusts **Launch Angle** slider (`30°–85°`) and **Fuel Thrust** slider (`10%–100%`), then taps **LAUNCH**.
  - Real 2D gravity/trajectory physics draws the flight path live! Too little thrust falls back; too steep escapes orbit; balanced thrust + angle enters smooth orbit around Earth.
- **Humanity Dilemma — Earth Without Borders:**
  - Looking down from the Space Station window (illustrated Earth view), the child sees Earth has no painted border lines—one shared home.
  - Water recycler output drops temporarily; choose between cooperating to ration water fairly with all crewmates vs. hoarding reserves for yourself.
  - Shows consequence teaching teamwork and stewardship of our shared planet.
- **Badges:** `Orbit Navigator` (STEM) + `One Earth Guardian` (Humanity).

## 4. Visual & UX Guidelines
- **Color Palette (Calm Dark Mode):**
  - Background: `#0F172A` (Deep Slate Night)
  - Card Surface: `#1E293B` with soft borders `#334155`
  - STEM Accent: `#38BDF8` (Sky Cyan) & `#FACC15` (Solar Amber)
  - Humanity Accent: `#FB7185` (Warm Coral) & `#34D399` (Hope Emerald)
  - High-contrast text: `#F8FAFC`
- **Illustrations:** Hand-crafted clean inline SVGs (fast, crisp at any resolution, tiny file size).
- **Audio UX:** Synthesize pleasant Web Audio API feedback tones for taps, circuit completion, water pouring, rocket ignition, and badge unlock.

## 5. Recommended Project Structure
```text
brightpath-offline/
├── AGENTS.md
├── SPEC.md
├── AUDIO_RECORDING_LIST.md   (generated for Burmese/English voice recording)
├── README.md                 (clear hackathon README explaining problem, offline tech, and demo guide)
├── index.html
├── manifest.json
├── sw.js
├── css/
│   └── styles.css
├── js/
│   ├── app.js                (router, state manager, offline status)
│   ├── storage.js            (localStorage sibling profiles & progress)
│   ├── i18n.js               (complete Burmese + English dictionary)
│   ├── audio.js              (local MP3 loader + Web Speech fallback + Web Audio SFX)
│   └── missions/
│       ├── solarEngineer.js
│       ├── villageDoctor.js
│       └── spaceExplorer.js
└── assets/
    ├── icons/                (PWA icons 192x192, 512x512 in SVG/PNG)
    └── audio/
        ├── my/               (drop recorded Burmese .mp3 files here)
        └── en/               (drop recorded English .mp3 files here)