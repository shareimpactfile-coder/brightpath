// BrightPath Custom Mission: The Firefly Lantern & The Solar Bridge
// 6-Page Interactive Animated Storybook (60 FPS Canvas + Procedural Web Audio)
// Self-contained ES module (Blob-URL safe: zero imports or external CDNs, < 65 KB).
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const COPY = {
  en: {
    title: 'The Firefly Lantern & The Solar Bridge',
    exit: 'Exit to Hub',
    musicOn: '🎵 Music: On',
    musicOff: '🔇 Music: Off',
    readAloud: '🔊 Read Aloud',
    prev: '← Prev',
    next: 'Next →',
    claimBtn: 'Claim 25 Dream Stars ⭐',
    playAgain: 'Read Again ↺',
    pages: [
      {
        title: 'Chapter 1 · Dusk Over Cloud Valley',
        text: 'As purple twilight settled over Cloud Valley, silver mist drifted across the quiet hills. High above the village, tiny stars blinked awake while wild fireflies danced through the cool evening air.',
        hint: '✨ Tap the night sky to summon glowing fireflies around your touch!'
      },
      {
        title: 'Chapter 2 · The Darkened Footbridge',
        text: 'By the rushing valley river, siblings May and Thura paused at the wooden footbridge. Last night’s monsoon storm had shattered the old oil lantern, leaving the crossing dark and slippery for travelers.',
        hint: '✨ Tap the river water to create glowing ripples & leaping silver fish!'
      },
      {
        title: 'Chapter 3 · Capturing the Sun’s Gift',
        text: 'The next morning inside Grandfather’s bamboo workshop, golden sunbeams poured through the open window. May tilted a salvaged solar panel toward the light to charge a clean cyan battery cell.',
        hint: '✨ Tap or drag across the sunbeams to charge the battery cell to 100%!'
      },
      {
        title: 'Chapter 4 · Building the Firefly Lantern',
        text: 'With recycled glass jars, twisted copper wire, and a warm amber LED, Thura and May crafted a storm-proof solar lantern that glowed just like a friendly firefly.',
        hint: '✨ Tap the glass lantern jar to ignite its warm golden halo!'
      },
      {
        title: 'Chapter 5 · Lighting the Bridge Together',
        text: 'At dusk, the siblings hung their solar firefly lantern on the bridge. Soon neighbors joined in, placing lanterns along every post until golden reflections shimmered across the river.',
        hint: '✨ Tap the bridge lantern posts to light up the whole village crossing!'
      },
      {
        title: 'Chapter 6 · A Valley Full of Stars',
        text: 'Now Cloud Valley glows gently every night—not from smoky lamps, but from sunlight saved during the day. Hope shines brightest when a community shares its light.',
        hint: '✨ Tap the sky to launch festive lanterns & unlock your Dream Stars!'
      }
    ]
  },
  my: {
    title: 'ပိုးစုန်းကြူးမီးအိမ်နှင့် ဆိုလာတံတားလေး',
    exit: 'ပင်မစာမျက်နှာသို့',
    musicOn: '🎵 ဂီတ: ဖွင့်',
    musicOff: '🔇 ဂီတ: ပိတ်',
    readAloud: '🔊 အသံဖတ်ပြမည်',
    prev: '← ရှေ့သို့',
    next: 'နောက်သို့ →',
    claimBtn: 'အိပ်မက်ကြယ် ၂၅ ပွင့် ရယူမည် ⭐',
    playAgain: 'အစမှပြန်ဖတ်မည် ↺',
    pages: [
      {
        title: 'အခန်း ၁ · တိမ်တောင်ကြားက ဆည်းဆာည',
        text: 'တိမ်တောင်ကြားရွာလေးပေါ်သို့ ခရမ်းရောင်ဆည်းဆာဆင်းသက်လာချိန်တွင် တောင်တန်းများပေါ်၌ မြူနှင်းများ လွင့်မျောနေသည်။ ကောင်းကင်ပေါ်မှ ကြယ်လေးများ လင်းလက်လာပြီး ပိုးစုန်းကြူးလေးများက ညလေပြည်ထဲတွင် ကခုန်နေကြသည်။',
        hint: '✨ ကောင်းကင်ကို နှိပ်၍ တောက်ပသော ပိုးစုန်းကြူးလေးများ ခေါ်ယူပါ!'
      },
      {
        title: 'အခန်း ၂ · အမှောင်ဖုံးနေသော တံတားလေး',
        text: 'စီးဆင်းနေသော တောင်ကြားမြစ်ကမ်းဘေးတွင် မောင်နှမနှစ်ဦးဖြစ်သော မေနှင့် သူရတို့ ရပ်တန့်နေကြသည်။ ညကမုန်တိုင်းကြောင့် သစ်သားတံတားပေါ်မှ ရေနံဆီမီးအိမ် ကွဲသွားသဖြင့် တံတားတစ်ခုလုံး မှောင်မိုက်နေသည်။',
        hint: '✨ မြစ်ရေပြင်ကို နှိပ်၍ ရေလှိုင်းဝိုင်းများနှင့် ငွေရောင်ငါးလေးများ ခုန်တက်စေပါ!'
      },
      {
        title: 'အခန်း ၃ · နေမင်း၏ လက်ဆောင်ကို ဖမ်းယူခြင်း',
        text: 'နောက်နေ့မနက် အဘိုး၏ ဝါးအလုပ်ရုံထဲတွင် ပြတင်းပေါက်မှ ရွှေရောင်နေခြည်များ ဝင်ရောက်လာသည်။ မေသည် ဆိုလာပြားအသေးလေးကို နေရောင်ဘက်သို့ စောင်းပေး၍ ဘက်ထရီဆဲလ်ထဲသို့ စွမ်းအင်ဖြည့်တင်းခဲ့သည်။',
        hint: '✨ နေရောင်ခြည်တန်းကို နှိပ် သို့မဟုတ် ဆွဲ၍ ဘက်ထရီ 100% ပြည့်အောင် အားသွင်းပါ!'
      },
      {
        title: 'အခန်း ၄ · ပိုးစုန်းကြူးမီးအိမ် တည်ဆောက်ခြင်း',
        text: 'ပြန်လည်အသုံးပြုထားသော ဖန်ပုလင်း၊ ကြေးနီဝါယာကြိုးနှင့် နွေးထွေးသော ပယင်းရောင် LED မီးသီးတို့ဖြင့် မုန်တိုင်းဒဏ်ခံနိုင်သည့် ဆိုလာပိုးစုန်းကြူးမီးအိမ်လေးကို သူတို့ဖန်တီးခဲ့ကြသည်။',
        hint: '✨ ဖန်ပုလင်းမီးအိမ်ကို နှိပ်၍ ရွှေရောင်အလင်းဝန်း ထွန်းညှိပါ!'
      },
      {
        title: 'အခန်း ၅ · တံတားလေးကို အတူတကွ အလင်းပေးခြင်း',
        text: 'ညနေစောင်းချိန်တွင် မောင်နှမနှစ်ဦးက ဆိုလာမီးအိမ်ကို တံတားပေါ်တွင် ချိတ်ဆွဲလိုက်သည်။ မကြာမီ ရွာသားများပါ ဝိုင်းဝန်း၍ တံတားတိုင်တိုင်းတွင် မီးအိမ်များထွန်းညှိရာ မြစ်ရေပြင်ပေါ်၌ ရွှေရောင်အလင်းတန်းများ လှပစွာ ထင်ဟပ်နေတော့သည်။',
        hint: '✨ တံတားမီးတိုင်များကို နှိပ်၍ တစ်ရွာလုံး မီးအိမ်တန်း ထွန်းညှိပါ!'
      },
      {
        title: 'အခန်း ၆ · ကြယ်စင်များပြည့်နေသော တောင်ကြား',
        text: 'ယခုအခါ တိမ်တောင်ကြားရွာလေးသည် နေ့ခင်းဘက် နေရောင်ခြည်မှ သိုလှောင်ထားသော အလင်းစွမ်းအင်ဖြင့် ညတိုင်း ငြိမ်းချမ်းစွာ လင်းလက်နေပါပြီ။ အလင်းရောင်ကို မျှဝေသောအခါ မျှော်လင့်ချက်များ ပိုမိုတောက်ပလာသည်။',
        hint: '✨ ကောင်းကင်ကို နှိပ်၍ မီးပုံးပျံများလွှတ်တင်ပြီး ဆုလာဘ်ရယူပါ!'
      }
    ]
  }
};

