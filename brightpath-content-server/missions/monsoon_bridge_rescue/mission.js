// BrightPath Custom Mission: Monsoon Bridge Rescue (မုန်သုန်တံတား ကယ်ဆယ်ရေး)
// High-craft 2D Verlet/PBD truss physics builder with live stress heatmaps, fracture particles,
// procedural Web Audio SFX, 3 escalating monsoon stages, and a Stage 3 humanitarian load choice.

const MATERIALS = {
  bamboo: {
    id: 'bamboo',
    emoji: '🎋',
    cost: 20,
    stiffness: 0.56,
    maxStrain: 0.022,
    weight: 0.35,
    baseColor: '#84cc16',
    darkColor: '#4d7c0f',
    width: 5
  },
  timber: {
    id: 'timber',
    emoji: '🪵',
    cost: 45,
    stiffness: 0.84,
    maxStrain: 0.042,
    weight: 0.65,
    baseColor: '#f59e0b',
    darkColor: '#92400e',
    width: 7
  },
  steel: {
    id: 'steel',
    emoji: '🔩',
    cost: 85,
    stiffness: 0.98,
    maxStrain: 0.085,
    weight: 1.15,
    baseColor: '#94a3b8',
    darkColor: '#475569',
    width: 8
  }
};

function buildStageGrid(cols, xStart, xEnd, deckY, topY, botY, options = {}) {
  const nodes = [];
  const stepX = (xEnd - xStart) / (cols - 1);
  // Road deck row (idx 0..cols-1)
  for (let c = 0; c < cols; c++) {
    const isEnd = c === 0 || c === cols - 1;
    nodes.push({
      id: `r_${c}`,
      x: Math.round(xStart + c * stepX),
      y: deckY,
      fixed: isEnd,
      isRoad: true,
      col: c,
      row: 1
    });
  }
  // Upper truss chord row
  for (let c = 0; c < cols; c++) {
    nodes.push({
      id: `u_${c}`,
      x: Math.round(xStart + c * stepX),
      y: topY,
      fixed: false,
      isRoad: false,
      col: c,
      row: 0
    });
  }
  // Lower cliff anchors (and optional lower free chord nodes)
  nodes.push({
    id: 'b_0',
    x: Math.round(xStart),
    y: botY,
    fixed: true,
    isRoad: false,
    col: 0,
    row: 2
  });
  if (options.lowerFreeNodes) {
    for (let c = 1; c < cols - 1; c++) {
      nodes.push({
        id: `b_${c}`,
        x: Math.round(xStart + c * stepX),
        y: botY,
        fixed: false,
        isRoad: false,
        col: c,
        row: 2
      });
    }
  }
  nodes.push({
    id: `b_${cols - 1}`,
    x: Math.round(xEnd),
    y: botY,
    fixed: true,
    isRoad: false,
    col: cols - 1,
    row: 2
  });
  return { nodes, maxSpan: Math.round(Math.hypot(stepX, deckY - topY) * 1.15) };
}

const STAGES = [
  (() => {
    const { nodes, maxSpan } = buildStageGrid(5, 140, 680, 246, 158, 316, { lowerFreeNodes: false });
    return {
      num: 1,
      spanLabel: '24m',
      budget: 460,
      truckMass: 1.0,
      truckSpeed: 94,
      riverY: 348,
      rainDensity: 40,
      cargoEmoji: '💊',
      leftId: 'r_0',
      rightId: 'r_4',
      nodes,
      maxSpan
    };
  })(),
  (() => {
    const { nodes, maxSpan } = buildStageGrid(6, 110, 710, 242, 154, 312, { lowerFreeNodes: true });
    return {
      num: 2,
      spanLabel: '38m',
      budget: 740,
      truckMass: 1.38,
      truckSpeed: 92,
      riverY: 326,
      rainDensity: 65,
      cargoEmoji: '🔋',
      leftId: 'r_0',
      rightId: 'r_5',
      nodes,
      maxSpan
    };
  })(),
  (() => {
    const { nodes, maxSpan } = buildStageGrid(7, 90, 730, 238, 152, 308, { lowerFreeNodes: true });
    return {
      num: 3,
      spanLabel: '46m',
      budget: 980,
      truckMass: 1.72,
      truckSpeed: 88,
      riverY: 318,
      rainDensity: 90,
      cargoEmoji: '💧📚',
      leftId: 'r_0',
      rightId: 'r_6',
      nodes,
      maxSpan
    };
  })()
];

