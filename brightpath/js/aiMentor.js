// BrightPath (အလင်းလမ်း) — Universal Game-Aware Offline State-Machine AI Mentor
// 100% offline, zero dependencies, bilingual (my + en) FSM with weighted intent matching & typewriter streaming.
import { t } from './i18n.js';
import { speak, stopSpeaking, playSfx } from './audio.js';

export const AI_STATES = [
  'GREETING',
  'EXPLAIN_GOAL',
  'CONCEPT_SCIENCE',
  'HINT_TIER_1',
  'HINT_TIER_2',
  'DIAGNOSE_MISTAKE',
  'REAL_WORLD_LINK'
];

const DEFAULT_HUB_CONTEXT = {
  missionId: null,
  title: {
    my: 'ပင်မမြေပုံ လမ်းညွှန်',
    en: 'Dream Map Guide'
  },
  goal: {
    my: 'မစ်ရှင်တစ်ခုကို ရွေးချယ်ပြီး STEM သိပ္ပံစမ်းသပ်ခန်းနဲ့ နှလုံးသားရွေးချယ်မှုကို ပြီးဆုံးအောင် ကစားပါ။ မစ်ရှင်တိုင်းမှာ အိပ်မက်ကြယ်ပွင့် +10 ⭐ ရရှိပါမယ်။',
    en: 'Pick any career mission to complete both its hands-on STEM lab and Humanity choice. Each completed mission awards +10 Dream Stars and 2 badges!'
  },
  scienceConcept: {
    my: 'BrightPath ထဲမှာ ဆားကစ်တည်ဆောက်ခြင်း၊ ဓာတ်ခွဲခန်းအချိုးချခြင်း၊ ရူပဗေဒလမ်းကြောင်းတွက်ချက်ခြင်းနဲ့ စနစ်ထိန်းညှိခြင်း ၄ မျိုးကို လက်တွေ့လေ့လာနိုင်ပါတယ်။',
    en: 'BrightPath teaches real STEM skills through 4 interactive labs: Circuit Wiring, Lab Ratio Mixing, Trajectory Physics, and System Balancing.'
  },
  hintTier1: {
    my: 'သူငယ်ချင်းများထံမှ Pack B နဲ့ C (နောက်ထပ် မစ်ရှင် ၂၀) ကို အော့ဖ်လိုင်းမျှဝေသွင်းပြီး ၃၀/၃၀ ပြည့်အောင် ဖွင့်နိုင်ပါတယ်။',
    en: 'Open "Share Offline" to export your 10 missions or import Packs B & C from friends to unlock all 30/30 missions.'
  },
  hintTier2: {
    my: 'အိပ်မက်ကြယ်ပွင့် ၂၀ ခုစုမိရင် မုန့်ဆိုင်ထဲမှာ အော့ဖ်လိုင်းကူပွန်ကုဒ် ထုတ်ယူနိုင်သလို ညီအစ်ကိုမောင်နှမတွေကိုပါ မုန့်လက်ဆောင်ပေးနိုင်ပါတယ်။',
    en: 'Collect 20 Dream Stars to redeem an offline Snack Voucher (SNACK-XXXX), or gift snacks to sibling profiles for Heart Points!'
  },
  realWorld: {
    my: 'ဒီအက်ပ်ဟာ အင်တာနက်မရှိဘဲ လေယာဉ်မုဒ်မှာပါ ၁၀၀% အလုပ်လုပ်တာကြောင့် နေရာမရွေး သင်ယူနိုင်ပါတယ်။',
    en: 'Everything runs 100% offline in Airplane Mode so children anywhere can build future STEM skills and empathy.'
  },
  mistakes: {},
  customIntents: []
};

