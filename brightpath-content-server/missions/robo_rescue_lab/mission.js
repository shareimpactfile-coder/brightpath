// BrightPath Custom Mission: Robot Assembly & Coding Lab (2-Phase Studio)
// Self-contained ES module (Blob-URL safe: zero imports or external CDNs, < 70 KB).
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const COPY = {
  en: {
    title: 'Robot Assembly & Coding Lab',
    exit: 'Exit to Hub',
    speak: 'Listen',
    tabP1: 'Phase 1 · Workbench',
    tabP2: 'Phase 2 · Coding Lab',
    p1Prompt: 'Snap all 5 hardware modules into the chassis sockets, wire the 3 color-coded buses, then run Power-On Self-Test (POST).',
    trayTitle: 'Hardware Parts Tray (Tap or Drag)',
    wireTitle: 'Circuit Bus Wiring (Tap Terminals or Bus)',
    postBtn: '⚡ Power On & Run Diagnostics',
    postRunning: 'Running POST Diagnostics...',
    postDone: 'POST Passed! Proceeding to Coding Lab...',
    modules: {
      drivetrain: { name: 'Tracked Drivetrain & DC Motors', mass: 380, slot: 'Bottom Chassis' },
      battery: { name: 'LiFePO4 Battery Pack (7.4V)', mass: 240, slot: 'Rear Power Bay' },
      mcu: { name: 'ESP32-S3 Microcontroller', mass: 45, slot: 'Center Logic Bay' },
      sonar: { name: 'Ultrasonic Obstacle Array', mass: 35, slot: 'Front Bumper' },
      gripper: { name: 'Servo Robotic Gripper Arm', mass: 190, slot: 'Top Actuator Mount' }
    },
    buses: {
      power: 'Red Power Bus (Battery → MCU & Motors)',
      sensor: 'Cyan Sensor Bus (Ultrasonic → MCU GPIO)',
      servo: 'Amber PWM Bus (MCU → Gripper Arm)'
    },
    p2TabBlocks: 'Blocks',
    p2TabCode: 'Live Code (robot.js)',
    addBlockTitle: 'Add Command Block',
    insertTargetMain: 'Main Program',
    insertTargetLoop: 'Inside Active REPEAT',
    runBtn: '▶ Run Code',
    stepBtn: '⏭ Step',
    resetBtn: '↺ Reset',
    speed1x: '1x',
    speed2x: '2x',
    missions: [
      {
        name: 'Mission 1 · Direct Sequence',
        desc: 'Drive to the Medical Crate, grab it, turn North, and drop it on the green Clinic Zone.',
        hint: 'Try: MOVE_FORWARD(3) → GRAB_SUPPLY → TURN_LEFT → MOVE_FORWARD(2) → DROP_SUPPLY.'
      },
      {
        name: 'Mission 2 · Loops & Efficiency',
        desc: 'Climb the 3-step zigzag bridge using REPEAT(3) within ≤ 9 blocks to grab & deliver the crate.',
        hint: 'Use REPEAT(3) containing MOVE(1), TURN_LEFT, MOVE(1), TURN_RIGHT — then GRAB, MOVE(2), DROP!'
      },
      {
        name: 'Mission 3 · Autonomous Sensor',
        desc: 'Grab the crate, then use IF_OBSTACLE_AHEAD inside REPEAT(6) so sonar dodges rubble automatically!',
        hint: 'Try: MOVE(1) → GRAB → REPEAT(6) [ IF_OBSTACLE_AHEAD { TURN_RIGHT() }, MOVE(1) ] → DROP.'
      }
    ],
    diagCollision: 'Sensor detected rubble collision! Turn before hitting debris or add IF_OBSTACLE_AHEAD.',
    diagNoCrate: 'No crate at this cell! Move directly onto the glowing Medical Supply Crate before GRAB_SUPPLY().',
    diagWrongDrop: 'Not at the green Clinic Drop Zone yet! Carry the crate onto the pulsing green pad first.',
    diagBudget: 'Too many blocks ({n}/{max})! Use a REPEAT(n) loop for efficiency.',
    diagShort: 'Program ended before delivery! Add more moves or check your turns.',
    missionPassed: 'Mission {m} Complete!',
    certTitle: 'Robotics Engineering Certified!',
    certDesc: 'You assembled & wired a 5-module ESP32 rescue robot and mastered sequential, loop, and autonomous sensor coding.',
    statAcc: 'Assembly & POST',
    statEff: 'Code Missions',
    claimBtn: 'Claim 40 Dream Stars ⭐',
    playAgainBtn: 'Play Again'
  },
  my: {
    title: 'စက်ရုပ်တပ်ဆင်ခြင်းနှင့် ကုဒ်ရေးသားထိန်းချုပ်မှု ဓာတ်ခွဲခန်း',
    exit: 'ပင်မစာမျက်နှာသို့',
    speak: 'နားထောင်',
    tabP1: 'အဆင့် ၁ · တပ်ဆင်ရေးခုံ',
    tabP2: 'အဆင့် ၂ · ကုဒ်ဓာတ်ခွဲခန်း',
    p1Prompt: 'စက်ရုပ်အစိတ်အပိုင်း ၅ မျိုးကို ကိုယ်ထည်ပေါ်သို့ တပ်ဆင်ပြီး ဝါယာကြိုး ၃ ချောင်း ချိတ်ဆက်ကာ Power-On Self-Test (POST) စစ်ဆေးပါ။',
    trayTitle: 'အစိတ်အပိုင်းများ (နှိပ်၍ သို့မဟုတ် ဆွဲထည့်ပါ)',
    wireTitle: 'ဆားကစ်ဝါယာကြိုး ချိတ်ဆက်မှု (နှိပ်၍ ချိတ်ဆက်ပါ)',
    postBtn: '⚡ ပါဝါဖွင့်ပြီး စစ်ဆေးမည် (POST)',
    postRunning: 'စက်ရုပ်စနစ်များ စစ်ဆေးနေသည်...',
    postDone: 'POST အောင်မြင်သည်! ကုဒ်ဓာတ်ခွဲခန်းသို့ ကူးပြောင်းနေသည်...',
    modules: {
      drivetrain: { name: 'ဘီးလိမ့်မောင်းနှင်စနစ်နှင့် DC မော်တာ', mass: 380, slot: 'အောက်ခြေကိုယ်ထည်' },
      battery: { name: 'LiFePO4 ဘက်ထရီ (7.4V)', mass: 240, slot: 'နောက်ဘက် ပါဝါခန်း' },
      mcu: { name: 'ESP32-S3 မိုက်ခရိုကွန်ထရိုလာ', mass: 45, slot: 'အလယ်ထိန်းချုပ်ခန်း' },
      sonar: { name: 'Ultrasonic အတားအဆီးအာရုံခံကိရိယာ', mass: 35, slot: 'ရှေ့ဘန်ပါ' },
      gripper: { name: 'Servo စက်ရုပ်လက်တံ', mass: 190, slot: 'အပေါ်ဘက် လက်တံခန်း' }
    },
    buses: {
      power: 'အနီ ပါဝါလိုင်း (Battery → MCU & Motors)',
      sensor: 'စိမ်းပြာ အာရုံခံလိုင်း (Ultrasonic → MCU GPIO)',
      servo: 'ပယင်း PWM လိုင်း (MCU → Gripper Arm)'
    },
    p2TabBlocks: 'ဘလောက်များ',
    p2TabCode: 'တိုက်ရိုက်ကုဒ် (robot.js)',
    addBlockTitle: 'ညွှန်ကြားချက် ထည့်ရန်',
    insertTargetMain: 'ပင်မအစီအစဉ်',
    insertTargetLoop: 'REPEAT အတွင်းသို့',
    runBtn: '▶ ကုဒ်မောင်းမည်',
    stepBtn: '⏭ တစ်ဆင့်ချင်း',
    resetBtn: '↺ ပြန်စ',
    speed1x: '1x',
    speed2x: '2x',
    missions: [
      {
        name: 'မစ်ရှင် ၁ · အစီအစဉ်တကျ မောင်းနှင်ခြင်း',
        desc: 'ဆေးသေတ္တာဆီသို့ မောင်း၍ ကောက်ယူပြီး မြောက်ဘက်လှည့်ကာ စိမ်းလန်းသော ဆေးခန်းဇုန်တွင် ချပေးပါ။',
        hint: 'အကြံပြုချက်: MOVE_FORWARD(3) → GRAB_SUPPLY → TURN_LEFT → MOVE_FORWARD(2) → DROP_SUPPLY'
      },
      {
        name: 'မစ်ရှင် ၂ · Loop နှင့် ထိရောက်သောကုဒ်',
        desc: 'REPEAT(3) ကိုသုံး၍ ဘလောက် ≤ 9 ခုအတွင်း လှေကားထစ်တံတားကို ဖြတ်ကျော်ကာ သေတ္တာပို့ဆောင်ပါ။',
        hint: 'REPEAT(3) ထဲတွင် MOVE(1), TURN_LEFT, MOVE(1), TURN_RIGHT ထည့်ပြီးနောက် GRAB, MOVE(2), DROP!'
      },
      {
        name: 'မစ်ရှင် ၃ · အာရုံခံစနစ်ဖြင့် အလိုအလျောက်ရှောင်ရှားမှု',
        desc: 'သေတ္တာကောက်ပြီး REPEAT(6) ထဲတွင် IF_OBSTACLE_AHEAD ကိုသုံး၍ အတားအဆီးများကို အလိုအလျောက်ရှောင်ပါ။',
        hint: 'MOVE(1) → GRAB → REPEAT(6) [ IF_OBSTACLE_AHEAD { TURN_RIGHT() }, MOVE(1) ] → DROP'
      }
    ],
    diagCollision: 'အပျက်အစီးနှင့် တိုက်မိသည်! မတိုက်မီ လှည့်ပါ သို့မဟုတ် IF_OBSTACLE_AHEAD ထည့်ပါ။',
    diagNoCrate: 'ဤနေရာတွင် ဆေးသေတ္တာ မရှိပါ! GRAB_SUPPLY() မလုပ်မီ သေတ္တာပေါ် တိုက်ရိုက်မောင်းပါ။',
    diagWrongDrop: 'ဆေးခန်းချပို့ဇုန် (အစိမ်းရောင်) ပေါ် မရောက်သေးပါ! အစိမ်းရောင်ဇုန်ပေါ် ရောက်မှ ချပါ။',
    diagBudget: 'ဘလောက်များလွန်းသည် ({n}/{max})! REPEAT(n) Loop ကို အသုံးပြုပါ။',
    diagShort: 'ပို့ဆောင်မှု မပြီးဆုံးမီ ကုဒ်ကုန်သွားသည်! ခြေလှမ်းများ ထပ်ထည့်ပါ။',
    missionPassed: 'မစ်ရှင် {m} အောင်မြင်သည်!',
    certTitle: 'စက်ရုပ်အင်ဂျင်နီယာ လက်မှတ်ရရှိပြီ!',
    certDesc: 'ESP32 ကယ်ဆယ်ရေးစက်ရုပ်ကို ကိုယ်တိုင်တပ်ဆင် ဝါယာသွယ်ပြီး Loop နှင့် Sensor ကုဒ်မစ်ရှင် ၃ ခုလုံးကို အောင်မြင်ခဲ့ပါသည်။',
    statAcc: 'တပ်ဆင်မှု & POST',
    statEff: 'ကုဒ်မစ်ရှင်များ',
    claimBtn: 'အိပ်မက်ကြယ် ၄၀ ပွင့် ရယူမည် ⭐',
    playAgainBtn: 'ထပ်မံကစားမည်'
  }
};

