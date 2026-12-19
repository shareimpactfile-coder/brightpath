// BrightPath Custom Mission: Solar Microgrid Duo (2-Player Same-Device Game)
// Self-contained ES module (Blob-URL safe: zero relative imports or external CDNs).
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const COPY = {
  en: {
    title: 'Solar Microgrid Duo (2-Player)',
    exit: 'Exit to Hub',
    speak: 'Listen',
    instructions: 'Catch ☀️ Sunbeams (+12%) & 🔋 Super Cells (+20%), send 💖 Sibling Boosts (+15% to partner!), and dodge ⛈️ Storm Surges (-10%). Fill BOTH batteries to 100%!',
    modeSide: 'Side-by-Side',
    modeTabletop: 'Face-to-Face Tabletop',
    p1Name: 'Player 1 · Clinic Battery',
    p2Name: 'Player 2 · School Battery',
    p1Controls: 'Drag / Tap or A · D',
    p2Controls: 'Drag / Tap or ← · →',
    giftTag: '+15% Gift!',
    giftReceived: '+15% From Sibling!',
    fullLabel: 'CHARGED! Send 💖 to partner!',
    victoryTitle: 'Village Powered Up Together!',
    victorySub: 'Both the Village Clinic and School are shining bright with 100% clean solar power.',
    catchesLabel: 'Energy Caught',
    giftsLabel: 'Gifts Shared',
    claimBtn: 'Claim 25 Dream Stars ⭐',
    playAgainBtn: 'Play Again',
    stemBadge: 'Solar Grid Captain',
    heartBadge: 'Sibling Teammate',
    clinicBuilding: 'CLINIC ✚',
    schoolBuilding: 'SCHOOL 📚'
  },
  my: {
    title: 'ဆိုလာလျှပ်စစ် နှစ်ယောက်တွဲ စွမ်းအင်ပြိုင်ပွဲ',
    exit: 'ပင်မစာမျက်နှာသို့',
    speak: 'နားထောင်မည်',
    instructions: '☀️ နေရောင်ခြည် (+12%) နှင့် 🔋 စူပါဆဲလ် (+20%) များကို ဖမ်းယူပါ၊ 💖 ညီအစ်ကိုအားဖြည့် (+15% တစ်ဖက်သို့!) မျှဝေပါ၊ ⛈️ မုန်တိုင်း (-10%) ကို ရှောင်ပါ။ ဘက်ထရီ ၂ လုံးလုံး 100% ပြည့်အောင် ဖြည့်ပါ!',
    modeSide: 'ဘေးချင်းယှဉ် မုဒ်',
    modeTabletop: 'မျက်နှာချင်းဆိုင် စားပွဲတင်မုဒ်',
    p1Name: 'ကစားသူ ၁ · ဆေးခန်း ဘက်ထရီ',
    p2Name: 'ကစားသူ ၂ · စာသင်ကျောင်း ဘက်ထရီ',
    p1Controls: 'ဆွဲရွှေ့ပါ သို့မဟုတ် A · D',
    p2Controls: 'ဆွဲရွှေ့ပါ သို့မဟုတ် ← · →',
    giftTag: '+15% လက်ဆောင်!',
    giftReceived: '+15% ညီအစ်ကိုလက်ဆောင်!',
    fullLabel: 'ပြည့်ပြီ! 💖 မျှဝေပေးပါ!',
    victoryTitle: 'ရွာတစ်ရွာလုံး အတူတကွ မီးလင်းပါပြီ!',
    victorySub: 'ကျေးလက်ဆေးခန်းနှင့် စာသင်ကျောင်း နှစ်ခုလုံး 100% ဆိုလာစွမ်းအင်ဖြင့် တောက်ပလင်းထိန်နေပါပြီ။',
    catchesLabel: 'ဖမ်းယူမှု',
    giftsLabel: 'မျှဝေလက်ဆောင်',
    claimBtn: 'အိပ်မက်ကြယ် ၂၅ ပွင့် ရယူမည် ⭐',
    playAgainBtn: 'ထပ်မံကစားမည်',
    stemBadge: 'Solar Grid Captain',
    heartBadge: 'Sibling Teammate',
    clinicBuilding: 'ဆေးခန်း ✚',
    schoolBuilding: 'စာသင်ကျောင်း 📚'
  }
};