const COPY = {
  en: {
    title: 'Monsoon Bridge Rescue',
    exit: 'Exit',
    stageBadge: (n, span) => `Stage ${n}/3 • ${span} Gorge`,
    budgetLabel: 'Budget',
    stressLabel: 'Peak Strain',
    triLabel: 'Triangles',
    matBamboo: 'Bamboo',
    matTimber: 'Timber',
    matSteel: 'Steel',
    undo: 'Undo',
    clear: 'Clear',
    testDrive: 'Test Drive',
    editBridge: 'Edit Bridge',
    nextStage: 'Next Gorge →',
    claimBtn: 'Claim +45 ⭐ & Badges',
    stagePrompts: [
      'Stage 1 (24m Gorge): Emergency medicine needs to cross! Connect the left & right road piers and brace with triangles.',
      'Stage 2 (38m Flash Flood): Heavy Clinic Solar Battery! Reinforce mid-span trusses and cliff anchors against floodwater.',
      'Stage 3 (46m Storm Crossing): Choose your relief convoy strategy below, then engineer a bridge strong enough for the load!'
    ],
    humanityTitle: 'Humanity & Engineering Choice — Storm Convoy',
    humanityDesc: 'Floodwaters are rising fast. How will you carry the Water Purifier and Schoolbooks across?',
    choiceHeavy: 'Heavy Combined Convoy (1.72× load, $980 budget) — Deliver both in 1 urgent trip before banks erode.',
    choiceSplit: 'Split Relief Trips (1.22× load, $820 budget) — Carry Water Purifier safely first, then return for Schoolbooks.',
    choiceFeedbackHeavy: 'Bold combined mission! You have $980—use Steel/Timber bottom chords & tight triangles for the heavy load.',
    choiceFeedbackSplit: 'Safety-first choice! Lower truck weight (1.22×) reduces strain with a tighter $820 budget.',
    hintDrag: 'Drag node-to-node (or tap two dots) to build • Tap a beam to remove',
    errNoRoad: 'No complete road deck from left cliff to right cliff yet! Connect the horizontal road dots across the gorge.',
    errOverBudget: 'Out of budget! Remove or swap expensive Steel beams for Bamboo/Timber triangles.',
    errNoTriangles: 'Collapse! A flat road beam has zero triangles and bent under the truck. Add diagonal braces to form triangles!',
    errFracture: (matName, reason) => `Beam snapped (${matName})! ${reason}`,
    reasonTension: 'Bottom road chord stretched past its limit—upgrade bottom tension chords to Timber or Steel.',
    reasonCompression: 'Upper brace buckled under truck weight—add extra diagonal triangles or stronger Timber/Steel.',
    reasonSag: 'Excessive deck sag—anchor diagonal struts to the cliff ledges or upper truss chord.',
    stageWin: (n, maxPct) => `Safe crossing! Peak structural strain was only ${maxPct}% on Stage ${n}.`,
    finalTitle: 'All 3 Relief Convoys Delivered Safely!',
    finalDesc: 'Your triangulated Bamboo, Timber, and Steel trusses carried medicine, solar power, clean water, and schoolbooks across the monsoon valley.',
    badgeStem: 'Structural Bridge Engineer',
    badgeHeart: 'Lifeline Builder',
    speakIntro: 'Read Briefing'
  },
  my: {
    title: 'မုန်သုန်တံတား ကယ်ဆယ်ရေး',
    exit: 'ထွက်မည်',
    stageBadge: (n, span) => `အဆင့် ${n}/၃ • ${span} ချောက်`,
    budgetLabel: 'ဘတ်ဂျက်',
    stressLabel: 'အမြင့်ဆုံး ဖိစီးအား',
    triLabel: 'တြိဂံအရေအတွက်',
    matBamboo: 'ဝါး',
    matTimber: 'သစ်သား',
    matSteel: 'သံမဏိ',
    undo: 'နောက်ပြန်',
    clear: 'အကုန်ဖျက်',
    testDrive: 'စမ်းမောင်းမယ်',
    editBridge: 'ပြန်ပြင်မယ်',
    nextStage: 'နောက်တစ်ဆင့်သို့ →',
    claimBtn: 'ဆု +45 ⭐ နှင့် တံဆိပ်ယူမည်',
    stagePrompts: [
      'အဆင့် ၁ (24m ချောက်): အရေးပေါ်ဆေးဝါးကား ဖြတ်ကူးရန် ဘယ်ညာကမ်းထိပ် လမ်းတန်းများဆက်ပြီး တြိဂံပုံစံ ထောက်တိုင်များ တပ်ဆင်ပါ။',
      'အဆင့် ၂ (38m ရေကြီးချိန်): လေးလံသော ဆေးခန်းဆိုလာဘက်ထရီကား ဖြတ်နိုင်ရန် အလယ်တံတားနှင့် ကမ်းထိပ်အောက်ခံတန်းများကို ခိုင်ခံ့အောင် ဆောက်ပါ။',
      'အဆင့် ၃ (46m မုန်တိုင်းချောက်): အောက်ပါ ကယ်ဆယ်ရေးပစ္စည်း သယ်ယူပုံကို ရွေးချယ်ပြီး ဝန်အားခံနိုင်သော တံတားတည်ဆောက်ပါ!'
    ],
    humanityTitle: 'မေတ္တာနှင့် အင်ဂျင်နီယာ ဆုံးဖြတ်ချက်',
    humanityDesc: 'မုန်တိုင်းရေ မြင့်တက်နေပါပြီ။ ရေသန့်စင်စက်နှင့် ကျောင်းသုံးစာအုပ်များကို မည်သို့ပို့ဆောင်မလဲ?',
    choiceHeavy: 'တစ်ခေါက်တည်း အပြည့်သယ်မည် (ဝန် 1.72×၊ ဘတ်ဂျက် $980) — ရေမတက်မီ နှစ်မျိုးလုံး အမြန်ပို့မည်။',
    choiceSplit: 'နှစ်ခေါက်ခွဲ၍ ဘေးကင်းစွာသယ်မည် (ဝန် 1.22×၊ ဘတ်ဂျက် $820) — ရေသန့်စက်အရင်ပို့ပြီး စာအုပ်ပြန်သယ်မည်။',
    choiceFeedbackHeavy: 'ဝန်လေးသော တစ်ခေါက်တည်းခရီး! $980 ဘတ်ဂျက်ဖြင့် အောက်ခံကြိုးတန်းတွင် သံမဏိ/သစ်သားနှင့် တြိဂံများ ခိုင်ခံ့အောင် သုံးပါ။',
    choiceFeedbackSplit: 'ဘေးကင်းမှုဦးစားပေး ရွေးချယ်မှု! ကားဝန်အား (1.22×) ပေါ့ပါးသဖြင့် $820 ဘတ်ဂျက်ဖြင့် တြိဂံတံတား စနစ်တကျ တည်ဆောက်ပါ။',
    hintDrag: 'အစက်တစ်ခုမှ တစ်ခုသို့ ဆွဲဆက်ပါ (သို့) ၂ ချက်နှိပ်ပါ • တန်းပေါ်နှိပ်၍ ပြန်ဖြုတ်နိုင်သည်',
    errNoRoad: 'ဘယ်ဘက်ကမ်းမှ ညာဘက်ကမ်းအထိ ကားလမ်းတန်း မပြည့်စုံသေးပါ! အလယ်လမ်းအစက်များကို ဆက်ပေးပါ။',
    errOverBudget: 'ဘတ်ဂျက်မလောက်ပါ! ဈေးကြီးသော သံမဏိတန်းအချို့ကို ဝါး သို့ သစ်သားတြိဂံဖြင့် အစားထိုးကြည့်ပါ။',
    errNoTriangles: 'တံတားပြိုကျသွားပြီ! တြိဂံမပါသော ပြားချပ်လမ်းတန်းသည် ကားဝန်အောက်တွင် ကွေးညွတ်ကျိုးပဲ့သွားသည်။ စောင်းတန်းများဖြင့် တြိဂံဖွဲ့ပါ!',
    errFracture: (matName, reason) => `တန်းကျိုးပဲ့သွားသည် (${matName})! ${reason}`,
    reasonTension: 'အောက်ခြေလမ်းတန်း ဆွဲဆန့်အား ကျော်လွန်သွားသည် — သစ်သား သို့မဟုတ် သံမဏိဖြင့် အားဖြည့်ပါ။',
    reasonCompression: 'အပေါ်စောင်းတန်း ဖိညှစ်အားကြောင့် ကျိုးသွားသည် — တြိဂံထောက်တိုင် သို့မဟုတ် သစ်သား/သံမဏိ ထပ်ထည့်ပါ။',
    reasonSag: 'တံတားအလယ် ညွတ်ကျလွန်းနေသည် — ကမ်းထိပ်အောက်ခံအစက် သို့မဟုတ် အပေါ်တန်းသို့ စောင်းတန်းချိတ်ပါ။',
    stageWin: (n, maxPct) => `ဘေးကင်းစွာ ဖြတ်ကျော်နိုင်ပြီ! အဆင့် ${n} တွင် အမြင့်ဆုံး ဖိစီးအား ${maxPct}% သာရှိခဲ့သည်။`,
    finalTitle: 'ကယ်ဆယ်ရေးခရီးစဉ် ၃ ခုလုံး အောင်မြင်စွာ ပို့ဆောင်ပြီးပါပြီ!',
    finalDesc: 'ဝါး၊ သစ်သားနှင့် သံမဏိ တြိဂံတံတားများဖြင့် ဆေးဝါး၊ ဆိုလာဘက်ထရီ၊ ရေသန့်စက်နှင့် ကျောင်းသုံးစာအုပ်များကို ဘေးကင်းစွာ ပို့ဆောင်ပေးနိုင်ခဲ့ပါပြီ။',
    badgeStem: 'တံတားတည်ဆောက်ရေး အင်ဂျင်နီယာ',
    badgeHeart: 'အသက်ကယ်တံတား ဖန်တီးသူ',
    speakIntro: 'အသံနားထောင်ရန်'
  }
};

