// BrightPath Custom Mission: Rural Clinic & Microgrid Simulator v2.0.0
// Interactive Engineering Blueprint Sandbox (PhET / Mini-Motorways inspired)
// Self-contained ES module (Blob-URL safe: zero imports or external CDNs, < 65 KB).
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const COPY = {
  en: {
    title: 'Clinic Microgrid Blueprint v2.0',
    exit: 'Exit',
    speak: 'Listen',
    dayLabel: 'Day',
    creditsLabel: 'Credits',
    pause: '⏸ Pause',
    resume: '▶ Run',
    retry: '↻ Reset',
    weather: {
      sunny: '☀️ Clear Sun',
      monsoon: '🌧️ Monsoon Storm',
      heatwave: '🔥 Heatwave Surge'
    },
    hintBar: 'Tap blueprint slots to build/inspect · Tap Source → Load to route cables/pipes · Keep Health ≥ 60% for 10 days',
    routeHint: 'Routing from {src}: tap a highlighted destination node to toggle connection!',
    nodes: {
      solar: { name: 'Solar Array Yard', desc: 'Photovoltaic panels tracking sun arc; clouds cast live shadows.' },
      battery: { name: 'LiFePO4 Battery Bank', desc: '24V energy storage & inverter hub. Shed non-critical loads at night.' },
      cistern: { name: 'Rainwater Cistern', desc: 'Underground clean water reserve fed by roof gutters & purifier.' },
      purifier: { name: 'Bio-Sand + UV Purifier', desc: 'Filters sediment & pathogens. Backwash when clog rises.' },
      fridge: { name: 'Vaccine Cold-Chain', desc: 'Critical 24/7 load (0.35 kW). Outages drop Health rapidly.' },
      light: { name: 'Surgery & Ward Lights', desc: 'Clinic care load (0.30 kW). Boosts patient recovery.' },
      pump: { name: 'Electric Water Pump', desc: 'High-draw load (0.45 kW). Shed at night or during storms!' }
    },
    metrics: { v: 'Voltage', a: 'Current', flow: 'Flow', soc: 'SoC', clog: 'Sediment', cap: 'Capacity' },
    actions: {
      buildSolar: '+ Build Solar (+1.2 kW · 1 Cr)',
      buildBatt: '+ Add LiFePO4 (+5 kWh · 1 Cr)',
      expandTank: '+ Expand Cistern (+300 L · 1 Cr)',
      backwash: '🧼 Backwash Filter (0% Clog)',
      togglePower: 'Power Cable',
      togglePipe: 'Water Pipe',
      routeMode: '🔌 Route From This Node'
    },
    graphLegend: 'Telemetry (10d): Gen kW (Gold) · Load kW (Pink) · Water % (Teal) · Health % (Green)',
    failTitle: 'System Critical — Health < 25%',
    failReasons: {
      battery: 'Battery depleted overnight! Disconnect the Water Pump (0.45 kW) at night or add a LiFePO4 bank / Solar panel.',
      cold: 'Vaccine Cold-Chain lost its power link! Keep Battery → Cold-Chain connected 24/7.',
      water: 'Clean Water Cistern ran empty! Connect Battery → Pump & Cistern → Purifier, and backwash sediment.'
    },
    below60Title: '10 Days Complete — Health < 60%',
    below60Desc: 'The clinic survived 10 days, but Health finished below 60%. Balance night load-shedding and solar upgrades earlier!',
    winTitle: '10-Day Blueprint Resilience Mastered!',
    winDesc: 'Your microgrid routed clean solar power and purified rainwater through Sunny, Monsoon, and Heatwave conditions!',
    statSolar: 'Solar Capacity',
    statOutages: 'Cold Outages',
    statHealth: 'Final Health',
    claimBtn: 'Claim 30 Dream Stars ⭐',
    retryBtn: 'Retry Sandbox'
  },
  my: {
    title: 'ကျေးလက်ဆေးခန်း Blueprint v2.0',
    exit: 'ထွက်မည်',
    speak: 'နားထောင်',
    dayLabel: 'နေ့',
    creditsLabel: 'ခရက်ဒစ်',
    pause: '⏸ ရပ်',
    resume: '▶ မောင်း',
    retry: '↻ ပြန်စ',
    weather: {
      sunny: '☀️ နေသာ',
      monsoon: '🌧️ မုတ်သုံမိုး',
      heatwave: '🔥 အပူလှိုင်း'
    },
    hintBar: 'မြေပုံပေါ်နှိပ်၍ တည်ဆောက်/စစ်ဆေးပါ · အရင်းအမြစ် → လျှပ်စစ်ဝန် နှိပ်၍ ကြိုးသွယ်ပါ · ၁၀ ရက် Health ≥ 60% ထိန်းပါ',
    routeHint: '{src} မှ ချိတ်ဆက်ရန် လင်းနေသော ပစ်မှတ်ကို နှိပ်ပါ!',
    nodes: {
      solar: { name: 'ဆိုလာစွမ်းအင်ကွင်း', desc: 'နေရောင်အတိုင်း စောင်းနိုင်ပြီး တိမ်အရိပ်ကျပါက ပါဝါလျော့နည်းသည်။' },
      battery: { name: 'LiFePO4 ဘက်ထရီဘဏ်', desc: '24V စွမ်းအင်သိုလှောင်စနစ်။ ညဘက် မလိုအပ်သောဝန်ကို ဖြုတ်ထားပါ။' },
      cistern: { name: 'မြေအောက်မိုးရေကန်', desc: 'ခေါင်မိုးမိုးရေနှင့် ရေစစ်စက်မှ ရေသန့်သိုလှောင်ရာ။' },
      purifier: { name: 'သဲဇကာ + UV ရေသန့်စက်', desc: 'ရွှံ့နောက်မှု ပိတ်ဆို့ပါက Backwash ဖြင့် ဆေးကြောပေးပါ။' },
      fridge: { name: 'ကာကွယ်ဆေး အအေးခန်း', desc: '၂၄ နာရီ အရေးကြီးဝန် (0.35 kW)။ မီးပြတ်လျှင် Health ကျဆင်းမည်။' },
      light: { name: 'ခွဲစိတ်ခန်းနှင့် မီးလင်းရေး', desc: 'လူနာစောင့်ရှောက်မှုဝန် (0.30 kW)။' },
      pump: { name: 'လျှပ်စစ် ရေစုပ်စက်', desc: 'ပါဝါအများဆုံး (0.45 kW)။ ညဘက်နှင့် မုန်တိုင်းချိန် ဖြုတ်ထားပါ!' }
    },
    metrics: { v: 'ဗို့အား', a: 'လျှပ်စီး', flow: 'ရေစီးနှုန်း', soc: 'အားပမာဏ', clog: 'အနည်ပိတ်', cap: 'ပမာဏ' },
    actions: {
      buildSolar: '+ ဆိုလာတပ် (+1.2 kW · 1 Cr)',
      buildBatt: '+ ဘက်ထရီတပ် (+5 kWh · 1 Cr)',
      expandTank: '+ ရေကန်ချဲ့ (+300 L · 1 Cr)',
      backwash: '🧼 ဇကာဆေးကြော (0% Clog)',
      togglePower: 'လျှပ်စစ်ကြိုး',
      togglePipe: 'ရေပိုက်လိုင်း',
      routeMode: '🔌 ဤနေရာမှ ကြိုးသွယ်မည်'
    },
    graphLegend: 'Telemetry (၁၀ ရက်): ထုတ်လုပ် kW (ရွှေ) · သုံးစွဲ kW (ပန်း) · ရေ % (စိမ်းပြာ) · ကျန်းမာရေး % (အစိမ်း)',
    failTitle: 'စနစ်အရေးပေါ် — ကျန်းမာရေး < 25%',
    failReasons: {
      battery: 'ညဘက် ဘက်ထရီကုန်သွားသည်! ရေစုပ်စက် (0.45 kW) ကြိုးကို ညဘက်ဖြုတ်ထားပါ သို့မဟုတ် ဘက်ထရီ/ဆိုလာ ထပ်တပ်ပါ။',
      cold: 'ကာကွယ်ဆေးအအေးခန်း မီးကြိုးပြတ်နေသည်! Battery → Cold-Chain ချိတ်ဆက်ထားပါ။',
      water: 'ရေသန့်ကန် ရေကုန်သွားသည်! ရေစုပ်စက်ဖွင့်ပြီး သဲဇကာကို Backwash လုပ်ပါ။'
    },
    below60Title: '၁၀ ရက်ပြည့်သော်လည်း Health < 60%',
    below60Desc: 'ဆေးခန်း ၁၀ ရက်ခံနိုင်ခဲ့သော်လည်း Health 60% အောက် ရောက်ခဲ့သည်။ ထပ်မံစမ်းသပ်ပါ!',
    winTitle: '၁၀ ရက်တာ Blueprint စနစ် အောင်မြင်!',
    winDesc: 'နေသာချိန်၊ မုတ်သုံမုန်တိုင်းနှင့် အပူလှိုင်းများကြားတွင် ဆိုလာ၊ ဘက်ထရီနှင့် ရေသန့်စနစ်ကို အောင်မြင်စွာ စီမံနိုင်ခဲ့ပါသည်။',
    statSolar: 'ဆိုလာအား',
    statOutages: 'အအေးခန်းပြတ်မှု',
    statHealth: 'နောက်ဆုံး Health',
    claimBtn: 'အိပ်မက်ကြယ် ၃၀ ပွင့် ရယူမည် ⭐',
    retryBtn: 'ပြန်လည်စမ်းသပ်မည်'
  }
};

