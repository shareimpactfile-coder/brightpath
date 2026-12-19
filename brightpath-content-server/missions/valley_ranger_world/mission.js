// BrightPath Custom Mission: Valley Ranger Open-World (2D Top-Down Exploration)
// Self-contained ES module (Blob-URL safe: zero imports or external CDNs).
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const SAVE_KEY = 'bp_save_valley_ranger_world';
const MAP_W = 40;
const MAP_H = 40;
const TILE = 36;

// Tile IDs: 0=grass, 1=path, 2=water(solid), 3=bridge, 4=hill/tree(solid), 5=hut(solid)
const COPY = {
  en: {
    title: 'Valley Ranger Open-World',
    exit: 'Exit to Hub',
    reset: 'Reset',
    speak: 'Listen',
    stationsLabel: 'Stations',
    inspectBtn: 'Inspect',
    talkBtn: 'Talk',
    controlsHint: 'WASD / Arrows: Walk · E / Space: Inspect · Progress auto-saves',
    elderName: 'Village Elder',
    elderMsg: 'Welcome, Ranger! Follow the dirt paths to all 4 beacons (North, East, West Bridge, South) to restore our valley.',
    repairedBadge: 'Restored ✓',
    needRepairBadge: 'Needs Repair',
    closeModal: 'Close',
    quests: {
      flood: {
        name: 'North Ridge Flood Sensor',
        npc: 'Ko Min (Gauge Keeper): "Riverbank overflows at 3.0m! Calibrate our early-warning alarm between 2.4m and 2.7m so families get 30 minutes to evacuate."',
        label: 'Alert Threshold',
        unit: 'm',
        confirm: 'Save Calibration',
        fail: 'Too low causes false alarms; ≥ 2.8m gives too little warning before 3.0m overflow! Aim for 2.4m – 2.7m.',
        ok: 'Flood Sensor calibrated! Early-warning sirens are online.'
      },
      solar: {
        name: 'East Clinic Solar Roof',
        npc: 'Nurse Su: "Storm winds tilted our clinic panels! Rotate the array angle (0°–60°) until wattage peaks at ≥ 460 W."',
        label: 'Solar Panel Tilt',
        wattLabel: 'Output',
        confirm: 'Lock Panel Angle',
        fail: 'Power output is still too low (< 460 W). Adjust tilt closer to optimal midday sun (16°–24°)!',
        ok: 'Clinic Solar Roof locked at peak power! Vaccine fridge is humming.'
      },
      pump: {
        name: 'West River Water Pump',
        npc: 'Daw Aye: "Clean water needs the filter chamber layered in order: 1. Gravel → 2. Sand → 3. Charcoal."',
        slots: ['Step 1 (Intake)', 'Step 2 (Middle)', 'Step 3 (Final)'],
        mats: { gravel: 'Gravel', sand: 'Sand', charcoal: 'Charcoal' },
        clear: 'Clear',
        confirm: 'Start Pump',
        fail: 'Wrong sequence! Place Gravel first, Sand second, and Charcoal third.',
        ok: 'Water Pump running crystal clear!'
      },
      trees: {
        name: 'South Hill Landslide Zone',
        npc: 'Uncle Hla: "Heavy rains washed out the hillside! Tap all 5 erosion markers to plant deep-root saplings."',
        plantedLabel: 'Saplings Planted',
        confirm: 'Complete Reforestation',
        ok: 'All 5 deep-root trees planted! The slope is anchored.'
      }
    },
    victoryTitle: 'River Valley Restored!',
    victoryDesc: 'You explored the entire valley and repaired the Flood Sensor, Clinic Solar Array, River Water Pump, and Reforestation Slope!',
    claimBtn: 'Claim 35 Dream Stars ⭐',
    playAgainBtn: 'Play Again'
  },
  my: {
    title: 'မြစ်ဝှမ်းကျေးရွာ စူးစမ်းလေ့လာရေး (Open-World)',
    exit: 'ပင်မစာမျက်နှာသို့',
    reset: 'ပြန်စမည်',
    speak: 'နားထောင်မည်',
    stationsLabel: 'စခန်းများ',
    inspectBtn: 'ပြုပြင်မည်',
    talkBtn: 'စကားပြော',
    controlsHint: 'WASD / မြှားခလုတ်များ: လမ်းလျှောက်ရန် · E / Space: ပြုပြင်ရန် · အလိုအလျောက်သိမ်းသည်',
    elderName: 'ရွာလူကြီး',
    elderMsg: 'ကြိုဆိုပါတယ်! မြေနီလမ်းအတိုင်း မြောက်၊ အရှေ့၊ အနောက်တံတားနှင့် တောင်ဘက်ရှိ စခန်း ၄ ခုလုံးကို သွားရောက်ပြုပြင်ပေးပါ။',
    repairedBadge: 'ပြုပြင်ပြီး ✓',
    needRepairBadge: 'ပြုပြင်ရန်လို',
    closeModal: 'ပိတ်မည်',
    quests: {
      flood: {
        name: 'မြောက်ဘက် ရေကြီးသတိပေးစက်',
        npc: 'ကိုမင်း- "မြစ်ကမ်းက 3.0m မှာ ရေလျှံတယ်! မိသားစုတွေ မိနစ် ၃၀ ကြိုတင်ရှောင်နိုင်ဖို့ 2.4m မှ 2.7m ကြား ချိန်ညှိပေးပါ။"',
        label: 'သတိပေးအမှတ်',
        unit: 'm',
        confirm: 'ချိန်ညှိမှုသိမ်းမည်',
        fail: 'နိမ့်လွန်းရင် မှားယွင်းသတိပေးနိုင်ပြီး 2.8m ကျော်ရင် နောက်ကျသွားမယ်! 2.4m – 2.7m ကြား ထားပါ။',
        ok: 'ရေကြီးသတိပေးစက် ချိန်ညှိပြီးပါပြီ!'
      },
      solar: {
        name: 'အရှေ့ဘက် ဆေးခန်း ဆိုလာခေါင်မိုး',
        npc: 'သူနာပြုစု- "လေပြင်းကြောင့် ဆိုလာပြား စောင်းသွားတယ်! ပါဝါ ≥ 460 W ရအောင် ထောင့် (0°–60°) ကို ချိန်ညှိပေးပါ။"',
        label: 'ဆိုလာပြားထောင့်',
        wattLabel: 'ထွက်ရှိပါဝါ',
        confirm: 'ထောင့်အတည်ပြုမည်',
        fail: 'ပါဝါနည်းနေသေးတယ် (< 460 W)။ 16°–24° ဝန်းကျင်သို့ ချိန်ညှိကြည့်ပါ!',
        ok: 'ဆေးခန်း ဆိုလာစနစ် အမြင့်ဆုံးပါဝါဖြင့် အလုပ်လုပ်နေပါပြီ!'
      },
      pump: {
        name: 'အနောက်ဘက် မြစ်ရေသန့်စက်',
        npc: 'ဒေါ်အေး- "ရေသန့်စက်ထဲ အစီအစဉ်အတိုင်း ထည့်ပေးပါ- ၁။ ကျောက်စရစ် → ၂။ သဲ → ၃။ မီးသွေး"',
        slots: ['အဆင့် ၁ (အဝင်)', 'အဆင့် ၂ (အလယ်)', 'အဆင့် ၃ (အထွက်)'],
        mats: { gravel: 'ကျောက်စရစ် (Gravel)', sand: 'သဲ (Sand)', charcoal: 'မီးသွေး (Charcoal)' },
        clear: 'ပြန်စီမည်',
        confirm: 'ရေစက်ဖွင့်မည်',
        fail: 'အစီအစဉ် မှားနေပါသည်! ကျောက်စရစ် → သဲ → မီးသွေး အစဉ်အတိုင်း ထည့်ပါ။',
        ok: 'မြစ်ရေသန့်စက် ကြည်လင်စွာ စတင်လည်ပတ်နေပါပြီ!'
      },
      trees: {
        name: 'တောင်ဘက် မြေပြိုကာကွယ် သစ်တော',
        npc: 'ဦးလှ- "မိုးရွာလို့ တောင်စောင်းမြေပြိုနေတယ်! အမှတ်အသား ၅ ခုလုံးကို နှိပ်ပြီး အမြစ်နက်သစ်ပင် ၅ ပင် စိုက်ပေးပါ။"',
        plantedLabel: 'စိုက်ပြီးသော သစ်ပင်',
        confirm: 'သစ်တောထိန်းသိမ်းမှု ပြီးဆုံးမည်',
        ok: 'အမြစ်နက်သစ်ပင် ၅ ပင်လုံး စိုက်ပြီးပါပြီ!'
      }
    },
    victoryTitle: 'မြစ်ဝှမ်းကျေးရွာ ပြန်လည်စိမ်းလန်းပါပြီ!',
    victoryDesc: 'သင်သည် မြစ်ဝှမ်းတစ်ခွင် စူးစမ်းပြီး ရေကြီးသတိပေးစက်၊ ဆေးခန်းဆိုလာ၊ ရေသန့်စက်နှင့် သစ်တောထိန်းသိမ်းရေး စခန်း ၄ ခုလုံးကို ပြန်လည်ထူထောင်နိုင်ခဲ့ပါသည်။',
    claimBtn: 'အိပ်မက်ကြယ် ၃၅ ပွင့် ရယူမည် ⭐',
    playAgainBtn: 'ထပ်မံကစားမည်'
  }
};