const STYLES = `
  .bp-std-root {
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
  .bp-std-root * { box-sizing: border-box; }
  .bp-std-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-bottom: 12px;
    border-bottom: 1px solid #1e293b;
    margin-bottom: 12px;
  }
  .bp-std-title {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 700;
    color: #facc15;
  }
  .bp-std-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .bp-std-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 10px;
    padding: 7px 12px;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .bp-std-btn:hover { background: #334155; border-color: #64748b; }
  .bp-std-btn.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
  .bp-std-btn.claim { background: #16a34a; border-color: #4ade80; color: #fff; font-size: 0.96rem; padding: 10px 18px; }
  .bp-std-btn.claim:hover { background: #15803d; }
  .bp-std-banner {
    background: #0f172a;
    border: 1px solid #26354d;
    border-radius: 12px;
    padding: 9px 12px;
    font-size: 0.86rem;
    color: #cbd5e1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
  }
  .bp-std-arena {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .bp-std-arena.tabletop {
    grid-template-columns: 1fr;
  }
  @media (max-width: 660px) {
    .bp-std-arena { grid-template-columns: 1fr; }
  }
  .bp-std-lane {
    background: #0b1220;
    border: 1.5px solid #26354d;
    border-radius: 14px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition: transform 0.25s ease;
  }
  .bp-std-arena.tabletop .bp-std-lane-p1 {
    transform: rotate(180deg);
  }
  .bp-std-lane-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.86rem;
    font-weight: 700;
  }
  .bp-std-bar-bg {
    height: 12px;
    background: #0f172a;
    border: 1px solid #334155;
    border-radius: 999px;
    overflow: hidden;
  }
  .bp-std-bar-fill {
    height: 100%;
    border-radius: 999px;
    transition: width 0.16s ease;
  }
  .bp-std-canvas {
    display: block;
    width: 100%;
    height: 290px;
    border-radius: 10px;
    border: 1px solid #1e293b;
    background: #050a14;
    touch-action: none;
    cursor: ew-resize;
  }
  .bp-std-controls-hint {
    font-size: 0.76rem;
    color: #94a3b8;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .bp-std-victory {
    background: linear-gradient(135deg, rgba(250, 204, 21, 0.12), rgba(34, 197, 94, 0.16));
    border: 1.5px solid #22c55e;
    border-radius: 16px;
    padding: 16px;
    text-align: center;
  }
  .bp-std-victory-canvas {
    display: block;
    width: 100%;
    max-width: 560px;
    height: 210px;
    margin: 0 auto 12px;
    border-radius: 12px;
    border: 1px solid #334155;
    background: #050a14;
  }
  .bp-std-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    max-width: 560px;
    margin: 12px auto;
  }
  .bp-std-stat-box {
    background: #0f172a;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 10px;
    font-size: 0.85rem;
  }
`;