const STYLES = `
  .bp-cgs-root {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Myanmar", sans-serif;
    background: #040914;
    color: #f8fafc;
    border: 1px solid #1e3a5f;
    border-radius: 18px;
    padding: 12px;
    max-width: 980px;
    margin: 0 auto;
    box-sizing: border-box;
    user-select: none;
    -webkit-user-select: none;
  }
  .bp-cgs-root * { box-sizing: border-box; }
  .bp-cgs-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 8px;
  }
  .bp-cgs-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: #38bdf8; letter-spacing: 0.01em; }
  .bp-cgs-pills {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
  }
  .bp-cgs-pill {
    background: #0f172a;
    border: 1px solid #334155;
    border-radius: 999px;
    padding: 4px 10px;
    font-weight: 600;
    color: #e2e8f0;
  }
  .bp-cgs-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 9px;
    padding: 5px 10px;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .bp-cgs-btn:hover { background: #334155; border-color: #64748b; }
  .bp-cgs-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .bp-cgs-btn.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
  .bp-cgs-btn.success { background: #16a34a; border-color: #4ade80; color: #fff; padding: 8px 16px; font-size: 0.9rem; }
  .bp-cgs-stage {
    position: relative;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid #1e3a5f;
    background: #020617;
  }
  .bp-cgs-canvas {
    display: block;
    width: 100%;
    height: 450px;
    cursor: pointer;
    touch-action: manipulation;
  }
  @media (max-width: 640px) { .bp-cgs-canvas { height: 410px; } }
  .bp-cgs-inspector {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 268px;
    max-width: calc(100% - 20px);
    background: rgba(10, 18, 34, 0.86);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(56, 189, 248, 0.55);
    border-radius: 14px;
    padding: 11px 12px;
    display: none;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
    z-index: 6;
  }
  .bp-cgs-inspector.open { display: block; }
  .bp-cgs-ins-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    margin-bottom: 5px;
  }
  .bp-cgs-ins-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    margin: 8px 0;
  }
  .bp-cgs-metric {
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid #334155;
    border-radius: 8px;
    padding: 5px 7px;
    font-size: 0.74rem;
  }
  .bp-cgs-metric strong { display: block; font-size: 0.88rem; color: #38bdf8; }
  .bp-cgs-route-banner {
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(2, 132, 199, 0.92);
    border: 1px solid #7dd3fc;
    border-radius: 999px;
    padding: 5px 12px;
    font-size: 0.78rem;
    font-weight: 700;
    color: #fff;
    display: none;
    z-index: 5;
  }
  .bp-cgs-route-banner.open { display: block; }
  .bp-cgs-overlay {
    position: absolute;
    inset: 0;
    background: rgba(2, 6, 23, 0.84);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 12;
  }
  .bp-cgs-overlay.open { display: flex; }
  .bp-cgs-modal {
    background: #0f172a;
    border: 1.5px solid #38bdf8;
    border-radius: 16px;
    padding: 18px 20px;
    max-width: 470px;
    text-align: center;
  }
  .bp-cgs-foot {
    margin-top: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.78rem;
    color: #94a3b8;
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 10px;
    padding: 7px 11px;
  }
`;

// Blueprint Node Coordinates (normalized to 860x450 logical canvas; map sits in y=0..325)
const NODE_DEFS = [
  { id: 'solar',    x: 135, y: 128, r: 58, kind: 'source', emoji: '☀️' },
  { id: 'battery',  x: 365, y: 128, r: 54, kind: 'hub',    emoji: '🔋' },
  { id: 'cistern',  x: 145, y: 262, r: 46, kind: 'water',  emoji: '🛢️' },
  { id: 'purifier', x: 365, y: 262, r: 44, kind: 'water',  emoji: '🧪' },
  { id: 'fridge',   x: 685, y: 92,  r: 40, kind: 'load',   emoji: '❄️', kw: 0.35 },
  { id: 'light',    x: 685, y: 184, r: 40, kind: 'load',   emoji: '💡', kw: 0.30 },
  { id: 'pump',     x: 685, y: 274, r: 40, kind: 'load',   emoji: '💧', kw: 0.45 }
];