const STYLES = `
  .bp-rrl-root {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Myanmar", sans-serif;
    background: #060b16;
    color: #f8fafc;
    border: 1px solid #26354d;
    border-radius: 18px;
    padding: 12px;
    max-width: 1020px;
    margin: 0 auto;
    box-sizing: border-box;
    user-select: none;
  }
  .bp-rrl-root * { box-sizing: border-box; }
  .bp-rrl-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 10px;
    border-bottom: 1px solid #1e293b;
    margin-bottom: 10px;
  }
  .bp-rrl-title { margin: 0; font-size: 1.12rem; font-weight: 700; color: #38bdf8; }
  .bp-rrl-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
  .bp-rrl-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 9px;
    padding: 6px 11px;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .bp-rrl-btn:hover { background: #334155; }
  .bp-rrl-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .bp-rrl-btn.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
  .bp-rrl-btn.ok { background: #16a34a; border-color: #4ade80; color: #fff; }
  .bp-rrl-grid {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 12px;
  }
  @media (max-width: 780px) { .bp-rrl-grid { grid-template-columns: 1fr; } }
  .bp-rrl-panel {
    background: #0b1220;
    border: 1px solid #26354d;
    border-radius: 14px;
    padding: 12px;
  }
  .bp-rrl-canvas {
    display: block;
    width: 100%;
    height: 340px;
    background: #040914;
    border-radius: 10px;
    border: 1px solid #1e3a5f;
    touch-action: manipulation;
  }
  .bp-rrl-chip {
    background: #162033;
    border: 1px solid #334155;
    border-radius: 10px;
    padding: 8px 10px;
    margin-bottom: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.82rem;
  }
  .bp-rrl-chip:hover { border-color: #38bdf8; }
  .bp-rrl-chip.done { border-color: #22c55e; background: rgba(34, 197, 94, 0.14); }
  .bp-rrl-prog {
    max-height: 250px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 8px;
    padding-right: 2px;
  }
  .bp-rrl-blk {
    background: #162033;
    border: 1px solid #38bdf8;
    border-radius: 9px;
    padding: 6px 8px;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .bp-rrl-blk.loop { border-color: #a855f7; flex-direction: column; align-items: stretch; }
  .bp-rrl-blk.cond { border-color: #f59e0b; }
  .bp-rrl-blk.running { box-shadow: 0 0 0 2px #facc15; background: rgba(250, 204, 21, 0.15); }
  .bp-rrl-codebox {
    background: #020617;
    border: 1px solid #1e293b;
    border-radius: 10px;
    padding: 10px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.78rem;
    line-height: 1.5;
    max-height: 310px;
    overflow: auto;
    color: #cbd5e1;
  }
  .bp-rrl-cline { padding: 1px 6px; border-radius: 4px; white-space: pre; }
  .bp-rrl-cline.active { background: rgba(250, 204, 21, 0.22); color: #fef08a; }
  .bp-rrl-fb {
    margin-top: 8px;
    padding: 8px 10px;
    border-radius: 10px;
    font-size: 0.82rem;
  }
  .bp-rrl-fb.ok { background: rgba(34, 197, 94, 0.16); border: 1px solid #22c55e; color: #bbf7d0; }
  .bp-rrl-fb.warn { background: rgba(239, 68, 68, 0.16); border: 1px solid #ef4444; color: #fecaca; }
  .bp-rrl-cert {
    background: linear-gradient(135deg, rgba(14,165,233,0.16), rgba(34,197,94,0.18));
    border: 1.5px solid #22c55e;
    border-radius: 16px;
    padding: 18px;
    text-align: center;
    margin-top: 12px;
  }
`;

const MOD_ORDER = ['drivetrain', 'battery', 'mcu', 'sonar', 'gripper'];
const SOCKETS = {
  drivetrain: { x: 260, y: 248, w: 150, h: 42 },
  battery:    { x: 150, y: 175, w: 86,  h: 50 },
  mcu:        { x: 260, y: 168, w: 94,  h: 48 },
  sonar:      { x: 382, y: 175, w: 60,  h: 44 },
  gripper:    { x: 358, y: 96,  w: 92,  h: 46 }
};