const STYLES = `
  .bp-fss-root {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Myanmar", sans-serif;
    background: #050814;
    color: #f8fafc;
    border: 1px solid #283552;
    border-radius: 20px;
    padding: 14px;
    max-width: 920px;
    margin: 0 auto;
    box-sizing: border-box;
    user-select: none;
    -webkit-user-select: none;
  }
  .bp-fss-root * { box-sizing: border-box; }
  .bp-fss-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .bp-fss-title {
    margin: 0;
    font-size: 1.12rem;
    font-weight: 700;
    color: #fde047;
  }
  .bp-fss-btn {
    background: #162033;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 10px;
    padding: 7px 12px;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: background 0.15s, border-color 0.15s;
  }
  .bp-fss-btn:hover { background: #26354d; border-color: #64748b; }
  .bp-fss-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .bp-fss-btn.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
  .bp-fss-btn.warm { background: #d97706; border-color: #fbbf24; color: #fff; }
  .bp-fss-btn.claim { background: #16a34a; border-color: #4ade80; color: #fff; padding: 9px 16px; font-size: 0.94rem; }
  .bp-fss-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 8.5;
    min-height: 250px;
    max-height: 410px;
    border-radius: 16px;
    overflow: hidden;
    border: 1.5px solid #334155;
    background: #020617;
    margin-bottom: 12px;
  }
  .bp-fss-canvas {
    display: block;
    width: 100%;
    height: 100%;
    cursor: pointer;
    touch-action: manipulation;
  }
  .bp-fss-hint-pill {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(10, 16, 32, 0.78);
    backdrop-filter: blur(6px);
    border: 1px solid rgba(250, 204, 21, 0.45);
    border-radius: 999px;
    padding: 5px 14px;
    font-size: 0.78rem;
    color: #fef08a;
    pointer-events: none;
    white-space: nowrap;
    max-width: calc(100% - 20px);
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bp-fss-card {
    background: #0b1222;
    border: 1px solid #26354d;
    border-radius: 16px;
    padding: 14px 16px;
  }
  .bp-fss-card-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 8px;
  }
  .bp-fss-ch-title {
    margin: 0;
    font-size: 1.04rem;
    color: #7dd3fc;
  }
  .bp-fss-story-text {
    margin: 0;
    font-size: 0.96rem;
    line-height: 1.65;
    color: #e2e8f0;
  }
  .bp-fss-nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 14px;
    padding-top: 10px;
    border-top: 1px solid #1e293b;
  }
  .bp-fss-dots { display: flex; gap: 7px; align-items: center; }
  .bp-fss-dot {
    width: 9px; height: 9px; border-radius: 999px;
    background: #334155; cursor: pointer; transition: transform 0.15s, background 0.15s;
  }
  .bp-fss-dot.active { background: #fde047; transform: scale(1.28); }
`;