const INTENT_RULES = [
  {
    state: 'DIAGNOSE_MISTAKE',
    weight: 1.25,
    keywords: [
      'error', 'wrong', 'mistake', 'broken', 'stuck', 'fail', 'burst', 'why not', 'problem', 'diagnose', 'fix',
      'အမှား', 'မှား', 'မရဘူး', 'ပျက်', 'ပြဿနာ', 'ဘာဖြစ်', 'စစ်ဆေး', 'ပိတ်'
    ]
  },
  {
    state: 'HINT_TIER_2',
    weight: 1.15,
    keywords: [
      'step', 'exact', 'answer', 'more hint', 'still stuck', 'number', 'tell me', 'detail',
      'အတိအကျ', 'ထပ်ပြော', 'နောက်ထပ်', 'အသေးစိတ်', 'ဂဏန်း'
    ]
  },
  {
    state: 'HINT_TIER_1',
    weight: 1.0,
    keywords: [
      'hint', 'help', 'clue', 'how', 'guide', 'tip', 'next',
      'အရိပ်အမြွက်', 'ကူညီ', 'ဘယ်လို', 'နည်းလမ်း', 'လမ်းညွှန်'
    ]
  },
  {
    state: 'CONCEPT_SCIENCE',
    weight: 1.05,
    keywords: [
      'science', 'why', 'physics', 'chemistry', 'concept', 'principle', 'formula', 'work',
      'သိပ္ပံ', 'ဘာကြောင့်', 'သဘောတရား', 'ရူပဗေဒ', 'ဓာတု', 'အချိုး'
    ]
  },
  {
    state: 'EXPLAIN_GOAL',
    weight: 1.0,
    keywords: [
      'goal', 'objective', 'mission', 'what do', 'start', 'task',
      'ရည်ရွယ်ချက်', 'ပန်းတိုင်', 'ဘာလုပ်', 'စမလဲ'
    ]
  },
  {
    state: 'REAL_WORLD_LINK',
    weight: 1.05,
    keywords: [
      'real', 'world', 'life', 'village', 'community', 'earth', 'matter',
      'လက်တွေ့', 'တကယ့်ဘဝ', 'ရွာ', 'ကမ္ဘာ', 'အသုံးဝင်'
    ]
  },
  {
    state: 'GREETING',
    weight: 0.8,
    keywords: ['hi', 'hello', 'hey', 'mingalaba', 'မင်္ဂလာပါ', 'ဟယ်လို']
  }
];

function pick(val, lang) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.en || val.my || '';
}

class BrightPathAIMentor {
  constructor() {
    this.lang = 'my';
    this.fsmState = 'GREETING';
    this.context = DEFAULT_HUB_CONTEXT;
    this.telemetry = { stage: 0, lastError: null, mistakeCount: 0 };
    this.hasAlertDot = false;
    this.isOpen = false;
    this.hintCount = 0;
    this.currentReplyText = '';
    this.typeTimer = null;
    this.dom = null;
  }

  initDom() {
    if (this.dom) return;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'ai-mentor-fab';
    fab.className = 'ai-fab';
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = `
      <span aria-hidden="true">🤖</span>
      <span id="ai-fab-label"></span>
      <span id="ai-fab-dot" class="ai-fab-dot hidden" aria-hidden="true"></span>
    `;
    fab.addEventListener('click', () => {
      playSfx('tap');
      this.toggleDrawer();
    });

    const drawer = document.createElement('aside');
    drawer.id = 'ai-mentor-drawer';
    drawer.className = 'ai-drawer hidden';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', 'AI Mentor');

    drawer.innerHTML = `
      <div class="ai-drawer-head">
        <div class="ai-drawer-title-wrap">
          <div class="ai-drawer-title-row">
            <span style="font-size:1.2rem;">🤖</span>
            <strong id="ai-drawer-title"></strong>
          </div>
          <span id="ai-engine-badge" class="ai-engine-badge"></span>
        </div>
        <button type="button" id="ai-close-btn" class="ai-close-btn" aria-label="Close">✕</button>
      </div>
      <div class="ai-meta-row">
        <span id="ai-context-pill" class="pack-origin-chip"></span>
        <span id="ai-fsm-pill" class="pack-origin-chip friend"></span>
      </div>
      <div id="ai-output-box" class="ai-output-box" aria-live="polite">
        <p id="ai-output-text" class="ai-output-text"></p>
        <button type="button" id="ai-listen-btn" class="btn btn-secondary ai-listen-btn"></button>
      </div>
      <div id="ai-chips-row" class="ai-chips-row"></div>
      <form id="ai-input-form" class="ai-input-form">
        <input type="text" id="ai-text-input" class="text-input ai-text-input" maxlength="140">
        <button type="submit" id="ai-send-btn" class="btn btn-primary ai-send-btn"></button>
      </form>
    `;

    document.body.append(fab, drawer);

    const closeBtn = drawer.querySelector('#ai-close-btn');
    const listenBtn = drawer.querySelector('#ai-listen-btn');
    const form = drawer.querySelector('#ai-input-form');
    const input = drawer.querySelector('#ai-text-input');

    closeBtn.addEventListener('click', () => {
      playSfx('tap');
      this.closeDrawer();
    });

    listenBtn.addEventListener('click', () => {
      if (!this.currentReplyText) return;
      speak(null, this.currentReplyText, this.lang, listenBtn);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      playSfx('tap');
      this.ask(q);
    });

    this.dom = {
      fab,
      fabLabel: fab.querySelector('#ai-fab-label'),
      fabDot: fab.querySelector('#ai-fab-dot'),
      drawer,
      drawerTitle: drawer.querySelector('#ai-drawer-title'),
      engineBadge: drawer.querySelector('#ai-engine-badge'),
      contextPill: drawer.querySelector('#ai-context-pill'),
      fsmPill: drawer.querySelector('#ai-fsm-pill'),
      outputText: drawer.querySelector('#ai-output-text'),
      listenBtn,
      chipsRow: drawer.querySelector('#ai-chips-row'),
      input,
      sendBtn: drawer.querySelector('#ai-send-btn')
    };

    this.syncUiLabels();
    this.showStateMessage('GREETING', false);
  }