const STYLES = `
  .bp-vrw-root {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Myanmar", sans-serif;
    background: #070d18;
    color: #f8fafc;
    border: 1px solid #26354d;
    border-radius: 18px;
    padding: 14px;
    max-width: 960px;
    margin: 0 auto;
    box-sizing: border-box;
    user-select: none;
    -webkit-user-select: none;
  }
  .bp-vrw-root * { box-sizing: border-box; }
  .bp-vrw-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .bp-vrw-title { margin: 0; font-size: 1.12rem; font-weight: 700; color: #4ade80; }
  .bp-vrw-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 10px;
    padding: 6px 12px;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .bp-vrw-btn:hover { background: #334155; }
  .bp-vrw-btn.primary { background: #0284c7; border-color: #38bdf8; color: #fff; }
  .bp-vrw-btn.success { background: #16a34a; border-color: #4ade80; color: #fff; padding: 9px 16px; font-size: 0.92rem; }
  .bp-vrw-stage {
    position: relative;
    width: 100%;
    height: 440px;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid #1e293b;
    background: #0b1220;
  }
  @media (max-width: 640px) { .bp-vrw-stage { height: 390px; } }
  .bp-vrw-canvas { display: block; width: 100%; height: 100%; touch-action: none; }
  .bp-vrw-hud {
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    pointer-events: none;
  }
  .bp-vrw-pill {
    background: rgba(15, 23, 42, 0.84);
    border: 1px solid #334155;
    border-radius: 10px;
    padding: 6px 11px;
    font-size: 0.82rem;
    font-weight: 600;
  }
  .bp-vrw-minimap {
    border: 1.5px solid #4ade80;
    border-radius: 8px;
    background: #020617;
    width: 84px;
    height: 84px;
    display: block;
  }
  .bp-vrw-prompt {
    position: absolute;
    bottom: 14px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(15, 23, 42, 0.92);
    border: 1px solid #38bdf8;
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 0.83rem;
    max-width: 340px;
    text-align: center;
    pointer-events: none;
    display: none;
  }
  .bp-vrw-touch {
    position: absolute;
    bottom: 12px;
    left: 12px;
    right: 12px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    pointer-events: none;
  }
  .bp-vrw-dpad {
    display: grid;
    grid-template-columns: repeat(3, 42px);
    grid-template-rows: repeat(3, 42px);
    gap: 4px;
    pointer-events: auto;
  }
  .bp-vrw-pad-btn {
    background: rgba(15, 23, 42, 0.72);
    border: 1px solid rgba(148, 163, 184, 0.45);
    border-radius: 10px;
    color: #f8fafc;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    touch-action: none;
  }
  .bp-vrw-pad-btn:active, .bp-vrw-pad-btn.active {
    background: rgba(34, 197, 94, 0.75);
    border-color: #4ade80;
  }
  .bp-vrw-act-btn {
    pointer-events: auto;
    background: rgba(15, 23, 42, 0.78);
    border: 1.5px solid #475569;
    border-radius: 14px;
    padding: 13px 16px;
    color: #94a3b8;
    font-weight: 700;
    font-size: 0.88rem;
    cursor: pointer;
    touch-action: none;
  }
  .bp-vrw-act-btn.ready {
    background: rgba(2, 132, 199, 0.9);
    border-color: #7dd3fc;
    color: #fff;
    box-shadow: 0 0 14px rgba(56, 189, 248, 0.5);
  }
  .bp-vrw-modal {
    position: absolute;
    inset: 0;
    background: rgba(2, 6, 23, 0.82);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 14px;
    z-index: 10;
  }
  .bp-vrw-modal.open { display: flex; }
  .bp-vrw-card {
    background: #0f172a;
    border: 1.5px solid #38bdf8;
    border-radius: 16px;
    padding: 16px;
    width: 100%;
    max-width: 440px;
    max-height: 92%;
    overflow-y: auto;
  }
  .bp-vrw-fb {
    margin-top: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    font-size: 0.84rem;
  }
  .bp-vrw-fb.warn { background: rgba(239, 68, 68, 0.16); border: 1px solid #ef4444; color: #fecaca; }
  .bp-vrw-fb.ok { background: rgba(34, 197, 94, 0.16); border: 1px solid #22c55e; color: #bbf7d0; }
  .bp-vrw-hint { margin-top: 8px; font-size: 0.78rem; color: #94a3b8; text-align: center; }
`;