const PENTA_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;
  let audioCtx = null;
  let musicTimer = null;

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

  function playNote(freq, dur = 0.45, vol = 0.032, type = 'sine') {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  const state = {
    page: 0, // 0..5
    mistakeCount: 0,
    lastError: null,
    musicOn: true,
    noteStep: 0,
    fadeAlpha: 0,
    // Page 1: fireflies
    fireflies: Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 89) % 760) + 20,
      y: ((i * 53) % 240) + 30,
      tx: null, ty: null,
      phase: i * 0.9,
      r: 2.2 + (i % 3) * 0.6
    })),
    // Page 2: river ripples & jumping fish
    ripples: [],
    fish: [],
    // Page 3: solar battery charge (0..100)
    batteryPct: 18,
    panelTilt: 0.25,
    sunRaysBoost: 0,
    // Page 4: lantern lit halo
    lanternLit: false,
    haloBoost: 0,
    motes: Array.from({ length: 22 }, (_, i) => ({ x: 100 + (i * 31) % 600, y: 60 + (i * 43) % 260, p: i })),
    // Page 5: bridge lantern posts (5 posts)
    bridgePosts: [false, false, false, false, false],
    // Page 6: festive floating orbs + celebration unlock
    orbs: [],
    shooters: [],
    celebrated: false
  };

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'firefly_solar_story');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-fss-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'firefly_solar_story',
      title: {
        en: 'The Firefly Lantern & The Solar Bridge',
        my: 'ပိုးစုန်းကြူးမီးအိမ်နှင့် ဆိုလာတံတားလေး'
      },
      goal: {
        en: 'Explore all 6 animated story chapters through touch interactions and discover how solar energy lights a village footbridge.',
        my: 'အခန်း ၆ ခန်းလုံးကို လက်ဖြင့်တို့ထိစူးစမ်း၍ နေရောင်ခြည်စွမ်းအင်က ရွာတံတားလေးကို မည်သို့အလင်းပေးပုံကို ရှာဖွေပါ။'
      },
      scienceConcept: {
        en: 'Photovoltaic cells convert daytime sunlight into stored electrical energy in batteries, powering efficient LED lanterns safely at night.',
        my: 'ဆိုလာဆဲလ်များသည် နေ့ခင်းဘက် နေရောင်ခြည်ကို ဘက်ထရီထဲ၌ လျှပ်စစ်စွမ်းအင်အဖြစ် သိုလှောင်ပြီး ညဘက် LED မီးအိမ်များကို ဘေးကင်းစွာ ထွန်းညှိပေးသည်။'
      },
      hintTier1: {
        en: 'Look at the glowing hint pill at the bottom of each animated illustration — tapping or dragging on the scene triggers interactive magic.',
        my: 'ပုံပြင်မြင်ကွင်းအောက်ခြေရှိ အကြံပြုစာတန်းလေးကို ကြည့်၍ ပုံရိပ်ပေါ်သို့ နှိပ်ကြည့်ပါ။'
      },
      hintTier2: {
        en: 'On Chapter 3 charge the cyan battery to 100%, on Chapter 5 light all 5 bridge posts, and on Chapter 6 tap the sky to unlock your Dream Stars.',
        my: 'အခန်း ၃ တွင် ဘက်ထရီ 100% အားသွင်းပါ၊ အခန်း ၅ တွင် မီးတိုင် ၅ တိုင်လုံး ထွန်းပါ၊ အခန်း ၆ တွင် ကောင်းကင်ကိုနှိပ်၍ ဆုလာဘ်ဖွင့်ပါ။'
      },
      realWorld: {
        en: 'Solar LED lanterns replace smoky kerosene lamps in rural villages, keeping bridges, study corners, and night paths safe.',
        my: 'ကျေးလက်ဒေသများတွင် ရေနံဆီမီးအိမ်များအစား ဆိုလာ LED မီးအိမ်များသုံးခြင်းဖြင့် မီးခိုးကင်းစင်ပြီး ညဘက်တံတားလမ်းများ ဘေးကင်းစေသည်။'
      },
      mistakes: {
        scene_unexplored: {
          en: 'Try tapping the interactive scene on this page before flipping ahead!',
          my: 'နောက်စာမျက်နှာမကူးမီ ဤစာမျက်နှာရှိ ပုံရိပ်ကို အရင်နှိပ်ကြည့်ပါဦး!'
        }
      }
    });
  }

  const t = () => COPY[lang] || COPY.en;
  const playSound = (type) => { try { sdk.playSound?.(type); } catch (_) {} };
  const speak = (text, btn) => { try { sdk.speakText?.(text, btn); } catch (_) {} };

  function startAmbientMusic() {
    if (musicTimer !== null) return;
    musicTimer = setInterval(() => {
      if (unmounted || !state.musicOn || !audioCtx || audioCtx.state !== 'running') return;
      const idx = (state.noteStep * 2 + (state.page % 3)) % PENTA_HZ.length;
      playNote(PENTA_HZ[idx] * 0.5, 0.85, 0.018, 'triangle');
      state.noteStep += 1;
    }, 950);
  }
  startAmbientMusic();

  let dom = {};

  function buildShell() {
    root.innerHTML = `
      <div class="bp-fss-top">
        <h2 class="bp-fss-title" data-title></h2>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="bp-fss-btn" data-act="music"></button>
          <button type="button" class="bp-fss-btn" data-act="exit"></button>
        </div>
      </div>

      <div class="bp-fss-stage">
        <canvas class="bp-fss-canvas"></canvas>
        <div class="bp-fss-hint-pill" data-hint-pill></div>
      </div>

      <div class="bp-fss-card">
        <div class="bp-fss-card-head">
          <h3 class="bp-fss-ch-title" data-ch-title></h3>
          <button type="button" class="bp-fss-btn warm" data-act="speak"></button>
        </div>
        <p class="bp-fss-story-text" data-ch-text></p>

        <div class="bp-fss-nav">
          <button type="button" class="bp-fss-btn" data-act="prev"></button>
          <div class="bp-fss-dots" data-dots></div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;" data-right-nav></div>
        </div>
      </div>
    `;

    dom = {
      canvas: root.querySelector('.bp-fss-canvas'),
      hintPill: root.querySelector('[data-hint-pill]'),
      musicBtn: root.querySelector('[data-act="music"]'),
      chTitle: root.querySelector('[data-ch-title]'),
      chText: root.querySelector('[data-ch-text]'),
      prevBtn: root.querySelector('[data-act="prev"]'),
      dots: root.querySelector('[data-dots]'),
      rightNav: root.querySelector('[data-right-nav]')
    };

    root.querySelector('[data-act="exit"]').addEventListener('click', () => {
      playSound('tap');
      sdk.exitToHub?.();
    });
    dom.musicBtn.addEventListener('click', () => {
      ensureAudio();
      state.musicOn = !state.musicOn;
      playSound('tap');
      renderText();
    });
    root.querySelector('[data-act="speak"]').addEventListener('click', (e) => {
      ensureAudio();
      playSound('tap');
      const p = t().pages[state.page];
      speak(`${p.title}. ${p.text}`, e.currentTarget);
    });
    dom.prevBtn.addEventListener('click', () => goPage(state.page - 1));

    const handleSceneTap = (e) => {
      ensureAudio();
      const rect = dom.canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / (rect.width || 1)) * 800;
      const y = ((e.clientY - rect.top) / (rect.height || 1)) * 400;
      interactScene(x, y);
    };
    dom.canvas.addEventListener('pointerdown', handleSceneTap);
    dom.canvas.addEventListener('pointermove', (e) => {
      if (e.buttons === 1 && (state.page === 0 || state.page === 2)) handleSceneTap(e);
    });
  }

  function goPage(nextIdx) {
    if (nextIdx < 0 || nextIdx > 5) return;
    state.page = nextIdx;
    state.fadeAlpha = 0.85;
    sdk.ai?.reportState({ stage: nextIdx + 1, lastError: null, mistakeCount: state.mistakeCount });
    playSound('tap');
    playNote(PENTA_HZ[nextIdx % PENTA_HZ.length], 0.35, 0.03, 'sine');
    renderText();
  }

  function interactScene(x, y) {
    if (state.page === 0) {
      // Summon fireflies to orbit pointer
      for (let i = 0; i < 6; i++) {
        const f = state.fireflies[(i + Math.floor(Math.random() * 18)) % state.fireflies.length];
        f.tx = x + (Math.random() - 0.5) * 60;
        f.ty = y + (Math.random() - 0.5) * 45;
      }
      playNote(PENTA_HZ[Math.floor(Math.random() * PENTA_HZ.length)], 0.4, 0.028);
    } else if (state.page === 1) {
      // River ripples & jumping silver fish
      const ry = Math.max(235, Math.min(375, y));
      state.ripples.push({ x, y: ry, r: 4, alpha: 0.95 });
      state.fish.push({ x, y: ry, vx: (Math.random() - 0.5) * 80, vy: -185, life: 1.0 });
      playNote(PENTA_HZ[2], 0.32, 0.03);
      playSound('tap');
    } else if (state.page === 2) {
      // Charge solar battery
      state.panelTilt = Math.max(-0.3, Math.min(0.45, (x - 400) / 900));
      state.sunRaysBoost = 1.0;
      if (state.batteryPct < 100) {
        state.batteryPct = Math.min(100, state.batteryPct + 18);
        const noteIdx = Math.min(5, Math.floor(state.batteryPct / 20));
        playNote(PENTA_HZ[noteIdx], 0.4, 0.035);
        if (state.batteryPct >= 100) playSound('success');
      } else {
        playNote(PENTA_HZ[5], 0.35, 0.025);
      }
    } else if (state.page === 3) {
      // Ignite Firefly Lantern halo
      state.lanternLit = true;
      state.haloBoost = 1.0;
      playNote(PENTA_HZ[4], 0.65, 0.04, 'triangle');
      playSound('success');
    } else if (state.page === 4) {
      // Light up bridge posts
      const postXs = [150, 275, 400, 525, 650];
      let nearest = 0;
      let bestD = 9999;
      postXs.forEach((px, i) => {
        const d = Math.abs(x - px);
        if (d < bestD && !state.bridgePosts[i]) { bestD = d; nearest = i; }
      });
      const nextUnlit = state.bridgePosts[nearest] ? state.bridgePosts.indexOf(false) : nearest;
      if (nextUnlit !== -1) {
        state.bridgePosts[nextUnlit] = true;
        playNote(PENTA_HZ[nextUnlit], 0.45, 0.035);
        if (state.bridgePosts.every(Boolean)) playSound('success');
      } else {
        playNote(PENTA_HZ[5], 0.3, 0.025);
      }
    } else if (state.page === 5) {
      // Launch festive sky orbs + unlock Claim button
      for (let i = 0; i < 7; i++) {
        state.orbs.push({
          x: x + (Math.random() - 0.5) * 40,
          y: y + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 32,
          vy: -(38 + Math.random() * 44),
          r: 6 + Math.random() * 6,
          hue: i % 2 === 0 ? '#fde047' : '#38bdf8',
          life: 1.0
        });
      }
      if (!state.celebrated) {
        state.celebrated = true;
        playSound('celebrate');
        [0, 2, 4, 5].forEach((n, idx) => setTimeout(() => { if (!unmounted) playNote(PENTA_HZ[n], 0.5, 0.03); }, idx * 90));
        renderText();
      } else {
        playNote(PENTA_HZ[Math.floor(Math.random() * PENTA_HZ.length)], 0.45, 0.03);
      }
    }
  }

  function renderText() {
    if (unmounted) return;
    const copy = t();
    const pg = copy.pages[state.page];

    root.querySelector('[data-title]').textContent = `📖 ${copy.title}`;
    root.querySelector('[data-act="exit"]').textContent = `← ${copy.exit}`;
    root.querySelector('[data-act="speak"]').textContent = copy.readAloud;
    dom.musicBtn.textContent = state.musicOn ? copy.musicOn : copy.musicOff;
    dom.musicBtn.classList.toggle('active', state.musicOn);

    dom.chTitle.textContent = pg.title;
    dom.chText.textContent = pg.text;
    dom.hintPill.textContent = pg.hint;

    dom.prevBtn.textContent = copy.prev;
    dom.prevBtn.disabled = state.page === 0;

    dom.dots.innerHTML = [0, 1, 2, 3, 4, 5].map((i) => `
      <span class="bp-fss-dot ${state.page === i ? 'active' : ''}" data-dot="${i}" title="${i + 1}/6"></span>
    `).join('') + `<span style="font-size:0.78rem; color:#94a3b8; margin-left:6px;">${state.page + 1} / 6</span>`;

    dom.dots.querySelectorAll('[data-dot]').forEach((d) => {
      d.addEventListener('click', () => goPage(Number(d.getAttribute('data-dot'))));
    });

    if (state.page < 5) {
      dom.rightNav.innerHTML = `<button type="button" class="bp-fss-btn active" data-act="next">${copy.next}</button>`;
      dom.rightNav.querySelector('[data-act="next"]').addEventListener('click', () => goPage(state.page + 1));
    } else if (state.celebrated) {
      dom.rightNav.innerHTML = `
        <button type="button" class="bp-fss-btn" data-act="again">${copy.playAgain}</button>
        <button type="button" class="bp-fss-btn claim" data-act="claim">${copy.claimBtn}</button>
      `;
      dom.rightNav.querySelector('[data-act="again"]').addEventListener('click', () => goPage(0));
      dom.rightNav.querySelector('[data-act="claim"]').addEventListener('click', () => {
        playSound('celebrate');
        sdk.completeMission?.({
          stars: 25,
          stemBadge: 'Light & Energy Dreamer',
          heartBadge: 'Storybook Explorer'
        });
      });
    } else {
      dom.rightNav.innerHTML = `<button type="button" class="bp-fss-btn" data-act="again">${copy.playAgain}</button>`;
      dom.rightNav.querySelector('[data-act="again"]').addEventListener('click', () => goPage(0));
    }
  }

  function renderScene(dt, nowSec) {
    const canvas = dom.canvas;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cw = canvas.clientWidth || 800;
    const ch = canvas.clientHeight || 400;
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvas.width / 800, 0, 0, canvas.height / 400, 0, 0);

    if (state.fadeAlpha > 0) state.fadeAlpha = Math.max(0, state.fadeAlpha - dt * 2.4);

    if (state.page === 0) drawPage1(ctx, dt, nowSec);
    else if (state.page === 1) drawPage2(ctx, dt, nowSec);
    else if (state.page === 2) drawPage3(ctx, dt, nowSec);
    else if (state.page === 3) drawPage4(ctx, dt, nowSec);
    else if (state.page === 4) drawPage5(ctx, dt, nowSec);
    else drawPage6(ctx, dt, nowSec);

    if (state.fadeAlpha > 0) {
      ctx.fillStyle = `rgba(2, 6, 23, ${state.fadeAlpha})`;
      ctx.fillRect(0, 0, 800, 400);
    }
  }

  function drawStars(ctx, nowSec, count = 26) {
    for (let i = 0; i < count; i++) {
      const sx = (i * 97 + 31) % 780 + 10;
      const sy = (i * 53 + 19) % 165 + 12;
      const alpha = 0.35 + 0.55 * Math.sin(nowSec * 2.3 + i);
      ctx.fillStyle = `rgba(254, 249, 195, ${alpha})`;
      ctx.beginPath(); ctx.arc(sx, sy, (i % 2) + 1.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawPage1(ctx, dt, nowSec) {
    const g = ctx.createLinearGradient(0, 0, 0, 400);
    g.addColorStop(0, '#090d24');
    g.addColorStop(0.55, '#312e81');
    g.addColorStop(1, '#831843');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 400);
    drawStars(ctx, nowSec, 32);

    // Parallax mountain layers
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.moveTo(0, 290); ctx.lineTo(140, 185); ctx.lineTo(290, 260); ctx.lineTo(470, 165); ctx.lineTo(650, 250); ctx.lineTo(800, 195); ctx.lineTo(800, 400); ctx.lineTo(0, 400);
    ctx.closePath(); ctx.fill();

    // Drifting mist ribbon
    ctx.fillStyle = 'rgba(226, 232, 240, 0.14)';
    const mx = (nowSec * 18) % 200;
    ctx.beginPath(); ctx.ellipse(220 + mx * 0.4, 275, 220, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(600 - mx * 0.3, 295, 240, 26, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(0, 330); ctx.lineTo(220, 275); ctx.lineTo(420, 320); ctx.lineTo(620, 265); ctx.lineTo(800, 315); ctx.lineTo(800, 400); ctx.lineTo(0, 400);
    ctx.closePath(); ctx.fill();

    // Orbiting fireflies
    for (const f of state.fireflies) {
      if (f.tx !== null) {
        f.x += (f.tx - f.x) * Math.min(1, dt * 2.5);
        f.y += (f.ty - f.y) * Math.min(1, dt * 2.5);
      }
      const ox = f.x + Math.sin(nowSec * 2 + f.phase) * 14;
      const oy = f.y + Math.cos(nowSec * 1.7 + f.phase) * 10;
      const glow = 0.4 + 0.55 * Math.sin(nowSec * 4 + f.phase);
      ctx.fillStyle = `rgba(253, 224, 71, ${glow * 0.3})`;
      ctx.beginPath(); ctx.arc(ox, oy, f.r * 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(ox, oy, f.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawPage2(ctx, dt, nowSec) {
    ctx.fillStyle = '#070f22';
    ctx.fillRect(0, 0, 800, 400);
    drawStars(ctx, nowSec, 20);

    // River water
    const rg = ctx.createLinearGradient(0, 220, 0, 400);
    rg.addColorStop(0, '#0c4a6e');
    rg.addColorStop(1, '#020617');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 220, 800, 180);

    // Shimmering river waves
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const rx = ((i * 120 + nowSec * 45) % 860) - 40;
      const ry = 248 + (i % 4) * 32;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 46, ry); ctx.stroke();
    }

    // Wooden footbridge & broken dark lantern post
    ctx.fillStyle = '#451a03';
    ctx.fillRect(80, 204, 640, 18);
    ctx.fillStyle = '#78350f';
    for (let px = 120; px <= 680; px += 140) {
      ctx.fillRect(px, 165, 10, 58);
    }
    ctx.fillRect(115, 165, 575, 6);
    // Siblings standing on left bridge
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(195, 168, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(186, 178, 18, 26);
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.arc(230, 174, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(222, 183, 16, 21);

    // Ripples
    for (let i = state.ripples.length - 1; i >= 0; i--) {
      const rp = state.ripples[i];
      rp.r += 55 * dt; rp.alpha -= 0.75 * dt;
      if (rp.alpha <= 0) state.ripples.splice(i, 1);
      else {
        ctx.strokeStyle = `rgba(125, 211, 252, ${rp.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r * 1.4, rp.r * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
      }
    }
    // Jumping fish
    for (let i = state.fish.length - 1; i >= 0; i--) {
      const fs = state.fish[i];
      fs.x += fs.vx * dt; fs.y += fs.vy * dt; fs.vy += 380 * dt; fs.life -= dt * 0.9;
      if (fs.life <= 0) state.fish.splice(i, 1);
      else {
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath(); ctx.ellipse(fs.x, fs.y, 10, 5, Math.atan2(fs.vy, fs.vx || 1), 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  function drawPage3(ctx, dt, nowSec) {
    // Cozy bamboo workshop
    ctx.fillStyle = '#1c1208';
    ctx.fillRect(0, 0, 800, 400);
    // Open sunny window
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(85, 45, 190, 150);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 8;
    ctx.strokeRect(85, 45, 190, 150);
    // Sun inside window
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(145, 95, 26, 0, Math.PI * 2); ctx.fill();

    // Streaming sunbeams onto solar panel
    if (state.sunRaysBoost > 0) state.sunRaysBoost = Math.max(0, state.sunRaysBoost - dt * 1.5);
    const beamAlpha = 0.16 + state.sunRaysBoost * 0.28 + Math.sin(nowSec * 3) * 0.04;
    ctx.fillStyle = `rgba(250, 204, 21, ${beamAlpha})`;
    ctx.beginPath();
    ctx.moveTo(145, 95); ctx.lineTo(445, 235); ctx.lineTo(345, 265); ctx.closePath(); ctx.fill();

    // Workshop bench
    ctx.fillStyle = '#451a03';
    ctx.fillRect(60, 275, 680, 125);

    // Tilted Solar Panel
    ctx.save();
    ctx.translate(390, 250);
    ctx.rotate(state.panelTilt);
    ctx.fillStyle = '#1d4ed8';
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 3;
    ctx.fillRect(-68, -14, 136, 28);
    ctx.strokeRect(-68, -14, 136, 28);
    ctx.restore();

    // Wire to Cyan Battery Cell
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(455, 255); ctx.lineTo(560, 255); ctx.stroke();

    // Cyan Battery Meter
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.fillRect(560, 175, 110, 115);
    ctx.strokeRect(560, 175, 110, 115);
    ctx.fillStyle = state.batteryPct >= 100 ? '#4ade80' : '#22d3ee';
    const fh = (state.batteryPct / 100) * 103;
    ctx.fillRect(566, 284 - fh, 98, fh);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(state.batteryPct)}%`, 615, 238);
  }

  function drawPage4(ctx, dt, nowSec) {
    ctx.fillStyle = state.lanternLit ? '#1e160a' : '#080c17';
    ctx.fillRect(0, 0, 800, 400);
    if (state.haloBoost > 0) state.haloBoost = Math.max(0, state.haloBoost - dt * 1.4);

    if (state.lanternLit) {
      const pulse = 185 + Math.sin(nowSec * 3.5) * 14 + state.haloBoost * 40;
      const halo = ctx.createRadialGradient(400, 200, 12, 400, 200, pulse);
      halo.addColorStop(0, 'rgba(253, 224, 71, 0.85)');
      halo.addColorStop(0.4, 'rgba(245, 158, 11, 0.32)');
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, 800, 400);
    }

    // Table
    ctx.fillStyle = '#451a03';
    ctx.fillRect(100, 285, 600, 115);

    // Glass Jar Lantern
    ctx.fillStyle = state.lanternLit ? 'rgba(254, 240, 138, 0.35)' : 'rgba(148, 163, 184, 0.14)';
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(352, 130, 96, 152, 16); ctx.fill(); ctx.stroke();
    // Lid + handle
    ctx.fillStyle = '#b45309';
    ctx.fillRect(362, 114, 76, 18);
    ctx.strokeStyle = '#facc15';
    ctx.beginPath(); ctx.arc(400, 114, 34, Math.PI, 0); ctx.stroke();

    // Copper coils & Amber LED inside
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(400, 132); ctx.lineTo(400, 195); ctx.stroke();
    ctx.fillStyle = state.lanternLit ? '#fde047' : '#64748b';
    ctx.beginPath(); ctx.arc(400, 205, 14, 0, Math.PI * 2); ctx.fill();

    // Floating warm motes when lit
    if (state.lanternLit) {
      for (const m of state.motes) {
        const mx = m.x + Math.sin(nowSec * 1.5 + m.p) * 18;
        const my = m.y + Math.cos(nowSec * 1.2 + m.p) * 14;
        ctx.fillStyle = 'rgba(253, 224, 71, 0.55)';
        ctx.beginPath(); ctx.arc(mx, my, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  function drawPage5(ctx, _dt, nowSec) {
    ctx.fillStyle = '#070f22';
    ctx.fillRect(0, 0, 800, 400);
    drawStars(ctx, nowSec, 24);

    // River below
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(0, 255, 800, 145);

    // Bridge deck
    ctx.fillStyle = '#78350f';
    ctx.fillRect(70, 222, 660, 20);

    // 5 Bridge Lantern Posts
    const postXs = [150, 275, 400, 525, 650];
    postXs.forEach((px, i) => {
      const lit = state.bridgePosts[i];
      ctx.fillStyle = '#451a03';
      ctx.fillRect(px - 4, 152, 8, 72);
      if (lit) {
        const g = ctx.createRadialGradient(px, 148, 3, px, 148, 52);
        g.addColorStop(0, 'rgba(253, 224, 71, 0.95)');
        g.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, 148, 52, 0, Math.PI * 2); ctx.fill();
        // Reflection on river
        const refW = 14 + Math.sin(nowSec * 4 + i) * 4;
        ctx.fillStyle = 'rgba(253, 224, 71, 0.35)';
        ctx.fillRect(px - refW / 2, 270, refW, 70);
      }
      ctx.fillStyle = lit ? '#fde047' : '#475569';
      ctx.beginPath(); ctx.arc(px, 148, 7, 0, Math.PI * 2); ctx.fill();
    });

    // Walking villager silhouettes across bridge
    const vx = 130 + ((nowSec * 36) % 540);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(vx, 196, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(vx - 6, 204, 12, 18);
  }

  function drawPage6(ctx, dt, nowSec) {
    const sky = ctx.createLinearGradient(0, 0, 0, 400);
    sky.addColorStop(0, '#020617');
    sky.addColorStop(0.65, '#1e1b4b');
    sky.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 800, 400);
    drawStars(ctx, nowSec, 36);

    // Occasional shooting star
    const stT = (nowSec * 0.4) % 3;
    if (stT < 0.7) {
      const sx = 620 - stT * 360, sy = 35 + stT * 110;
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 38, sy - 12); ctx.stroke();
    }

    // Glowing solar village rooftops
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 290, 800, 110);
    for (let hx = 80; hx <= 660; hx += 145) {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(hx, 255, 86, 52);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(hx + 18, 272, 18, 18);
      ctx.fillRect(hx + 50, 272, 18, 18);
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath(); ctx.moveTo(hx - 6, 255); ctx.lineTo(hx + 43, 228); ctx.lineTo(hx + 92, 255); ctx.closePath(); ctx.fill();
    }

    // Festive floating orbs
    for (let i = state.orbs.length - 1; i >= 0; i--) {
      const o = state.orbs[i];
      o.x += o.vx * dt; o.y += o.vy * dt; o.life -= dt * 0.28;
      if (o.life <= 0 || o.y < -20) state.orbs.splice(i, 1);
      else {
        ctx.globalAlpha = o.life;
        ctx.fillStyle = o.hue;
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  buildShell();
  renderText();

  let lastTs = performance.now();
  const loop = (now) => {
    if (unmounted) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    renderScene(dt, now / 1000);
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      renderText();
    },
    unmount() {
      unmounted = true;
      sdk.ai?.clearContext();
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
      if (musicTimer !== null) { clearInterval(musicTimer); musicTimer = null; }
      try { audioCtx?.close?.(); } catch (_) {}
      audioCtx = null;
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