const ITEM_TYPES = [
  { kind: 'sun', emoji: '☀️', delta: 12, color: '#facc15', weight: 46 },
  { kind: 'cell', emoji: '🔋', delta: 20, color: '#22c55e', weight: 20 },
  { kind: 'gift', emoji: '💖', delta: 15, color: '#f472b6', weight: 18 },
  { kind: 'storm', emoji: '⛈️', delta: -10, color: '#ef4444', weight: 16 }
];

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;
  let lastTs = 0;

  const state = {
    tabletop: false,
    won: false,
    mistakeCount: 0,
    lastError: null,
    p1: createPlayerState('#38bdf8'),
    p2: createPlayerState('#2dd4bf'),
    keys: new Set(),
    starsBg: Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 85) / 100,
      r: (i % 3) * 0.6 + 0.8,
      phase: i * 0.7
    }))
  };

  function createPlayerState(accent) {
    return {
      accent,
      charge: 0,
      paddleX: 0.5, // normalized 0..1
      targetX: null,
      pointerId: null,
      catches: 0,
      giftsSent: 0,
      spawnTimer: 0.35,
      items: [],
      particles: [],
      floaters: []
    };
  }

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'solar_tug_duo');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-std-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'solar_tug_duo',
      title: {
        en: 'Solar Microgrid Duo (2-Player)',
        my: 'ဆိုလာလျှပ်စစ် နှစ်ယောက်တွဲ စွမ်းအင်ပြိုင်ပွဲ'
      },
      goal: {
        en: 'Work together on one screen to charge both the Clinic Battery and School Battery to 100% by catching solar energy and sharing boosts.',
        my: 'ဖုန်းတစ်လုံးတည်းတွင် နှစ်ဦးအတူ ဆိုလာစွမ်းအင်ဖမ်းယူကာ ဆေးခန်းနှင့် ကျောင်းဘက်ထရီ ၂ လုံးလုံး 100% ပြည့်အောင် ဖြည့်တင်းပါ။'
      },
      scienceConcept: {
        en: 'Shared microgrids balance generation and storage across buildings; when one battery is full, surplus energy can be routed to support neighbors.',
        my: 'မျှဝေသုံးစွဲသော Microgrid စနစ်တွင် ဘက်ထရီတစ်လုံး ပြည့်သွားသောအခါ ပိုလျှံစွမ်းအင်ကို အခြားအဆောက်အအုံသို့ မျှဝေပေးနိုင်သည်။'
      },
      hintTier1: {
        en: 'Catch golden sunbeams and green super cells while sliding away from red storm clouds.',
        my: 'ရွှေရောင်နေခြည်နှင့် အစိမ်းရောင်ဘက်ထရီများကို ဖမ်းယူပြီး အနီရောင်မုန်တိုင်းတိမ်များကို ရှောင်ပါ။'
      },
      hintTier2: {
        en: 'If your own battery reaches 100% first, watch for pink heart boosts — catching them sends +15% straight to your partner!',
        my: 'သင့်ဘက်ထရီ 100% အရင်ပြည့်သွားပါက ပန်းရောင်နှလုံးသားများကို ဖမ်းယူပေးခြင်းဖြင့် တစ်ဖက်ကစားသူထံ +15% ပေးပို့နိုင်သည်။'
      },
      realWorld: {
        en: 'Village solar microgrids link clinics, schools, and homes so surplus afternoon power from one roof can keep another building lit at night.',
        my: 'ကျေးရွာဆိုလာ Microgrid များတွင် ဆေးခန်းနှင့် ကျောင်းတို့ကို ချိတ်ဆက်ထားခြင်းဖြင့် ပိုလျှံသောလျှပ်စစ်ကို အပြန်အလှန် မျှဝေသုံးစွဲနိုင်သည်။'
      },
      mistakes: {
        storm_surge: {
          en: 'Storm surges drain -10% battery charge on impact — steer your solar reflector away from dark thunderclouds.',
          my: 'မုန်တိုင်းလျှပ်စီးနှင့် ထိမိပါက ဘက်ထရီ -10% လျော့ကျသဖြင့် မိုးတိမ်များကို ရှောင်တိမ်းပါ။'
        }
      }
    });
  }

  const t = () => COPY[lang] || COPY.en;
  const playSound = (type) => {
    try { sdk.playSound?.(type); } catch (_) {}
  };
  const speak = (text, btn) => {
    try { sdk.speakText?.(text, btn); } catch (_) {}
  };

  function resetGame() {
    state.won = false;
    state.mistakeCount = 0;
    state.lastError = null;
    state.p1 = createPlayerState('#38bdf8');
    state.p2 = createPlayerState('#2dd4bf');
    sdk.ai?.reportState({ stage: 1, lastError: null, mistakeCount: 0 });
    render();
    startLoop();
  }

  function pickItemDef(selfFull) {
    // Encourage teamwork gifts when a player's battery is already 100%
    const weights = ITEM_TYPES.map((it) => {
      if (selfFull && it.kind === 'gift') return it.weight * 2.4;
      return it.weight;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < ITEM_TYPES.length; i++) {
      r -= weights[i];
      if (r <= 0) return ITEM_TYPES[i];
    }
    return ITEM_TYPES[0];
  }

  function spawnItem(player) {
    const def = pickItemDef(player.charge >= 100);
    player.items.push({
      kind: def.kind,
      emoji: def.emoji,
      delta: def.delta,
      color: def.color,
      x: 0.1 + Math.random() * 0.8,
      y: -0.06,
      speed: 0.28 + Math.random() * 0.14
    });
  }

  function addBurst(player, xPx, yPx, color) {
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
      const spd = 45 + Math.random() * 75;
      player.particles.push({
        x: xPx,
        y: yPx,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 0.55,
        maxLife: 0.55,
        color
      });
    }
  }

  function addFloater(player, xPx, yPx, text, color) {
    player.floaters.push({ x: xPx, y: yPx, text, color, life: 1.0 });
  }

  // Keyboard handlers on window (cleaned up in unmount)
  const onKeyDown = (e) => {
    if (unmounted || state.won) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
    }
    state.keys.add(e.key.toLowerCase());
  };
  const onKeyUp = (e) => {
    state.keys.delete(e.key.toLowerCase());
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  let dom = {};

  function render() {
    if (unmounted) return;
    const copy = t();

    root.innerHTML = `
      <div class="bp-std-header">
        <h2 class="bp-std-title">⚡ ${copy.title}</h2>
        <div class="bp-std-actions">
          <button type="button" class="bp-std-btn ${state.tabletop ? 'active' : ''}" data-action="toggle-mode">
            🔄 ${state.tabletop ? copy.modeTabletop : copy.modeSide}
          </button>
          <button type="button" class="bp-std-btn" data-action="exit">← ${copy.exit}</button>
        </div>
      </div>

      <div class="bp-std-banner">
        <span>${copy.instructions}</span>
        <button type="button" class="bp-std-btn" data-action="speak-inst">🔊 ${copy.speak}</button>
      </div>

      ${state.won ? renderVictoryHtml(copy) : renderArenaHtml(copy)}
    `;

    root.querySelector('[data-action="exit"]').addEventListener('click', () => {
      playSound('tap');
      sdk.exitToHub?.();
    });

    root.querySelector('[data-action="toggle-mode"]').addEventListener('click', () => {
      state.tabletop = !state.tabletop;
      playSound('tap');
      render();
    });

    root.querySelector('[data-action="speak-inst"]').addEventListener('click', (e) => {
      playSound('tap');
      speak(copy.instructions, e.currentTarget);
    });

    if (state.won) {
      root.querySelector('[data-action="claim"]').addEventListener('click', () => {
        playSound('celebrate');
        sdk.completeMission?.({
          stars: 25,
          stemBadge: 'Solar Grid Captain',
          heartBadge: 'Sibling Teammate'
        });
      });
      root.querySelector('[data-action="play-again"]').addEventListener('click', () => {
        playSound('tap');
        resetGame();
      });
      dom = { victoryCanvas: root.querySelector('.bp-std-victory-canvas') };
      drawVictoryScene(dom.victoryCanvas, performance.now() / 1000);
    } else {
      dom = {
        c1: root.querySelector('[data-canvas="p1"]'),
        c2: root.querySelector('[data-canvas="p2"]'),
        bar1: root.querySelector('[data-bar="p1"]'),
        bar2: root.querySelector('[data-bar="p2"]'),
        pct1: root.querySelector('[data-pct="p1"]'),
        pct2: root.querySelector('[data-pct="p2"]')
      };
      bindCanvasPointer(dom.c1, state.p1, true);
      bindCanvasPointer(dom.c2, state.p2, false);
    }
  }

  function renderArenaHtml(copy) {
    return `
      <div class="bp-std-arena ${state.tabletop ? 'tabletop' : ''}">
        <div class="bp-std-lane bp-std-lane-p1">
          <div class="bp-std-lane-top">
            <span style="color:#38bdf8;">🏥 ${copy.p1Name}</span>
            <span data-pct="p1" style="color:#38bdf8;">${Math.round(state.p1.charge)}%</span>
          </div>
          <div class="bp-std-bar-bg">
            <div class="bp-std-bar-fill" data-bar="p1" style="width:${state.p1.charge}%; background:linear-gradient(90deg, #0284c7, #38bdf8);"></div>
          </div>
          <canvas class="bp-std-canvas" data-canvas="p1" width="420" height="290"></canvas>
          <div class="bp-std-controls-hint">
            <span>${copy.p1Controls}</span>
            <span>☀️ +12% · 🔋 +20% · 💖 +15%→P2 · ⛈️ -10%</span>
          </div>
        </div>

        <div class="bp-std-lane bp-std-lane-p2">
          <div class="bp-std-lane-top">
            <span style="color:#2dd4bf;">📚 ${copy.p2Name}</span>
            <span data-pct="p2" style="color:#2dd4bf;">${Math.round(state.p2.charge)}%</span>
          </div>
          <div class="bp-std-bar-bg">
            <div class="bp-std-bar-fill" data-bar="p2" style="width:${state.p2.charge}%; background:linear-gradient(90deg, #0d9488, #2dd4bf);"></div>
          </div>
          <canvas class="bp-std-canvas" data-canvas="p2" width="420" height="290"></canvas>
          <div class="bp-std-controls-hint">
            <span>${copy.p2Controls}</span>
            <span>☀️ +12% · 🔋 +20% · 💖 +15%→P1 · ⛈️ -10%</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderVictoryHtml(copy) {
    return `
      <div class="bp-std-victory">
        <canvas class="bp-std-victory-canvas" width="560" height="210"></canvas>
        <h3 style="margin:0 0 6px; color:#4ade80; font-size:1.3rem;">🎉 ${copy.victoryTitle}</h3>
        <p style="margin:0; color:#e2e8f0; font-size:0.92rem;">${copy.victorySub}</p>
        <div class="bp-std-stats">
          <div class="bp-std-stat-box">
            <div style="font-weight:700; color:#38bdf8; margin-bottom:4px;">🏥 ${copy.p1Name}</div>
            <div>${copy.catchesLabel}: <strong>${state.p1.catches}</strong> · ${copy.giftsLabel}: <strong>${state.p1.giftsSent}</strong></div>
          </div>
          <div class="bp-std-stat-box">
            <div style="font-weight:700; color:#2dd4bf; margin-bottom:4px;">📚 ${copy.p2Name}</div>
            <div>${copy.catchesLabel}: <strong>${state.p2.catches}</strong> · ${copy.giftsLabel}: <strong>${state.p2.giftsSent}</strong></div>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px;">
          <button type="button" class="bp-std-btn claim" data-action="claim">${copy.claimBtn}</button>
          <button type="button" class="bp-std-btn" data-action="play-again">↻ ${copy.playAgainBtn}</button>
        </div>
      </div>
    `;
  }

  function bindCanvasPointer(canvas, player, isP1) {
    if (!canvas) return;
    const toNormX = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return 0.5;
      let norm = (clientX - rect.left) / rect.width;
      // When P1 is rotated 180deg in tabletop mode, mirror horizontal pointer coordinate
      if (isP1 && state.tabletop) {
        norm = 1 - norm;
      }
      return Math.max(0.1, Math.min(0.9, norm));
    };

    canvas.addEventListener('pointerdown', (e) => {
      player.pointerId = e.pointerId;
      canvas.setPointerCapture?.(e.pointerId);
      player.targetX = toNormX(e.clientX);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (player.pointerId === e.pointerId) {
        player.targetX = toNormX(e.clientX);
      }
    });
    const endPointer = (e) => {
      if (player.pointerId === e.pointerId) {
        player.pointerId = null;
        player.targetX = null;
      }
    };
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
  }

  function updatePlayer(player, otherPlayer, dt, leftKey, rightKey, canvas) {
    const moveSpeed = 0.85;
    if (state.keys.has(leftKey)) {
      player.paddleX -= moveSpeed * dt;
      player.targetX = null;
    }
    if (state.keys.has(rightKey)) {
      player.paddleX += moveSpeed * dt;
      player.targetX = null;
    }
    if (player.targetX !== null) {
      const diff = player.targetX - player.paddleX;
      player.paddleX += diff * Math.min(1, dt * 16);
    }
    player.paddleX = Math.max(0.1, Math.min(0.9, player.paddleX));

    player.spawnTimer -= dt;
    if (player.spawnTimer <= 0) {
      spawnItem(player);
      player.spawnTimer = 0.72 + Math.random() * 0.45;
    }

    const w = canvas ? canvas.width : 420;
    const h = canvas ? canvas.height : 290;
    const paddleYNorm = 0.87;
    const paddleHalfW = 0.11;
    const copy = t();

    for (let i = player.items.length - 1; i >= 0; i--) {
      const it = player.items[i];
      it.y += it.speed * dt;

      const hitY = it.y >= paddleYNorm - 0.05 && it.y <= paddleYNorm + 0.05;
      const hitX = Math.abs(it.x - player.paddleX) <= paddleHalfW + 0.03;

      if (hitY && hitX) {
        const px = it.x * w;
        const py = paddleYNorm * h;
        if (it.kind === 'gift') {
          otherPlayer.charge = Math.min(100, otherPlayer.charge + it.delta);
          player.giftsSent += 1;
          player.catches += 1;
          playSound('success');
          addBurst(player, px, py, it.color);
          addFloater(player, px, py - 14, copy.giftTag, '#f472b6');
          addFloater(otherPlayer, otherPlayer.paddleX * w, paddleYNorm * h - 18, copy.giftReceived, '#f472b6');
        } else if (it.kind === 'storm') {
          player.charge = Math.max(0, player.charge + it.delta);
          state.mistakeCount += 1;
          state.lastError = 'storm_surge';
          sdk.ai?.reportState({ stage: 1, lastError: state.lastError, mistakeCount: state.mistakeCount });
          playSound('warning');
          addBurst(player, px, py, it.color);
          addFloater(player, px, py - 14, `${it.delta}%`, '#f87171');
        } else {
          player.charge = Math.min(100, player.charge + it.delta);
          player.catches += 1;
          playSound(it.kind === 'cell' ? 'success' : 'tap');
          addBurst(player, px, py, it.color);
          addFloater(player, px, py - 14, `+${it.delta}%`, it.color);
        }
        player.items.splice(i, 1);
      } else if (it.y > 1.08) {
        player.items.splice(i, 1);
      }
    }

    for (let i = player.particles.length - 1; i >= 0; i--) {
      const p = player.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) player.particles.splice(i, 1);
    }

    for (let i = player.floaters.length - 1; i >= 0; i--) {
      const f = player.floaters[i];
      f.y -= 32 * dt;
      f.life -= dt;
      if (f.life <= 0) player.floaters.splice(i, 1);
    }
  }

  function drawLane(canvas, player, nowSec) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = '#050a14';
    ctx.fillRect(0, 0, w, h);

    // Subtle twinkling stars
    for (const s of state.starsBg) {
      const alpha = 0.25 + 0.35 * Math.sin(nowSec * 2 + s.phase);
      ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Horizon grid line
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.87 + 12);
    ctx.lineTo(w, h * 0.87 + 12);
    ctx.stroke();

    // Falling objects
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '24px system-ui, sans-serif';
    for (const it of player.items) {
      const ix = it.x * w;
      const iy = it.y * h;
      ctx.fillStyle = `${it.color}28`;
      ctx.beginPath();
      ctx.arc(ix, iy, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(it.emoji, ix, iy + 1);
    }

    // Solar reflector paddle
    const px = player.paddleX * w;
    const py = h * 0.87;
    const pw = w * 0.22;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = player.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(px - pw / 2, py - 8, pw, 16, 8);
    ctx.fill();
    ctx.stroke();

    // Solar cell grid lines on paddle
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px - pw / 4, py - 6);
    ctx.lineTo(px - pw / 4, py + 6);
    ctx.moveTo(px + pw / 4, py - 6);
    ctx.lineTo(px + pw / 4, py + 6);
    ctx.stroke();

    // Particles
    for (const p of player.particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating feedback labels
    ctx.font = 'bold 13px system-ui, sans-serif';
    for (const f of player.floaters) {
      ctx.globalAlpha = Math.max(0, f.life);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;

    if (player.charge >= 100) {
      ctx.fillStyle = 'rgba(34, 197, 94, 0.16)';
      ctx.fillRect(0, 0, w, 26);
      ctx.fillStyle = '#4ade80';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText(t().fullLabel, w / 2, 14);
    }
  }

  function drawVictoryScene(canvas, nowSec) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const copy = t();

    ctx.fillStyle = '#070d18';
    ctx.fillRect(0, 0, w, h);

    // Night stars + radiant sun/power hub
    for (const s of state.starsBg) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.7)';
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h * 0.6, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ground
    ctx.fillStyle = '#064e3b';
    ctx.fillRect(0, h - 42, w, 42);

    // Central glowing solar hub
    const pulse = 20 + Math.sin(nowSec * 3) * 3;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.2)';
    ctx.beginPath();
    ctx.arc(w / 2, 54, pulse + 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(w / 2, 54, 16, 0, Math.PI * 2);
    ctx.fill();

    // Power lines to Clinic (left) & School (right)
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w / 2, 70);
    ctx.lineTo(145, 118);
    ctx.moveTo(w / 2, 70);
    ctx.lineTo(w - 145, 118);
    ctx.stroke();

    // Clinic building
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.fillRect(75, 118, 140, 58);
    ctx.strokeRect(75, 118, 140, 58);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(92, 136, 26, 20);
    ctx.fillRect(172, 136, 26, 20);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(copy.clinicBuilding, 145, 110);

    // School building
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#2dd4bf';
    ctx.fillRect(w - 215, 118, 140, 58);
    ctx.strokeRect(w - 215, 118, 140, 58);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(w - 198, 136, 26, 20);
    ctx.fillRect(w - 118, 136, 26, 20);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText(copy.schoolBuilding, w - 145, 110);
  }

  function updateHud() {
    if (dom.bar1) dom.bar1.style.width = `${state.p1.charge}%`;
    if (dom.bar2) dom.bar2.style.width = `${state.p2.charge}%`;
    if (dom.pct1) dom.pct1.textContent = `${Math.round(state.p1.charge)}%`;
    if (dom.pct2) dom.pct2.textContent = `${Math.round(state.p2.charge)}%`;
  }

  function startLoop() {
    stopLoop();
    lastTs = performance.now();
    const tick = (now) => {
      if (unmounted) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      if (!state.won) {
        updatePlayer(state.p1, state.p2, dt, 'a', 'd', dom.c1);
        updatePlayer(state.p2, state.p1, dt, 'arrowleft', 'arrowright', dom.c2);
        updateHud();
        drawLane(dom.c1, state.p1, now / 1000);
        drawLane(dom.c2, state.p2, now / 1000);

        if (state.p1.charge >= 100 && state.p2.charge >= 100) {
          state.won = true;
          sdk.ai?.reportState({ stage: 2, lastError: null, mistakeCount: state.mistakeCount });
          playSound('celebrate');
          render();
        }
      } else if (dom.victoryCanvas) {
        drawVictoryScene(dom.victoryCanvas, now / 1000);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  render();
  startLoop();

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      render();
    },
    unmount() {
      unmounted = true;
      stopLoop();
      sdk.ai?.clearContext();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