const STYLES = `
  .bp-mbr-root {
    display: flex;
    flex-direction: column;
    gap: 12px;
    color: #f8fafc;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Myanmar", sans-serif;
  }
  .bp-mbr-root * { box-sizing: border-box; }
  .bp-mbr-card {
    background: #0f172a;
    border: 1.5px solid #26354d;
    border-radius: 16px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .bp-mbr-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .bp-mbr-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .bp-mbr-pill {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    background: rgba(56, 189, 248, 0.14);
    border: 1px solid rgba(56, 189, 248, 0.45);
    color: #38bdf8;
  }
  .bp-mbr-prompt {
    margin: 0;
    font-size: 0.94rem;
    line-height: 1.75;
    color: #cbd5e1;
  }
  .bp-mbr-hud {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .bp-mbr-stat {
    background: #162033;
    border: 1px solid #26354d;
    border-radius: 12px;
    padding: 8px 10px;
    text-align: center;
  }
  .bp-mbr-stat-lbl {
    font-size: 0.74rem;
    color: #94a3b8;
  }
  .bp-mbr-stat-val {
    font-size: 1.02rem;
    font-weight: 800;
    margin-top: 2px;
  }
  .bp-mbr-canvas-wrap {
    position: relative;
    border-radius: 14px;
    overflow: hidden;
    border: 1.5px solid #334155;
    background: #060c18;
  }
  .bp-mbr-canvas {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 820 / 430;
    touch-action: none;
    cursor: crosshair;
  }
  .bp-mbr-hint-bar {
    font-size: 0.82rem;
    color: #94a3b8;
    text-align: center;
    line-height: 1.65;
  }
  .bp-mbr-toolbar {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .bp-mbr-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  @media (min-width: 640px) {
    .bp-mbr-actions {
      grid-template-columns: 1fr 1fr 1.6fr;
    }
  }
  .bp-mbr-btn {
    min-height: 48px;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1.5px solid #334155;
    background: #1e293b;
    color: #f8fafc;
    font-size: 0.88rem;
    font-weight: 700;
    line-height: 1.4;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
  }
  .bp-mbr-btn:active:not(:disabled) { transform: scale(0.98); }
  .bp-mbr-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .bp-mbr-btn.active {
    border-color: #facc15;
    background: rgba(250, 204, 21, 0.16);
    color: #fde047;
  }
  .bp-mbr-btn.primary {
    background: linear-gradient(135deg, #38bdf8, #0ea5e9);
    border-color: transparent;
    color: #082f49;
  }
  .bp-mbr-btn.emerald {
    background: linear-gradient(135deg, #34d399, #10b981);
    border-color: transparent;
    color: #022c22;
  }
  .bp-mbr-btn.amber {
    background: linear-gradient(135deg, #facc15, #f59e0b);
    border-color: transparent;
    color: #422006;
  }
  .bp-mbr-banner {
    padding: 11px 12px;
    border-radius: 12px;
    font-size: 0.9rem;
    line-height: 1.75;
    border: 1px solid #334155;
    background: #162033;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .bp-mbr-banner.warn {
    border-color: rgba(251, 113, 133, 0.6);
    background: rgba(251, 113, 133, 0.12);
    color: #fecdd3;
  }
  .bp-mbr-banner.success {
    border-color: rgba(52, 211, 153, 0.6);
    background: rgba(52, 211, 153, 0.12);
    color: #a7f3d0;
  }
  .bp-mbr-banner.info {
    border-color: rgba(56, 189, 248, 0.45);
    background: rgba(56, 189, 248, 0.1);
    color: #bae6fd;
  }
  .bp-mbr-choice-box {
    background: #162033;
    border: 1.5px solid rgba(251, 113, 133, 0.5);
    border-radius: 14px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .bp-mbr-choice-btn {
    width: 100%;
    min-height: 52px;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1.5px solid #334155;
    background: #0f172a;
    color: #f8fafc;
    font-size: 0.88rem;
    line-height: 1.7;
    text-align: left;
    cursor: pointer;
  }
  .bp-mbr-choice-btn.selected {
    border-color: #34d399;
    background: rgba(52, 211, 153, 0.14);
  }
  .bp-mbr-speak {
    min-width: 48px;
    min-height: 48px;
    border-radius: 50%;
    border: 1.5px solid rgba(250, 204, 21, 0.5);
    background: rgba(250, 204, 21, 0.12);
    color: #facc15;
    font-size: 1.15rem;
    cursor: pointer;
    flex-shrink: 0;
  }
`;

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;
  let customAudioCtx = null;

  const state = {
    stageIdx: 0, // 0, 1, 2
    mode: 'build', // 'build' | 'sim' | 'won_stage' | 'won_all'
    selectedMat: 'bamboo',
    stage3Choice: null, // null | 'heavy' | 'split'
    struts: [], // { id, a, b, mat, isRoad, restLen, strain, smoothStrain, broken, tensionSign }
    simNodes: [],
    dragFromId: null,
    tapStartId: null,
    pointerPos: null,
    hoverNodeId: null,
    hoverStrutIdx: -1,
    truck: { x: 0, y: 0, vx: 0, progress: 0, wheelRot: 0, active: false },
    maxStressPct: 0,
    simGraceFrames: 0,
    lastCreakTs: 0,
    shakeMag: 0,
    particles: [],
    splashes: [],
    rainDrops: Array.from({ length: 85 }, (_, i) => ({
      x: (i * 97) % 820,
      y: (i * 53) % 430,
      len: 12 + (i % 4) * 5,
      spd: 340 + (i % 5) * 45
    })),
    feedback: { kind: 'info', text: null },
    mistakeCount: 0,
    lastError: null,
    completedReported: false
  };

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'monsoon_bridge_rescue');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-mbr-root';
  container.innerHTML = '';
  container.appendChild(root);

  const C = () => COPY[lang] || COPY.en;
  const stageCfg = () => STAGES[state.stageIdx];
  const activeBudget = () => {
    const base = stageCfg();
    if (state.stageIdx === 2 && state.stage3Choice === 'split') return 820;
    return base.budget;
  };
  const activeTruckMass = () => {
    const base = stageCfg();
    if (state.stageIdx === 2 && state.stage3Choice === 'split') return 1.22;
    return base.truckMass;
  };

  // Procedural Web Audio SFX
  function ensureAudio() {
    if (unmounted) return null;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!customAudioCtx) customAudioCtx = new AudioCtor();
    if (customAudioCtx.state === 'suspended') {
      customAudioCtx.resume().catch(() => {});
    }
    return customAudioCtx;
  }

  function playSnapClack(mat) {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = mat === 'steel' ? 'triangle' : mat === 'timber' ? 'sine' : 'square';
      const f = mat === 'steel' ? 620 : mat === 'timber' ? 280 : 440;
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.55, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (_) {}
  }

  function playStressCreak() {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.linearRampToValueAtTime(195, now + 0.14);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (_) {}
  }

  function playFractureSnap() {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(290, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.19);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch (_) {}
  }

  function playWaterSplash() {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufSize = Math.floor(ctx.sampleRate * 0.22);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(650, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    } catch (_) {}
  }

  function playSound(kind) {
    try { sdk.playSound?.(kind); } catch (_) {}
  }
  function speak(text, btn) {
    try { sdk.speakText?.(text, btn); } catch (_) {}
  }

  // Graph & Triangle Helpers
  function calcSpent() {
    return state.struts.reduce((s, st) => s + (MATERIALS[st.mat]?.cost || 0), 0);
  }

  function getRoadPath() {
    const cfg = stageCfg();
    const adj = new Map();
    for (const st of state.struts) {
      if (!st.isRoad || st.broken) continue;
      if (!adj.has(st.a)) adj.set(st.a, []);
      if (!adj.has(st.b)) adj.set(st.b, []);
      adj.get(st.a).push(st.b);
      adj.get(st.b).push(st.a);
    }
    const q = [[cfg.leftId]];
    const visited = new Set([cfg.leftId]);
    while (q.length > 0) {
      const path = q.shift();
      const tail = path[path.length - 1];
      if (tail === cfg.rightId) return path;
      for (const nxt of adj.get(tail) || []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          q.push([...path, nxt]);
        }
      }
    }
    return null;
  }

  function analyzeTriangles() {
    const adj = new Map();
    const edgeTris = new Map();
    const edgeKey = (u, v) => (u < v ? `${u}|${v}` : `${v}|${u}`);
    for (const st of state.struts) {
      if (st.broken) continue;
      if (!adj.has(st.a)) adj.set(st.a, new Set());
      if (!adj.has(st.b)) adj.set(st.b, new Set());
      adj.get(st.a).add(st.b);
      adj.get(st.b).add(st.a);
      edgeTris.set(edgeKey(st.a, st.b), 0);
    }
    const nodeIds = [...adj.keys()].sort();
    let triCount = 0;
    for (let i = 0; i < nodeIds.length; i++) {
      const u = nodeIds[i];
      for (let j = i + 1; j < nodeIds.length; j++) {
        const v = nodeIds[j];
        if (!adj.get(u)?.has(v)) continue;
        for (let k = j + 1; k < nodeIds.length; k++) {
          const w = nodeIds[k];
          if (adj.get(u)?.has(w) && adj.get(v)?.has(w)) {
            triCount += 1;
            edgeTris.set(edgeKey(u, v), (edgeTris.get(edgeKey(u, v)) || 0) + 1);
            edgeTris.set(edgeKey(u, w), (edgeTris.get(edgeKey(u, w)) || 0) + 1);
            edgeTris.set(edgeKey(v, w), (edgeTris.get(edgeKey(v, w)) || 0) + 1);
          }
        }
      }
    }
    return { triCount, edgeTris, edgeKey };
  }

  function getTelemetryMetrics() {
    const roadPath = getRoadPath();
    const { triCount } = analyzeTriangles();
    const budgetLeft = activeBudget() - calcSpent();
    let weakestMaterial = null;
    let peak = 0;
    for (const st of state.struts) {
      const ratio = (st.smoothStrain || 0) / (MATERIALS[st.mat]?.maxStrain || 0.06);
      if (ratio >= peak) {
        peak = ratio;
        weakestMaterial = st.mat;
      }
    }
    return {
      stage: state.stageIdx + 1,
      maxStressPct: state.maxStressPct,
      weakestMaterial,
      budgetLeft,
      hasRoadPath: Boolean(roadPath),
      triangleCount: triCount,
      mistakeCount: state.mistakeCount
    };
  }

  function pushAiState(lastError = null) {
    sdk.ai?.reportState({
      stage: state.stageIdx + 1,
      metrics: getTelemetryMetrics(),
      lastError,
      mistakeCount: state.mistakeCount
    });
  }

  // Register AI Mentor context
  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'monsoon_bridge_rescue',
      conceptTag: 'structural_trusses',
      title: {
        en: 'Monsoon Bridge Rescue',
        my: 'မုန်သုန်တံတား ကယ်ဆယ်ရေး'
      },
      goal: {
        en: 'Build a triangulated 2D truss bridge within budget so the supply truck drives across without snapping any beam.',
        my: 'ဘတ်ဂျက်အတွင်း တြိဂံပုံစံ Truss တံတားတည်ဆောက်ပြီး ကယ်ဆယ်ရေးကား ဘေးကင်းစွာ ဖြတ်ကူးနိုင်အောင် လုပ်ဆောင်ပါ။'
      },
      scienceConcept: {
        en: 'A square bends easily, but a triangle locks angles rigidly! Top chords carry compression while bottom road chords carry tension.',
        my: 'လေးထောင့်ပုံစံသည် ဝန်အောက်တွင် ယိုင်လွယ်သော်လည်း တြိဂံပုံစံသည် တွန်းအားနှင့် ဆွဲဆန့်အားကို တစ်ပြိုင်နက် ခံနိုင်ရည်ရှိသည်။'
      },
      hintTier1: {
        en: 'First connect the middle row of road dots across the gorge, then add diagonal braces up to the top chord dots to form triangles.',
        my: 'အလယ်လမ်းအစက်များကို အရင်ဆက်ပြီး အပေါ်အစက်များဆီသို့ စောင်းတန်းများဆက်၍ တြိဂံပုံစံများ ဖန်တီးပါ။'
      },
      hintTier2: {
        en: 'Use cheap Bamboo ($20) for light upper braces and upgrade high-tension bottom road beams to Timber ($45) or Steel ($85).',
        my: 'အပေါ်တန်းများတွင် ဈေးသက်သာသော ဝါး ($20) သုံးပြီး ဆွဲဆန့်အားများသော အောက်ခြေလမ်းတန်းကို သစ်သား ($45) သို့ သံမဏိ ($85) ဖြင့် အားဖြည့်ပါ။'
      },
      hintTier3: {
        en: 'Build a Warren truss: 1) Connect all road dots across the middle, 2) Connect upper row dots, 3) Zig-zag diagonals between road and upper dots + anchor cliff diagonals.',
        my: '၁) အလယ်လမ်းအစက်အားလုံးဆက်ပါ → ၂) အပေါ်တန်းအစက်များဆက်ပါ → ၃) အပေါ်နှင့်အောက် စောင်းတန်းများ ဇစ်ဇက်ဆက်၍ ကမ်းထိပ်တြိဂံများ ချိတ်ပါ။'
      },
      realWorld: {
        en: 'Mountain suspension and Bailey truss bridges across Southeast Asia use triangular steel frames to carry emergency trucks over monsoon rivers.',
        my: 'တောင်တန်းဒေသရှိ သံမဏိ Bailey Truss တံတားများသည် မုန်သုန်မြစ်ချောင်းများကို ဖြတ်ကျော်၍ ကယ်ဆယ်ရေးကားများ ပို့ဆောင်ပေးကြသည်။'
      },
      mistakes: {
        no_road: {
          en: 'Connect every horizontal road dot from the left cliff to the right cliff before pressing Test Drive.',
          my: 'စမ်းမောင်းမီ ဘယ်ဘက်ကမ်းမှ ညာဘက်ကမ်းအထိ လမ်းတန်းအားလုံး ဆက်သွယ်ပေးပါ။'
        },
        no_triangles: {
          en: 'Flat unbraced road beams bend like rulers under a truck! Add diagonal struts to create rigid triangles.',
          my: 'တြိဂံမပါသော ပြားချပ်လမ်းတန်းသည် ကားဝန်အောက်တွင် ကွေးကျိုးသွားတတ်သည်။ စောင်းတန်းများဖြင့် တြိဂံဖွဲ့ပါ!'
        },
        beam_fracture: {
          en: 'One strut exceeded its material strain limit. Upgrade red/amber beams to Timber or Steel or add a supporting triangle.',
          my: 'တန်းတစ်ခု ဖိစီးအားကျော်လွန်သွားပါပြီ! အနီ/အဝါရောင်တန်းကို သစ်သား/သံမဏိသို့ မြှင့်တင်ပါ သို့မဟုတ် တြိဂံထပ်ဖြည့်ပါ။'
        },
        over_budget: {
          en: 'Budget exceeded! Replace outer braces with Bamboo ($20) and reserve Steel ($85) for the heaviest center spans.',
          my: 'ဘတ်ဂျက်ကျော်နေပါပြီ! အပြင်တန်းများကို ဝါး ($20) ဖြင့်လဲပြီး အလယ်ပိုင်းတွင်သာ သံမဏိသုံးပါ။'
        }
      },
      diagnose: (m = {}, l = 'en') => {
        if (!m.hasRoadPath) {
          return l === 'my'
            ? 'လက်ရှိတွင် ဘယ်ညာကမ်းထိပ် လမ်းတန်း မဆက်ရသေးပါ — အလယ်တန်းအစက်များကို အရင်ဆက်ပါ။'
            : 'Road deck is incomplete—connect all horizontal road nodes from left cliff to right cliff.';
        }
        if ((m.budgetLeft ?? 0) < 0) {
          return l === 'my'
            ? `ဘတ်ဂျက် $${Math.abs(m.budgetLeft)} ကျော်နေပါတယ်! တန်းအချို့ကို ဝါး ($20) ဖြင့် အစားထိုးပါ။`
            : `Over budget by $${Math.abs(m.budgetLeft)}! Tap expensive beams to remove and swap in Bamboo ($20).`;
        }
        if ((m.triangleCount || 0) < 2) {
          return l === 'my'
            ? `လက်ရှိ တြိဂံ ${m.triangleCount || 0} ခုသာ ရှိသေးလို့ တံတားကွေးကျနိုင်ပါတယ် — စောင်းတန်းများ ထပ်ဆက်ပါ။`
            : `Only ${m.triangleCount || 0} triangle(s) detected—add diagonal braces to the upper or lower chord so weight transfers into axial truss forces.`;
        }
        if ((m.maxStressPct || 0) >= 85) {
          const mat = m.weakestMaterial || 'bamboo';
          return l === 'my'
            ? `အမြင့်ဆုံး ဖိစီးအား ${m.maxStressPct}% (${mat}) ရောက်နေပါပြီ! ထိုအပိုင်းကို ပိုခိုင်သော ပစ္စည်းသို့ ပြောင်းပါ။`
            : `Peak strain hit ${m.maxStressPct}% on a ${mat} strut! Upgrade that high-strain zone or add another bracing triangle.`;
        }
        return '';
      }
    });
  }

  // Stage initialization
  function loadStage(idx) {
    state.stageIdx = idx;
    state.mode = 'build';
    state.struts = [];
    state.simNodes = [];
    state.dragFromId = null;
    state.tapStartId = null;
    state.hoverNodeId = null;
    state.hoverStrutIdx = -1;
    state.particles = [];
    state.splashes = [];
    state.maxStressPct = 0;
    state.shakeMag = 0;
    state.truck = { x: 0, y: 0, vx: 0, progress: 0, wheelRot: 0, active: false };
    state.feedback = { kind: 'info', text: null };
    if (idx === 2 && !state.stage3Choice) {
      state.stage3Choice = 'heavy';
    }
    pushAiState(null);
  }

  function resetSimToBuild(keepFeedback = false) {
    state.mode = 'build';
    state.simNodes = [];
    state.struts.forEach((st) => {
      st.broken = false;
      st.strain = 0;
      st.smoothStrain = 0;
    });
    state.truck.active = false;
    state.particles = [];
    state.splashes = [];
    state.shakeMag = 0;
    if (!keepFeedback) {
      state.maxStressPct = 0;
      state.feedback = { kind: 'info', text: null };
    }
  }

  function addOrToggleStrut(idA, idB) {
    if (!idA || !idB || idA === idB) return;
    const cfg = stageCfg();
    const nA = cfg.nodes.find((n) => n.id === idA);
    const nB = cfg.nodes.find((n) => n.id === idB);
    if (!nA || !nB) return;

    const dist = Math.hypot(nA.x - nB.x, nA.y - nB.y);
    if (dist > cfg.maxSpan) return;

    const existingIdx = state.struts.findIndex(
      (s) => (s.a === idA && s.b === idB) || (s.a === idB && s.b === idA)
    );
    if (existingIdx !== -1) {
      if (state.struts[existingIdx].mat !== state.selectedMat) {
        state.struts[existingIdx].mat = state.selectedMat;
        playSnapClack(state.selectedMat);
      } else {
        state.struts.splice(existingIdx, 1);
        playSound('tap');
      }
      updateHudDom();
      pushAiState(null);
      return;
    }

    const isRoad = Boolean(nA.isRoad && nB.isRoad && Math.abs(nA.col - nB.col) === 1);
    state.struts.push({
      id: `${idA}_${idB}`,
      a: idA,
      b: idB,
      mat: state.selectedMat,
      isRoad,
      restLen: dist,
      strain: 0,
      smoothStrain: 0,
      broken: false
    });
    playSnapClack(state.selectedMat);
    // Spark burst at midpoint
    const mx = (nA.x + nB.x) / 2;
    const my = (nA.y + nB.y) / 2;
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      state.particles.push({
        x: mx, y: my,
        vx: Math.cos(a) * 55, vy: Math.sin(a) * 55,
        color: '#facc15', size: 2.5, life: 0.25, maxLife: 0.25, gravity: false
      });
    }
    updateHudDom();
    pushAiState(null);
  }

  function startTestDrive() {
    ensureAudio();
    const copy = C();
    const roadPath = getRoadPath();
    if (!roadPath) {
      playSound('warning');
      state.mistakeCount += 1;
      state.feedback = { kind: 'warn', text: copy.errNoRoad };
      pushAiState('no_road');
      renderBanner();
      return;
    }
    if (calcSpent() > activeBudget()) {
      playSound('warning');
      state.mistakeCount += 1;
      state.feedback = { kind: 'warn', text: copy.errOverBudget };
      pushAiState('over_budget');
      renderBanner();
      return;
    }

    const cfg = stageCfg();
    const nodeMassMap = new Map();
    cfg.nodes.forEach((n) => nodeMassMap.set(n.id, 1.0));
    state.struts.forEach((st) => {
      const w = (MATERIALS[st.mat]?.weight || 0.5) * 0.5;
      nodeMassMap.set(st.a, (nodeMassMap.get(st.a) || 1) + w);
      nodeMassMap.set(st.b, (nodeMassMap.get(st.b) || 1) + w);
      st.broken = false;
      st.strain = 0;
      st.smoothStrain = 0;
    });

    state.simNodes = cfg.nodes.map((n) => ({
      ...n,
      baseX: n.x,
      baseY: n.y,
      oldX: n.x,
      oldY: n.y,
      invMass: n.fixed ? 0 : 1 / (nodeMassMap.get(n.id) || 1)
    }));

    const startNode = state.simNodes.find((n) => n.id === cfg.leftId);
    state.truck = {
      x: startNode.x - 38,
      y: startNode.y,
      progress: 0,
      roadPath,
      wheelRot: 0,
      active: true
    };
    state.mode = 'sim';
    state.maxStressPct = 0;
    state.simGraceFrames = 0;
    state.feedback = { kind: 'info', text: null };
    playSound('step');
    renderToolbarAndActions();
    renderBanner();
  }

  function stepPhysics(dt) {
    const cfg = stageCfg();
    const simNodes = state.simNodes;
    const nodeMap = new Map(simNodes.map((n) => [n.id, n]));
    const { edgeTris, edgeKey } = analyzeTriangles();

    state.simGraceFrames += 1;

    // Advance truck along road X
    const leftX = cfg.nodes.find((n) => n.id === cfg.leftId).x - 38;
    const rightX = cfg.nodes.find((n) => n.id === cfg.rightId).x + 36;
    if (state.truck.active && state.mode === 'sim') {
      state.truck.x += cfg.truckSpeed * dt;
      state.truck.wheelRot += 8.5 * dt;
    }

    // Locate active road segment under truck
    const roadNodes = state.truck.roadPath.map((id) => nodeMap.get(id)).filter(Boolean);
    let segA = roadNodes[0];
    let segB = roadNodes[1] || roadNodes[0];
    let segU = 0;
    let truckY = cfg.nodes[0].y;
    let truckAngle = 0;

    for (let i = 0; i < roadNodes.length - 1; i++) {
      const a = roadNodes[i];
      const b = roadNodes[i + 1];
      if (state.truck.x >= a.x && state.truck.x <= b.x) {
        segA = a;
        segB = b;
        segU = Math.max(0, Math.min(1, (state.truck.x - a.x) / Math.max(1, b.x - a.x)));
        truckY = a.y + (b.y - a.y) * segU;
        truckAngle = Math.atan2(b.y - a.y, b.x - a.x);
        break;
      }
    }
    if (state.truck.x < roadNodes[0].x) {
      truckY = roadNodes[0].y;
    } else if (state.truck.x > roadNodes[roadNodes.length - 1].x) {
      truckY = roadNodes[roadNodes.length - 1].y;
    }
    state.truck.y = truckY;
    state.truck.angle = truckAngle;

    const onBridge = state.truck.x >= roadNodes[0].x && state.truck.x <= roadNodes[roadNodes.length - 1].x;

    // Verlet integration step
    const damping = 0.96;
    const gravityPerFrame = 0.35;
    const truckDownForce = onBridge && state.truck.active ? 5.5 * activeTruckMass() : 0;

    for (const n of simNodes) {
      if (n.fixed) continue;
      const vx = (n.x - n.oldX) * damping;
      const vy = (n.y - n.oldY) * damping;
      n.oldX = n.x;
      n.oldY = n.y;
      let fy = gravityPerFrame;
      if (onBridge && n.id === segA.id) fy += truckDownForce * (1 - segU) * n.invMass;
      if (onBridge && n.id === segB.id) fy += truckDownForce * segU * n.invMass;
      n.x += vx;
      n.y += vy + fy;

      // Water splash if node falls into river
      if (n.y >= cfg.riverY && n.oldY < cfg.riverY) {
        spawnSplash(n.x, cfg.riverY, 10);
      }
    }

    // 16 PBD constraint substeps
    const substeps = 16;
    for (let s = 0; s < substeps; s++) {
      for (const st of state.struts) {
        if (st.broken) continue;
        const a = nodeMap.get(st.a);
        const b = nodeMap.get(st.b);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        const wSum = a.invMass + b.invMass;
        if (wSum <= 0) continue;

        const mat = MATERIALS[st.mat];
        const tris = edgeTris.get(edgeKey(st.a, st.b)) || 0;
        // Unbraced beams sag more easily; triangulated trusses lock stiffly
        const effStiff = tris === 0 ? mat.stiffness * 0.28 : mat.stiffness;
        const diff = ((dist - st.restLen) / dist) * effStiff;

        const corrX = dx * diff;
        const corrY = dy * diff;
        if (!a.fixed) {
          a.x += corrX * (a.invMass / wSum);
          a.y += corrY * (a.invMass / wSum);
        }
        if (!b.fixed) {
          b.x -= corrX * (b.invMass / wSum);
          b.y -= corrY * (b.invMass / wSum);
        }
      }
    }

    // Evaluate axial + unbraced bending strain & check fracture
    let frameMaxPct = 0;
    let snappedStrut = null;
    for (const st of state.struts) {
      if (st.broken) continue;
      const a = nodeMap.get(st.a);
      const b = nodeMap.get(st.b);
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const axial = Math.abs(dist - st.restLen) / Math.max(1, st.restLen);
      const tris = edgeTris.get(edgeKey(st.a, st.b)) || 0;

      // Unbraced deck flexural sag penalty (teaches why flat beams fail without triangles)
      const sag = Math.max(Math.abs(a.y - a.baseY), Math.abs(b.y - b.baseY));
      const flexBonus = tris === 0 && st.isRoad ? (sag / 24) * 0.042 : (sag / 65) * 0.025;
      st.strain = axial + flexBonus;
      st.smoothStrain = st.smoothStrain * 0.72 + st.strain * 0.28;

      const mat = MATERIALS[st.mat];
      const pct = Math.min(130, Math.round((st.smoothStrain / mat.maxStrain) * 100));
      if (pct > frameMaxPct) frameMaxPct = pct;

      if (state.simGraceFrames > 6 && st.smoothStrain > mat.maxStrain && !snappedStrut) {
        snappedStrut = { st, a, b, tris, sag, axial };
      }
    }

    state.maxStressPct = Math.max(state.maxStressPct, frameMaxPct);

    // Subtle stress creak audio when strain > 75%
    const nowMs = performance.now();
    if (frameMaxPct >= 75 && frameMaxPct < 100 && nowMs - state.lastCreakTs > 650) {
      state.lastCreakTs = nowMs;
      playStressCreak();
    }

    if (snappedStrut) {
      const { st, a, b, tris, sag } = snappedStrut;
      st.broken = true;
      state.truck.active = false;
      state.mode = 'sim';
      state.shakeMag = 9;
      state.mistakeCount += 1;
      playFractureSnap();

      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const matColor = MATERIALS[st.mat].baseColor;
      for (let i = 0; i < 16; i++) {
        state.particles.push({
          x: mx,
          y: my,
          vx: (Math.random() - 0.5) * 190,
          vy: -40 - Math.random() * 140,
          color: i % 3 === 0 ? '#fde047' : matColor,
          size: 3 + Math.random() * 3,
          life: 1.4,
          maxLife: 1.4,
          gravity: true
        });
      }

      const copy = C();
      const matLabel = st.mat === 'bamboo' ? copy.matBamboo : st.mat === 'timber' ? copy.matTimber : copy.matSteel;
      let errCode = 'beam_fracture';
      let msg;
      if (tris === 0) {
        errCode = 'no_triangles';
        msg = copy.errNoTriangles;
      } else if (sag > 20) {
        msg = copy.errFracture(matLabel, copy.reasonSag);
      } else if (st.isRoad) {
        msg = copy.errFracture(matLabel, copy.reasonTension);
      } else {
        msg = copy.errFracture(matLabel, copy.reasonCompression);
      }
      state.feedback = { kind: 'warn', text: msg };
      pushAiState(errCode);
      updateHudDom();
      renderBanner();
      return;
    }

    updateHudDom();

    // Victory check when truck reaches right cliff safely
    if (state.truck.active && state.truck.x >= rightX) {
      state.truck.active = false;
      playSound('celebrate');
      const copy = C();
      if (state.stageIdx < STAGES.length - 1) {
        state.mode = 'won_stage';
        state.feedback = { kind: 'success', text: copy.stageWin(state.stageIdx + 1, state.maxStressPct) };
      } else {
        state.mode = 'won_all';
        state.feedback = { kind: 'success', text: copy.finalDesc };
        if (!state.completedReported) {
          state.completedReported = true;
          sdk.completeMission?.({
            stars: 45,
            stemBadge: 'Structural Bridge Engineer',
            heartBadge: 'Lifeline Builder'
          });
        }
      }
      pushAiState(null);
      renderToolbarAndActions();
      renderBanner();
    }
  }

  function spawnSplash(x, y, count = 8) {
    playWaterSplash();
    for (let i = 0; i < count; i++) {
      state.splashes.push({
        x: x + (Math.random() - 0.5) * 20,
        y,
        vx: (Math.random() - 0.5) * 120,
        vy: -70 - Math.random() * 110,
        r: 2 + Math.random() * 2.5,
        life: 0.75,
        maxLife: 0.75
      });
    }
  }

  function strainColor(ratio) {
    if (ratio < 0.45) return '#22c55e';
    if (ratio < 0.78) return '#f59e0b';
    return '#ef4444';
  }

  // Canvas Rendering
  function drawScene(canvas, dt, nowSec) {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const targetW = Math.round(820 * dpr);
    const targetH = Math.round(430 * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const g = canvas.getContext('2d');
    g.save();
    g.scale(dpr, dpr);

    // Damped camera shake
    if (state.shakeMag > 0.2) {
      const sx = (Math.random() - 0.5) * state.shakeMag;
      const sy = (Math.random() - 0.5) * state.shakeMag;
      g.translate(sx, sy);
      state.shakeMag *= 0.86;
    } else {
      state.shakeMag = 0;
    }

    const cfg = stageCfg();

    // 1. Stormy Sky Gradient
    const sky = g.createLinearGradient(0, 0, 0, 430);
    sky.addColorStop(0, '#040914');
    sky.addColorStop(0.55, '#0f1c34');
    sky.addColorStop(1, '#162944');
    g.fillStyle = sky;
    g.fillRect(0, 0, 820, 430);

    // 2. Parallax Misty Mountains
    g.fillStyle = '#0c1629';
    g.beginPath();
    g.moveTo(0, 290); g.lineTo(120, 145); g.lineTo(260, 235); g.lineTo(420, 118); g.lineTo(590, 225); g.lineTo(740, 138); g.lineTo(820, 210); g.lineTo(820, 430); g.lineTo(0, 430);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(30, 58, 95, 0.35)';
    g.beginPath();
    g.moveTo(0, 310); g.lineTo(95, 200); g.lineTo(230, 265); g.lineTo(395, 178); g.lineTo(535, 255); g.lineTo(695, 195); g.lineTo(820, 260); g.lineTo(820, 430); g.lineTo(0, 430);
    g.closePath();
    g.fill();

    // 3. Diagonal Monsoon Rain
    g.strokeStyle = 'rgba(148, 197, 255, 0.24)';
    g.lineWidth = 1.2;
    g.beginPath();
    const dropLimit = Math.min(state.rainDrops.length, cfg.rainDensity);
    for (let i = 0; i < dropLimit; i++) {
      const r = state.rainDrops[i];
      r.x -= r.spd * 0.25 * dt;
      r.y += r.spd * dt;
      if (r.y > cfg.riverY) {
        r.y = -20;
        r.x = Math.random() * 880;
      }
      if (r.x < -30) r.x += 860;
      g.moveTo(r.x, r.y);
      g.lineTo(r.x - 4, r.y + r.len);
    }
    g.stroke();

    // 4. Left & Right Mountain Cliffs
    const leftEdgeX = cfg.nodes.find((n) => n.id === cfg.leftId).x;
    const rightEdgeX = cfg.nodes.find((n) => n.id === cfg.rightId).x;
    const deckY = cfg.nodes[0].y;

    // Left cliff
    g.fillStyle = '#1e293b';
    g.beginPath();
    g.moveTo(0, deckY); g.lineTo(leftEdgeX + 8, deckY); g.lineTo(leftEdgeX + 14, 330); g.lineTo(leftEdgeX - 8, 430); g.lineTo(0, 430);
    g.closePath();
    g.fill();
    g.fillStyle = '#065f46';
    g.fillRect(0, deckY, leftEdgeX + 8, 8);

    // Right cliff
    g.fillStyle = '#1e293b';
    g.beginPath();
    g.moveTo(rightEdgeX - 8, deckY); g.lineTo(820, deckY); g.lineTo(820, 430); g.lineTo(rightEdgeX + 8, 430); g.lineTo(rightEdgeX - 14, 330);
    g.closePath();
    g.fill();
    g.fillStyle = '#065f46';
    g.fillRect(rightEdgeX - 8, deckY, 820 - rightEdgeX + 8, 8);

    // 5. Floodwater River & Reflective Ripples
    const waterGrad = g.createLinearGradient(0, cfg.riverY, 0, 430);
    waterGrad.addColorStop(0, 'rgba(14, 116, 144, 0.85)');
    waterGrad.addColorStop(1, 'rgba(8, 47, 73, 0.96)');
    g.fillStyle = waterGrad;
    g.beginPath();
    g.moveTo(0, cfg.riverY);
    for (let x = 0; x <= 820; x += 20) {
      const wave = Math.sin(x * 0.03 + nowSec * 3.4) * 4 + Math.cos(x * 0.06 - nowSec * 2.1) * 2;
      g.lineTo(x, cfg.riverY + wave);
    }
    g.lineTo(820, 430);
    g.lineTo(0, 430);
    g.closePath();
    g.fill();

    // Water surface highlight
    g.strokeStyle = 'rgba(125, 211, 252, 0.45)';
    g.lineWidth = 2;
    g.beginPath();
    for (let x = 0; x <= 820; x += 20) {
      const wave = Math.sin(x * 0.03 + nowSec * 3.4) * 4 + Math.cos(x * 0.06 - nowSec * 2.1) * 2;
      if (x === 0) g.moveTo(x, cfg.riverY + wave);
      else g.lineTo(x, cfg.riverY + wave);
    }
    g.stroke();

    // 6. Active Node Lookup (build vs sim)
    const activeNodes = state.mode === 'build' ? cfg.nodes : state.simNodes;
    const nodeMap = new Map(activeNodes.map((n) => [n.id, n]));

    // Ghost preview beam when dragging or tap-chaining
    const previewFromId = state.dragFromId || state.tapStartId;
    if (state.mode === 'build' && previewFromId && state.pointerPos) {
      const fromN = nodeMap.get(previewFromId);
      const snapN = state.hoverNodeId ? nodeMap.get(state.hoverNodeId) : null;
      const tx = snapN ? snapN.x : state.pointerPos.x;
      const ty = snapN ? snapN.y : state.pointerPos.y;
      const d = Math.hypot(tx - fromN.x, ty - fromN.y);
      const valid = d <= cfg.maxSpan && (!snapN || snapN.id !== fromN.id);
      g.save();
      g.strokeStyle = valid ? MATERIALS[state.selectedMat].baseColor : '#ef4444';
      g.lineWidth = 4;
      g.setLineDash([7, 5]);
      g.beginPath();
      g.moveTo(fromN.x, fromN.y);
      g.lineTo(tx, ty);
      g.stroke();
      g.restore();
    }

    // 7. Render Struts (Material look in build, Stress Heatmap in sim)
    state.struts.forEach((st, idx) => {
      if (st.broken) return;
      const a = nodeMap.get(st.a);
      const b = nodeMap.get(st.b);
      if (!a || !b) return;
      const mat = MATERIALS[st.mat];
      let stroke = mat.baseColor;
      if (state.mode !== 'build') {
        const ratio = st.smoothStrain / mat.maxStrain;
        stroke = strainColor(ratio);
      } else if (idx === state.hoverStrutIdx) {
        stroke = '#fde047';
      }

      g.save();
      g.lineCap = 'round';
      if (st.isRoad) {
        g.strokeStyle = '#334155';
        g.lineWidth = mat.width + 6;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      }
      g.strokeStyle = stroke;
      g.lineWidth = mat.width;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();

      if (st.isRoad) {
        g.strokeStyle = 'rgba(248, 250, 252, 0.55)';
        g.lineWidth = 1.5;
        g.setLineDash([6, 6]);
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      }
      g.restore();
    });

    // 8. Render Nodes (Grid Dots in build, Deflected Pins in sim)
    for (const n of activeNodes) {
      const isSelected = n.id === state.dragFromId || n.id === state.tapStartId || n.id === state.hoverNodeId;
      g.save();
      if (state.mode === 'build') {
        g.fillStyle = n.fixed ? '#fb7185' : n.isRoad ? '#38bdf8' : '#1e293b';
        g.strokeStyle = isSelected ? '#facc15' : n.isRoad ? '#bae6fd' : '#475569';
        g.lineWidth = isSelected ? 3.5 : 2;
        g.beginPath();
        g.arc(n.x, n.y, isSelected ? 10 : n.fixed ? 8 : 7, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      } else {
        g.fillStyle = n.fixed ? '#fb7185' : '#e2e8f0';
        g.beginPath();
        g.arc(n.x, n.y, n.fixed ? 6 : 4.5, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    // 9. Render Rescue Supply Truck
    const tx = state.mode === 'build' ? leftEdgeX - 42 : state.truck.x;
    const ty = state.mode === 'build' ? deckY : state.truck.y;
    const tang = state.mode === 'build' ? 0 : (state.truck.angle || 0);

    g.save();
    g.translate(tx, ty);
    g.rotate(tang);

    // Headlight beam
    const beam = g.createLinearGradient(22, -16, 85, -6);
    beam.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
    beam.addColorStop(1, 'rgba(254, 240, 138, 0)');
    g.fillStyle = beam;
    g.beginPath();
    g.moveTo(22, -16); g.lineTo(88, -28); g.lineTo(88, -2); g.lineTo(22, -11);
    g.closePath();
    g.fill();

    // Cargo body
    g.fillStyle = '#0284c7';
    g.strokeStyle = '#7dd3fc';
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect(-24, -30, 32, 20, 4);
    g.fill();
    g.stroke();

    // Cab
    g.fillStyle = '#facc15';
    g.beginPath();
    g.roundRect(8, -25, 16, 15, 3);
    g.fill();
    g.fillStyle = '#0f172a';
    g.fillRect(13, -22, 8, 6);

    // Cargo icon
    g.font = '13px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(cfg.cargoEmoji, -8, -20);

    // Wheels
    [-14, 14].forEach((wx) => {
      g.save();
      g.translate(wx, -7);
      g.rotate(state.truck.wheelRot);
      g.fillStyle = '#0f172a';
      g.strokeStyle = '#cbd5e1';
      g.lineWidth = 2.5;
      g.beginPath(); g.arc(0, 0, 6.5, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.stroke();
      g.restore();
    });
    g.restore();

    // 10. Particles & Water Splashes
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      if (p.gravity) p.vy += 320 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.gravity && p.y >= cfg.riverY) {
        spawnSplash(p.x, cfg.riverY, 4);
        state.particles.splice(i, 1);
        continue;
      }
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      g.globalAlpha = Math.max(0, p.life / p.maxLife);
      g.fillStyle = p.color;
      g.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    g.globalAlpha = 1;

    for (let i = state.splashes.length - 1; i >= 0; i--) {
      const sp = state.splashes[i];
      sp.vy += 290 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) {
        state.splashes.splice(i, 1);
        continue;
      }
      g.globalAlpha = Math.max(0, sp.life / sp.maxLife);
      g.fillStyle = '#bae6fd';
      g.beginPath(); g.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;

    g.restore();
  }

  // DOM Shell & Event Wiring
  let dom = {};

  function getLogicalPoint(e) {
    const rect = dom.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / (rect.width || 1)) * 820,
      y: ((e.clientY - rect.top) / (rect.height || 1)) * 430
    };
  }

  function findNearestNode(pt, radius = 24) {
    const cfg = stageCfg();
    let best = null;
    let bestD = radius;
    for (const n of cfg.nodes) {
      const d = Math.hypot(pt.x - n.x, pt.y - n.y);
      if (d < bestD) {
        bestD = d;
        best = n;
      }
    }
    return best;
  }

  function distToSegment(p, a, b) {
    const vx = b.x - a.x;
    const vy = b.y - a.y;
    const lenSq = vx * vx + vy * vy || 1;
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / lenSq));
    return Math.hypot(p.x - (a.x + t * vx), p.y - (a.y + t * vy));
  }

  function findHitStrutIdx(pt) {
    const cfg = stageCfg();
    const map = new Map(cfg.nodes.map((n) => [n.id, n]));
    let bestIdx = -1;
    let bestD = 14;
    state.struts.forEach((st, idx) => {
      const a = map.get(st.a);
      const b = map.get(st.b);
      if (!a || !b) return;
      const d = distToSegment(pt, a, b);
      if (d < bestD) {
        bestD = d;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }

  function updateHudDom() {
    if (!dom.budgetVal) return;
    const spent = calcSpent();
    const cap = activeBudget();
    const left = cap - spent;
    const { triCount } = analyzeTriangles();

    dom.budgetVal.textContent = `$${left} / $${cap}`;
    dom.budgetVal.style.color = left < 0 ? '#fb7185' : '#34d399';
    dom.stressVal.textContent = `${state.maxStressPct}%`;
    dom.stressVal.style.color = state.maxStressPct >= 85 ? '#fb7185' : state.maxStressPct >= 60 ? '#facc15' : '#38bdf8';
    dom.triVal.textContent = String(triCount);
  }

  function renderBanner() {
    if (!dom.banner) return;
    const fb = state.feedback;
    if (!fb || !fb.text) {
      dom.banner.style.display = 'none';
      return;
    }
    dom.banner.style.display = 'flex';
    dom.banner.className = `bp-mbr-banner ${fb.kind || 'info'}`;
    dom.bannerText.textContent = fb.text;
  }

  function renderToolbarAndActions() {
    if (!dom.toolbar) return;
    const copy = C();
    const isBuild = state.mode === 'build';

    dom.toolbar.innerHTML = ['bamboo', 'timber', 'steel'].map((matKey) => {
      const m = MATERIALS[matKey];
      const lbl = matKey === 'bamboo' ? copy.matBamboo : matKey === 'timber' ? copy.matTimber : copy.matSteel;
      return `
        <button type="button" class="bp-mbr-btn ${state.selectedMat === matKey ? 'active' : ''}" data-mat="${matKey}" ${!isBuild ? 'disabled' : ''}>
          <span>${m.emoji}</span><span>${lbl} ($${m.cost})</span>
        </button>`;
    }).join('');

    dom.toolbar.querySelectorAll('[data-mat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ensureAudio();
        playSound('tap');
        state.selectedMat = btn.getAttribute('data-mat');
        renderToolbarAndActions();
      });
    });

    if (state.mode === 'won_stage') {
      dom.actions.innerHTML = `
        <button type="button" class="bp-mbr-btn" data-act="edit">🔧 ${copy.editBridge}</button>
        <button type="button" class="bp-mbr-btn emerald" style="grid-column:span 2;" data-act="next">${copy.nextStage}</button>
      `;
    } else if (state.mode === 'won_all') {
      dom.actions.innerHTML = `
        <button type="button" class="bp-mbr-btn" data-act="edit">🔧 ${copy.editBridge}</button>
        <button type="button" class="bp-mbr-btn emerald" style="grid-column:span 2;" data-act="claim">🎉 ${copy.claimBtn}</button>
      `;
    } else if (!isBuild) {
      dom.actions.innerHTML = `
        <button type="button" class="bp-mbr-btn amber" style="grid-column:1 / -1;" data-act="edit">🔧 ${copy.editBridge}</button>
      `;
    } else {
      dom.actions.innerHTML = `
        <button type="button" class="bp-mbr-btn" data-act="undo" ${state.struts.length === 0 ? 'disabled' : ''}>↩️ ${copy.undo}</button>
        <button type="button" class="bp-mbr-btn" data-act="clear" ${state.struts.length === 0 ? 'disabled' : ''}>🗑️ ${copy.clear}</button>
        <button type="button" class="bp-mbr-btn primary" data-act="test">🚛 ${copy.testDrive}</button>
      `;
    }

    dom.actions.querySelector('[data-act="undo"]')?.addEventListener('click', () => {
      playSound('tap');
      state.struts.pop();
      updateHudDom();
      renderToolbarAndActions();
      pushAiState(null);
    });
    dom.actions.querySelector('[data-act="clear"]')?.addEventListener('click', () => {
      playSound('tap');
      state.struts = [];
      state.feedback = { kind: 'info', text: null };
      updateHudDom();
      renderToolbarAndActions();
      renderBanner();
      pushAiState(null);
    });
    dom.actions.querySelector('[data-act="test"]')?.addEventListener('click', startTestDrive);
    dom.actions.querySelector('[data-act="edit"]')?.addEventListener('click', () => {
      playSound('tap');
      resetSimToBuild(false);
      updateHudDom();
      renderToolbarAndActions();
      renderBanner();
    });
    dom.actions.querySelector('[data-act="next"]')?.addEventListener('click', () => {
      playSound('step');
      loadStage(state.stageIdx + 1);
      renderView();
    });
    dom.actions.querySelector('[data-act="claim"]')?.addEventListener('click', () => {
      playSound('celebrate');
      sdk.exitToHub?.();
    });
  }

  function renderView() {
    if (unmounted) return;
    const copy = C();
    const cfg = stageCfg();

    root.innerHTML = `
      <div class="bp-mbr-card">
        <div class="bp-mbr-top">
          <div class="bp-mbr-title-row">
            <span class="bp-mbr-pill">🌉 ${copy.stageBadge(cfg.num, cfg.spanLabel)}</span>
            <strong style="font-size:1.05rem;">${copy.title}</strong>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <button type="button" class="bp-mbr-speak" data-act="speak" aria-label="${copy.speakIntro}">🔊</button>
            <button type="button" class="bp-mbr-btn" data-act="exit">← ${copy.exit}</button>
          </div>
        </div>

        <p class="bp-mbr-prompt" data-prompt>${copy.stagePrompts[state.stageIdx]}</p>

        ${state.stageIdx === 2 ? `
          <div class="bp-mbr-choice-box">
            <strong style="font-size:0.92rem; color:#fda4af;">💛 ${copy.humanityTitle}</strong>
            <p style="margin:0; font-size:0.86rem; line-height:1.7; color:#cbd5e1;">${copy.humanityDesc}</p>
            <button type="button" class="bp-mbr-choice-btn ${state.stage3Choice === 'heavy' ? 'selected' : ''}" data-s3="heavy">🚛 ${copy.choiceHeavy}</button>
            <button type="button" class="bp-mbr-choice-btn ${state.stage3Choice === 'split' ? 'selected' : ''}" data-s3="split">🚐 ${copy.choiceSplit}</button>
          </div>
        ` : ''}

        <div class="bp-mbr-hud">
          <div class="bp-mbr-stat">
            <div class="bp-mbr-stat-lbl">${copy.budgetLabel}</div>
            <div class="bp-mbr-stat-val" id="mbr-budget"></div>
          </div>
          <div class="bp-mbr-stat">
            <div class="bp-mbr-stat-lbl">${copy.stressLabel}</div>
            <div class="bp-mbr-stat-val" id="mbr-stress"></div>
          </div>
          <div class="bp-mbr-stat">
            <div class="bp-mbr-stat-lbl">${copy.triLabel}</div>
            <div class="bp-mbr-stat-val" id="mbr-tri"></div>
          </div>
        </div>

        <div class="bp-mbr-canvas-wrap">
          <canvas class="bp-mbr-canvas"></canvas>
        </div>
        <div class="bp-mbr-hint-bar">${copy.hintDrag}</div>

        <div class="bp-mbr-toolbar" data-toolbar></div>
        <div class="bp-mbr-actions" data-actions></div>

        <div class="bp-mbr-banner" data-banner style="display:none;">
          <span data-banner-text></span>
          <button type="button" class="bp-mbr-speak" data-act="speak-fb" aria-label="${copy.speakIntro}">🔊</button>
        </div>
      </div>
    `;

    dom = {
      canvas: root.querySelector('.bp-mbr-canvas'),
      budgetVal: root.querySelector('#mbr-budget'),
      stressVal: root.querySelector('#mbr-stress'),
      triVal: root.querySelector('#mbr-tri'),
      toolbar: root.querySelector('[data-toolbar]'),
      actions: root.querySelector('[data-actions]'),
      banner: root.querySelector('[data-banner]'),
      bannerText: root.querySelector('[data-banner-text]')
    };

    root.querySelector('[data-act="exit"]').addEventListener('click', () => {
      playSound('tap');
      sdk.exitToHub?.();
    });
    root.querySelector('[data-act="speak"]').addEventListener('click', (e) => {
      ensureAudio();
      speak(`${copy.title}. ${copy.stagePrompts[state.stageIdx]}`, e.currentTarget);
    });
    root.querySelector('[data-act="speak-fb"]').addEventListener('click', (e) => {
      if (state.feedback?.text) speak(state.feedback.text, e.currentTarget);
    });

    root.querySelectorAll('[data-s3]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ensureAudio();
        playSound('step');
        const ch = btn.getAttribute('data-s3');
        state.stage3Choice = ch;
        if (state.mode !== 'build') resetSimToBuild(true);
        state.feedback = {
          kind: 'info',
          text: ch === 'heavy' ? copy.choiceFeedbackHeavy : copy.choiceFeedbackSplit
        };
        renderView();
        pushAiState(null);
      });
    });

    // Pointer interactions (supports both drag-to-connect & tap-two-nodes)
    dom.canvas.addEventListener('pointerdown', (e) => {
      if (state.mode !== 'build') return;
      ensureAudio();
      const pt = getLogicalPoint(e);
      state.pointerPos = pt;
      const node = findNearestNode(pt, 26);
      if (node) {
        state.dragFromId = node.id;
        dom.canvas.setPointerCapture?.(e.pointerId);
      } else {
        const hitIdx = findHitStrutIdx(pt);
        if (hitIdx !== -1) {
          state.struts.splice(hitIdx, 1);
          state.tapStartId = null;
          playSound('tap');
          updateHudDom();
          renderToolbarAndActions();
          pushAiState(null);
        } else {
          state.tapStartId = null;
        }
      }
    });

    dom.canvas.addEventListener('pointermove', (e) => {
      if (state.mode !== 'build') return;
      const pt = getLogicalPoint(e);
      state.pointerPos = pt;
      const hitNode = findNearestNode(pt, 24);
      state.hoverNodeId = hitNode ? hitNode.id : null;
      state.hoverStrutIdx = hitNode ? -1 : findHitStrutIdx(pt);
    });

    dom.canvas.addEventListener('pointerup', (e) => {
      if (state.mode !== 'build') return;
      const pt = getLogicalPoint(e);
      const endNode = findNearestNode(pt, 26);
      if (state.dragFromId) {
        if (endNode && endNode.id !== state.dragFromId) {
          addOrToggleStrut(state.dragFromId, endNode.id);
          state.tapStartId = null;
        } else if (endNode && endNode.id === state.dragFromId) {
          if (state.tapStartId && state.tapStartId !== endNode.id) {
            addOrToggleStrut(state.tapStartId, endNode.id);
            state.tapStartId = null;
          } else {
            state.tapStartId = state.tapStartId === endNode.id ? null : endNode.id;
            playSound('tap');
          }
        }
      }
      state.dragFromId = null;
      renderToolbarAndActions();
    });

    updateHudDom();
    renderToolbarAndActions();
    renderBanner();
  }

  loadStage(0);
  renderView();

  let lastTs = performance.now();
  const loop = (now) => {
    if (unmounted) return;
    const dt = Math.min(0.033, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    if (state.mode === 'sim') {
      stepPhysics(dt);
    }
    drawScene(dom.canvas, dt, now / 1000);
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      renderView();
    },
    unmount() {
      unmounted = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      try { customAudioCtx?.close?.(); } catch (_) {}
      customAudioCtx = null;
      sdk.ai?.clearContext();
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