function buildWorldGrid() {
  const g = Array.from({ length: MAP_H }, () => new Uint8Array(MAP_W));
  // Perimeter rocky hills
  for (let y = 0; y < MAP_H; y++) {
    for (let x = 0; x < MAP_W; x++) {
      if (x === 0 || y === 0 || x === MAP_W - 1 || y === MAP_H - 1) g[y][x] = 4;
    }
  }
  // Winding river running North->South around x = 11..13 (separating West Pump)
  for (let y = 1; y < MAP_H - 1; y++) {
    const rx = Math.round(12 + Math.sin(y * 0.25) * 1.4);
    g[y][rx] = 2;
    g[y][rx + 1] = 2;
  }
  // Main crossroads footpaths connecting (20,20) to all 4 stations
  for (let x = 6; x <= 34; x++) {
    g[20][x] = g[20][x] === 2 ? 3 : 1; // Wooden bridge over river at y=20!
    g[19][x] = g[19][x] === 2 ? 3 : 1;
  }
  for (let y = 5; y <= 34; y++) {
    g[y][20] = 1;
    g[y][21] = 1;
  }
  // Decorative rocky hills / groves away from paths & stations
  const rocks = [
    [16, 4], [17, 4], [24, 4], [25, 5], [27, 9], [28, 9], [31, 14], [32, 14],
    [16, 13], [24, 13], [25, 25], [26, 25], [16, 28], [17, 29], [25, 32], [26, 33],
    [5, 8], [6, 9], [8, 28], [7, 29], [33, 28], [34, 29]
  ];
  for (const [rx, ry] of rocks) {
    if (g[ry][rx] === 0) g[ry][rx] = 4;
  }
  // Village huts near center & east
  const huts = [[17, 16], [24, 16], [17, 23], [25, 22], [30, 16], [30, 23]];
  for (const [hx, hy] of huts) {
    if (g[hy][hx] === 0) g[hy][hx] = 5;
  }
  return g;
}

const STATIONS = [
  { id: 'flood', tx: 20, ty: 5, emoji: '🌊', color: '#38bdf8' },
  { id: 'solar', tx: 34, ty: 20, emoji: '☀️', color: '#facc15' },
  { id: 'pump', tx: 6, ty: 20, emoji: '💧', color: '#2dd4bf' },
  { id: 'trees', tx: 20, ty: 34, emoji: '🌱', color: '#4ade80' }
];