  setLanguage(lang) {
    this.lang = lang === 'en' ? 'en' : 'my';
    this.initDom();
    this.syncUiLabels();
    this.showStateMessage(this.fsmState, false);
  }

  registerContext(config = {}) {
    this.initDom();
    this.context = {
      ...DEFAULT_HUB_CONTEXT,
      ...config,
      mistakes: config.mistakes && typeof config.mistakes === 'object' ? config.mistakes : {},
      customIntents: Array.isArray(config.customIntents) ? config.customIntents : []
    };
    this.telemetry = { stage: 1, lastError: null, mistakeCount: 0 };
    this.hintCount = 0;
    this.hasAlertDot = false;
    this.fsmState = 'GREETING';
    this.syncUiLabels();
    this.showStateMessage('GREETING', false);
  }

  reportState({ stage, lastError = null, mistakeCount = 0 } = {}) {
    this.initDom();
    if (typeof stage !== 'undefined') {
      this.telemetry.stage = stage;
    }
    this.telemetry.lastError = lastError || null;
    this.telemetry.mistakeCount = Number(mistakeCount) || 0;

    if (this.telemetry.mistakeCount >= 2 || Boolean(this.telemetry.lastError)) {
      this.fsmState = 'DIAGNOSE_MISTAKE';
      this.hasAlertDot = true;
      this.syncUiLabels();
      if (this.isOpen) {
        this.showStateMessage('DIAGNOSE_MISTAKE', true);
      }
    } else {
      this.hasAlertDot = false;
      this.syncUiLabels();
    }
  }

  clearContext() {
    this.initDom();
    this.context = DEFAULT_HUB_CONTEXT;
    this.telemetry = { stage: 0, lastError: null, mistakeCount: 0 };
    this.hintCount = 0;
    this.hasAlertDot = false;
    this.fsmState = 'GREETING';
    this.syncUiLabels();
    this.showStateMessage('GREETING', false);
  }

  openDrawer() {
    this.initDom();
    this.isOpen = true;
    this.hasAlertDot = false;
    this.dom.drawer.classList.remove('hidden');
    this.dom.fab.setAttribute('aria-expanded', 'true');
    this.syncUiLabels();
    this.showStateMessage(this.fsmState || 'GREETING', true);
  }

  closeDrawer() {
    if (!this.dom) return;
    this.isOpen = false;
    this.stopTypewriter();
    stopSpeaking();
    this.dom.drawer.classList.add('hidden');
    this.dom.fab.setAttribute('aria-expanded', 'false');
  }

  toggleDrawer() {
    if (this.isOpen) this.closeDrawer();
    else this.openDrawer();
  }

  stopTypewriter() {
    if (this.typeTimer) {
      clearInterval(this.typeTimer);
      this.typeTimer = null;
    }
    if (this.dom && this.dom.outputText) {
      this.dom.outputText.classList.remove('ai-typing');
    }
  }