const MISSIONS = [
  {
    cols: 6, rows: 5, maxBlocks: 14,
    start: { x: 0, y: 3, dir: 1 },
    crate: { x: 3, y: 3 },
    drop: { x: 3, y: 1 },
    rubble: [[1, 1], [2, 1], [4, 3], [4, 2]]
  },
  {
    cols: 6, rows: 5, maxBlocks: 9,
    start: { x: 0, y: 4, dir: 1 },
    crate: { x: 3, y: 1 },
    drop: { x: 5, y: 1 },
    rubble: [[0, 2], [1, 1], [2, 4], [3, 4], [4, 3], [5, 3]]
  },
  {
    cols: 6, rows: 5, maxBlocks: 12,
    start: { x: 0, y: 1, dir: 1 },
    crate: { x: 1, y: 1 },
    drop: { x: 1, y: 3 },
    rubble: [[4, 1], [4, 2], [4, 3], [3, 4], [0, 4]]
  }
];

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;
  let audioCtx = null;
  let stepTimer = null;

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

  function synth(type) {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      if (type === 'snap') {
        osc.type = 'triangle'; osc.frequency.setValueAtTime(720, now); osc.frequency.exponentialRampToValueAtTime(180, now + 0.07);
        g.gain.setValueAtTime(0.06, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.085);
      } else if (type === 'zap') {
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(420, now); osc.frequency.linearRampToValueAtTime(980, now + 0.09);
        g.gain.setValueAtTime(0.035, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.11);
      } else if (type === 'ping') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(1040, now);
        g.gain.setValueAtTime(0.04, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.15);
      } else if (type === 'servo') {
        osc.type = 'square'; osc.frequency.setValueAtTime(210, now); osc.frequency.linearRampToValueAtTime(320, now + 0.12);
        g.gain.setValueAtTime(0.025, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.14);
      }
    } catch (_) {}
  }

  const state = {
    phase: 1, // 1 | 2
    mistakeCount: 0,
    lastError: null,
    installed: { drivetrain: false, battery: false, mcu: false, sonar: false, gripper: false },
    buses: { power: false, sensor: false, servo: false },
    wireFrom: null,
    postRunning: false,
    postProgress: 0,
    postPassed: false,
    sparks: [],
    // Phase 2
    missionIdx: 0,
    missionsDone: [false, false, false],
    codeTab: 'blocks', // 'blocks' | 'code'
    activeLoopId: null,
    nextBlockId: 1,
    program: [],
    speed: 1,
    exec: null, // runtime execution state
    botAnim: null,
    feedback: null,
    dust: []
  };

  function makeBlock(type, extra = {}) {
    return { id: state.nextBlockId++, type, ...extra };
  }

  function resetBotForMission(idx) {
    stopExecution();
    const m = MISSIONS[idx];
    state.botAnim = {
      x: m.start.x, y: m.start.y, dir: m.start.dir,
      targetX: m.start.x, targetY: m.start.y, targetDir: m.start.dir,
      carrying: false,
      cratePos: { ...m.crate },
      delivered: false,
      sonarPulse: 0,
      alertTimer: 0
    };
    state.feedback = null;
  }

  function initStarterBlocks(idx) {
    state.activeLoopId = null;
    if (idx === 0) {
      state.program = [makeBlock('MOVE', { steps: 3 }), makeBlock('GRAB')];
    } else if (idx === 1) {
      const lp = makeBlock('REPEAT', { count: 3, children: [makeBlock('MOVE', { steps: 1 }), makeBlock('LEFT')] });
      state.activeLoopId = lp.id;
      state.program = [lp];
    } else {
      const lp = makeBlock('REPEAT', { count: 6, children: [makeBlock('IF_OBS', { action: 'RIGHT' }), makeBlock('MOVE', { steps: 1 })] });
      state.program = [makeBlock('MOVE', { steps: 1 }), makeBlock('GRAB'), lp];
    }
  }
  initStarterBlocks(0);
  resetBotForMission(0);

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'robo_rescue_lab');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-rrl-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'robo_rescue_lab',
      title: {
        en: 'Robot Assembly & Coding Lab',
        my: 'စက်ရုပ်တပ်ဆင်ခြင်းနှင့် ကုဒ်ရေးသားထိန်းချုပ်မှု ဓာတ်ခွဲခန်း'
      },
      goal: {
        en: 'Assemble & wire all 5 rescue robot modules in Phase 1, then solve all 3 autonomous delivery missions using sequence, loop, and sensor blocks in Phase 2.',
        my: 'အဆင့် ၁ တွင် စက်ရုပ်အစိတ်အပိုင်း ၅ ခုနှင့် ဝါယာကြိုး ၃ လိုင်းကို တပ်ဆင်ပြီး အဆင့် ၂ တွင် မစ်ရှင် ၃ ခုလုံးကို ကုဒ်ဖြင့် ဖြေရှင်းပါ။'
      },
      scienceConcept: {
        en: 'Embedded robots integrate power distribution, sensor input buses, and PWM actuator signals controlled by deterministic sequences, loops, and conditional branching.',
        my: 'စက်ရုပ်စနစ်များသည် ပါဝါလိုင်း၊ အာရုံခံလိုင်းနှင့် PWM မော်တာထိန်းချုပ်မှုတို့ကို ကုဒ်အစီအစဉ်၊ Loop နှင့် Conditional စစ်ဆေးချက်များဖြင့် မောင်းနှင်သည်။'
      },
      hintTier1: {
        en: 'In Phase 1, snap all 5 parts onto the chassis before wiring the Red, Cyan, and Amber buses. In Phase 2, toggle Live Code (robot.js) to trace each command.',
        my: 'အဆင့် ၁ တွင် အစိတ်အပိုင်း ၅ ခုလုံးတပ်ပြီးမှ ဝါယာကြိုး ၃ ချောင်းသွယ်ပါ။ အဆင့် ၂ တွင် Live Code ကိုကြည့်၍ ကုဒ်စီးဆင်းမှုကို စစ်ဆေးနိုင်သည်။'
      },
      hintTier2: {
        en: 'Mission 2 rewards repeating a pattern inside REPEAT(3) to stay within 9 blocks; Mission 3 puts IF_OBSTACLE_AHEAD before MOVE inside REPEAT so sonar turns clear of rubble.',
        my: 'မစ်ရှင် ၂ တွင် REPEAT(3) ဖြင့် ဘလောက် ≤ 9 ခုအတွင်း ရေးပါ။ မစ်ရှင် ၃ တွင် မရွေ့မီ IF_OBSTACLE_AHEAD စစ်ဆေးပြီးမှ MOVE ထည့်ပါ။'
      },
      realWorld: {
        en: 'Autonomous medical delivery rovers use ultrasonic/LiDAR obstacle checks inside control loops to carry supplies safely across earthquake rubble.',
        my: 'အလိုအလျောက် ဆေးဝါးပို့ဆောင်ရေးစက်ရုပ်များသည် ငလျင်အပျက်အစီးများကြားတွင် Ultrasonic အာရုံခံစနစ်ဖြင့် အတားအဆီးများကို ရှောင်ရှားမောင်းနှင်ကြသည်။'
      },
      mistakes: {
        rubble_collision: {
          en: 'The robot hit collapsed rubble! Check your turn direction or check sonar ahead with IF_OBSTACLE_AHEAD before moving.',
          my: 'စက်ရုပ်သည် အပျက်အစီးနှင့် တိုက်မိသည်။ လှည့်ရမည့်ဘက်ကို စစ်ပါ သို့မဟုတ် မရွေ့မီ IF_OBSTACLE_AHEAD ထည့်ပါ။'
        },
        no_crate_here: {
          en: 'GRAB_SUPPLY() only works when the robot stands directly on the Medical Supply Crate cell.',
          my: 'GRAB_SUPPLY() သည် ဆေးသေတ္တာရှိသော အကွက်ပေါ်တည့်တည့် ရောက်မှသာ ကောက်ယူနိုင်သည်။'
        },
        wrong_drop_zone: {
          en: 'Make sure the robot is carrying the crate AND standing on the green Clinic Drop Zone before calling DROP_SUPPLY().',
          my: 'DROP_SUPPLY() မခေါ်မီ ဆေးသေတ္တာကို သယ်ဆောင်ထားပြီး အစိမ်းရောင် ဆေးခန်းဇုန်ပေါ် ရောက်နေရန် လိုသည်။'
        },
        block_budget_exceeded: {
          en: 'You exceeded the block limit! Group repeating steps inside a REPEAT(n) loop.',
          my: 'ဘလောက်အရေအတွက် ကျော်လွန်နေသည်။ ထပ်ခါတလဲလဲ လုပ်ရသောအဆင့်များကို REPEAT(n) ထဲ ထည့်ပါ။'
        },
        program_ended_early: {
          en: 'The program finished before delivering the crate to the Clinic Zone. Step through with ⏭ Step to see where it stopped.',
          my: 'ဆေးသေတ္တာမပို့မီ ကုဒ်ကုန်သွားသည်။ ⏭ Step ဖြင့် မည်သည့်နေရာတွင် ရပ်သွားသနည်း စစ်ဆေးကြည့်ပါ။'
        }
      }
    });
  }

  const t = () => COPY[lang] || COPY.en;
  const playSound = (type) => { try { sdk.playSound?.(type); } catch (_) {} };
  const speak = (text, btn) => { try { sdk.speakText?.(text, btn); } catch (_) {} };

  function stopExecution() {
    if (stepTimer !== null) {
      clearTimeout(stepTimer);
      stepTimer = null;
    }
    state.exec = null;
  }

  function addSparks(x, y, color) {
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
      const spd = 40 + Math.random() * 70;
      state.sparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 0.5, color });
    }
  }

  function countBlocks(list) {
    let n = 0;
    for (const b of list) {
      n += 1;
      if (b.children) n += countBlocks(b.children);
    }
    return n;
  }

  function compileProgram() {
    // Returns { ops: [...], codeLines: [...], blockToLine: Map }
    const ops = [];
    const lines = [];
    const blockToLine = new Map();

    const emit = (txt, blkId) => {
      const lineNo = lines.length;
      lines.push(txt);
      if (blkId !== undefined && !blockToLine.has(blkId)) blockToLine.set(blkId, lineNo);
      return lineNo;
    };

    emit('// Auto-generated from Robot Blocks (robot.js)');
    emit('async function runRescue(robot) {');

    const walk = (list, indent) => {
      for (const b of list) {
        if (b.type === 'MOVE') {
          const ln = emit(`${indent}await robot.moveForward(${b.steps});`, b.id);
          for (let s = 0; s < b.steps; s++) ops.push({ op: 'MOVE1', blkId: b.id, lineNo: ln });
        } else if (b.type === 'LEFT') {
          const ln = emit(`${indent}await robot.turnLeft();`, b.id);
          ops.push({ op: 'LEFT', blkId: b.id, lineNo: ln });
        } else if (b.type === 'RIGHT') {
          const ln = emit(`${indent}await robot.turnRight();`, b.id);
          ops.push({ op: 'RIGHT', blkId: b.id, lineNo: ln });
        } else if (b.type === 'GRAB') {
          const ln = emit(`${indent}await robot.grabSupply();`, b.id);
          ops.push({ op: 'GRAB', blkId: b.id, lineNo: ln });
        } else if (b.type === 'DROP') {
          const ln = emit(`${indent}await robot.dropSupply();`, b.id);
          ops.push({ op: 'DROP', blkId: b.id, lineNo: ln });
        } else if (b.type === 'IF_OBS') {
          const ln = emit(`${indent}if (robot.sonarAhead() === "OBSTACLE") {`, b.id);
          const fn = b.action === 'LEFT' ? 'turnLeft()' : 'turnRight()';
          emit(`${indent}  await robot.${fn};`, b.id);
          emit(`${indent}}`);
          ops.push({ op: 'IF_OBS', action: b.action || 'RIGHT', blkId: b.id, lineNo: ln });
        } else if (b.type === 'REPEAT') {
          emit(`${indent}for (let i = 0; i < ${b.count}; i++) {`, b.id);
          for (let r = 0; r < b.count; r++) walk(b.children || [], indent + '  ');
          emit(`${indent}}`);
        }
      }
    };

    walk(state.program, '  ');
    emit('}');
    return { ops, lines, blockToLine };
  }

  let dom = {};

  function render() {
    if (unmounted) return;
    const copy = t();
    const allInstalled = MOD_ORDER.every((k) => state.installed[k]);
    const allWired = Object.values(state.buses).every(Boolean);

    root.innerHTML = `
      <div class="bp-rrl-head">
        <h2 class="bp-rrl-title">🤖 ${copy.title}</h2>
        <div class="bp-rrl-tabs">
          <button type="button" class="bp-rrl-btn ${state.phase === 1 ? 'active' : ''}" data-phase="1">${copy.tabP1}</button>
          <button type="button" class="bp-rrl-btn ${state.phase === 2 ? 'active' : ''}" data-phase="2" ${!state.postPassed ? 'disabled' : ''}>${copy.tabP2}</button>
          <button type="button" class="bp-rrl-btn" data-action="exit">← ${copy.exit}</button>
        </div>
      </div>

      <div data-phase-body></div>
    `;

    root.querySelector('[data-action="exit"]').addEventListener('click', () => {
      stopExecution();
      playSound('tap');
      sdk.exitToHub?.();
    });
    root.querySelectorAll('[data-phase]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = Number(b.getAttribute('data-phase'));
        if (p === 2 && !state.postPassed) return;
        stopExecution();
        state.phase = p;
        playSound('tap');
        render();
      });
    });

    const body = root.querySelector('[data-phase-body]');
    if (state.phase === 1) renderPhase1(body, allInstalled, allWired);
    else renderPhase2(body);
  }

  function renderPhase1(body, allInstalled, allWired) {
    const copy = t();
    const totalMass = MOD_ORDER.reduce((sum, k) => sum + (state.installed[k] ? copy.modules[k].mass : 0), 0);

    body.innerHTML = `
      <div style="background:#0f172a; border:1px solid #26354d; border-radius:12px; padding:8px 12px; display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; font-size:0.84rem;">
        <span>${copy.p1Prompt}</span>
        <button type="button" class="bp-rrl-btn" data-speak-p1>🔊 ${copy.speak}</button>
      </div>

      <div class="bp-rrl-grid">
        <div class="bp-rrl-panel">
          <canvas class="bp-rrl-canvas" data-wb-canvas width="520" height="340"></canvas>
          <div style="display:flex; justify-content:space-between; margin-top:8px; font-size:0.8rem; color:#94a3b8;">
            <span>🔋 ${state.installed.battery ? '7.4V LiFePO4' : '0.0V'}</span>
            <span>⚖️ Mass: <strong style="color:#38bdf8;">${totalMass} g</strong></span>
            <span>💡 POST: <strong style="color:${state.postPassed ? '#4ade80' : '#fbbf24'};">${state.postPassed ? 'PASS ✓' : 'WAIT'}</strong></span>
          </div>
        </div>

        <div class="bp-rrl-panel">
          <h3 style="margin:0 0 8px; font-size:0.92rem;">${copy.trayTitle}</h3>
          ${MOD_ORDER.map((k) => {
            const m = copy.modules[k];
            const done = state.installed[k];
            return `
              <div class="bp-rrl-chip ${done ? 'done' : ''}" draggable="true" data-mod="${k}">
                <div>
                  <div style="font-weight:700;">${done ? '✓ ' : '+ '}${m.name}</div>
                  <div style="font-size:0.74rem; color:#94a3b8;">${m.slot} · ${m.mass}g</div>
                </div>
                <span>${done ? '🔧' : '📦'}</span>
              </div>
            `;
          }).join('')}

          <h3 style="margin:10px 0 6px; font-size:0.92rem;">${copy.wireTitle}</h3>
          <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
            ${[
              { k: 'power', col: '#ef4444' },
              { k: 'sensor', col: '#22d3ee' },
              { k: 'servo', col: '#f59e0b' }
            ].map((b) => `
              <button type="button" class="bp-rrl-btn ${state.buses[b.k] ? 'ok' : ''}" style="justify-content:space-between; border-left:4px solid ${b.col};" data-bus="${b.k}" ${!allInstalled ? 'disabled' : ''}>
                <span>${copy.buses[b.k]}</span>
                <span>${state.buses[b.k] ? '✓' : '—'}</span>
              </button>
            `).join('')}
          </div>

          <button type="button" class="bp-rrl-btn ${allInstalled && allWired ? 'ok' : ''}" style="width:100%; justify-content:center; padding:9px;" data-action="post" ${!allInstalled || !allWired || state.postRunning ? 'disabled' : ''}>
            ${state.postRunning ? copy.postRunning : copy.postBtn}
          </button>
        </div>
      </div>
    `;

    dom = { wbCanvas: body.querySelector('[data-wb-canvas]') };

    body.querySelector('[data-speak-p1]').addEventListener('click', (e) => {
      playSound('tap');
      speak(copy.p1Prompt, e.currentTarget);
    });

    const installMod = (k) => {
      if (state.installed[k]) return;
      state.installed[k] = true;
      const sk = SOCKETS[k];
      addSparks(sk.x, sk.y, '#38bdf8');
      synth('snap');
      playSound('tap');
      render();
    };

    body.querySelectorAll('[data-mod]').forEach((el) => {
      const k = el.getAttribute('data-mod');
      el.addEventListener('click', () => installMod(k));
      el.addEventListener('dragstart', (e) => e.dataTransfer?.setData('text/plain', k));
    });

    dom.wbCanvas.addEventListener('dragover', (e) => e.preventDefault());
    dom.wbCanvas.addEventListener('drop', (e) => {
      e.preventDefault();
      const k = e.dataTransfer?.getData('text/plain');
      if (k && MOD_ORDER.includes(k)) installMod(k);
    });
    dom.wbCanvas.addEventListener('pointerdown', (e) => {
      const rect = dom.wbCanvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / (rect.width || 1)) * 520;
      const y = ((e.clientY - rect.top) / (rect.height || 1)) * 340;
      for (const k of MOD_ORDER) {
        const sk = SOCKETS[k];
        if (!state.installed[k] && Math.abs(x - sk.x) <= sk.w / 2 + 8 && Math.abs(y - sk.y) <= sk.h / 2 + 8) {
          installMod(k);
          return;
        }
      }
      // Terminal wiring tap on canvas if all modules installed
      if (allInstalled) {
        const terminals = [
          { id: 'battery', x: 150, y: 175 },
          { id: 'mcu', x: 260, y: 168 },
          { id: 'sonar', x: 382, y: 175 },
          { id: 'gripper', x: 358, y: 96 }
        ];
        const hit = terminals.find((tm) => Math.hypot(x - tm.x, y - tm.y) <= 28);
        if (hit) {
          if (!state.wireFrom) {
            state.wireFrom = hit.id;
            playSound('tap');
          } else {
            const pair = [state.wireFrom, hit.id].sort().join('+');
            if (pair === 'battery+mcu') state.buses.power = true;
            else if (pair === 'mcu+sonar') state.buses.sensor = true;
            else if (pair === 'gripper+mcu') state.buses.servo = true;
            state.wireFrom = null;
            addSparks(hit.x, hit.y, '#facc15');
            synth('zap');
            playSound('tap');
            render();
          }
        }
      }
    });

    body.querySelectorAll('[data-bus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-bus');
        state.buses[k] = !state.buses[k];
        addSparks(260, 168, '#facc15');
        synth('zap');
        playSound('tap');
        render();
      });
    });

    body.querySelector('[data-action="post"]').addEventListener('click', () => {
      if (state.postRunning) return;
      state.postRunning = true;
      state.postProgress = 0;
      synth('ping');
      synth('servo');
      playSound('tap');
      render();
    });
  }

  function renderPhase2(body) {
    const copy = t();
    const mInfo = copy.missions[state.missionIdx];
    const mCfg = MISSIONS[state.missionIdx];
    const compiled = compileProgram();
    const all3Done = state.missionsDone.every(Boolean);
    const totalBlkCount = countBlocks(state.program);

    body.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${[0, 1, 2].map((i) => `
            <button type="button" class="bp-rrl-btn ${state.missionIdx === i ? 'active' : (state.missionsDone[i] ? 'ok' : '')}" data-msel="${i}">
              M${i + 1} ${state.missionsDone[i] ? '✓' : ''}
            </button>
          `).join('')}
        </div>
        <div style="font-size:0.82rem; color:#cbd5e1;">
          Blocks: <strong style="color:${totalBlkCount > mCfg.maxBlocks ? '#f87171' : '#38bdf8'};">${totalBlkCount} / ${mCfg.maxBlocks}</strong>
        </div>
      </div>

      <div style="background:#0f172a; border:1px solid #26354d; border-radius:12px; padding:8px 12px; display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; font-size:0.84rem;">
        <div>
          <strong style="color:#7dd3fc;">${mInfo.name}:</strong> ${mInfo.desc}
        </div>
        <button type="button" class="bp-rrl-btn" data-speak-p2>🔊 ${copy.speak}</button>
      </div>

      <div class="bp-rrl-grid">
        <div class="bp-rrl-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">
            <div style="display:flex; gap:6px;">
              <button type="button" class="bp-rrl-btn ${state.codeTab === 'blocks' ? 'active' : ''}" data-ctab="blocks">${copy.p2TabBlocks}</button>
              <button type="button" class="bp-rrl-btn ${state.codeTab === 'code' ? 'active' : ''}" data-ctab="code">${copy.p2TabCode}</button>
            </div>
            <span style="font-size:0.74rem; color:${state.activeLoopId ? '#c084fc' : '#94a3b8'};">
              ${state.activeLoopId ? '↳ ' + copy.insertTargetLoop : '↳ ' + copy.insertTargetMain}
            </span>
          </div>

          ${state.codeTab === 'blocks' ? `
            <div style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:6px;">
              <button type="button" class="bp-rrl-btn" data-add="MOVE">+ MOVE</button>
              <button type="button" class="bp-rrl-btn" data-add="LEFT">+ LEFT</button>
              <button type="button" class="bp-rrl-btn" data-add="RIGHT">+ RIGHT</button>
              <button type="button" class="bp-rrl-btn" data-add="GRAB">+ GRAB</button>
              <button type="button" class="bp-rrl-btn" data-add="DROP">+ DROP</button>
              <button type="button" class="bp-rrl-btn" style="border-color:#a855f7;" data-add="REPEAT">+ REPEAT</button>
              <button type="button" class="bp-rrl-btn" style="border-color:#f59e0b;" data-add="IF_OBS">+ IF_OBSTACLE</button>
            </div>
            <div class="bp-rrl-prog" data-prog-list>
              ${renderBlocksHtml(state.program, false)}
            </div>
          ` : `
            <div class="bp-rrl-codebox" data-code-view>
              ${compiled.lines.map((ln, idx) => `
                <div class="bp-rrl-cline ${state.exec?.activeLine === idx ? 'active' : ''}" data-cline="${idx}">${String(idx + 1).padStart(2, '0')} | ${escapeHtml(ln)}</div>
              `).join('')}
            </div>
          `}
        </div>

        <div class="bp-rrl-panel">
          <canvas class="bp-rrl-canvas" data-arena-canvas width="520" height="330"></canvas>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
            <button type="button" class="bp-rrl-btn ok" data-run>${copy.runBtn}</button>
            <button type="button" class="bp-rrl-btn" data-step>${copy.stepBtn}</button>
            <button type="button" class="bp-rrl-btn" data-reset-bot>${copy.resetBtn}</button>
            <button type="button" class="bp-rrl-btn ${state.speed === 2 ? 'active' : ''}" data-spd>${state.speed === 2 ? copy.speed2x : copy.speed1x}</button>
          </div>
          ${state.feedback ? `<div class="bp-rrl-fb ${state.feedback.ok ? 'ok' : 'warn'}">${state.feedback.text}</div>` : `
            <div style="margin-top:8px; font-size:0.78rem; color:#94a3b8;">💡 ${mInfo.hint}</div>
          `}
        </div>
      </div>

      ${all3Done ? `
        <div class="bp-rrl-cert">
          <h3 style="margin:0 0 6px; color:#4ade80; font-size:1.25rem;">🏆 ${copy.certTitle}</h3>
          <p style="margin:0 0 12px; font-size:0.9rem; color:#e2e8f0;">${copy.certDesc}</p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-bottom:12px; font-size:0.84rem;">
            <span style="background:#0f172a; padding:6px 12px; border-radius:10px; border:1px solid #334155;">🔧 ${copy.statAcc}: <strong style="color:#4ade80;">100%</strong></span>
            <span style="background:#0f172a; padding:6px 12px; border-radius:10px; border:1px solid #334155;">💻 ${copy.statEff}: <strong style="color:#38bdf8;">3 / 3</strong></span>
          </div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="bp-rrl-btn ok" data-claim-stars>${copy.claimBtn}</button>
            <button type="button" class="bp-rrl-btn" data-play-again>↻ ${copy.playAgainBtn}</button>
          </div>
        </div>
      ` : ''}
    `;

    dom = { arenaCanvas: body.querySelector('[data-arena-canvas]') };

    body.querySelector('[data-speak-p2]').addEventListener('click', (e) => {
      playSound('tap');
      speak(`${mInfo.name}. ${mInfo.desc}`, e.currentTarget);
    });
    body.querySelectorAll('[data-msel]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.getAttribute('data-msel'));
        state.missionIdx = idx;
        initStarterBlocks(idx);
        resetBotForMission(idx);
        playSound('tap');
        render();
      });
    });
    body.querySelectorAll('[data-ctab]').forEach((b) => {
      b.addEventListener('click', () => {
        state.codeTab = b.getAttribute('data-ctab');
        playSound('tap');
        render();
      });
    });
    body.querySelectorAll('[data-add]').forEach((b) => {
      b.addEventListener('click', () => {
        const type = b.getAttribute('data-add');
        let blk;
        if (type === 'MOVE') blk = makeBlock('MOVE', { steps: 1 });
        else if (type === 'REPEAT') blk = makeBlock('REPEAT', { count: 2, children: [] });
        else if (type === 'IF_OBS') blk = makeBlock('IF_OBS', { action: 'RIGHT' });
        else blk = makeBlock(type);

        if (type !== 'REPEAT' && state.activeLoopId) {
          const lp = state.program.find((x) => x.id === state.activeLoopId && x.type === 'REPEAT');
          if (lp) lp.children.push(blk);
          else state.program.push(blk);
        } else {
          state.program.push(blk);
          if (type === 'REPEAT') state.activeLoopId = blk.id;
        }
        playSound('tap');
        render();
      });
    });

    // Block manipulation listeners (reorder, param adjust, delete, select loop target)
    body.querySelectorAll('[data-bact]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const act = b.getAttribute('data-bact');
        const bid = Number(b.getAttribute('data-bid'));
        mutateBlock(state.program, bid, act);
        playSound('tap');
        render();
      });
    });
    body.querySelectorAll('[data-loop-toggle]').forEach((el) => {
      el.addEventListener('click', () => {
        const bid = Number(el.getAttribute('data-loop-toggle'));
        state.activeLoopId = state.activeLoopId === bid ? null : bid;
        playSound('tap');
        render();
      });
    });

    body.querySelector('[data-run]').addEventListener('click', () => startExecution(false));
    body.querySelector('[data-step]').addEventListener('click', () => startExecution(true));
    body.querySelector('[data-reset-bot]').addEventListener('click', () => {
      playSound('tap');
      resetBotForMission(state.missionIdx);
      render();
    });
    body.querySelector('[data-spd]').addEventListener('click', () => {
      state.speed = state.speed === 1 ? 2 : 1;
      playSound('tap');
      render();
    });

    body.querySelector('[data-claim-stars]')?.addEventListener('click', () => {
      playSound('celebrate');
      sdk.completeMission?.({
        stars: 40,
        stemBadge: 'Robotics Systems Engineer',
        heartBadge: 'Rescue Automation Builder'
      });
    });
    body.querySelector('[data-play-again]')?.addEventListener('click', () => {
      playSound('tap');
      state.missionsDone = [false, false, false];
      state.missionIdx = 0;
      initStarterBlocks(0);
      resetBotForMission(0);
      render();
    });
  }

  function renderBlocksHtml(list, nested) {
    return list.map((b, i) => {
      const isRun = state.exec?.activeBlkId === b.id;
      if (b.type === 'REPEAT') {
        const sel = state.activeLoopId === b.id;
        return `
          <div class="bp-rrl-blk loop ${isRun ? 'running' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
              <span style="cursor:pointer; font-weight:700; color:${sel ? '#e879f9' : '#c084fc'};" data-loop-toggle="${b.id}">
                🔁 REPEAT(${b.count}) ${sel ? '●' : ''}
              </span>
              <div style="display:flex; gap:3px;">
                <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="dec" data-bid="${b.id}">-</button>
                <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="inc" data-bid="${b.id}">+</button>
                <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="up" data-bid="${b.id}" ${i === 0 ? 'disabled' : ''}>↑</button>
                <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="dn" data-bid="${b.id}" ${i === list.length - 1 ? 'disabled' : ''}>↓</button>
                <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="del" data-bid="${b.id}">✕</button>
              </div>
            </div>
            <div style="padding-left:10px; border-left:2px solid #7e22ce; margin-top:5px; display:flex; flex-direction:column; gap:4px;">
              ${renderBlocksHtml(b.children || [], true)}
            </div>
          </div>
        `;
      }
      const cls = b.type === 'IF_OBS' ? 'cond' : '';
      let label = b.type;
      if (b.type === 'MOVE') label = `MOVE_FORWARD(${b.steps})`;
      else if (b.type === 'LEFT') label = 'TURN_LEFT()';
      else if (b.type === 'RIGHT') label = 'TURN_RIGHT()';
      else if (b.type === 'GRAB') label = 'GRAB_SUPPLY()';
      else if (b.type === 'DROP') label = 'DROP_SUPPLY()';
      else if (b.type === 'IF_OBS') label = `IF_OBSTACLE { TURN_${b.action || 'RIGHT'}() }`;

      return `
        <div class="bp-rrl-blk ${cls} ${isRun ? 'running' : ''}" data-blk-id="${b.id}">
          <span style="font-weight:600;">${nested ? '↳ ' : ''}${label}</span>
          <div style="display:flex; gap:3px;">
            ${b.type === 'MOVE' ? `
              <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="dec" data-bid="${b.id}">-</button>
              <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="inc" data-bid="${b.id}">+</button>
            ` : ''}
            ${b.type === 'IF_OBS' ? `<button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="flip" data-bid="${b.id}">⇄</button>` : ''}
            <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="up" data-bid="${b.id}" ${i === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="dn" data-bid="${b.id}" ${i === list.length - 1 ? 'disabled' : ''}>↓</button>
            <button type="button" class="bp-rrl-btn" style="padding:2px 6px;" data-bact="del" data-bid="${b.id}">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function mutateBlock(list, bid, act) {
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.id === bid) {
        if (act === 'del') {
          if (state.activeLoopId === bid) state.activeLoopId = null;
          list.splice(i, 1);
        } else if (act === 'up' && i > 0) {
          [list[i - 1], list[i]] = [list[i], list[i - 1]];
        } else if (act === 'dn' && i < list.length - 1) {
          [list[i + 1], list[i]] = [list[i], list[i + 1]];
        } else if (act === 'inc') {
          if (b.type === 'MOVE') b.steps = Math.min(5, b.steps + 1);
          if (b.type === 'REPEAT') b.count = Math.min(6, b.count + 1);
        } else if (act === 'dec') {
          if (b.type === 'MOVE') b.steps = Math.max(1, b.steps - 1);
          if (b.type === 'REPEAT') b.count = Math.max(2, b.count - 1);
        } else if (act === 'flip' && b.type === 'IF_OBS') {
          b.action = b.action === 'LEFT' ? 'RIGHT' : 'LEFT';
        }
        return true;
      }
      if (b.children && mutateBlock(b.children, bid, act)) return true;
    }
    return false;
  }

  function startExecution(singleStep) {
    const copy = t();
    const mCfg = MISSIONS[state.missionIdx];
    const totalBlks = countBlocks(state.program);
    if (totalBlks > mCfg.maxBlocks) {
      playSound('warning');
      state.mistakeCount += 1;
      state.lastError = 'block_budget_exceeded';
      sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
      state.feedback = { ok: false, text: copy.diagBudget.replace('{n}', totalBlks).replace('{max}', mCfg.maxBlocks) };
      render();
      return;
    }

    if (!state.exec) {
      resetBotForMission(state.missionIdx);
      const compiled = compileProgram();
      if (!compiled.ops.length) {
        playSound('warning');
        state.mistakeCount += 1;
        state.lastError = 'program_ended_early';
        sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
        state.feedback = { ok: false, text: copy.diagShort };
        render();
        return;
      }
      state.exec = { ops: compiled.ops, pc: 0, activeBlkId: null, activeLine: -1, paused: singleStep };
    } else {
      state.exec.paused = singleStep;
    }

    if (singleStep) {
      executeOneOp();
    } else {
      scheduleNextOp();
    }
  }

  function scheduleNextOp() {
    if (unmounted || !state.exec || state.exec.paused) return;
    stepTimer = setTimeout(() => {
      if (unmounted || !state.exec) return;
      const keepGoing = executeOneOp();
      if (keepGoing && state.exec && !state.exec.paused) {
        scheduleNextOp();
      }
    }, state.speed === 2 ? 210 : 380);
  }

  function isRubble(x, y, mCfg) {
    if (x < 0 || y < 0 || x >= mCfg.cols || y >= mCfg.rows) return true;
    return mCfg.rubble.some(([rx, ry]) => rx === x && ry === y);
  }

  function executeOneOp() {
    const ex = state.exec;
    const copy = t();
    const mCfg = MISSIONS[state.missionIdx];
    const bot = state.botAnim;
    if (!ex || ex.pc >= ex.ops.length) {
      stopExecution();
      if (!bot.delivered) {
        playSound('warning');
        state.mistakeCount += 1;
        state.lastError = 'program_ended_early';
        sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
        state.feedback = { ok: false, text: copy.diagShort };
        render();
      }
      return false;
    }

    const instr = ex.ops[ex.pc++];
    ex.activeBlkId = instr.blkId;
    ex.activeLine = instr.lineNo;

    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const [dx, dy] = dirs[bot.targetDir];

    if (instr.op === 'MOVE1') {
      const nx = bot.targetX + dx;
      const ny = bot.targetY + dy;
      if (isRubble(nx, ny, mCfg)) {
        bot.alertTimer = 1.4;
        playSound('warning');
        stopExecution();
        state.mistakeCount += 1;
        state.lastError = 'rubble_collision';
        sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
        state.feedback = { ok: false, text: copy.diagCollision };
        render();
        return false;
      }
      bot.targetX = nx;
      bot.targetY = ny;
      synth('snap');
    } else if (instr.op === 'LEFT') {
      bot.targetDir = (bot.targetDir + 3) % 4;
      synth('servo');
    } else if (instr.op === 'RIGHT') {
      bot.targetDir = (bot.targetDir + 1) % 4;
      synth('servo');
    } else if (instr.op === 'IF_OBS') {
      bot.sonarPulse = 1.0;
      synth('ping');
      if (isRubble(bot.targetX + dx, bot.targetY + dy, mCfg)) {
        bot.targetDir = instr.action === 'LEFT' ? (bot.targetDir + 3) % 4 : (bot.targetDir + 1) % 4;
      }
    } else if (instr.op === 'GRAB') {
      if (!bot.carrying && bot.cratePos && bot.targetX === bot.cratePos.x && bot.targetY === bot.cratePos.y) {
        bot.carrying = true;
        bot.cratePos = null;
        synth('servo');
        playSound('tap');
      } else {
        bot.alertTimer = 1.2;
        playSound('warning');
        stopExecution();
        state.mistakeCount += 1;
        state.lastError = 'no_crate_here';
        sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
        state.feedback = { ok: false, text: copy.diagNoCrate };
        render();
        return false;
      }
    } else if (instr.op === 'DROP') {
      if (bot.carrying && bot.targetX === mCfg.drop.x && bot.targetY === mCfg.drop.y) {
        bot.carrying = false;
        bot.delivered = true;
        state.missionsDone[state.missionIdx] = true;
        stopExecution();
        state.lastError = null;
        sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: null, mistakeCount: state.mistakeCount });
        playSound(state.missionsDone.every(Boolean) ? 'celebrate' : 'success');
        state.feedback = { ok: true, text: copy.missionPassed.replace('{m}', String(state.missionIdx + 1)) };
        render();
        return false;
      } else {
        bot.alertTimer = 1.2;
        playSound('warning');
        stopExecution();
        state.mistakeCount += 1;
        state.lastError = 'wrong_drop_zone';
        sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
        state.feedback = { ok: false, text: copy.diagWrongDrop };
        render();
        return false;
      }
    }

    // Highlight active block/line without wiping whole DOM during fast run
    root.querySelectorAll('.bp-rrl-blk.running').forEach((el) => el.classList.remove('running'));
    root.querySelector(`.bp-rrl-blk[data-blk-id="${instr.blkId}"]`)?.classList.add('running');
    root.querySelectorAll('.bp-rrl-cline.active').forEach((el) => el.classList.remove('active'));
    root.querySelector(`.bp-rrl-cline[data-cline="${instr.lineNo}"]`)?.classList.add('active');

    if (ex.pc >= ex.ops.length && ex.paused && !bot.delivered) {
      stopExecution();
      playSound('warning');
      state.mistakeCount += 1;
      state.lastError = 'program_ended_early';
      sdk.ai?.reportState({ stage: state.missionIdx + 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
      state.feedback = { ok: false, text: copy.diagShort };
      render();
      return false;
    }
    return true;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderWorkbench(dt, nowSec) {
    const canvas = dom.wbCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#040914';
    ctx.fillRect(0, 0, w, h);

    // Architectural grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // 2.5D Robot Chassis Frame Silhouette
    ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(102, 132, 315, 112, 16);
    ctx.fill();
    ctx.stroke();

    // Draw 3 color-coded buses
    const drawBus = (x1, y1, x2, y2, active, col) => {
      ctx.strokeStyle = active ? col : 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = active ? 3.5 : 2;
      ctx.setLineDash(active ? [] : [5, 5]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.setLineDash([]);
      if (active) {
        const u = (nowSec * 1.4) % 1;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawBus(150, 175, 260, 168, state.buses.power, '#ef4444');
    drawBus(260, 168, 260, 248, state.buses.power, '#ef4444');
    drawBus(382, 175, 260, 168, state.buses.sensor, '#22d3ee');
    drawBus(260, 168, 358, 96, state.buses.servo, '#f59e0b');

    // Draw 5 target sockets / installed hardware modules
    const icons = { drivetrain: '⚙️', battery: '🔋', mcu: '🧠', sonar: '📡', gripper: '🦾' };
    for (const k of MOD_ORDER) {
      const sk = SOCKETS[k];
      const on = state.installed[k];
      ctx.fillStyle = on ? '#0f172a' : 'rgba(15, 23, 42, 0.5)';
      ctx.strokeStyle = state.wireFrom === k ? '#facc15' : (on ? '#22c55e' : '#38bdf8');
      ctx.lineWidth = on ? 2.2 : 1.5;
      ctx.setLineDash(on ? [] : [4, 4]);
      ctx.beginPath();
      ctx.roundRect(sk.x - sk.w / 2, sk.y - sk.h / 2, sk.w, sk.h, 9);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = on ? '20px system-ui, sans-serif' : '12px system-ui, sans-serif';
      ctx.fillStyle = on ? '#fff' : '#64748b';
      ctx.fillText(on ? icons[k] : '+', sk.x, sk.y);
    }

    // POST Animation
    if (state.postRunning) {
      state.postProgress += dt;
      // Expanding sonar ping wave from Ultrasonic sensor
      const rPing = (state.postProgress * 95) % 85;
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(412, 175, rPing, -0.6, 0.6);
      ctx.stroke();

      // Spinning wheel treads
      ctx.fillStyle = '#facc15';
      for (let i = 0; i < 4; i++) {
        const wx = 200 + ((i * 36 + state.postProgress * 60) % 125);
        ctx.fillRect(wx, 265, 8, 5);
      }

      if (state.postProgress >= 1.6) {
        state.postRunning = false;
        state.postPassed = true;
        state.phase = 2;
        state.lastError = null;
        sdk.ai?.reportState({ stage: 2, lastError: null, mistakeCount: state.mistakeCount });
        playSound('success');
        render();
        return;
      }
    }

    // Sparks
    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const sp = state.sparks[i];
      sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.life -= dt;
      if (sp.life <= 0) state.sparks.splice(i, 1);
      else {
        ctx.globalAlpha = sp.life * 2;
        ctx.fillStyle = sp.color;
        ctx.fillRect(sp.x, sp.y, 4, 4);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderArena(dt, nowSec) {
    const canvas = dom.arenaCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const mCfg = MISSIONS[state.missionIdx];
    const bot = state.botAnim;

    ctx.fillStyle = '#040914';
    ctx.fillRect(0, 0, w, h);

    const tileW = 68, tileH = 52;
    const ox = (w - mCfg.cols * tileW) / 2;
    const oy = (h - mCfg.rows * tileH) / 2;

    // Draw 2.5D elevated tile grid
    for (let r = 0; r < mCfg.rows; r++) {
      for (let c = 0; c < mCfg.cols; c++) {
        const x = ox + c * tileW;
        const y = oy + r * tileH;
        // Side bevel
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + 2, y + tileH - 6, tileW - 4, 8);
        // Top metallic floor
        ctx.fillStyle = (r + c) % 2 === 0 ? '#162033' : '#1b2840';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.fillRect(x + 2, y + 2, tileW - 4, tileH - 8);
        ctx.strokeRect(x + 2, y + 2, tileW - 4, tileH - 8);

        // Clinic Drop Zone
        if (c === mCfg.drop.x && r === mCfg.drop.y) {
          const pulse = 0.28 + 0.2 * Math.sin(nowSec * 5);
          ctx.fillStyle = `rgba(34, 197, 94, ${pulse})`;
          ctx.fillRect(x + 6, y + 6, tileW - 12, tileH - 16);
          ctx.strokeStyle = '#4ade80';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 6, y + 6, tileW - 12, tileH - 16);
          ctx.fillStyle = '#86efac';
          ctx.font = 'bold 11px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('CLINIC ✚', x + tileW / 2, y + tileH / 2);
        }

        // Collapsed Rubble Obstacle (2.5D block)
        if (mCfg.rubble.some(([rx, ry]) => rx === c && ry === r)) {
          ctx.fillStyle = '#451a03';
          ctx.fillRect(x + 10, y + 10, tileW - 20, tileH - 16);
          ctx.fillStyle = '#78350f';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.5;
          ctx.fillRect(x + 10, y + 4, tileW - 20, tileH - 20);
          ctx.strokeRect(x + 10, y + 4, tileW - 20, tileH - 20);
          ctx.textAlign = 'center';
          ctx.font = '18px system-ui, sans-serif';
          ctx.fillText('🪨', x + tileW / 2, y + tileH / 2 - 4);
        }
      }
    }

    // Medical Supply Crate (if on ground)
    if (bot.cratePos) {
      const cx = ox + (bot.cratePos.x + 0.5) * tileW;
      const cy = oy + (bot.cratePos.y + 0.45) * tileH;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.fillRect(cx - 12, cy - 12, 24, 24);
      ctx.strokeRect(cx - 12, cy - 12, 24, 24);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✚', cx, cy + 1);
    }

    // Smooth Robot Movement Interpolation
    bot.x += (bot.targetX - bot.x) * Math.min(1, dt * 12);
    bot.y += (bot.targetY - bot.y) * Math.min(1, dt * 12);
    if (bot.sonarPulse > 0) bot.sonarPulse = Math.max(0, bot.sonarPulse - dt * 1.4);
    if (bot.alertTimer > 0) bot.alertTimer = Math.max(0, bot.alertTimer - dt);

    const bx = ox + (bot.x + 0.5) * tileW;
    const by = oy + (bot.y + 0.45) * tileH;
    const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
    const ang = angles[bot.targetDir];

    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath(); ctx.ellipse(bx, by + 10, 18, 10, 0, 0, Math.PI * 2); ctx.fill();

    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(ang);

    // Sonar cone ahead
    const coneAlpha = bot.sonarPulse > 0 ? 0.45 : 0.14;
    ctx.fillStyle = `rgba(34, 211, 238, ${coneAlpha})`;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(54, -18);
    ctx.lineTo(54, 18);
    ctx.closePath();
    ctx.fill();

    // Treads
    ctx.fillStyle = '#334155';
    ctx.fillRect(-16, -16, 30, 6);
    ctx.fillRect(-16, 10, 30, 6);
    // Body chassis
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.fillRect(-13, -11, 26, 22);
    ctx.strokeRect(-13, -11, 26, 22);
    // Gripper arms
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.5;
    const jaw = bot.carrying ? 7 : 10;
    ctx.beginPath();
    ctx.moveTo(13, -jaw); ctx.lineTo(21, -jaw + 3);
    ctx.moveTo(13, jaw); ctx.lineTo(21, jaw - 3);
    ctx.stroke();

    if (bot.carrying) {
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(10, -7, 13, 14);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✚', 16.5, 0);
    }
    ctx.restore();

    if (bot.alertTimer > 0) {
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚠️', bx, by - 24);
    }
  }

  render();

  let lastTs = performance.now();
  const loop = (now) => {
    if (unmounted) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    if (state.phase === 1) renderWorkbench(dt, now / 1000);
    else renderArena(dt, now / 1000);
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      render();
    },
    unmount() {
      unmounted = true;
      stopExecution();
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