const ELDER_NPC = { id: 'elder', tx: 22, ty: 18, emoji: '🧑‍🌾' };

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;
  let lastTs = performance.now();

  const grid = buildWorldGrid();
  const state = {
    px: 20.5 * TILE,
    py: 20.5 * TILE,
    facing: 'down',
    mistakeCount: 0,
    lastError: null,
    completed: { flood: false, solar: false, pump: false, trees: false },
    activeModal: null, // null | 'elder' | 'flood' | 'solar' | 'pump' | 'trees' | 'victory'
    questState: {
      floodVal: 1.8,
      solarAngle: 5,
      pumpSeq: [],
      trees: [false, false, false, false, false],
      feedback: null
    },
    keys: new Set(),
    dpad: { up: false, down: false, left: false, right: false },
    saveTimer: 0,
    nearTarget: null
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.x === 'number' && typeof saved.y === 'number') {
        state.px = Math.max(TILE * 1.5, Math.min((MAP_W - 1.5) * TILE, saved.x));
        state.py = Math.max(TILE * 1.5, Math.min((MAP_H - 1.5) * TILE, saved.y));
      }
      if (saved.completed) {
        for (const k of ['flood', 'solar', 'pump', 'trees']) {
          if (saved.completed[k]) state.completed[k] = true;
        }
      }
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        x: Math.round(state.px),
        y: Math.round(state.py),
        completed: state.completed
      }));
    } catch (_) {}
  }

  function resetProgress() {
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
    state.px = 20.5 * TILE;
    state.py = 20.5 * TILE;
    state.completed = { flood: false, solar: false, pump: false, trees: false };
    state.activeModal = null;
    state.questState = { floodVal: 1.8, solarAngle: 5, pumpSeq: [], trees: [false, false, false, false, false], feedback: null };
    renderTopAndModal();
  }

  loadProgress();

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'valley_ranger_world');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-vrw-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'valley_ranger_world',
      title: {
        en: 'Valley Ranger Open-World',
        my: 'မြစ်ဝှမ်းကျေးရွာ စူးစမ်းလေ့လာရေး (Open-World)'
      },
      goal: {
        en: 'Explore the 40x40 river valley map and repair all 4 community stations: Flood Sensor, Clinic Solar Roof, River Water Pump, and Reforestation Slope.',
        my: '၄၀x၄၀ မြစ်ဝှမ်းမြေပုံထဲ စူးစမ်း၍ ရေကြီးသတိပေးစက်၊ ဆေးခန်းဆိုလာ၊ ရေသန့်စက်နှင့် သစ်တောထိန်းသိမ်းရေး စခန်း ၄ ခုလုံးကို ပြုပြင်ပါ။'
      },
      scienceConcept: {
        en: 'Watershed resilience integrates early flood telemetry, solar generation, multi-stage water filtration, and deep-root slope stabilization.',
        my: 'မြစ်ဝှမ်းဒေသ ကြံ့ခိုင်ရေးတွင် ရေကြီးသတိပေးစနစ်၊ ဆိုလာစွမ်းအင်၊ အဆင့်ဆင့်ရေစစ်စနစ်နှင့် အမြစ်နက်သစ်တောတို့ ပေါင်းစပ်ပါဝင်သည်။'
      },
      hintTier1: {
        en: 'Follow the brown dirt paths from the village square to the 4 pulsing beacons on the minimap (cross the wooden bridge west for the Water Pump).',
        my: 'ရွာလယ်မှ မြေနီလမ်းများအတိုင်း Minimap ပေါ်ရှိ တလက်လက်လင်းနေသော စခန်း ၄ ခုဆီသို့ သွားပါ (အနောက်ဘက်တံတားကို ဖြတ်၍ ရေစက်ဆီသွားပါ)။'
      },
      hintTier2: {
        en: 'Calibrate the flood alarm safely below the 3.0m bank overflow, tilt panels toward midday sun, layer filter media coarse-to-fine, and plant all 5 trees.',
        my: 'ရေလျှံမှတ် 3.0m အောက်တွင် သတိပေးအမှတ်ချိန်ညှိပါ၊ ဆိုလာထောင့်ကို အမြင့်ဆုံးပါဝါရအောင် ချိန်ပါ၊ ရေစစ်အလွှာကို မှန်ကန်စွာစီပြီး သစ်ပင် ၅ ပင်လုံးစိုက်ပါ။'
      },
      realWorld: {
        en: 'Rural townships combine community gauges, clinic solar roofs, sand filters, and tree roots to protect families from monsoon floods and dry-season shortages.',
        my: 'ကျေးလက်မြို့နယ်များတွင် ရေမှတ်တိုင်းကိရိယာ၊ ဆေးခန်းဆိုလာ၊ သဲဇကာနှင့် သစ်ပင်စိုက်ပျိုးခြင်းတို့ဖြင့် မုတ်သုံရေကြီးမှုနှင့် ရေရှားပါးမှုဒဏ်မှ ကာကွယ်ကြသည်။'
      },
      mistakes: {
        flood_calibration_error: {
          en: 'Setting the alarm too low triggers false evacuations, while setting it too close to 3.0m leaves too little warning time.',
          my: 'သတိပေးအမှတ် နိမ့်လွန်းပါက မှားယွင်းသတိပေးနိုင်ပြီး 3.0m နှင့် နီးကပ်လွန်းပါက ရှောင်တိမ်းချိန် မလုံလောက်ပါ။'
        },
        solar_angle_error: {
          en: 'Adjust the tilt angle slider while watching the live Watt output rise toward its peak.',
          my: 'ထွက်ရှိပါဝါ (W) အမြင့်ဆုံးရောက်သည်အထိ ဆိုလာထောင့် Slider ကို ရွှေ့ကြည့်ပါ။'
        },
        pump_sequence_error: {
          en: 'Check Daw Aye’s guidance carefully: match each chamber step from intake (1) to middle (2) to final polishing (3).',
          my: 'ဒေါ်အေး၏ ညွှန်ကြားချက်အတိုင်း အဆင့် ၁ (အဝင်) မှ အဆင့် ၃ (အထွက်) အထိ အစီအစဉ်ကို ပြန်စစ်ဆေးပါ။'
        }
      }
    });
  }

  const t = () => COPY[lang] || COPY.en;
  const playSound = (type) => { try { sdk.playSound?.(type); } catch (_) {} };
  const speak = (text, btn) => { try { sdk.speakText?.(text, btn); } catch (_) {} };

  // Pre-render static 80x80 minimap terrain once
  const miniBg = document.createElement('canvas');
  miniBg.width = MAP_W * 2;
  miniBg.height = MAP_H * 2;
  (() => {
    const mctx = miniBg.getContext('2d');
    const colors = ['#14532d', '#78350f', '#0284c7', '#ca8a04', '#334155', '#b45309'];
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        mctx.fillStyle = colors[grid[y][x]] || '#14532d';
        mctx.fillRect(x * 2, y * 2, 2, 2);
      }
    }
  })();

  let dom = {};

  function buildShell() {
    root.innerHTML = `
      <div class="bp-vrw-header">
        <h2 class="bp-vrw-title" data-title></h2>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="bp-vrw-btn" data-action="reset"></button>
          <button type="button" class="bp-vrw-btn" data-action="exit"></button>
        </div>
      </div>

      <div class="bp-vrw-stage">
        <canvas class="bp-vrw-canvas"></canvas>
        <div class="bp-vrw-hud">
          <div class="bp-vrw-pill" data-station-pill></div>
          <canvas class="bp-vrw-minimap" width="80" height="80"></canvas>
        </div>
        <div class="bp-vrw-prompt" data-near-prompt></div>

        <div class="bp-vrw-touch">
          <div class="bp-vrw-dpad">
            <div></div><button type="button" class="bp-vrw-pad-btn" data-dir="up">▲</button><div></div>
            <button type="button" class="bp-vrw-pad-btn" data-dir="left">◀</button><div></div><button type="button" class="bp-vrw-pad-btn" data-dir="right">▶</button>
            <div></div><button type="button" class="bp-vrw-pad-btn" data-dir="down">▼</button><div></div>
          </div>
          <button type="button" class="bp-vrw-act-btn" data-action="interact"></button>
        </div>

        <div class="bp-vrw-modal" data-modal>
          <div class="bp-vrw-card" data-modal-card></div>
        </div>
      </div>

      <div class="bp-vrw-hint" data-hint></div>
    `;

    dom = {
      canvas: root.querySelector('.bp-vrw-canvas'),
      minimap: root.querySelector('.bp-vrw-minimap'),
      stationPill: root.querySelector('[data-station-pill]'),
      nearPrompt: root.querySelector('[data-near-prompt]'),
      actBtn: root.querySelector('[data-action="interact"]'),
      modal: root.querySelector('[data-modal]'),
      modalCard: root.querySelector('[data-modal-card]')
    };

    root.querySelector('[data-action="exit"]').addEventListener('click', () => {
      saveProgress();
      playSound('tap');
      sdk.exitToHub?.();
    });
    root.querySelector('[data-action="reset"]').addEventListener('click', () => {
      playSound('tap');
      resetProgress();
    });

    root.querySelectorAll('[data-dir]').forEach((btn) => {
      const dir = btn.getAttribute('data-dir');
      const setDir = (v) => { state.dpad[dir] = v; btn.classList.toggle('active', v); };
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); btn.setPointerCapture?.(e.pointerId); setDir(true); });
      btn.addEventListener('pointerup', () => setDir(false));
      btn.addEventListener('pointercancel', () => setDir(false));
    });

    dom.actBtn.addEventListener('click', () => triggerInteract());
  }

  function triggerInteract() {
    if (state.activeModal || !state.nearTarget) return;
    playSound('tap');
    state.questState.feedback = null;
    state.activeModal = state.nearTarget.id;
    renderTopAndModal();
  }

  function completeQuest(id) {
    state.completed[id] = true;
    saveProgress();
    playSound('success');
    const doneCount = Object.values(state.completed).filter(Boolean).length;
    state.lastError = null;
    sdk.ai?.reportState({ stage: doneCount + 1, lastError: null, mistakeCount: state.mistakeCount });
    if (doneCount === 4) {
      state.activeModal = 'victory';
      playSound('celebrate');
    } else {
      state.activeModal = null;
    }
    renderTopAndModal();
  }

  function renderTopAndModal() {
    if (unmounted) return;
    const copy = t();
    const doneCount = Object.values(state.completed).filter(Boolean).length;
    root.querySelector('[data-title]').textContent = `🧭 ${copy.title}`;
    root.querySelector('[data-action="reset"]').textContent = `↻ ${copy.reset}`;
    root.querySelector('[data-action="exit"]').textContent = `← ${copy.exit}`;
    root.querySelector('[data-hint]').textContent = copy.controlsHint;
    dom.stationPill.textContent = `🛠️ ${copy.stationsLabel}: ${doneCount} / 4`;

    updateNearUi();

    if (!state.activeModal) {
      dom.modal.classList.remove('open');
      dom.modalCard.innerHTML = '';
      return;
    }

    dom.modal.classList.add('open');
    const card = dom.modalCard;

    if (state.activeModal === 'victory') {
      card.innerHTML = `
        <div style="text-align:center;">
          <h3 style="margin:0 0 8px; color:#4ade80; font-size:1.25rem;">🎉 ${copy.victoryTitle}</h3>
          <p style="margin:0 0 14px; color:#e2e8f0; font-size:0.9rem; line-height:1.5;">${copy.victoryDesc}</p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center;">
            <button type="button" class="bp-vrw-btn success" data-v-claim>${copy.claimBtn}</button>
            <button type="button" class="bp-vrw-btn" data-v-again>↻ ${copy.playAgainBtn}</button>
          </div>
        </div>
      `;
      card.querySelector('[data-v-claim]').addEventListener('click', () => {
        playSound('celebrate');
        sdk.completeMission?.({
          stars: 35,
          stemBadge: 'Valley Field Explorer',
          heartBadge: 'Community Guardian'
        });
      });
      card.querySelector('[data-v-again]').addEventListener('click', () => {
        playSound('tap');
        resetProgress();
      });
      return;
    }

    if (state.activeModal === 'elder') {
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
          <strong style="color:#facc15;">🧑‍🌾 ${copy.elderName}</strong>
          <button type="button" class="bp-vrw-btn" data-q-speak>🔊 ${copy.speak}</button>
        </div>
        <p style="margin:0 0 14px; color:#e2e8f0; font-size:0.92rem; line-height:1.5;">${copy.elderMsg}</p>
        <div style="text-align:right;">
          <button type="button" class="bp-vrw-btn primary" data-q-close>${copy.closeModal}</button>
        </div>
      `;
      card.querySelector('[data-q-speak]').addEventListener('click', (e) => { playSound('tap'); speak(copy.elderMsg, e.currentTarget); });
      card.querySelector('[data-q-close]').addEventListener('click', () => { state.activeModal = null; renderTopAndModal(); });
      return;
    }

    const qid = state.activeModal;
    const q = copy.quests[qid];
    const fb = state.questState.feedback;
    const headerHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
        <h3 style="margin:0; font-size:1.05rem; color:#38bdf8;">${q.name}</h3>
        <div style="display:flex; gap:6px;">
          <button type="button" class="bp-vrw-btn" data-q-speak>🔊</button>
          <button type="button" class="bp-vrw-btn" data-q-close>✕</button>
        </div>
      </div>
      <p style="margin:0 0 12px; font-size:0.86rem; color:#cbd5e1; line-height:1.45;">${q.npc}</p>
    `;

    if (qid === 'flood') {
      const val = state.questState.floodVal;
      card.innerHTML = `
        ${headerHtml}
        <div style="background:#162033; padding:12px; border-radius:12px; border:1px solid #334155;">
          <div style="display:flex; justify-content:space-between; font-size:0.88rem; margin-bottom:6px;">
            <span>${q.label}</span>
            <strong data-fval style="color:#38bdf8;">${val.toFixed(1)} ${q.unit}</strong>
          </div>
          <input type="range" min="0.5" max="4.0" step="0.1" value="${val}" data-fslider style="width:100%; accent-color:#38bdf8;" />
          <div style="display:flex; justify-content:space-between; font-size:0.74rem; color:#94a3b8; margin-top:4px;">
            <span>0.5m</span><span style="color:#f87171;">Bank Overflow: 3.0m</span><span>4.0m</span>
          </div>
        </div>
        ${fb ? `<div class="bp-vrw-fb ${fb.ok ? 'ok' : 'warn'}">${fb.text}</div>` : ''}
        <div style="margin-top:12px; display:flex; justify-content:flex-end;">
          <button type="button" class="bp-vrw-btn primary" data-q-submit>${q.confirm}</button>
        </div>
      `;
      const sl = card.querySelector('[data-fslider]');
      const fval = card.querySelector('[data-fval]');
      sl.addEventListener('input', () => {
        state.questState.floodVal = Number(sl.value);
        fval.textContent = `${state.questState.floodVal.toFixed(1)} ${q.unit}`;
      });
      card.querySelector('[data-q-submit]').addEventListener('click', () => {
        const v = state.questState.floodVal;
        if (v >= 2.4 && v <= 2.75) {
          completeQuest('flood');
        } else {
          playSound('warning');
          state.mistakeCount += 1;
          state.lastError = 'flood_calibration_error';
          sdk.ai?.reportState({ stage: Object.values(state.completed).filter(Boolean).length + 1, lastError: state.lastError, mistakeCount: state.mistakeCount });
          state.questState.feedback = { ok: false, text: q.fail };
          renderTopAndModal();
        }
      });
    } else if (qid === 'solar') {
      const ang = state.questState.solarAngle;
      const watts = Math.round(Math.max(80, 500 - Math.abs(ang - 20) * 16));
      card.innerHTML = `
        ${headerHtml}
        <div style="background:#162033; padding:12px; border-radius:12px; border:1px solid #334155;">
          <div style="display:flex; justify-content:space-between; font-size:0.88rem; margin-bottom:6px;">
            <span>${q.label}: <strong data-sang>${ang}°</strong></span>
            <span>${q.wattLabel}: <strong data-swatt style="color:${watts >= 460 ? '#4ade80' : '#facc15'};">${watts} W</strong></span>
          </div>
          <input type="range" min="0" max="60" step="1" value="${ang}" data-sslider style="width:100%; accent-color:#facc15;" />
        </div>
        ${fb ? `<div class="bp-vrw-fb ${fb.ok ? 'ok' : 'warn'}">${fb.text}</div>` : ''}
        <div style="margin-top:12px; display:flex; justify-content:flex-end;">
          <button type="button" class="bp-vrw-btn primary" data-q-submit>${q.confirm}</button>
        </div>
      `;
      const sl = card.querySelector('[data-sslider]');
      const sang = card.querySelector('[data-sang]');
      const swatt = card.querySelector('[data-swatt]');
      sl.addEventListener('input', () => {
        state.questState.solarAngle = Number(sl.value);
        const w = Math.round(Math.max(80, 500 - Math.abs(state.questState.solarAngle - 20) * 16));
        sang.textContent = `${state.questState.solarAngle}°`;
        swatt.textContent = `${w} W`;
        swatt.style.color = w >= 460 ? '#4ade80' : '#facc15';
      });
      card.querySelector('[data-q-submit]').addEventListener('click', () => {
        const w = Math.round(Math.max(80, 500 - Math.abs(state.questState.solarAngle - 20) * 16));
        if (w >= 460) completeQuest('solar');
        else {
          playSound('warning');
          state.mistakeCount += 1;
          state.lastError = 'solar_angle_error';
          sdk.ai?.reportState({ stage: Object.values(state.completed).filter(Boolean).length + 1, lastError: state.lastError, mistakeCount: state.mistakeCount });
          state.questState.feedback = { ok: false, text: q.fail };
          renderTopAndModal();
        }
      });
    } else if (qid === 'pump') {
      const seq = state.questState.pumpSeq;
      card.innerHTML = `
        ${headerHtml}
        <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
          ${[0, 1, 2].map((idx) => `
            <div style="background:#162033; border:1px solid #334155; border-radius:10px; padding:8px 12px; display:flex; justify-content:space-between;">
              <span style="color:#94a3b8; font-size:0.84rem;">${q.slots[idx]}</span>
              <strong style="color:#2dd4bf;">${seq[idx] ? q.mats[seq[idx]] : '—'}</strong>
            </div>
          `).join('')}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          ${['gravel', 'sand', 'charcoal'].map((m) => `
            <button type="button" class="bp-vrw-btn" data-pmat="${m}" ${seq.includes(m) ? 'disabled style="opacity:0.5;"' : ''}>${q.mats[m]}</button>
          `).join('')}
        </div>
        ${fb ? `<div class="bp-vrw-fb ${fb.ok ? 'ok' : 'warn'}">${fb.text}</div>` : ''}
        <div style="margin-top:12px; display:flex; justify-content:space-between;">
          <button type="button" class="bp-vrw-btn" data-pclear>${q.clear}</button>
          <button type="button" class="bp-vrw-btn primary" data-q-submit ${seq.length < 3 ? 'disabled' : ''}>${q.confirm}</button>
        </div>
      `;
      card.querySelectorAll('[data-pmat]').forEach((b) => {
        b.addEventListener('click', () => {
          if (state.questState.pumpSeq.length < 3) {
            state.questState.pumpSeq.push(b.getAttribute('data-pmat'));
            state.questState.feedback = null;
            playSound('tap');
            renderTopAndModal();
          }
        });
      });
      card.querySelector('[data-pclear]').addEventListener('click', () => {
        state.questState.pumpSeq = [];
        state.questState.feedback = null;
        playSound('tap');
        renderTopAndModal();
      });
      card.querySelector('[data-q-submit]').addEventListener('click', () => {
        const [a, b, c] = state.questState.pumpSeq;
        if (a === 'gravel' && b === 'sand' && c === 'charcoal') completeQuest('pump');
        else {
          playSound('warning');
          state.mistakeCount += 1;
          state.lastError = 'pump_sequence_error';
          sdk.ai?.reportState({ stage: Object.values(state.completed).filter(Boolean).length + 1, lastError: state.lastError, mistakeCount: state.mistakeCount });
          state.questState.feedback = { ok: false, text: q.fail };
          renderTopAndModal();
        }
      });
    } else if (qid === 'trees') {
      const trees = state.questState.trees;
      const planted = trees.filter(Boolean).length;
      card.innerHTML = `
        ${headerHtml}
        <div style="font-size:0.84rem; color:#94a3b8; margin-bottom:8px;">${q.plantedLabel}: <strong style="color:#4ade80;">${planted} / 5</strong></div>
        <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:8px; margin-bottom:12px;">
          ${trees.map((ok, idx) => `
            <button type="button" class="bp-vrw-btn" style="justify-content:center; padding:14px 4px; font-size:1.3rem; ${ok ? 'background:rgba(34,197,94,0.2); border-color:#4ade80;' : ''}" data-tree="${idx}">
              ${ok ? '🌳' : '🕳️'}
            </button>
          `).join('')}
        </div>
        <div style="display:flex; justify-content:flex-end;">
          <button type="button" class="bp-vrw-btn primary" data-q-submit ${planted < 5 ? 'disabled' : ''}>${q.confirm}</button>
        </div>
      `;
      card.querySelectorAll('[data-tree]').forEach((b) => {
        b.addEventListener('click', () => {
          state.questState.trees[Number(b.getAttribute('data-tree'))] = true;
          playSound('tap');
          renderTopAndModal();
        });
      });
      card.querySelector('[data-q-submit]').addEventListener('click', () => completeQuest('trees'));
    }

    card.querySelector('[data-q-speak]')?.addEventListener('click', (e) => {
      playSound('tap');
      speak(q.npc, e.currentTarget);
    });
    card.querySelector('[data-q-close]')?.addEventListener('click', () => {
      state.activeModal = null;
      renderTopAndModal();
    });
  }

  function updateNearUi() {
    const copy = t();
    if (!dom.nearPrompt || !dom.actBtn) return;
    if (!state.nearTarget || state.activeModal) {
      dom.nearPrompt.style.display = 'none';
      dom.actBtn.classList.remove('ready');
      dom.actBtn.textContent = copy.inspectBtn;
      return;
    }
    const tgt = state.nearTarget;
    if (tgt.id === 'elder') {
      dom.nearPrompt.textContent = `🧑‍🌾 ${copy.elderName} (E / Space)`;
      dom.actBtn.textContent = `💬 ${copy.talkBtn}`;
    } else {
      const done = state.completed[tgt.id];
      const badge = done ? copy.repairedBadge : copy.needRepairBadge;
      dom.nearPrompt.textContent = `${tgt.emoji} ${copy.quests[tgt.id].name} · ${badge}`;
      dom.actBtn.textContent = `🔧 ${copy.inspectBtn}`;
    }
    dom.nearPrompt.style.display = 'block';
    dom.actBtn.classList.add('ready');
  }

  function isSolidAt(x, y) {
    const r = 11; // Player AABB half-size
    const corners = [[x-r, y-r], [x+r, y-r], [x-r, y+r], [x+r, y+r]];
    for (const [cx, cy] of corners) {
      const tx = Math.floor(cx / TILE);
      const ty = Math.floor(cy / TILE);
      if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return true;
      const tile = grid[ty][tx];
      if (tile === 2 || tile === 4 || tile === 5) return true;
    }
    return false;
  }

  function updateSim(dt) {
    if (!state.activeModal) {
      const k = state.keys;
      const dx =
        (k.has('d') || k.has('arrowright') || state.dpad.right ? 1 : 0) -
        (k.has('a') || k.has('arrowleft') || state.dpad.left ? 1 : 0);
      const dy =
        (k.has('s') || k.has('arrowdown') || state.dpad.down ? 1 : 0) -
        (k.has('w') || k.has('arrowup') || state.dpad.up ? 1 : 0);

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        const spd = 165;
        const nx = state.px + (dx / len) * spd * dt;
        const ny = state.py + (dy / len) * spd * dt;
        if (!isSolidAt(nx, state.py)) state.px = nx;
        if (!isSolidAt(state.px, ny)) state.py = ny;
        if (Math.abs(dx) > Math.abs(dy)) state.facing = dx > 0 ? 'right' : 'left';
        else state.facing = dy > 0 ? 'down' : 'up';
      }

      state.saveTimer += dt;
      if (state.saveTimer >= 1.2) {
        state.saveTimer = 0;
        saveProgress();
      }
    }

    // Check nearest station or elder NPC
    let best = null;
    let bestD = 54;
    for (const s of STATIONS) {
      const d = Math.hypot(state.px - (s.tx + 0.5) * TILE, state.py - (s.ty + 0.5) * TILE);
      if (d < bestD) { bestD = d; best = s; }
    }
    const ed = Math.hypot(state.px - (ELDER_NPC.tx + 0.5) * TILE, state.py - (ELDER_NPC.ty + 0.5) * TILE);
    if (ed < bestD) best = ELDER_NPC;

    if (best !== state.nearTarget) {
      state.nearTarget = best;
      updateNearUi();
    }
  }

  function renderCanvas(nowSec) {
    const canvas = dom.canvas;
    if (!canvas) return;
    if (canvas.clientWidth > 0 && (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight)) {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }
    const ctx = canvas.getContext('2d');
    const vw = canvas.width, vh = canvas.height;
    const worldW = MAP_W * TILE, worldH = MAP_H * TILE;
    const camX = Math.max(0, Math.min(worldW - vw, state.px - vw / 2));
    const camY = Math.max(0, Math.min(worldH - vh, state.py - vh / 2));

    ctx.clearRect(0, 0, vw, vh);

    // Viewport tile culling
    const c0 = Math.max(0, Math.floor(camX / TILE));
    const c1 = Math.min(MAP_W - 1, Math.floor((camX + vw) / TILE));
    const r0 = Math.max(0, Math.floor(camY / TILE));
    const r1 = Math.min(MAP_H - 1, Math.floor((camY + vh) / TILE));

    for (let y = r0; y <= r1; y++) {
      for (let x = c0; x <= c1; x++) {
        const tId = grid[y][x];
        const sx = Math.round(x * TILE - camX);
        const sy = Math.round(y * TILE - camY);
        if (tId === 0) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#14532d' : '#166534';
          ctx.fillRect(sx, sy, TILE, TILE);
        } else if (tId === 1) {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(sx, sy, TILE, TILE);
          ctx.fillStyle = '#92400e';
          ctx.fillRect(sx + 6, sy + 8, 6, 4);
        } else if (tId === 2) {
          ctx.fillStyle = '#0369a1';
          ctx.fillRect(sx, sy, TILE, TILE);
          const wave = Math.sin(nowSec * 3 + y) * 3;
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(sx + 6 + wave, sy + 14, 14, 3);
        } else if (tId === 3) {
          ctx.fillStyle = '#0369a1';
          ctx.fillRect(sx, sy, TILE, TILE);
          ctx.fillStyle = '#b45309';
          ctx.fillRect(sx, sy + 2, TILE, TILE - 4);
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(sx, sy + 2, TILE, 3);
          ctx.fillRect(sx, sy + TILE - 5, TILE, 3);
        } else if (tId === 4) {
          ctx.fillStyle = '#14532d';
          ctx.fillRect(sx, sy, TILE, TILE);
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.arc(sx + TILE / 2, sy + TILE / 2, TILE * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else if (tId === 5) {
          ctx.fillStyle = '#14532d';
          ctx.fillRect(sx, sy, TILE, TILE);
          ctx.fillStyle = '#7c2d12';
          ctx.fillRect(sx + 4, sy + 10, TILE - 8, TILE - 12);
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(sx + 2, sy + 12);
          ctx.lineTo(sx + TILE / 2, sy + 2);
          ctx.lineTo(sx + TILE - 2, sy + 12);
          ctx.closePath();
          ctx.fill();
        }
      }
    }

    // Draw 4 Stations + pulsing beacons
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const s of STATIONS) {
      const sx = (s.tx + 0.5) * TILE - camX;
      const sy = (s.ty + 0.5) * TILE - camY;
      const done = state.completed[s.id];
      const pulse = done ? 18 : 18 + Math.sin(nowSec * 5) * 4;
      ctx.fillStyle = done ? 'rgba(34,197,94,0.28)' : `${s.color}33`;
      ctx.beginPath();
      ctx.arc(sx, sy, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = done ? '#4ade80' : s.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '20px system-ui, sans-serif';
      ctx.fillText(s.emoji, sx, sy + 1);
    }

    // Draw Village Elder NPC
    const ex = (ELDER_NPC.tx + 0.5) * TILE - camX;
    const ey = (ELDER_NPC.ty + 0.5) * TILE - camY;
    ctx.font = '20px system-ui, sans-serif';
    ctx.fillText(ELDER_NPC.emoji, ex, ey);

    // Draw Player Ranger
    const px = state.px - camX;
    const py = state.py - camY;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(px, py, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(px, py - 4, 5, 0, Math.PI * 2);
    ctx.fill();

    // Draw Minimap
    const mctx = dom.minimap?.getContext('2d');
    if (mctx) {
      mctx.drawImage(miniBg, 0, 0);
      for (const s of STATIONS) {
        const done = state.completed[s.id];
        if (!done && Math.floor(nowSec * 3) % 2 === 0) {
          mctx.fillStyle = '#ffffff';
        } else {
          mctx.fillStyle = done ? '#4ade80' : '#facc15';
        }
        mctx.beginPath();
        mctx.arc(s.tx * 2 + 1, s.ty * 2 + 1, 3, 0, Math.PI * 2);
        mctx.fill();
      }
      mctx.fillStyle = '#38bdf8';
      mctx.beginPath();
      mctx.arc((state.px / TILE) * 2, (state.py / TILE) * 2, 2.8, 0, Math.PI * 2);
      mctx.fill();
    }
  }

  const onKeyDown = (e) => {
    if (unmounted) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
    if ((e.key === 'e' || e.key === 'E' || e.key === ' ') && !state.activeModal) {
      triggerInteract();
      return;
    }
    state.keys.add(e.key.toLowerCase());
  };
  const onKeyUp = (e) => state.keys.delete(e.key.toLowerCase());
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  buildShell();
  renderTopAndModal();

  const tick = (now) => {
    if (unmounted) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    updateSim(dt);
    renderCanvas(now / 1000);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      renderTopAndModal();
    },
    unmount() {
      unmounted = true;
      saveProgress();
      sdk.ai?.clearContext();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