  streamText(fullText, animate = true) {
    this.stopTypewriter();
    this.currentReplyText = fullText;
    const el = this.dom.outputText;

    if (!animate || !fullText) {
      el.textContent = fullText;
      return;
    }

    el.textContent = '';
    el.classList.add('ai-typing');
    let idx = 0;
    const step = fullText.length > 160 ? 3 : 2;
    this.typeTimer = setInterval(() => {
      idx = Math.min(fullText.length, idx + step);
      el.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        this.stopTypewriter();
      }
    }, 16);
  }

  buildReplyForState(state) {
    const lang = this.lang;
    const ctx = this.context || DEFAULT_HUB_CONTEXT;
    const title = pick(ctx.title, lang);

    switch (state) {
      case 'GREETING':
        if (ctx.missionId) {
          return lang === 'my'
            ? `မင်္ဂလာပါ! "${title}" မစ်ရှင်မှာ အကူအညီလိုရင် မေးနိုင်ပါတယ်နော်။ ရည်ရွယ်ချက်၊ သိပ္ပံသဘောတရား ဒါမှမဟုတ် အရိပ်အမြွက် တောင်းနိုင်ပါတယ်။`
            : `Hello! I'm your offline mentor for "${title}". Tap a chip or ask about the goal, science concept, or a hint anytime!`;
        }
        return lang === 'my'
          ? 'မင်္ဂလာပါ! BrightPath အော့ဖ်လိုင်း AI ဆရာလေးပါ။ မစ်ရှင်တွေ၊ အိပ်မက်ကြယ်ပွင့်နဲ့ အော့ဖ်လိုင်းမျှဝေနည်းတွေကို မေးမြန်းနိုင်ပါတယ်။'
          : 'Hello! I am your offline BrightPath mentor. Ask me how missions, Dream Stars, or P2P sharing work!';

      case 'EXPLAIN_GOAL':
        return pick(ctx.goal, lang);

      case 'CONCEPT_SCIENCE':
        return pick(ctx.scienceConcept, lang);

      case 'HINT_TIER_1':
        return pick(ctx.hintTier1, lang);

      case 'HINT_TIER_2':
        return pick(ctx.hintTier2, lang) || pick(ctx.hintTier1, lang);

      case 'DIAGNOSE_MISTAKE': {
        const errCode = this.telemetry.lastError;
        if (errCode && ctx.mistakes && ctx.mistakes[errCode]) {
          return pick(ctx.mistakes[errCode], lang);
        }
        if (this.telemetry.mistakeCount >= 2 || errCode) {
          const hint = pick(ctx.hintTier2, lang) || pick(ctx.hintTier1, lang);
          return lang === 'my'
            ? `အဆင့် ${this.telemetry.stage || 1} မှာ အခက်အခဲရှိနေပုံရတယ်! ဒီလိုစမ်းကြည့်ပါ — ${hint}`
            : `Looks like Stage ${this.telemetry.stage || 1} needs a careful adjustment! Try this: ${hint}`;
        }
        return lang === 'my'
          ? `လက်ရှိမှာ အမှားမတွေ့သေးပါဘူး။ စမ်းသပ်ခန်းထဲက ညွှန်ကြားချက်အတိုင်း ဆက်လုပ်ကြည့်ပါ — ${pick(ctx.hintTier1, lang)}`
          : `No error detected right now! Here is a helpful tip: ${pick(ctx.hintTier1, lang)}`;
      }

      case 'REAL_WORLD_LINK':
        return pick(ctx.realWorld, lang);

      default:
        return pick(ctx.goal, lang);
    }
  }

  classifyIntent(inputText) {
    const query = String(inputText || '').toLowerCase().trim();
    const ctx = this.context || DEFAULT_HUB_CONTEXT;

    // 1. Check mission-specific customIntents first
    let bestCustom = null;
    let bestCustomScore = 0;
    for (const ci of ctx.customIntents || []) {
      const kws = Array.isArray(ci.keywords) ? ci.keywords : [];
      let score = 0;
      for (const kw of kws) {
        if (kw && query.includes(String(kw).toLowerCase())) {
          score += ci.weight || 1.5;
        }
      }
      if (score > bestCustomScore) {
        bestCustomScore = score;
        bestCustom = ci;
      }
    }
    if (bestCustom && bestCustomScore > 0) {
      return {
        state: bestCustom.state || 'HINT_TIER_1',
        customReply: pick(bestCustom.reply, this.lang)
      };
    }

    // 2. Weighted keyword FSM classification
    let bestState = null;
    let bestScore = 0;
    for (const rule of INTENT_RULES) {
      let hits = 0;
      for (const kw of rule.keywords) {
        if (query.includes(kw.toLowerCase())) {
          hits += 1;
        }
      }
      const score = hits * rule.weight;
      if (score > bestScore) {
        bestScore = score;
        bestState = rule.state;
      }
    }

    if (!bestState) {
      if (this.telemetry.lastError || this.telemetry.mistakeCount >= 2) {
        bestState = 'DIAGNOSE_MISTAKE';
      } else {
        bestState = this.hintCount >= 1 ? 'HINT_TIER_2' : 'HINT_TIER_1';
      }
    }

    // Escalate HINT_TIER_1 -> HINT_TIER_2 on repeated hint request
    if (bestState === 'HINT_TIER_1') {
      this.hintCount += 1;
      if (this.hintCount >= 2) {
        bestState = 'HINT_TIER_2';
      }
    }

    return { state: bestState, customReply: null };
  }

  ask(promptText, forcedState = null) {
    this.initDom();
    if (forcedState && AI_STATES.includes(forcedState)) {
      if (forcedState === 'HINT_TIER_1') {
        this.hintCount += 1;
        const targetState = this.hintCount >= 2 ? 'HINT_TIER_2' : 'HINT_TIER_1';
        this.showStateMessage(targetState, true);
        return;
      }
      this.showStateMessage(forcedState, true);
      return;
    }

    const { state, customReply } = this.classifyIntent(promptText);
    this.fsmState = state;
    this.syncUiLabels();
    if (customReply) {
      this.streamText(customReply, true);
    } else {
      this.showStateMessage(state, true);
    }
  }

  showStateMessage(state, animate = true) {
    this.fsmState = AI_STATES.includes(state) ? state : 'GREETING';
    this.syncUiLabels();
    const reply = this.buildReplyForState(this.fsmState);
    this.streamText(reply, animate);
  }

  syncUiLabels() {
    if (!this.dom) return;
    const lang = this.lang;
    const ctx = this.context || DEFAULT_HUB_CONTEXT;
    const hasMistakeAlert = Boolean(this.telemetry.lastError || this.telemetry.mistakeCount >= 2);

    this.dom.fabLabel.textContent = t('ai_ask_btn', lang);
    this.dom.fabDot.classList.toggle('hidden', !this.hasAlertDot);
    this.dom.drawerTitle.textContent = t('ai_drawer_title', lang);
    this.dom.engineBadge.textContent = t('ai_engine_badge', lang);
    this.dom.contextPill.textContent = `${ctx.missionId ? '🎯' : '🗺️'} ${pick(ctx.title, lang)}`;
    this.dom.fsmPill.textContent = `FSM: ${this.fsmState}`;
    this.dom.listenBtn.textContent = t('ai_listen_btn', lang);
    this.dom.input.placeholder = t('ai_input_placeholder', lang);
    this.dom.sendBtn.textContent = t('ai_send_btn', lang);

    // 4 dynamic one-tap bilingual prompt chips
    const chips = ctx.missionId
      ? [
          { state: 'EXPLAIN_GOAL', label: t('ai_chip_goal', lang) },
          { state: 'CONCEPT_SCIENCE', label: t('ai_chip_science', lang) },
          hasMistakeAlert
            ? { state: 'DIAGNOSE_MISTAKE', label: t('ai_chip_diagnose', lang) }
            : { state: 'HINT_TIER_1', label: t('ai_chip_hint', lang) },
          { state: 'REAL_WORLD_LINK', label: t('ai_chip_real_world', lang) }
        ]
      : [
          { state: 'EXPLAIN_GOAL', label: t('ai_chip_hub_goal', lang) },
          { state: 'HINT_TIER_1', label: t('ai_chip_hub_share', lang) },
          { state: 'HINT_TIER_2', label: t('ai_chip_hub_stars', lang) },
          { state: 'REAL_WORLD_LINK', label: t('ai_chip_hub_offline', lang) }
        ];

    this.dom.chipsRow.innerHTML = '';
    chips.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ai-chip-btn ${ch.state === 'DIAGNOSE_MISTAKE' ? 'alert' : ''}`;
      btn.setAttribute('data-ai-chip', ch.state);
      btn.textContent = ch.label;
      btn.addEventListener('click', () => {
        playSfx('tap');
        this.ask(ch.label, ch.state);
      });
      this.dom.chipsRow.appendChild(btn);
    });
  }
}

export const aiMentor = new BrightPathAIMentor();
window.BrightPathAI = aiMentor;
export default aiMentor;