const VALID_ROUTES = {
  solar: ['battery'],
  battery: ['fridge', 'light', 'pump'],
  cistern: ['purifier'],
  purifier: ['pump']
};

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;
  let lastTs = performance.now();
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume?.().catch(() => {});
    }
    return audioCtx;
  }

  function synthTone(kind) {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      if (kind === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.06);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.075);
      } else if (kind === 'pump') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.linearRampToValueAtTime(190, now + 0.12);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.15);
      } else if (kind === 'hum') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, now);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.19);
      } else if (kind === 'lowbat') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.setValueAtTime(240, now + 0.09);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.21);
      }
    } catch (_) {}
  }

  let state = createInitialState();

  function createInitialState() {
    return {
      simDays: 0,
      lastReportedDay: 1,
      mistakeCount: 0,
      lastError: null,
      paused: false,
      speed: 1,
      credits: 2,
      nextCreditDay: 2,
      solarPanels: 2,    // max 3 (1.2 kW each)
      batteryBanks: 2,   // max 3 (5 kWh each)
      batteryKwh: 6.8,
      cisternMaxL: 1000, // +300 L upgrades
      waterL: 580,
      clogPct: 8,
      healthPct: 82,
      coldOutages: 0,
      outageActive: false,
      warnTimer: 0,
      humTimer: 0,
      selectedId: null,
      routingFrom: null,
      conduits: {
        'solar->battery': true,
        'battery->fridge': true,
        'battery->light': true,
        'battery->pump': true,
        'cistern->purifier': true,
        'purifier->pump': true
      },
      clouds: [
        { x: 90, y: 78, w: 72, speed: 14 },
        { x: 320, y: 112, w: 64, speed: 10 }
      ],
      shadedPanels: 0,
      solarKwNow: 0,
      loadKwNow: 0,
      flowLhr: 0,
      overloaded: false,
      history: [{ day: 0, genPct: 0, loadPct: 55, watPct: 58, hltPct: 82 }],
      histTimer: 0,
      outcome: null,
      failReason: 'battery'
    };
  }

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'clinic_grid_sim');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-cgs-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'clinic_grid_sim',
      title: {
        en: 'Rural Clinic & Microgrid Simulator',
        my: 'ကျေးလက်ဆေးခန်း စွမ်းအင်နှင့် ရေသန့်စီမံခန့်ခွဲမှု'
      },
      goal: {
        en: 'Keep the rural clinic Community Health Index ≥ 60% across all 10 days by building units, routing cables/pipes, and load-shedding wisely.',
        my: '၁၀ ရက်တာကာလအတွင်း ဆိုလာ၊ ဘက်ထရီ၊ ရေသန့်စနစ်နှင့် ဝန်အားများကို ထိန်းညှိ၍ ကျန်းမာရေးညွှန်းကိန်း ≥ 60% ထိန်းသိမ်းပါ။'
      },
      scienceConcept: {
        en: 'Net battery energy equals solar irradiance minus active loads; load-shedding high-wattage pumps at night preserves critical cold-chain power.',
        my: 'ဘက်ထရီစွမ်းအင်သည် နေရောင်ခြည်ထုတ်လုပ်မှုနှင့် သုံးစွဲဝန်ခြားနားချက်ပေါ်မူတည်ပြီး ညဘက်တွင် ရေစုပ်စက်ကိုဖြုတ်ထားခြင်းဖြင့် အအေးခန်းမီး မပြတ်အောင် ထိန်းနိုင်သည်။'
      },
      hintTier1: {
        en: 'Tap any blueprint node to inspect live Voltage/Current/Flow or toggle its power cable; tap empty `+` slots in Solar or Battery bays to expand capacity.',
        my: 'မြေပုံပေါ်ရှိ အစိတ်အပိုင်းများကိုနှိပ်၍ ဗို့အား/လျှပ်စီး စစ်ဆေးနိုင်ပြီး `+` အကွက်လွတ်များကိုနှိပ်၍ ဆိုလာနှင့် ဘက်ထရီ တိုးချဲ့နိုင်သည်။'
      },
      hintTier2: {
        en: 'Vaccine Cold-Chain (0.35 kW) must stay powered 24/7. Disconnect the Water Pump (0.45 kW) at night or during Day 4 Monsoon rain, and backwash sediment when clog rises.',
        my: 'ကာကွယ်ဆေးအအေးခန်း (0.35 kW) ကို ၂၄ နာရီ ဖွင့်ထားပါ။ ညဘက်နှင့် မုတ်သုံမိုးရွာချိန်တွင် ရေစုပ်စက် (0.45 kW) ကို ဖြုတ်ထားပြီး သဲဇကာကို Backwash လုပ်ပေးပါ။'
      },
      realWorld: {
        en: 'Off-grid rural clinics rely on load prioritization—keeping vaccine refrigeration and lighting online while scheduling water pumping for sunny midday hours.',
        my: 'လျှပ်စစ်မီးမရသော ကျေးလက်ဆေးခန်းများတွင် ကာကွယ်ဆေးရေခဲသေတ္တာကို ဦးစားပေးပြီး နေသာချိန်တွင်သာ ရေတင်ခြင်းဖြင့် စနစ်တည်ငြိမ်စေသည်။'
      },
      mistakes: {
        battery_depleted: {
          en: 'Battery energy ran out overnight! Shed the 0.45 kW Water Pump after sunset or add a LiFePO4 battery / solar panel.',
          my: 'ညဘက် ဘက်ထရီအားကုန်သွားသည်။ နေဝင်ချိန် ရေစုပ်စက် (0.45 kW) ကို ပိတ်ထားပါ သို့မဟုတ် ဘက်ထရီ/ဆိုလာ ထပ်တပ်ပါ။'
        },
        cold_chain_off: {
          en: 'Vaccine Cold-Chain power link is disconnected — reconnect Battery → Vaccine Cold-Chain immediately.',
          my: 'ကာကွယ်ဆေးအအေးခန်း မီးကြိုးပြတ်နေသည် — Battery → Cold-Chain ကို ပြန်ချိတ်ဆက်ပါ။'
        },
        water_empty: {
          en: 'Clean Water Cistern ran dry! Reconnect Battery → Pump and Cistern → Purifier, and backwash clogged sediment.',
          my: 'ရေသန့်ကန် ရေကုန်သွားသည်! ရေစုပ်စက်နှင့် ရေပိုက်များပြန်ချိတ်ပြီး ဇကာကို Backwash လုပ်ပါ။'
        },
        health_below_60: {
          en: 'The clinic reached Day 10 below 60% Health. Try expanding solar/battery earlier and backwashing the filter before clogging slows flow.',
          my: '၁၀ ရက်ပြည့်သော်လည်း Health 60% အောက် ရောက်နေသည်။ ဆိုလာ/ဘက်ထရီ စောစောတိုးချဲ့၍ ဇကာကို မှန်မှန်ဆေးကြောပါ။'
        }
      }
    });
  }

  const t = () => COPY[lang] || COPY.en;
  const playSound = (type) => { try { sdk.playSound?.(type); } catch (_) {} };
  const speak = (text, btn) => { try { sdk.speakText?.(text, btn); } catch (_) {} };

  let dom = {};

  function getWeather(d) {
    if (d >= 4 && d < 5.5) return 'monsoon';
    if (d >= 7 && d < 8.5) return 'heatwave';
    return 'sunny';
  }

  function buildShell() {
    root.innerHTML = `
      <div class="bp-cgs-top">
        <h2 class="bp-cgs-title" data-title></h2>
        <div class="bp-cgs-pills">
          <span class="bp-cgs-pill" data-day-pill></span>
          <span class="bp-cgs-pill" data-weather-pill></span>
          <span class="bp-cgs-pill" style="color:#facc15;" data-credits-pill></span>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="bp-cgs-btn" data-act="pause"></button>
          <button type="button" class="bp-cgs-btn" data-act="speed"></button>
          <button type="button" class="bp-cgs-btn" data-act="retry"></button>
          <button type="button" class="bp-cgs-btn" data-act="exit"></button>
        </div>
      </div>

      <div class="bp-cgs-stage">
        <canvas class="bp-cgs-canvas"></canvas>
        <div class="bp-cgs-route-banner" data-route-banner></div>
        <div class="bp-cgs-inspector" data-inspector></div>
        <div class="bp-cgs-overlay" data-overlay>
          <div class="bp-cgs-modal" data-overlay-card></div>
        </div>
      </div>

      <div class="bp-cgs-foot">
        <span data-hint-bar></span>
        <button type="button" class="bp-cgs-btn" data-act="speak"></button>
      </div>
    `;

    dom = {
      canvas: root.querySelector('.bp-cgs-canvas'),
      dayPill: root.querySelector('[data-day-pill]'),
      weatherPill: root.querySelector('[data-weather-pill]'),
      creditsPill: root.querySelector('[data-credits-pill]'),
      pauseBtn: root.querySelector('[data-act="pause"]'),
      speedBtn: root.querySelector('[data-act="speed"]'),
      routeBanner: root.querySelector('[data-route-banner]'),
      inspector: root.querySelector('[data-inspector]'),
      overlay: root.querySelector('[data-overlay]'),
      overlayCard: root.querySelector('[data-overlay-card]')
    };

    root.querySelector('[data-act="exit"]').addEventListener('click', () => {
      playSound('tap');
      sdk.exitToHub?.();
    });
    root.querySelector('[data-act="speak"]').addEventListener('click', (e) => {
      playSound('tap');
      speak(t().hintBar, e.currentTarget);
    });
    dom.pauseBtn.addEventListener('click', () => {
      state.paused = !state.paused;
      playSound('tap');
      syncUi();
    });
    dom.speedBtn.addEventListener('click', () => {
      state.speed = state.speed === 1 ? 2 : 1;
      playSound('tap');
      syncUi();
    });
    root.querySelector('[data-act="retry"]').addEventListener('click', () => {
      playSound('tap');
      state = createInitialState();
      syncUi();
    });

    dom.canvas.addEventListener('pointerdown', handleCanvasTap);
  }

  function canvasLogicalPoint(e) {
    const rect = dom.canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / (rect.width || 1)) * 860;
    const y = ((e.clientY - rect.top) / (rect.height || 1)) * 450;
    return { x, y };
  }

  function handleCanvasTap(e) {
    if (state.outcome) return;
    ensureAudio();
    const pt = canvasLogicalPoint(e);

    // 1. Check direct slot clicks inside Solar Yard (3 mini slots) or Battery Rack (3 mini slots)
    const solarSlotHit = hitSolarEmptySlot(pt);
    if (solarSlotHit && state.credits >= 1 && state.solarPanels < 3) {
      state.credits -= 1;
      state.solarPanels += 1;
      synthTone('hum');
      playSound('success');
      state.selectedId = 'solar';
      syncUi();
      return;
    }
    const battSlotHit = hitBattEmptySlot(pt);
    if (battSlotHit && state.credits >= 1 && state.batteryBanks < 3) {
      state.credits -= 1;
      state.batteryBanks += 1;
      state.batteryKwh += 2.5;
      synthTone('hum');
      playSound('success');
      state.selectedId = 'battery';
      syncUi();
      return;
    }

    // 2. Hit-test blueprint nodes
    const hit = NODE_DEFS.find((n) => Math.hypot(pt.x - n.x, pt.y - n.y) <= n.r + 6);
    if (!hit) {
      state.selectedId = null;
      state.routingFrom = null;
      syncUi();
      return;
    }

    // 3. Interactive Conduit & Cable Routing: if a compatible source is active, toggle route!
    if (state.routingFrom && VALID_ROUTES[state.routingFrom]?.includes(hit.id)) {
      const key = `${state.routingFrom}->${hit.id}`;
      state.conduits[key] = !state.conduits[key];
      synthTone('click');
      playSound('tap');
      state.routingFrom = null;
      state.selectedId = hit.id;
      syncUi();
      return;
    }

    // Also allow tapping Source then tapping Destination directly when source is already selected
    if (state.selectedId && VALID_ROUTES[state.selectedId]?.includes(hit.id)) {
      const key = `${state.selectedId}->${hit.id}`;
      state.conduits[key] = !state.conduits[key];
      synthTone('click');
      playSound('tap');
      state.selectedId = hit.id;
      syncUi();
      return;
    }

    state.selectedId = hit.id;
    state.routingFrom = null;
    playSound('tap');
    syncUi();
  }

  function hitSolarEmptySlot(pt) {
    if (state.solarPanels >= 3) return false;
    const sx = 95 + state.solarPanels * 38;
    const sy = 128;
    return Math.abs(pt.x - sx) <= 17 && Math.abs(pt.y - sy) <= 22;
  }
  function hitBattEmptySlot(pt) {
    if (state.batteryBanks >= 3) return false;
    const bx = 327 + state.batteryBanks * 36;
    const by = 128;
    return Math.abs(pt.x - bx) <= 16 && Math.abs(pt.y - by) <= 22;
  }

  function syncUi() {
    if (unmounted) return;
    const copy = t();
    root.querySelector('[data-title]').textContent = `📊 ${copy.title}`;
    root.querySelector('[data-act="retry"]').textContent = copy.retry;
    root.querySelector('[data-act="exit"]').textContent = `← ${copy.exit}`;
    root.querySelector('[data-act="speak"]').textContent = `🔊 ${copy.speak}`;
    root.querySelector('[data-hint-bar]').textContent = copy.hintBar;

    dom.pauseBtn.textContent = state.paused ? copy.resume : copy.pause;
    dom.pauseBtn.classList.toggle('active', state.paused);
    dom.speedBtn.textContent = state.speed === 2 ? '2x ⚡' : '1x';
    dom.speedBtn.classList.toggle('active', state.speed === 2);

    if (state.routingFrom) {
      dom.routeBanner.textContent = copy.routeHint.replace('{src}', copy.nodes[state.routingFrom].name);
      dom.routeBanner.classList.add('open');
    } else {
      dom.routeBanner.classList.remove('open');
    }

    updateTopPills();
    renderInspector();
    renderOverlay();
  }

  function updateTopPills() {
    const copy = t();
    const curDay = Math.min(10, Math.floor(state.simDays) + 1);
    dom.dayPill.textContent = `📅 ${copy.dayLabel} ${curDay}/10 (${state.simDays.toFixed(1)}d)`;
    dom.weatherPill.textContent = copy.weather[getWeather(state.simDays)];
    dom.creditsPill.textContent = `🔧 ${copy.creditsLabel}: ${state.credits}`;
  }

  function renderInspector() {
    const copy = t();
    if (!state.selectedId || state.outcome) {
      dom.inspector.classList.remove('open');
      return;
    }
    const id = state.selectedId;
    const info = copy.nodes[id];
    const maxKwh = state.batteryBanks * 5;
    const batSoc = Math.round((state.batteryKwh / maxKwh) * 100);
    const busV = state.batteryKwh > 0.1 ? (23.4 + (batSoc / 100) * 2.8) : 0;

    let m1Label = copy.metrics.v, m1Val = `${busV.toFixed(1)} V`;
    let m2Label = copy.metrics.a, m2Val = '0.0 A';
    let actionsHtml = '';

    if (id === 'solar') {
      const amp = busV > 0 ? (state.solarKwNow * 1000) / busV : 0;
      m2Val = `${amp.toFixed(1)} A (${state.solarKwNow.toFixed(2)} kW)`;
      actionsHtml = `
        <button type="button" class="bp-cgs-btn" data-ins-act="build-solar" ${state.credits < 1 || state.solarPanels >= 3 ? 'disabled' : ''}>
          ${copy.actions.buildSolar} (${state.solarPanels}/3)
        </button>
        <button type="button" class="bp-cgs-btn" data-ins-act="route">${copy.actions.routeMode}</button>
      `;
    } else if (id === 'battery') {
      const amp = busV > 0 ? (state.loadKwNow * 1000) / busV : 0;
      m1Label = copy.metrics.soc; m1Val = `${batSoc}% (${state.batteryKwh.toFixed(1)}/${maxKwh} kWh)`;
      m2Val = `${amp.toFixed(1)} A @ ${busV.toFixed(1)} V`;
      actionsHtml = `
        <button type="button" class="bp-cgs-btn" data-ins-act="build-batt" ${state.credits < 1 || state.batteryBanks >= 3 ? 'disabled' : ''}>
          ${copy.actions.buildBatt} (${state.batteryBanks}/3)
        </button>
        <button type="button" class="bp-cgs-btn" data-ins-act="route">${copy.actions.routeMode}</button>
      `;
    } else if (id === 'cistern') {
      m1Label = copy.metrics.cap; m1Val = `${Math.round(state.waterL)} / ${state.cisternMaxL} L`;
      m2Label = copy.metrics.flow; m2Val = `${Math.round(state.flowLhr)} L/hr`;
      actionsHtml = `
        <button type="button" class="bp-cgs-btn" data-ins-act="expand-tank" ${state.credits < 1 ? 'disabled' : ''}>
          ${copy.actions.expandTank}
        </button>
        <button type="button" class="bp-cgs-btn" data-ins-act="route">${copy.actions.routeMode}</button>
      `;
    } else if (id === 'purifier') {
      m1Label = copy.metrics.clog; m1Val = `${Math.round(state.clogPct)}%`;
      m2Label = copy.metrics.flow; m2Val = `${Math.round(state.flowLhr)} L/hr`;
      actionsHtml = `
        <button type="button" class="bp-cgs-btn active" data-ins-act="backwash">${copy.actions.backwash}</button>
        <button type="button" class="bp-cgs-btn" data-ins-act="route">${copy.actions.routeMode}</button>
      `;
    } else {
      // Load node: fridge, light, pump
      const def = NODE_DEFS.find((n) => n.id === id);
      const key = `battery->${id}`;
      const linked = state.conduits[key];
      const powered = linked && (state.batteryKwh > 0.05 || state.solarKwNow >= state.loadKwNow);
      const amp = powered && busV > 0 ? (def.kw * 1000) / busV : 0;
      m1Val = powered ? `${busV.toFixed(1)} V` : '0.0 V';
      m2Val = `${amp.toFixed(1)} A (${linked ? `${def.kw} kW` : 'OFF'})`;
      actionsHtml = `
        <button type="button" class="bp-cgs-btn ${linked ? 'active' : ''}" data-ins-act="toggle-load">
          ${copy.actions.togglePower}: ${linked ? 'ON' : 'OFF'}
        </button>
      `;
      if (id === 'pump') {
        const pipeOn = state.conduits['purifier->pump'];
        actionsHtml += `
          <button type="button" class="bp-cgs-btn ${pipeOn ? 'active' : ''}" data-ins-act="toggle-pipe">
            ${copy.actions.togglePipe}: ${pipeOn ? 'OPEN' : 'CLOSED'}
          </button>
        `;
      }
    }

    dom.inspector.innerHTML = `
      <div class="bp-cgs-ins-head">
        <strong style="font-size:0.88rem; color:#7dd3fc;">${info.name}</strong>
        <button type="button" class="bp-cgs-btn" style="padding:2px 7px;" data-ins-close>✕</button>
      </div>
      <div style="font-size:0.74rem; color:#cbd5e1; line-height:1.35;">${info.desc}</div>
      <div class="bp-cgs-ins-grid">
        <div class="bp-cgs-metric"><span style="color:#94a3b8;">${m1Label}</span><strong data-ins-m1>${m1Val}</strong></div>
        <div class="bp-cgs-metric"><span style="color:#94a3b8;">${m2Label}</span><strong data-ins-m2>${m2Val}</strong></div>
      </div>
      <div style="display:flex; flex-direction:column; gap:6px;">${actionsHtml}</div>
    `;
    dom.inspector.classList.add('open');

    dom.inspector.querySelector('[data-ins-close]').addEventListener('click', () => {
      state.selectedId = null;
      state.routingFrom = null;
      syncUi();
    });
    dom.inspector.querySelectorAll('[data-ins-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-ins-act');
        if (act === 'build-solar' && state.credits >= 1 && state.solarPanels < 3) {
          state.credits -= 1; state.solarPanels += 1; synthTone('hum'); playSound('success');
        } else if (act === 'build-batt' && state.credits >= 1 && state.batteryBanks < 3) {
          state.credits -= 1; state.batteryBanks += 1; state.batteryKwh += 2.5; synthTone('hum'); playSound('success');
        } else if (act === 'expand-tank' && state.credits >= 1) {
          state.credits -= 1; state.cisternMaxL += 300; state.waterL = Math.min(state.cisternMaxL, state.waterL + 150); synthTone('pump'); playSound('success');
        } else if (act === 'backwash') {
          state.clogPct = 0; synthTone('pump'); playSound('success');
        } else if (act === 'toggle-load') {
          const k = `battery->${id}`;
          state.conduits[k] = !state.conduits[k];
          synthTone('click'); playSound('tap');
        } else if (act === 'toggle-pipe') {
          state.conduits['purifier->pump'] = !state.conduits['purifier->pump'];
          synthTone('click'); playSound('tap');
        } else if (act === 'route') {
          state.routingFrom = id;
          playSound('tap');
        }
        syncUi();
      });
    });
  }

  function renderOverlay() {
    const copy = t();
    if (!state.outcome) {
      dom.overlay.classList.remove('open');
      return;
    }
    dom.overlay.classList.add('open');
    const card = dom.overlayCard;

    if (state.outcome === 'win') {
      card.style.borderColor = '#22c55e';
      card.innerHTML = `
        <h3 style="margin:0 0 8px; color:#4ade80; font-size:1.22rem;">🎉 ${copy.winTitle}</h3>
        <p style="margin:0 0 12px; color:#e2e8f0; font-size:0.88rem;">${copy.winDesc}</p>
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:14px; font-size:0.8rem;">
          <div style="background:#162033; padding:8px; border-radius:10px;"><div>${copy.statSolar}</div><strong style="color:#facc15;">${(state.solarPanels * 1.2).toFixed(1)} kW</strong></div>
          <div style="background:#162033; padding:8px; border-radius:10px;"><div>${copy.statOutages}</div><strong style="color:#38bdf8;">${state.coldOutages}</strong></div>
          <div style="background:#162033; padding:8px; border-radius:10px;"><div>${copy.statHealth}</div><strong style="color:#4ade80;">${Math.round(state.healthPct)}%</strong></div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center;">
          <button type="button" class="bp-cgs-btn success" data-o-claim>${copy.claimBtn}</button>
          <button type="button" class="bp-cgs-btn" data-o-retry>${copy.retryBtn}</button>
        </div>
      `;
      card.querySelector('[data-o-claim]').addEventListener('click', () => {
        playSound('celebrate');
        sdk.completeMission?.({
          stars: 30,
          stemBadge: 'Systems Simulation Engineer',
          heartBadge: 'Resilient Care Planner'
        });
      });
    } else if (state.outcome === 'below60') {
      card.style.borderColor = '#f59e0b';
      card.innerHTML = `
        <h3 style="margin:0 0 8px; color:#fbbf24; font-size:1.15rem;">⚠️ ${copy.below60Title}</h3>
        <p style="margin:0 0 14px; color:#e2e8f0; font-size:0.88rem;">${copy.below60Desc}</p>
        <button type="button" class="bp-cgs-btn active" data-o-retry>${copy.retryBtn}</button>
      `;
    } else {
      card.style.borderColor = '#ef4444';
      card.innerHTML = `
        <h3 style="margin:0 0 8px; color:#f87171; font-size:1.15rem;">🚨 ${copy.failTitle}</h3>
        <p style="margin:0 0 14px; color:#fecaca; font-size:0.88rem;">${copy.failReasons[state.failReason] || copy.failReasons.battery}</p>
        <button type="button" class="bp-cgs-btn active" data-o-retry>${copy.retryBtn}</button>
      `;
    }
    card.querySelector('[data-o-retry]').addEventListener('click', () => {
      playSound('tap');
      state = createInitialState();
      syncUi();
    });
  }

  function stepPhysics(dtReal) {
    // Move clouds smoothly
    for (const cl of state.clouds) {
      cl.x += cl.speed * dtReal * (state.paused ? 0.2 : state.speed);
      if (cl.x > 880) cl.x = -80;
    }

    if (state.paused || state.outcome) return;
    if (state.warnTimer > 0) state.warnTimer = Math.max(0, state.warnTimer - dtReal);
    if (state.humTimer > 0) state.humTimer = Math.max(0, state.humTimer - dtReal);

    const dtDays = (dtReal * state.speed) / 12;
    state.simDays = Math.min(10, state.simDays + dtDays);
    const dtHours = dtDays * 24;

    if (state.simDays >= state.nextCreditDay && state.nextCreditDay <= 8) {
      state.credits += 1;
      state.nextCreditDay += 2;
      playSound('tap');
    }
    const dayInt = Math.min(10, Math.floor(state.simDays) + 1);
    if (dayInt > state.lastReportedDay) {
      state.lastReportedDay = dayInt;
      sdk.ai?.reportState({ stage: dayInt, lastError: null, mistakeCount: state.mistakeCount });
    }

    // Cloud shadow calculation over the 3 solar panel slots (x = 95, 133, 171)
    let shaded = 0;
    for (let i = 0; i < state.solarPanels; i++) {
      const px = 95 + i * 38;
      if (state.clouds.some((c) => Math.abs(c.x - px) < c.w * 0.55 && Math.abs(c.y - 104) < 38)) {
        shaded += 1;
      }
    }
    state.shadedPanels = shaded;

    const wKey = getWeather(state.simDays);
    const dayPhase = state.simDays % 1;
    const irradiance = dayPhase < 0.62 ? Math.max(0, Math.sin(Math.PI * (dayPhase / 0.62))) : 0;
    const weatherMult = wKey === 'monsoon' ? 0.36 : wKey === 'heatwave' ? 1.06 : 1.0;
    const effectivePanels = Math.max(0, state.solarPanels - shaded * 0.45);
    const solarRawKw = effectivePanels * 1.2 * irradiance * weatherMult;
    state.solarKwNow = state.conduits['solar->battery'] ? solarRawKw : 0;

    // Active load demand (only connected loads draw power)
    const fridgeKw = state.conduits['battery->fridge'] ? 0.35 : 0;
    const lightKw = state.conduits['battery->light'] ? 0.30 : 0;
    const pumpKw = state.conduits['battery->pump'] ? 0.45 : 0;
    state.loadKwNow = fridgeKw + lightKw + pumpKw;

    const maxKwh = state.batteryBanks * 5;
    state.batteryKwh = Math.max(0, Math.min(maxKwh, state.batteryKwh + (state.solarKwNow - state.loadKwNow) * dtHours));
    const batPowered = state.batteryKwh > 0.05 || state.solarKwNow >= state.loadKwNow;
    const batSoc = state.batteryKwh / maxKwh;
    state.overloaded = state.loadKwNow > 0.95 && batSoc < 0.25;

    // Water + Filter Clog dynamics
    const rainInL = (wKey === 'monsoon' ? 420 : 35) * dtDays;
    const pipeLinked = state.conduits['cistern->purifier'] && state.conduits['purifier->pump'];
    const pumpRunning = state.conduits['battery->pump'] && pipeLinked && batPowered;
    const pumpEff = Math.max(0.25, 1 - 0.75 * (state.clogPct / 100));
    const pumpedLday = pumpRunning ? 490 * pumpEff : 0;
    state.flowLhr = (rainInL / Math.max(dtDays, 1e-5) + pumpedLday) / 24;
    if (pumpRunning) {
      state.clogPct = Math.min(100, state.clogPct + 25 * dtDays);
    }
    const waterDemandL = (wKey === 'heatwave' ? 320 : 205) * dtDays;
    state.waterL = Math.max(0, Math.min(state.cisternMaxL, state.waterL + rainInL + pumpedLday * dtDays - waterDemandL));

    // Health index
    const coldOk = state.conduits['battery->fridge'] && batPowered;
    const lightOk = state.conduits['battery->light'] && batPowered;
    const waterOk = state.waterL > 1;

    if (!coldOk) {
      if (!state.outageActive) { state.outageActive = true; state.coldOutages += 1; }
      state.healthPct = Math.max(0, state.healthPct - 24 * dtDays);
      state.failReason = state.conduits['battery->fridge'] ? 'battery' : 'cold';
      if (state.warnTimer <= 0) {
        synthTone('lowbat');
        playSound('warning');
        state.mistakeCount += 1;
        state.lastError = state.conduits['battery->fridge'] ? 'battery_depleted' : 'cold_chain_off';
        sdk.ai?.reportState({ stage: Math.min(10, Math.floor(state.simDays) + 1), lastError: state.lastError, mistakeCount: state.mistakeCount });
        state.warnTimer = 3.0;
      }
    } else {
      state.outageActive = false;
      if (!waterOk) {
        state.healthPct = Math.max(0, state.healthPct - 20 * dtDays);
        state.failReason = 'water';
        if (state.warnTimer <= 0) {
          synthTone('lowbat');
          playSound('warning');
          state.mistakeCount += 1;
          state.lastError = 'water_empty';
          sdk.ai?.reportState({ stage: Math.min(10, Math.floor(state.simDays) + 1), lastError: state.lastError, mistakeCount: state.mistakeCount });
          state.warnTimer = 3.0;
        }
      } else {
        state.healthPct = Math.min(100, state.healthPct + (lightOk ? 7.5 : 3.2) * dtDays);
      }
    }

    // Telemetry sparkline history
    state.histTimer += dtDays;
    if (state.histTimer >= 0.08 || state.simDays >= 10) {
      state.histTimer = 0;
      state.history.push({
        day: state.simDays,
        genPct: Math.min(100, (state.solarKwNow / 3.6) * 100),
        loadPct: Math.min(100, (state.loadKwNow / 1.5) * 100),
        watPct: (state.waterL / state.cisternMaxL) * 100,
        hltPct: state.healthPct
      });
    }

    if (state.healthPct < 25) {
      state.outcome = 'fail';
      state.mistakeCount += 1;
      state.lastError = state.failReason === 'cold' ? 'cold_chain_off' : (state.failReason === 'water' ? 'water_empty' : 'battery_depleted');
      sdk.ai?.reportState({ stage: Math.min(10, Math.floor(state.simDays) + 1), lastError: state.lastError, mistakeCount: state.mistakeCount });
      playSound('warning');
      syncUi();
    } else if (state.simDays >= 10) {
      state.outcome = state.healthPct >= 60 ? 'win' : 'below60';
      if (state.outcome === 'below60') {
        state.mistakeCount += 1;
        state.lastError = 'health_below_60';
        sdk.ai?.reportState({ stage: 10, lastError: state.lastError, mistakeCount: state.mistakeCount });
      } else {
        sdk.ai?.reportState({ stage: 10, lastError: null, mistakeCount: state.mistakeCount });
      }
      playSound(state.outcome === 'win' ? 'celebrate' : 'warning');
      syncUi();
    } else {
      updateTopPills();
      updateInspectorLive();
    }
  }

  function updateInspectorLive() {
    if (!state.selectedId || state.outcome) return;
    const m1El = dom.inspector.querySelector('[data-ins-m1]');
    const m2El = dom.inspector.querySelector('[data-ins-m2]');
    if (!m1El || !m2El) return;
    const id = state.selectedId;
    const maxKwh = state.batteryBanks * 5;
    const batSoc = Math.round((state.batteryKwh / maxKwh) * 100);
    const busV = state.batteryKwh > 0.1 ? (23.4 + (batSoc / 100) * 2.8) : 0;

    if (id === 'solar') {
      const amp = busV > 0 ? (state.solarKwNow * 1000) / busV : 0;
      m1El.textContent = `${busV.toFixed(1)} V`;
      m2El.textContent = `${amp.toFixed(1)} A (${state.solarKwNow.toFixed(2)} kW)`;
    } else if (id === 'battery') {
      const amp = busV > 0 ? (state.loadKwNow * 1000) / busV : 0;
      m1El.textContent = `${batSoc}% (${state.batteryKwh.toFixed(1)}/${maxKwh} kWh)`;
      m2El.textContent = `${amp.toFixed(1)} A @ ${busV.toFixed(1)} V`;
    } else if (id === 'cistern') {
      m1El.textContent = `${Math.round(state.waterL)} / ${state.cisternMaxL} L`;
      m2El.textContent = `${Math.round(state.flowLhr)} L/hr`;
    } else if (id === 'purifier') {
      m1El.textContent = `${Math.round(state.clogPct)}%`;
      m2El.textContent = `${Math.round(state.flowLhr)} L/hr`;
    } else {
      const def = NODE_DEFS.find((n) => n.id === id);
      const linked = state.conduits[`battery->${id}`];
      const powered = linked && (state.batteryKwh > 0.05 || state.solarKwNow >= state.loadKwNow);
      const amp = powered && busV > 0 ? (def.kw * 1000) / busV : 0;
      m1El.textContent = powered ? `${busV.toFixed(1)} V` : '0.0 V';
      m2El.textContent = `${amp.toFixed(1)} A (${linked ? `${def.kw} kW` : 'OFF'})`;
    }
  }

  function renderBlueprintAndGraph(nowSec) {
    const canvas = dom.canvas;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssW = canvas.clientWidth || 860;
    const cssH = canvas.clientHeight || 450;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform((canvas.width / 860), 0, 0, (canvas.height / 450), 0, 0);

    const dayPhase = state.simDays % 1;
    const isDay = dayPhase < 0.62;
    const wKey = getWeather(state.simDays);

    // 1. Blueprint Grid + Elevation Contours (y = 0..325)
    ctx.fillStyle = isDay ? '#061326' : '#030814';
    ctx.fillRect(0, 0, 860, 325);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 860; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 325); ctx.stroke();
    }
    for (let y = 0; y <= 325; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(860, y); ctx.stroke();
    }

    // Terrain contour rings
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.14)';
    ctx.beginPath(); ctx.ellipse(140, 195, 110, 95, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(685, 185, 130, 125, 0, 0, Math.PI * 2); ctx.stroke();

    // Sun or Moon in top blueprint sky
    if (isDay) {
      const sx = 60 + (dayPhase / 0.62) * 740;
      const sy = 44 - Math.sin(Math.PI * (dayPhase / 0.62)) * 24;
      ctx.fillStyle = wKey === 'monsoon' ? '#94a3b8' : '#facc15';
      ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(780, 32, 10, 0, Math.PI * 2); ctx.fill();
    }

    // Clinic Building Shell around the 3 East load nodes
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(580, 42, 220, 272, 14);
    ctx.fill();
    ctx.stroke();

    // Warm Clinic Window Lights at night if Surgery Lights powered
    const lightOn = state.conduits['battery->light'] && (state.batteryKwh > 0.05 || state.solarKwNow >= state.loadKwNow);
    if (!isDay && lightOn) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
      ctx.fillRect(592, 142, 196, 80);
    }

    // 2. Draw Power Cables & Water Pipes with Animated Particle Flow
    const maxKwh = state.batteryBanks * 5;
    const batPowered = state.batteryKwh > 0.05 || state.solarKwNow >= state.loadKwNow;

    const drawConduit = (x1, y1, x2, y2, active, color, speed, sag, isWater) => {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 + (sag ? 24 : 0);
      ctx.strokeStyle = active ? (sag ? '#ef4444' : color) : 'rgba(71, 85, 105, 0.45)';
      ctx.lineWidth = active ? 3.2 : 2;
      ctx.setLineDash(active ? [] : [5, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);

      if (active && speed > 0.05) {
        const count = Math.min(6, Math.max(2, Math.round(speed * 3)));
        for (let i = 0; i < count; i++) {
          const u = ((nowSec * (0.35 + speed * 0.45) + i / count) % 1);
          const inv = 1 - u;
          const px = inv * inv * x1 + 2 * inv * u * mx + u * u * x2;
          const py = inv * inv * y1 + 2 * inv * u * my + u * u * y2;
          ctx.fillStyle = isWater ? '#7dd3fc' : (sag ? '#fca5a5' : '#fef08a');
          ctx.beginPath();
          ctx.arc(px, py, isWater ? 3.5 : 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // Solar -> Battery cable
    drawConduit(193, 128, 311, 128, state.conduits['solar->battery'] && state.solarKwNow > 0.05, '#facc15', state.solarKwNow / 2.4, false, false);
    // Battery -> Clinic loads
    drawConduit(419, 118, 645, 92, state.conduits['battery->fridge'] && batPowered, '#38bdf8', 0.65, state.overloaded, false);
    drawConduit(419, 128, 645, 184, state.conduits['battery->light'] && batPowered, '#38bdf8', 0.55, state.overloaded, false);
    drawConduit(419, 138, 645, 274, state.conduits['battery->pump'] && batPowered, '#f59e0b', 0.85, state.overloaded, false);
    // Water pipes: Cistern -> Purifier -> Pump
    const pipeFlow = state.flowLhr > 1;
    drawConduit(191, 262, 321, 262, state.conduits['cistern->purifier'] && pipeFlow, '#2dd4bf', 0.7, false, true);
    drawConduit(409, 262, 645, 274, state.conduits['purifier->pump'] && state.conduits['battery->pump'] && batPowered, '#2dd4bf', 0.85, false, true);

    // 3. Render Modular Hardware Units & Nodes
    const validDest = state.routingFrom ? (VALID_ROUTES[state.routingFrom] || []) : (state.selectedId ? (VALID_ROUTES[state.selectedId] || []) : []);

    for (const n of NODE_DEFS) {
      const isSel = state.selectedId === n.id;
      const isTarget = validDest.includes(n.id);

      // Node base card
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = isTarget ? '#facc15' : (isSel ? '#38bdf8' : '#334155');
      ctx.lineWidth = isTarget || isSel ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.roundRect(n.x - n.r, n.y - 34, n.r * 2, 68, 12);
      ctx.fill();
      ctx.stroke();

      if (n.id === 'solar') {
        const tilt = isDay ? Math.cos(Math.PI * (dayPhase / 0.62)) * 0.25 : 0;
        for (let i = 0; i < 3; i++) {
          const sx = n.x - 40 + i * 38;
          ctx.save();
          ctx.translate(sx, n.y - 2);
          ctx.rotate(tilt);
          if (i < state.solarPanels) {
            ctx.fillStyle = '#1d4ed8';
            ctx.strokeStyle = '#93c5fd';
            ctx.lineWidth = 1.5;
            ctx.fillRect(-13, -16, 26, 32);
            ctx.strokeRect(-13, -16, 26, 32);
          } else {
            ctx.strokeStyle = '#475569';
            ctx.setLineDash([3, 3]);
            ctx.strokeRect(-13, -16, 26, 32);
            ctx.setLineDash([]);
            ctx.fillStyle = '#64748b';
            ctx.font = 'bold 13px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('+', 0, 5);
          }
          ctx.restore();
        }
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${state.solarKwNow.toFixed(1)} kW`, n.x, n.y + 27);
      } else if (n.id === 'battery') {
        const soc = state.batteryKwh / maxKwh;
        const glow = soc > 0.5 ? '#22d3ee' : soc > 0.2 ? '#f59e0b' : '#ef4444';
        for (let i = 0; i < 3; i++) {
          const bx = n.x - 38 + i * 36;
          if (i < state.batteryBanks) {
            ctx.fillStyle = '#0f172a';
            ctx.strokeStyle = glow;
            ctx.lineWidth = 1.8;
            ctx.fillRect(bx - 12, n.y - 18, 24, 34);
            ctx.strokeRect(bx - 12, n.y - 18, 24, 34);
            ctx.fillStyle = glow;
            const fh = Math.max(2, soc * 28);
            ctx.fillRect(bx - 9, n.y + 13 - fh, 18, fh);
          } else {
            ctx.strokeStyle = '#475569';
            ctx.setLineDash([3, 3]);
            ctx.strokeRect(bx - 12, n.y - 18, 24, 34);
            ctx.setLineDash([]);
            ctx.fillStyle = '#64748b';
            ctx.font = 'bold 13px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('+', bx, n.y + 4);
          }
        }
        ctx.fillStyle = glow;
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(soc * 100)}% (${maxKwh}kWh)`, n.x, n.y + 28);
      } else if (n.id === 'cistern') {
        const wp = state.waterL / state.cisternMaxL;
        ctx.fillStyle = '#020617';
        ctx.fillRect(n.x - 28, n.y - 18, 56, 30);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(n.x - 28, n.y + 12 - wp * 30, 56, wp * 30);
        ctx.fillStyle = '#7dd3fc';
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(state.waterL)}/${state.cisternMaxL}L`, n.x, n.y + 26);
      } else if (n.id === 'purifier') {
        // Bio-sand column + sediment fill
        ctx.fillStyle = '#020617';
        ctx.fillRect(n.x - 24, n.y - 18, 48, 28);
        ctx.fillStyle = '#92400e';
        ctx.fillRect(n.x - 24, n.y + 10 - (state.clogPct / 100) * 28, 48, (state.clogPct / 100) * 28);
        ctx.fillStyle = state.clogPct > 65 ? '#fbbf24' : '#2dd4bf';
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`UV · ${Math.round(state.clogPct)}% Clog`, n.x, n.y + 26);
      } else {
        const linked = state.conduits[`battery->${n.id}`];
        const on = linked && batPowered;
        ctx.font = '18px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(n.emoji, n.x, n.y - 4);
        ctx.fillStyle = on ? '#4ade80' : '#94a3b8';
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.fillText(on ? `${n.kw} kW ON` : 'OFF', n.x, n.y + 20);
      }
    }

    // 4. Drifting Clouds Casting Shadows & Monsoon Rain
    for (const c of state.clouds) {
      // Shadow on ground/solar
      ctx.fillStyle = 'rgba(2, 6, 23, 0.42)';
      ctx.beginPath(); ctx.ellipse(c.x, c.y + 24, c.w * 0.48, 16, 0, 0, Math.PI * 2); ctx.fill();
      // Cloud body
      ctx.fillStyle = wKey === 'monsoon' ? 'rgba(100, 116, 139, 0.72)' : 'rgba(226, 232, 240, 0.35)';
      ctx.beginPath(); ctx.ellipse(c.x, c.y, c.w * 0.5, 16, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (wKey === 'monsoon') {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 20; i++) {
        const rx = (i * 49 + nowSec * 140) % 860;
        const ry = (i * 31 + nowSec * 260) % 315;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 11); ctx.stroke();
      }
    }

    // 5. High-DPI Live Telemetry Sparkline Oscilloscope (y = 325..450)
    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 325, 860, 125);
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, 325); ctx.lineTo(860, 325); ctx.stroke();

    const gx = 42, gy = 342, gw = 796, gh = 82;
    for (let k = 0; k <= 2; k++) {
      const yy = gy + (k / 2) * gh;
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke();
    }

    const plot = (key, col) => {
      if (state.history.length < 2) return;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < state.history.length; i++) {
        const pt = state.history[i];
        const px = gx + (pt.day / 10) * gw;
        const py = gy + (1 - Math.max(0, Math.min(100, pt[key])) / 100) * gh;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };
    plot('genPct', '#facc15');
    plot('loadPct', '#f472b6');
    plot('watPct', '#2dd4bf');
    plot('hltPct', '#4ade80');

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('100%', 8, gy + 4);
    ctx.fillText('0%', 18, gy + gh + 3);
    ctx.fillText(`${t().graphLegend}  |  Health: ${Math.round(state.healthPct)}%`, gx, 441);
  }

  buildShell();
  syncUi();

  const tick = (now) => {
    if (unmounted) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    stepPhysics(dt);
    renderBlueprintAndGraph(now / 1000);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      syncUi();
    },
    unmount() {
      unmounted = true;
      sdk.ai?.clearContext();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      try { audioCtx?.close?.(); } catch (_) {}
      audioCtx = null;
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
