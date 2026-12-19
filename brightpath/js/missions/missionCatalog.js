// BrightPath (အလင်းလမ်း) — 30 Bilingual STEM + Humanity Career Missions (Packs A, B, C)
import { createSolarState, renderSolarMission } from './solarEngineer.js';
import { createDoctorState, renderDoctorMission } from './villageDoctor.js';
import { createSpaceState, renderSpaceMission } from './spaceExplorer.js';
import { createGenericMissionState, renderGenericMission } from './engines.js';

function makeThumbSvg(emoji, bgAccent = '#38BDF8') {
  return `
    <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
      <rect width="96" height="96" rx="14" fill="#0F172A"/>
      <circle cx="48" cy="48" r="32" fill="${bgAccent}" opacity="0.16"/>
      <circle cx="48" cy="48" r="26" fill="#1E293B" stroke="${bgAccent}" stroke-width="2.5"/>
      <text x="48" y="58" text-anchor="middle" font-size="30">${emoji}</text>
    </svg>`;
}

// Engine config helper builders so every mission has rich, distinct Burmese & English STEM + Humanity content
function defineMission(cfg) {
  return {
    id: cfg.id,
    pack: cfg.pack,
    number: cfg.number,
    engine: cfg.engine,
    emoji: cfg.emoji,
    accentColor: cfg.accentColor || '#38BDF8',
    title: cfg.title,
    tagline: cfg.tagline,
    stemBadge: cfg.stemBadge,
    humanityBadge: cfg.humanityBadge,
    artSvg: cfg.artSvg || makeThumbSvg(cfg.emoji, cfg.accentColor),
    intro: cfg.intro,
    sim: cfg.sim,
    humanity: cfg.humanity,
    reward: cfg.reward,
    createState() {
      return createGenericMissionState(this);
    },
    render(ctx) {
      return renderGenericMission(ctx, this);
    }
  };
}

export const MISSIONS = [
  // ===================== PACK A (Missions 1–10) =====================
  {
    id: 'solar',
    pack: 'A',
    number: 1,
    engine: 'custom',
    emoji: '☀️',
    accentColor: '#FACC15',
    title: { my: 'ဆိုလာ အင်ဂျင်နီယာ', en: 'Solar Engineer' },
    tagline: { my: 'နေရောင်ခြည်နဲ့ ရွာလေးကို အလင်းပေးကြမယ်', en: 'Turn sunlight into safe power for the village' },
    stemBadge: { id: 'circuit_builder', icon: '⚡', my: 'ဆားကစ် တည်ဆောက်သူ', en: 'Circuit Builder' },
    humanityBadge: { id: 'light_sharer', icon: '🕯️', my: 'အလင်းမျှဝေသူ', en: 'Light Sharer' },
    artSvg: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <rect width="96" height="96" rx="14" fill="#0F172A"/>
        <circle cx="70" cy="24" r="13" fill="#FACC15"/>
        <polygon points="14,68 48,46 66,58 32,80" fill="#1D4ED8" stroke="#38BDF8" stroke-width="2.5"/>
        <path d="M58 66 L74 66 L74 52" fill="none" stroke="#34D399" stroke-width="3" stroke-linecap="round"/>
        <circle cx="74" cy="46" r="8" fill="#FEF08A" stroke="#FACC15" stroke-width="2"/>
      </svg>`,
    createState: createSolarState,
    render: renderSolarMission
  },
  {
    id: 'doctor',
    pack: 'A',
    number: 2,
    engine: 'custom',
    emoji: '🩺',
    accentColor: '#FB7185',
    title: { my: 'ကျေးလက် ဆရာဝန်', en: 'Village Doctor' },
    tagline: { my: 'သိပ္ပံနည်းကျ ဓာတ်ဆားရည်ဖျော်ပြီး ကြင်နာမှုနဲ့ ကုသမယ်', en: 'Measure fever and mix life-saving ORS with care' },
    stemBadge: { id: 'care_scientist', icon: '🧪', my: 'ကျန်းမာရေး သိပ္ပံပညာရှင်', en: 'Care Scientist' },
    humanityBadge: { id: 'compassionate_healer', icon: '💗', my: 'ကြင်နာသော ကုသသူ', en: 'Compassionate Healer' },
    artSvg: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <rect width="96" height="96" rx="14" fill="#0F172A"/>
        <rect x="20" y="20" width="56" height="56" rx="16" fill="#1E293B" stroke="#FB7185" stroke-width="2.5"/>
        <rect x="42" y="31" width="12" height="34" rx="4" fill="#FB7185"/>
        <rect x="31" y="42" width="34" height="12" rx="4" fill="#FB7185"/>
      </svg>`,
    createState: createDoctorState,
    render: renderDoctorMission
  },
  {
    id: 'space',
    pack: 'A',
    number: 3,
    engine: 'custom',
    emoji: '🚀',
    accentColor: '#38BDF8',
    title: { my: 'အာကာသယာဉ်မှူး', en: 'Space Explorer' },
    tagline: { my: 'ဒုံးပျံကို ပတ်လမ်းထဲ ပို့ဆောင်ပြီး ကမ္ဘာမြေကို စောင့်ရှောက်မယ်', en: 'Launch into orbit and protect our shared Earth' },
    stemBadge: { id: 'orbit_navigator', icon: '🛰️', my: 'ပတ်လမ်း လမ်းပြ', en: 'Orbit Navigator' },
    humanityBadge: { id: 'one_earth_guardian', icon: '🌍', my: 'တစ်ခုတည်းသော ကမ္ဘာ့စောင့်ရှောက်သူ', en: 'One Earth Guardian' },
    artSvg: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <rect width="96" height="96" rx="14" fill="#0F172A"/>
        <circle cx="48" cy="60" r="22" fill="#0284C7"/>
        <path d="M36 52 Q46 46 54 56 Q46 66 35 60 Z" fill="#34D399"/>
        <ellipse cx="48" cy="54" rx="34" ry="14" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5 4" transform="rotate(-20 48 54)"/>
        <path d="M64 24 L72 32 L62 36 L58 26 Z" fill="#F8FAFC"/>
      </svg>`,
    createState: createSpaceState,
    render: renderSpaceMission
  },

  // Mission 4
  defineMission({
    id: 'water_chemist',
    pack: 'A',
    number: 4,
    engine: 'lab',
    emoji: '💧',
    accentColor: '#38BDF8',
    title: { my: 'ရေသန့် ဓာတုပညာရှင်', en: 'Clean Water Chemist' },
    tagline: { my: 'နောက်ကျိနေတဲ့ ရေကို သန့်စင်အောင် စစ်ထုတ်မယ်', en: 'Filter cloudy river water and make it safe to drink' },
    stemBadge: { id: 'water_purifier', icon: '🔬', my: 'ရေသန့်စင် သိပ္ပံပညာရှင်', en: 'Water Purifier' },
    humanityBadge: { id: 'well_sharer', icon: '🚰', my: 'ရေကြည်မျှဝေသူ', en: 'Clean Well Sharer' },
    intro: [
      { sceneEmoji: '🏞️', title: { my: 'ရေသန့် ဘာလို့အရေးကြီးသလဲ?', en: 'Why Safe Water Matters' }, text: { my: 'မိုးရွာပြီးချိန်မှာ မြစ်ရေတွေ နောက်ကျိသွားတတ်ပါတယ်။ ရေထဲက ဖုန်နဲ့ ပိုးမွှားတွေကို ဖယ်ရှားမှ ကျန်းမာမှာပါ။', en: 'After heavy rain, river water carries mud and tiny germs. Filtering and safe disinfection keep families healthy.' } },
      { sceneEmoji: '🧪', title: { my: 'သဲ၊ မီးသွေးနှင့် ကလိုရင်းအစက်', en: 'Sand, Charcoal & Safe Drops' }, text: { my: 'သန့်ရှင်းတဲ့ သဲအလွှာနဲ့ မီးသွေးဟာ အညစ်အကြေးကို ဖမ်းယူပြီး ကလိုရင်းအစက်အနည်းငယ်က ပိုးမွှားကို ရှင်းပေးပါတယ်။', en: 'Sand and charcoal trap dirt, while a tiny exact drop of chlorine removes invisible germs safely.' } }
    ],
    sim: {
      title: { my: 'ရေသန့်စင် ဓာတ်ခွဲခန်း', en: 'Water Purification Lab' },
      instruction: { my: 'မြစ်ရေ ၂ လီတာကို သဲစစ် ၁ ဇွန်းနဲ့ ကလိုရင်း ၂ စက် ထည့်ပြီး စစ်ဆေးပါ။', en: 'Mix 2 L River Water + 1 scoop Charcoal/Sand + 2 drops Safe Chlorine.' },
      recipeGuide: { my: 'အချိုး — ရေ ၂ လီတာ + သဲ/မီးသွေး ၁ ဇွန်း + ကလိုရင်း ၂ စက်', en: 'Formula: 2 L Water + 1 scoop Filter + 2 drops Chlorine' },
      items: [
        { icon: '💧', label: { my: 'မြစ်ရေ', en: 'Water' }, step: 1, target: 2, unit: { my: 'L', en: 'L' } },
        { icon: '🪨', label: { my: 'သဲ/မီးသွေး', en: 'Filter' }, step: 1, target: 1, unit: { my: 'ဇွန်း', en: 'scp' } },
        { icon: '🧴', label: { my: 'ကလိုရင်း', en: 'Drops' }, step: 1, target: 2, unit: { my: 'စက်', en: 'drp' } }
      ],
      testBtnLabel: { my: 'ရေသန့်စစ်ဆေးမယ်', en: 'Test Purity' },
      overWarning: { my: 'များသွားပြီ! ကလိုရင်း သို့မဟုတ် သဲများလွန်းရင် ရေအရသာ ပျက်နိုင်ပါတယ်။ ပြန်စကြည့်ပါ။', en: 'Too much! Extra drops make water unsafe to taste. Tap Reset and measure carefully.' },
      underWarning: { my: 'ပမာဏ မပြည့်သေးပါဘူး။ ရေ ၂ L၊ သဲ ၁ ဇွန်း၊ ကလိုရင်း ၂ စက် ဖြစ်အောင် ထည့်ပါ။', en: 'Not quite balanced yet. Check 2 L Water, 1 scoop Filter, and 2 drops Chlorine.' },
      successMsg: { my: 'သန့်စင်သွားပြီ! ရေကြည်လင်ပြီး သောက်သုံးဖို့ ဘေးကင်းပါပြီ။', en: 'Crystal clear and germ-free! Safe drinking water is ready.' }
    },
    humanity: {
      title: { my: 'ရေပုံးအနည်းငယ်သာ ကျန်တဲ့အခါ', en: 'Who Drinks First?' },
      story: { my: 'သန့်စင်ပြီးတဲ့ ရေတစ်စည်ပဲ ရှိချိန်မှာ သက်ကြီးရွယ်အို အဖွားနဲ့ ကစားပြီးပြန်လာတဲ့ သူငယ်ချင်းတွေ ရောက်လာတယ်။ ဘယ်လိုဝေမလဲ?', en: 'You purified one drum of clean water. An elderly grandmother and your soccer friends arrive thirsty. How do you share?' },
      sceneEmoji: '🚰',
      choices: [
        { id: 'a', emoji: '👵', label: { my: 'အဖွားနဲ့ ကလေးငယ်တွေကို အရင်ပေးပြီး ကျန်သူတွေ ခွဲဝေသောက်မယ်', en: 'Serve the grandmother first, then share cups fairly with everyone' }, conseq: { my: 'ကြင်နာမှုနဲ့ စည်းကမ်းရှိတဲ့ ခေါင်းဆောင်မှုပါပဲ! အားနည်းသူကို ဦးစားပေးပြီး အားလုံး ရေသန့်သောက်နိုင်ခဲ့ပါတယ်။', en: 'Thoughtful leadership! Caring for elders first and sharing cups ensures nobody goes thirsty.' }, isRecommended: true },
        { id: 'b', emoji: '🏃', label: { my: 'အမြန်ဆုံး ပြေးလာတဲ့သူကိုပဲ အရင်ပေးမယ်', en: 'Give water only to whoever pushes to the front' }, conseq: { my: 'အားနည်းတဲ့သူတွေ နောက်ကျကျန်ခဲ့နိုင်ပါတယ်။ တန်းစီပြီး မျှတစွာ ဝေပေးတာ ပိုကောင်းပါတယ်။', en: 'Elders and little kids get left behind when people rush. A fair line protects everyone.' }, isRecommended: false },
        { id: 'c', emoji: '🔒', label: { my: 'အိမ်အတွက်ပဲ သိမ်းထားမယ်', en: 'Keep the whole drum hidden for only my family' }, conseq: { my: 'ရေကြည်တစ်စက်ကို မျှဝေရင် တစ်ရွာလုံး ကျန်းမာလာမှာပါ။', en: 'Sharing clean water keeps the whole community safe from illness.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ရေသန့် ဓာတုပညာရှင်', en: 'Well Done, Clean Water Chemist!' },
      takeaway: { my: 'ရေကို စနစ်တကျ စစ်ထုတ်တတ်ခြင်းဟာ ရောဂါများစွာကနေ ရွာတစ်ရွာလုံးကို ကာကွယ်ပေးနိုင်ပါတယ်။', en: 'Exact filtration and clean drops turn muddy water into life-saving hydration.' }
    }
  }),

  // Mission 5
  defineMission({
    id: 'bridge_architect',
    pack: 'A',
    number: 5,
    engine: 'balancer',
    emoji: '🌉',
    accentColor: '#FACC15',
    title: { my: 'တံတား ဗိသုကာပညာရှင်', en: 'Bridge Architect' },
    tagline: { my: 'ချောင်းကို ဖြတ်ကူးဖို့ ခိုင်ခံ့တဲ့ တံတားဆောက်မယ်', en: 'Design a sturdy village bridge across the stream' },
    stemBadge: { id: 'span_builder', icon: '📐', my: 'တံတားဒီဇိုင်းပညာရှင်', en: 'Span Designer' },
    humanityBadge: { id: 'path_connector', icon: '🤝', my: 'လမ်းဆက်သွယ်ပေးသူ', en: 'Community Connector' },
    intro: [
      { sceneEmoji: '🌉', title: { my: 'တြိဂံပုံ ဘာလို့ခိုင်မာသလဲ?', en: 'Why Triangles Make Bridges Strong' }, text: { my: 'ဗိသုကာပညာရှင်တွေဟာ အလေးချိန်ကို မျှတစွာ ခွဲဝေဖို့ တြိဂံပုံ တံတားဘောင် (Truss) နဲ့ တိုင်တွေကို သုံးကြပါတယ်။', en: 'Architects use triangle trusses and deep pillars to spread heavy loads safely across a river.' } },
      { sceneEmoji: '⚖️', title: { my: 'အလေးချိန်နဲ့ ခံနိုင်ရည်', en: 'Balance Strength & Weight' }, text: { my: 'တံတားပျဉ်ပြား သိပ်လေးလွန်းရင် ပြိုကျနိုင်သလို တိုင်တွေနဲ့ ကြိုးတွေ ဟန်ချက်ညီမှ ဘေးကင်းပါတယ်။', en: 'A deck that is too heavy can sag; pillars, triangle trusses, and deck weight must stay in balance.' } }
    ],
    sim: {
      title: { my: 'တံတား ခံနိုင်ရည် ချိန်ညှိခန်း', en: 'Bridge Structural Balancer' },
      instruction: { my: 'တိုင်ခိုင်ခံ့မှု၊ တြိဂံဘောင် နဲ့ တံတားအလေးချိန်ကို အစိမ်းရောင်ဇုန်ထဲ ရောက်အောင် ချိန်ပါ။', en: 'Adjust Pillars, Triangle Truss, and Deck Weight into the green safe zones.' },
      guideMsg: { my: 'ဘား ၃ ခုလုံးကို အစိမ်းရောင်ဘောင်ထဲ ချိန်ပြီး စစ်ဆေးပါ။', en: 'Keep all 3 engineering bars inside their safe target ranges.' },
      controls: [
        { label: { my: 'တိုင်ခိုင်ခံ့မှု', en: 'Pillar Depth' }, targetRange: [65, 90] },
        { label: { my: 'တြိဂံဘောင်', en: 'Truss Brace' }, targetRange: [60, 88] },
        { label: { my: 'ပေါ့ပါးသော ကြမ်းခင်း', en: 'Light Deck' }, targetRange: [45, 75] }
      ],
      defaults: [40, 35, 85],
      checkBtnLabel: { my: 'တံတား ခံနိုင်ရည် စစ်မယ်', en: 'Test Bridge Load' },
      balanceHint: { my: 'တံတား နည်းနည်းယိုင်နေသေးတယ်! ဘားတစ်ခုချင်းစီရဲ့ ဘေးက ဂဏန်းအတိုင်း အစိမ်းဇုန်ထဲ ထည့်ကြည့်ပါ။', en: 'The span still flexes! Match each slider inside the green target range.' },
      successMsg: { my: 'ခိုင်ခံ့သွားပြီ! ကျောင်းသားတွေနဲ့ လူနာတင်လှည်း ဘေးကင်းစွာ ဖြတ်သန်းနိုင်ပါပြီ။', en: 'Rock solid! Students and supply carts can cross the stream safely.' }
    },
    humanity: {
      title: { my: 'ဘယ်သူတွေ သုံးနိုင်အောင် ဆောက်မလဲ?', en: 'Building for Everyone' },
      story: { my: 'တံတားပေါ်တက်ဖို့ လှေကားထစ်ပဲ လုပ်ရင် ဘီးတပ်ကုလားထိုင်သုံးသူနဲ့ သက်ကြီးရွယ်အိုတွေ တက်ရခက်ပါမယ်။ ဘယ်လိုဆောက်မလဲ?', en: 'Adding steep stairs saves wood, but elders and wheelchair users cannot cross easily. What do you build?' },
      sceneEmoji: '♿',
      choices: [
        { id: 'a', emoji: '🛤️', label: { my: 'ဘီးတပ်ကုလားထိုင်ပါ တက်နိုင်တဲ့ ညင်သာသော ဆင်ခြေလျှောလမ်း (Ramp) နဲ့ လက်ရန်း ထည့်ဆောက်မယ်', en: 'Build a gentle ramp and sturdy handrails so everyone can cross' }, conseq: { my: 'အားလုံးအတွက် ဗိသုကာပညာပါပဲ! အဖိုးအဖွားတွေ၊ ကလေးတွေနဲ့ ဘီးတပ်ကုလားထိုင်သုံးသူအားလုံး ဘေးကင်းစွာ ဖြတ်နိုင်ပါပြီ။', en: 'Inclusive engineering! Elders, carts, and wheelchair users can now cross safely together.' }, isRecommended: true },
        { id: 'b', emoji: '🪜', label: { my: 'မြန်အောင် လှေကားထစ် မတ်မတ်ပဲ လုပ်လိုက်မယ်', en: 'Use steep stairs to finish faster' }, conseq: { my: 'မြန်ပေမယ့် လမ်းလျှောက်ရခက်သူတွေအတွက် တံတားက အသုံးမဝင် ဖြစ်သွားနိုင်ပါတယ်။', en: 'It finishes quickly, yet leaves neighbors with mobility needs stranded on one side.' }, isRecommended: false },
        { id: 'c', emoji: '🚧', label: { my: 'လက်ရန်းမထည့်ဘဲ ပျဉ်တစ်ချပ်တည်း ခင်းမယ်', en: 'Skip handrails to save timber' }, conseq: { my: 'မိုးရွာရင် ချော်ကျနိုင်ပါတယ်။ လက်ရန်းဟာ အသက်ကယ်တတ်ပါတယ်။', en: 'Without handrails, wet wood becomes dangerous for children.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! တံတား ဗိသုကာပညာရှင်', en: 'Well Done, Bridge Architect!' },
      takeaway: { my: 'တံတားကောင်းတစ်စင်းဟာ မြစ်ချောင်းတွေကိုသာမက လူသားအားလုံးရဲ့ နှလုံးသားကိုပါ ဆက်သွယ်ပေးပါတယ်။', en: 'Strong triangles hold the bridge, and inclusive design welcomes every neighbor.' }
    }
  }),

  // Mission 6
  defineMission({
    id: 'wind_tech',
    pack: 'A',
    number: 6,
    engine: 'circuit',
    emoji: '🌬️',
    accentColor: '#38BDF8',
    title: { my: 'လေအားလျှပ်စစ် နည်းပညာရှင်', en: 'Wind Turbine Tech' },
    tagline: { my: 'လေတိုက်နှုန်းကနေ ရေစုပ်စက်ကို မောင်းနှင်မယ်', en: 'Turn hillside breezes into clean water pumping power' },
    stemBadge: { id: 'wind_harvester', icon: '🌀', my: 'လေစွမ်းအင်ပညာရှင်', en: 'Wind Harvester' },
    humanityBadge: { id: 'farm_helper', icon: '🌾', my: 'စိုက်ခင်းကူညီသူ', en: 'Harvest Helper' },
    intro: [
      { sceneEmoji: '🌬️', title: { my: 'လေအားမှ လျှပ်စစ်စွမ်းအင်', en: 'Spinning Wind into Power' }, text: { my: 'တောင်ကုန်းပေါ်က လေပြေလေညင်းတွေဟာ တာဘိုင်ဒလက်ကို လည်ပတ်စေပြီး မီးစက် (Generator) ကနေ လျှပ်စစ်ထုတ်ပေးပါတယ်။', en: 'Hillside wind spins turbine blades connected to a generator, producing clean electricity even on cloudy days.' } },
      { sceneEmoji: '💧', title: { my: 'လယ်ယာသုံး ရေစုပ်စက်', en: 'Powering Village Water Pumps' }, text: { my: 'လေအားလျှပ်စစ်ကို ထိန်းချုပ်စက်နဲ့ ဘက်ထရီမှတစ်ဆင့် ရေစုပ်စက်ဆီ ပို့ပေးရင် စိုက်ခင်းတွေ စိမ်းလန်းလာမှာပါ။', en: 'Routing power through a controller and battery keeps the village water pump running steadily.' } }
    ],
    sim: {
      title: { my: 'လေအား ရေစုပ်စက် ဆားကစ်', en: 'Wind Pump Circuit' },
      instruction: { my: 'တာဘိုင် -> ထိန်းချုပ်စက် -> ဘက်ထရီ -> ရေစုပ်စက် အစီအစဉ်အတိုင်း ဆက်ပေးပါ။', en: 'Connect Wind Turbine → Controller → Battery → Water Pump in safe order.' },
      nodes: [
        { id: 'turbine', icon: '🌀', label: { my: 'လေတာဘိုင်', en: 'Turbine' } },
        { id: 'ctrl', icon: '🎛️', label: { my: 'ထိန်းချုပ်စက်', en: 'Controller' } },
        { id: 'bat', icon: '🔋', label: { my: 'ဘက်ထရီ', en: 'Battery' } },
        { id: 'pump', icon: '🚰', label: { my: 'ရေစုပ်စက်', en: 'Water Pump' } }
      ],
      stepHints: [
        { my: 'အဆင့် ၁။ လေတာဘိုင်ကို စနှိပ်ပါ။', en: 'Step 1: Tap the Wind Turbine.' },
        { my: 'အဆင့် ၂။ လျှပ်စစ်အတက်အကျ ထိန်းဖို့ ထိန်းချုပ်စက်ကို ဆက်ပါ။', en: 'Step 2: Connect the Controller to smooth wind surges.' },
        { my: 'အဆင့် ၃။ စွမ်းအင်သိမ်းဖို့ ဘက်ထရီကို ဆက်ပါ။', en: 'Step 3: Connect the Battery to store energy.' },
        { my: 'အဆင့် ၄။ ရေစုပ်စက်ကို ဆက်ပြီး ရေတင်မယ်!', en: 'Step 4: Connect the Water Pump!' }
      ],
      safetyWarning: { my: 'သတိ! လေပြင်းတိုက်ချိန် ထိန်းချုပ်စက်မပါဘဲ တိုက်ရိုက်ဆက်ရင် စက်ပျက်နိုင်ပါတယ်။ အစဉ်လိုက် နှိပ်ပါ။', en: 'Careful! Wind gusts spike voltage—follow the glowing safe order through the controller.' },
      successMsg: { my: 'အောင်မြင်ပြီ! ရေစုပ်စက် လည်ပတ်ပြီး စိုက်ခင်းဆီ ရေရောက်သွားပါပြီ။', en: 'Clean breeze flowing! The water pump is irrigating the village gardens.' },
      sliderLabel: { my: 'လေတိုက်နှုန်း', en: 'Wind Speed' },
      meterIn: { my: 'လေအား', en: 'Wind' },
      meterMid: { my: 'ချိတ်ဆက်မှု', en: 'Links' },
      meterOut: { my: 'ရေထွက်နှုန်း', en: 'Pump Flow' },
      maxOutput: 60,
      outputUnit: 'L/m'
    },
    humanity: {
      title: { my: 'နွေရာသီ ရေခွဲဝေမှု', en: 'Sharing Irrigation Water' },
      story: { my: 'ရေကန်ထဲမှာ ရေအကန့်အသတ်နဲ့ပဲ ရှိချိန်မှာ ခြံစိုက်တဲ့ အိမ်နီးချင်းအသစ်က သူ့ပျိုးပင်လေးတွေ ညှိုးနေလို့ ရေတောင်းလာပါတယ်။', en: 'Water is limited during dry week. A newly arrived neighbor asks for water for their wilting seedlings.' },
      sceneEmoji: '🌱',
      choices: [
        { id: 'a', emoji: '🌿', label: { my: 'ရေသွင်းချိန် အလှည့်ကျစနစ် လုပ်ပြီး အတူမျှသုံးမယ်', en: 'Set fair watering turns so both gardens survive' }, conseq: { my: 'အပင်လေးတွေ အားလုံး ရှင်သန်လာပါပြီ! အတူစိုက်ပျိုးခြင်းက ရွာကို ပိုစည်ပင်စေပါတယ်။', en: 'Both gardens thrive! Shared watering brings fresh vegetables for everyone.' }, isRecommended: true },
        { id: 'b', emoji: '⏱️', label: { my: 'ကိုယ့်ခြံပြည့်မှ ပိုရင်ပေးမယ်', en: 'Only share leftovers next week' }, conseq: { my: 'နောက်တစ်ပတ်ဆို ပျိုးပင်လေးတွေ ခြောက်သွေ့သွားနိုင်ပါတယ်။', en: 'Young seedlings cannot wait a whole week without moisture.' }, isRecommended: false },
        { id: 'c', emoji: '🚫', label: { my: 'ရေမလောက်လို့ ငြင်းလိုက်မယ်', en: 'Refuse to share any water' }, conseq: { my: 'မျှဝေမှုမရှိရင် ရပ်ရွာစည်းလုံးမှု အားနည်းသွားတတ်ပါတယ်။', en: 'Cooperation turns scarce resources into shared abundance.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! လေအားလျှပ်စစ် နည်းပညာရှင်', en: 'Well Done, Wind Turbine Tech!' },
      takeaway: { my: 'လေစွမ်းအင်နဲ့ နေစွမ်းအင် ပေါင်းစပ်နိုင်ရင် တစ်နှစ်ပတ်လုံး စွမ်းအင်မပြတ် ဖန်တီးနိုင်ပါတယ်။', en: 'Wind energy pairs with solar power to keep village water flowing day and night.' }
    }
  }),

  // Mission 7
  defineMission({
    id: 'soil_scientist',
    pack: 'A',
    number: 7,
    engine: 'lab',
    emoji: '🌱',
    accentColor: '#34D399',
    title: { my: 'မြေဆီလွှာ သိပ္ပံပညာရှင်', en: 'Soil Scientist' },
    tagline: { my: 'မြေဩဇာကောင်းတဲ့ မြေဆီလွှာ ဖန်တီးမယ်', en: 'Restore tired soil with compost and moisture' },
    stemBadge: { id: 'soil_doctor', icon: '🪱', my: 'မြေဆီပြုပြင်သူ', en: 'Soil Restorer' },
    humanityBadge: { id: 'harvest_giver', icon: '🥗', my: 'အာဟာရ မျှဝေသူ', en: 'Harvest Sharer' },
    intro: [
      { sceneEmoji: '🪱', title: { my: 'သက်ရှိမြေဆီလွှာ', en: 'Living Soil' }, text: { my: 'ကောင်းမွန်တဲ့ မြေဆီလွှာထဲမှာ အာဟာရ၊ ရေဓာတ်နဲ့ သစ်ရွက်ဆွေး မြေဆွေးတွေ မျှတစွာ ပါဝင်နေပါတယ်။', en: 'Healthy soil is alive with nutrients, composted leaves, and balanced moisture for roots to breathe.' } },
      { sceneEmoji: '🌿', title: { my: 'သဘာဝ မြေဆွေး', en: 'Natural Compost Power' }, text: { my: 'မီးဖိုချောင်က သစ်သီးအခွံနဲ့ သစ်ရွက်ခြောက်တွေကို မြေဆွေးလုပ်ပြီး ရေမှန်မှန်လောင်းရင် အပင်တွေ သန်စွမ်းလာပါတယ်။', en: 'Turning fruit scraps and dry leaves into compost feeds soil naturally without harsh chemicals.' } }
    ],
    sim: {
      title: { my: 'မြေဆီလွှာ ပြုပြင်ရေး စမ်းသပ်ခန်း', en: 'Soil Fertility Lab' },
      instruction: { my: 'မြေသား ၂ ပုံး + သဘာဝမြေဆွေး ၂ ဇွန်း + ရေ ၁ ခွက် ဖြစ်အောင် ရောစပ်ပါ။', en: 'Blend 2 scoops Topsoil + 2 scoops Compost + 1 cup Water.' },
      recipeGuide: { my: 'အချိုး — မြေသား ၂ + မြေဆွေး ၂ + ရေ ၁', en: 'Formula: 2 Topsoil + 2 Compost + 1 Water' },
      items: [
        { icon: '🟫', label: { my: 'မြေသား', en: 'Topsoil' }, step: 1, target: 2, unit: { my: 'ပုံး', en: 'pt' } },
        { icon: '🍂', label: { my: 'မြေဆွေး', en: 'Compost' }, step: 1, target: 2, unit: { my: 'ဇွန်း', en: 'scp' } },
        { icon: '💧', label: { my: 'ရေ', en: 'Water' }, step: 1, target: 1, unit: { my: 'ခွက်', en: 'cup' } }
      ],
      testBtnLabel: { my: 'မြေဆီစစ်ဆေးမယ်', en: 'Check Soil Health' },
      overWarning: { my: 'ရေ သို့မဟုတ် မြေဆွေး များသွားလို့ အမြစ်ပုပ်နိုင်ပါတယ်။ ပြန်စကြည့်ပါ။', en: 'Too soggy or rich! Extra water can drown roots. Reset and try again.' },
      underWarning: { my: 'အာဟာရ မပြည့်သေးပါဘူး။ ၂ - ၂ - ၁ အချိုး ဖြစ်အောင် ထည့်ပါ။', en: 'Needs more nutrients! Aim for 2 Topsoil, 2 Compost, 1 Water.' },
      successMsg: { my: 'အောင်မြင်ပြီ! မြေဆီလွှာ ပွယောင်းပြီး အညွန့်လေးတွေ ထွက်လာပါပြီ။', en: 'Rich, breathable soil! Green sprouts are popping up happily.' }
    },
    humanity: {
      title: { my: 'ပထမဆုံး ရိတ်သိမ်းချိန်', en: 'The First Harvest' },
      story: { my: 'ကိုယ်တိုင်စိုက်ထားတဲ့ ဟင်းသီးဟင်းရွက်တွေ အောင်မြင်လာပါပြီ။ ရွာထဲက မိသားစုတချို့မှာ အစားအစာ လိုအပ်နေပါတယ်။', en: 'Your school garden grew baskets of fresh greens! Several camp families are short on fresh food today.' },
      sceneEmoji: '🥬',
      choices: [
        { id: 'a', emoji: '🧺', label: { my: 'လိုအပ်တဲ့ မိသားစုတွေကို ခွဲဝေပေးပြီး စိုက်ပျိုးနည်းပါ မျှဝေမယ်', en: 'Share baskets with families and teach them how to make compost too' }, conseq: { my: 'အစားအစာသာမက ပညာပါ မျှဝေနိုင်လို့ တစ်ရွာလုံး ကိုယ်ပိုင်စိုက်ခင်းတွေ ဖြစ်ထွန်းလာပါပြီ!', en: 'Sharing both food and compost skills helps every family grow their own harvests!' }, isRecommended: true },
        { id: 'b', emoji: '💰', label: { my: 'အကုန်လုံး ဈေးထဲသွားရောင်းမယ်', en: 'Sell every vegetable without sharing' }, conseq: { my: 'ဝင်ငွေရပေမယ့် အိမ်နီးချင်းတွေ ဟင်းသီးဟင်းရွက် မစားရဘဲ ကျန်နေခဲ့ပါတယ်။', en: 'Saving a portion for neighbors in need builds a stronger community.' }, isRecommended: false },
        { id: 'c', emoji: '📦', label: { my: 'ပုပ်သွားတဲ့အထိ သိမ်းထားမယ်', en: 'Lock them away until they spoil' }, conseq: { my: 'လတ်ဆတ်တဲ့ အသီးအရွက်တွေဟာ မျှဝေစားသုံးမှ တန်ဖိုးရှိတာပါ။', en: 'Fresh food is meant to nourish people, never go to waste.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! မြေဆီလွှာ သိပ္ပံပညာရှင်', en: 'Well Done, Soil Scientist!' },
      takeaway: { my: 'မြေဆီလွှာကို ဂရုစိုက်ရင် မြေကြီးကလည်း ကျွန်တော်တို့ကို အာဟာရပြန်ကျွေးပါတယ်။', en: 'When we care for the soil with compost and balance, it feeds everyone.' }
    }
  }),

  // Mission 8
  defineMission({
    id: 'flood_engineer',
    pack: 'A',
    number: 8,
    engine: 'circuit',
    emoji: '🌊',
    accentColor: '#38BDF8',
    title: { my: 'ရေကြီးမှု ကြိုတင်သတိပေး အင်ဂျင်နီယာ', en: 'Flood Warning Engineer' },
    tagline: { my: 'မြစ်ရေတက်လာရင် ရွာကို အချိန်မီ သတိပေးမယ်', en: 'Build an early-warning river sensor to protect homes' },
    stemBadge: { id: 'alert_builder', icon: '🚨', my: 'သတိပေးစနစ် တည်ဆောက်သူ', en: 'Alert Builder' },
    humanityBadge: { id: 'safety_guardian', icon: '🛟', my: 'ဘေးကင်းရေး စောင့်ရှောက်သူ', en: 'Safety Guardian' },
    intro: [
      { sceneEmoji: '🌊', title: { my: 'မိနစ်ပိုင်းက အသက်ကယ်နိုင်တယ်', en: 'Minutes Save Lives' }, text: { my: 'တောင်ကျရေ မြင့်တက်လာတဲ့အခါ ကြိုတင်သတိပေးစနစ်က ရွာသားတွေကို ကုန်းမြင့်ဆီ အချိန်မီ ရွှေ့ပြောင်းနိုင်စေပါတယ်။', en: 'A river-level sensor warns villagers minutes before rising floodwaters arrive so families move to high ground.' } },
      { sceneEmoji: '🔔', title: { my: 'အာရုံခံကိရိယာမှ ဥဩသံဆီသို့', en: 'From Sensor to Siren' }, text: { my: 'ရေအမှတ် အာရုံခံကိရိယာ -> ဆိုလာရီလေး -> ဘက်ထရီ -> သတိပေးဥဩ စနစ်တကျ ချိတ်ဆက်ထားရပါမယ်။', en: 'River Sensor → Solar Relay → Battery → Warning Siren must work reliably even when power grids fail.' } }
    ],
    sim: {
      title: { my: 'ရေဘေး ကြိုတင်သတိပေး ဆားကစ်', en: 'Early-Warning Circuit' },
      instruction: { my: 'မြစ်ရေအာရုံခံ -> ဆိုလာရီလေး -> ဘက်ထရီ -> သတိပေးဥဩ အစီအစဉ်အတိုင်း ဆက်ပါ။', en: 'Wire Sensor → Solar Relay → Battery → Village Siren in order.' },
      nodes: [
        { id: 'sensor', icon: '📏', label: { my: 'ရေအာရုံခံ', en: 'Water Sensor' } },
        { id: 'relay', icon: '📡', label: { my: 'ဆိုလာရီလေး', en: 'Solar Relay' } },
        { id: 'bat', icon: '🔋', label: { my: 'ဘက်ထရီ', en: 'Battery' } },
        { id: 'siren', icon: '🚨', label: { my: 'သတိပေးဥဩ', en: 'Alert Siren' } }
      ],
      stepHints: [
        { my: 'အဆင့် ၁။ ရေအာရုံခံကိရိယာကို စနှိပ်ပါ။', en: 'Step 1: Tap the Water Sensor.' },
        { my: 'အဆင့် ၂။ အချက်ပြပို့ဖို့ ဆိုလာရီလေးကို ဆက်ပါ။', en: 'Step 2: Connect the Solar Relay.' },
        { my: 'အဆင့် ၃။ မီးပျက်ချိန်သုံးဖို့ ဘက်ထရီကို ဆက်ပါ။', en: 'Step 3: Connect the backup Battery.' },
        { my: 'အဆင့် ၄။ သတိပေးဥဩကို ဆက်ပြီး စမ်းသပ်မယ်!', en: 'Step 4: Connect the Alert Siren!' }
      ],
      safetyWarning: { my: 'ဥဩသံမမြည်ခင် ရီလေးနဲ့ ဘက်ထရီကနေ အဆင့်ဆင့် ချိတ်ဆက်ရပါမယ်။', en: 'Connect through the Relay and Battery first so the siren triggers reliably.' },
      successMsg: { my: 'သတိပေးစနစ် အသင့်ဖြစ်ပြီ! ရေတက်လာတာနဲ့ ဥဩသံ ချက်ချင်းမြည်ပါမယ်။', en: 'Early-warning network armed! The village gets immediate alerts.' },
      sliderLabel: { my: 'မြစ်ရေအမြင့် စမ်းသပ်မှု', en: 'River Level Test' },
      meterIn: { my: 'ရေအမှတ်', en: 'Water Level' },
      meterMid: { my: 'ချိတ်ဆက်မှု', en: 'Links' },
      meterOut: { my: 'အချက်ပြအား', en: 'Signal' },
      maxOutput: 100,
      outputUnit: '%'
    },
    humanity: {
      title: { my: 'ဥဩသံ မြည်လာတဲ့အခါ', en: 'Helping Neighbors Evacuate' },
      story: { my: 'ဥဩသံ မြည်လာလို့ လူတိုင်း ကုန်းမြင့်ပေါ် တက်နေကြတယ်။ အိမ်နီးချင်း အဖိုးတစ်ယောက် အထုပ်တွေနဲ့ နှေးနေတာ တွေ့လိုက်ရင် ဘာလုပ်မလဲ?', en: 'The siren sounds! Everyone heads uphill, and you notice an elderly neighbor struggling slowly with his bag.' },
      sceneEmoji: '🛟',
      choices: [
        { id: 'a', emoji: '🤝', label: { my: 'အဖိုးလက်ကို တွဲကူပြီး ကုန်းမြင့်ပေါ် အတူတက်မယ်', en: 'Help carry his bag and walk together safely uphill' }, conseq: { my: 'မိသားစုတွေ အားလုံး ဘေးကင်းရာ ရောက်သွားပါပြီ! အခက်အခဲကြုံချိန်မှာ ဘယ်သူ့ကိုမှ နောက်မှာမထားခဲ့တာ သူရဲကောင်းစိတ်ဓာတ်ပါပဲ။', en: 'Everyone reaches high ground safely! Leaving nobody behind is true courage.' }, isRecommended: true },
        { id: 'b', emoji: '🏃', label: { my: 'ကိုယ်တစ်ယောက်တည်း အမြန်ပြေးတက်မယ်', en: 'Run uphill alone without looking back' }, conseq: { my: 'ကိုယ်တိုင်လုံခြုံပေမယ့် တစ်ယောက်တည်း ကျန်ခဲ့သူအတွက် စိုးရိမ်စရာ ဖြစ်သွားပါတယ်။', en: 'Helping vulnerable neighbors makes the whole community resilient.' }, isRecommended: false },
        { id: 'c', emoji: '🎒', label: { my: 'အရုပ်တွေ ပြန်ယူဖို့ အိမ်ထဲပြန်ဝင်မယ်', en: 'Go back inside for toys first' }, conseq: { my: 'ရေဘေးချိန်မှာ အသက်အန္တရာယ်ကင်းဖို့က အရေးအကြီးဆုံးပါ။', en: 'People are always more precious than belongings.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ရေကြီးမှု သတိပေး အင်ဂျင်နီယာ', en: 'Well Done, Flood Warning Engineer!' },
      takeaway: { my: 'ကြိုတင်သတိပေးစနစ်နဲ့ အချင်းချင်း ကူညီမှုဟာ သဘာဝဘေးအန္တရာယ်တွေကို ကျော်လွှားနိုင်စေပါတယ်။', en: 'Sensors give us time, and teamwork turns that time into safety.' }
    }
  }),

  // Mission 9
  defineMission({
    id: 'wildlife_ranger',
    pack: 'A',
    number: 9,
    engine: 'balancer',
    emoji: '🐘',
    accentColor: '#34D399',
    title: { my: 'တောရိုင်းတိရစ္ဆာန် စောင့်ရှောက်သူ', en: 'Wildlife Ranger' },
    tagline: { my: 'ဆင်များနှင့် သစ်တောများကို ဘေးကင်းအောင် ထိန်းသိမ်းမယ်', en: 'Balance forest corridors, waterholes, and village safety' },
    stemBadge: { id: 'habitat_keeper', icon: '🌿', my: 'သဘာဝပတ်ဝန်းကျင် ထိန်းသိမ်းသူ', en: 'Habitat Keeper' },
    humanityBadge: { id: 'coexistence_ally', icon: '🐘', my: 'သဟဇာတ မိတ်ဆွေ', en: 'Coexistence Ally' },
    intro: [
      { sceneEmoji: '🐘', title: { my: 'တောဆင်များရဲ့ သွားလာရာလမ်း', en: 'Elephant Forest Corridors' }, text: { my: 'ဆင်တွေဟာ အစာနဲ့ ရေရှာဖို့ ရှည်လျားတဲ့ သစ်တောလမ်းကြောင်းတွေကို ဖြတ်သန်းကြရပါတယ်။', en: 'Wild elephants travel long forest corridors to reach waterholes and fresh bamboo.' } },
      { sceneEmoji: '🌳', title: { my: 'လူနဲ့ တိရစ္ဆာန် အတူယှဉ်တွဲနေထိုင်ခြင်း', en: 'Peaceful Coexistence' }, text: { my: 'တောတွင်းရေကန်နဲ့ ဘေးကင်းလမ်းကြောင်းတွေ ထားပေးရင် ဆင်တွေ ရွာထဲဝင်စရာမလိုဘဲ အေးချမ်းစွာ နေနိုင်ပါတယ်။', en: 'When forest waterholes and corridors stay healthy, wildlife and villages live peacefully side by side.' } }
    ],
    sim: {
      title: { my: 'သစ်တောဂေဟစနစ် ချိန်ညှိခန်း', en: 'Forest Habitat Balancer' },
      instruction: { my: 'သစ်တောလမ်းကြောင်း၊ ရေတွင်းရေကန် နဲ့ စိုက်ခင်းကာကွယ်ရေးကို အစိမ်းဇုန်ထဲ ချိန်ပါ။', en: 'Balance Forest Corridor, Waterholes, and Beehive Fence buffer.' },
      guideMsg: { my: 'ဘား ၃ ခုလုံးကို အစိမ်းရောင်ဇုန်ထဲ ချိန်ညှိပါ။', en: 'Tune all 3 conservation dials into the safe green zone.' },
      controls: [
        { label: { my: 'သစ်တောလမ်း', en: 'Tree Corridor' }, targetRange: [65, 90] },
        { label: { my: 'တောတွင်းရေကန်', en: 'Waterholes' }, targetRange: [55, 85] },
        { label: { my: 'ပျားအုံခြံစည်းရိုး', en: 'Bee Fence' }, targetRange: [50, 80] }
      ],
      defaults: [35, 30, 25],
      checkBtnLabel: { my: 'ဂေဟစနစ် စစ်ဆေးမယ်', en: 'Check Habitat Balance' },
      balanceHint: { my: 'တောဆင်တွေ အစာရေစာ လိုနေသေးတယ်! ဘားတန်းတွေကို အစိမ်းဇုန်ထဲ ရွှေ့ပါ။', en: 'Wildlife still needs safer passage! Adjust sliders into target ranges.' },
      successMsg: { my: 'အံ့ဩစရာပဲ! ဆင်အုပ်စု တောလမ်းကြောင်းအတိုင်း ဘေးကင်းစွာ ဖြတ်သန်းသွားပါပြီ။', en: 'Harmony achieved! Elephants walk the green corridor safely.' }
    },
    humanity: {
      title: { my: 'ဆင်လေး စိုက်ခင်းနား ရောက်လာတဲ့အခါ', en: 'Gentle Protection' },
      story: { my: 'ဆင်ပေါက်လေးတစ်ကောင် လမ်းပျောက်ပြီး ရွာစိုက်ခင်းနား ရောက်နေတယ်။ ဘယ်လိုလမ်းပြမလဲ?', en: 'A young elephant wandered near the edge of the village crops. How should the community respond?' },
      sceneEmoji: '🐝',
      choices: [
        { id: 'a', emoji: '🔦', label: { my: 'အန္တရာယ်မပေးဘဲ ပျားအုံခြံစည်းရိုးနဲ့ မီးအလင်းပြပြီး တောထဲ ညင်သာစွာ ပြန်လမ်းပြမယ်', en: 'Use calm lights and bee-hive buffers to guide it back to the forest safely' }, conseq: { my: 'အနာတရမရှိဘဲ ဆင်လေး သူ့မိခင်ဆီ ပြန်ရောက်သွားပါပြီ! သဘာဝတရားကို လေးစားခြင်းဟာ ကျွန်တော်တို့ကိုပါ ကာကွယ်ပေးပါတယ်။', en: 'Uninjured and calm, the young elephant rejoins its herd safely!' }, isRecommended: true },
        { id: 'b', emoji: '💥', label: { my: 'ဗြောက်အိုးတွေဖောက်ပြီး အော်ဟစ်ခြောက်လှန့်မယ်', en: 'Throw loud firecrackers to scare it' }, conseq: { my: 'တိရစ္ဆာန်လေး ထိတ်လန့်ပြီး ပိုအန္တရာယ်များသွားနိုင်ပါတယ်။', en: 'Panicked animals can get hurt or run unpredictably.' }, isRecommended: false },
        { id: 'c', emoji: '🪵', label: { my: 'သစ်တောလမ်းကို အကုန်ခုတ်ရှင်းပစ်မယ်', en: 'Cut down all trees near the path' }, conseq: { my: 'သစ်ပင်မရှိတော့ရင် ရာသီဥတုပူပြင်းပြီး ရေခန်းသွားတတ်ပါတယ်။', en: 'Clearing trees destroys shade, water retention, and homes for birds and wildlife.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! တောရိုင်းတိရစ္ဆာန် စောင့်ရှောက်သူ', en: 'Well Done, Wildlife Ranger!' },
      takeaway: { my: 'တိရစ္ဆာန်လေးတွေရဲ့ နေအိမ်ကို ကာကွယ်ခြင်းဟာ ကျွန်တော်တို့ရဲ့ သစ်တောနဲ့ ရေအရင်းအမြစ်ကိုပါ ကာကွယ်ရာရောက်ပါတယ်။', en: 'Protecting wildlife corridors protects clean rivers and forests for everyone.' }
    }
  }),

  // Mission 10
  defineMission({
    id: 'acoustic_medic',
    pack: 'A',
    number: 10,
    engine: 'lab',
    emoji: '🎧',
    accentColor: '#FB7185',
    title: { my: 'အသံလှိုင်း ဆေးပညာရှင်', en: 'Acoustic Medic' },
    tagline: { my: 'နှလုံးခုန်သံနဲ့ အသက်ရှူသံကို နားကြပ်နဲ့ စစ်ဆေးမယ်', en: 'Tune acoustic filters to listen clearly to heart and lung sounds' },
    stemBadge: { id: 'sound_healer', icon: '🎵', my: 'အသံလှိုင်း ပညာရှင်', en: 'Acoustic Specialist' },
    humanityBadge: { id: 'calm_listener', icon: '👂', my: 'ဂရုတစိုက် နားထောင်သူ', en: 'Caring Listener' },
    intro: [
      { sceneEmoji: '🩺', title: { my: 'နှလုံးခုန်သံက ပြောတဲ့စကား', en: 'Listening to the Heartbeat' }, text: { my: 'ဆရာဝန်တွေဟာ နားကြပ်ကနေ အသံလှိုင်းတုန်ခါမှုကို နားထောင်ပြီး အဆုတ်နဲ့ နှလုံး ကျန်းမာရေးကို စစ်ဆေးကြပါတယ်။', en: 'Medics listen to acoustic sound waves through stethoscopes to hear whether breathing is clear.' } },
      { sceneEmoji: '🎧', title: { my: 'ဆူညံသံကို စစ်ထုတ်ခြင်း', en: 'Filtering Background Noise' }, text: { my: 'လေတိုက်သံနဲ့ ဆူညံသံတွေကြားထဲမှာ ကြိမ်နှုန်းကို မှန်ကန်စွာ ချိန်ညှိနိုင်မှ နှလုံးခုန်သံကို ကြည်လင်စွာ ကြားရမှာပါ။', en: 'Filtering out wind noise lets medics hear soft lung and heart frequencies accurately.' } }
    ],
    sim: {
      title: { my: 'အသံလှိုင်း နားကြပ် စမ်းသပ်ခန်း', en: 'Acoustic Filter Lab' },
      instruction: { my: 'ဆူညံသံစစ် ၂ ဆင့် + နှလုံးကြိမ်နှုန်း ၁ ခု + အသံချဲ့ ၂ ဆင့် ချိန်ညှိပါ။', en: 'Set 2 Noise Filter + 1 Heart Band + 2 Clarity Boost.' },
      recipeGuide: { my: 'အချိုး — ဆူညံသံစစ် ၂ + နှလုံးလှိုင်း ၁ + အသံချဲ့ ၂', en: 'Target: 2 Noise Filter + 1 Heart Band + 2 Boost' },
      items: [
        { icon: '🔇', label: { my: 'ဆူညံသံစစ်', en: 'Filter' }, step: 1, target: 2, unit: { my: 'ဆင့်', en: 'lvl' } },
        { icon: '💓', label: { my: 'နှလုံးလှိုင်း', en: 'Heart' }, step: 1, target: 1, unit: { my: 'Band', en: 'bd' } },
        { icon: '🔊', label: { my: 'အသံချဲ့', en: 'Boost' }, step: 1, target: 2, unit: { my: 'ဆင့်', en: 'lvl' } }
      ],
      testBtnLabel: { my: 'အသံလှိုင်း နားထောင်မယ်', en: 'Analyze Heartbeat' },
      overWarning: { my: 'အသံချဲ့ သိပ်များသွားလို့ နားအူနိုင်ပါတယ်။ ပြန်ညှိကြည့်ပါ။', en: 'Too loud! Distortion hides the heartbeat. Reset and tune gently.' },
      underWarning: { my: 'အသံတိုးနေသေးတယ်။ ၂ - ၁ - ၂ ဖြစ်အောင် ချိန်ပါ။', en: 'Signal is faint. Tune to 2 Filter, 1 Heart Band, 2 Boost.' },
      successMsg: { my: 'ကြည်လင်ပြတ်သားပြီ! နှလုံးခုန်သံ ပုံမှန်ကောင်းမွန်နေတာ ကြားရပါပြီ။', en: 'Crystal clear lub-dub! Heart and lungs sound steady and healthy.' }
    },
    humanity: {
      title: { my: 'ကြောက်နေတဲ့ ကလေးလေးကို ဘယ်လိုစစ်မလဲ?', en: 'Calming a Scared Patient' },
      story: { my: 'ကလေးငယ်လေးတစ်ဦးဟာ ဆေးခန်းပစ္စည်းတွေကို ကြောက်လို့ ငိုနေပါတယ်။ စစ်ဆေးဖို့ ဘယ်လိုချဉ်းကပ်မလဲ?', en: 'A young child is scared of medical tools and starts crying. How do you begin the checkup?' },
      sceneEmoji: '🧸',
      choices: [
        { id: 'a', emoji: '😊', label: { my: 'ပြုံးပြပြီး နားကြပ်နဲ့ သူ့ကိုယ်တိုင် အရင်နားထောင်ကြည့်ခိုင်းမယ်', en: 'Smile warmly and let them listen to their own heartbeat first' }, conseq: { my: 'ကလေးလေး အံ့ဩပြီး ပြုံးရယ်လာပါပြီ! ကြင်နာမှုနဲ့ စိတ်ရှည်မှုဟာ အကောင်းဆုံး ဆေးတစ်ခွက်ပါပဲ။', en: 'Fear turns into curiosity and a big smile! Gentle patience heals anxiety.' }, isRecommended: true },
        { id: 'b', emoji: '⚡', label: { my: 'မြန်မြန်ပြီးအောင် အတင်းချုပ်ပြီး စစ်မယ်', en: 'Hold them still and rush through' }, conseq: { my: 'ငိုနေရင် နှလုံးခုန်သံကို ရှင်းရှင်းလင်းလင်း နားထောင်ရခက်ပါတယ်။', en: 'Crying makes heart sounds noisy, and rushing creates fear of doctors.' }, isRecommended: false },
        { id: 'c', emoji: '⏭️', label: { my: 'တိတ်သွားမှ ပြန်လာခိုင်းမယ်', en: 'Tell them to leave until they stop crying' }, conseq: { my: 'ကြင်နာစွာ နှစ်သိမ့်ပေးမှသာ လူနာတွေ ယုံကြည်စိတ်ချနိုင်မှာပါ။', en: 'A kind word takes ten seconds and builds lifelong trust.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! အသံလှိုင်း ဆေးပညာရှင်', en: 'Well Done, Acoustic Medic!' },
      takeaway: { my: 'နားကြပ်နဲ့ နှလုံးသံကို နားထောင်တတ်သလို၊ ဂရုတစိုက် နားထောင်ပေးခြင်းက လူတွေကို စိတ်ချမ်းသာစေပါတယ်။', en: 'Good medics listen carefully with both instruments and empathy.' }
    }
  }),

  // ===================== PACK B (Missions 11–20) =====================
  defineMission({
    id: 'robotics_helper',
    pack: 'B',
    number: 11,
    engine: 'circuit',
    emoji: '🤖',
    accentColor: '#38BDF8',
    title: { my: 'စက်ရုပ်အကူ နည်းပညာရှင်', en: 'Robotics Helper' },
    tagline: { my: 'ကယ်ဆယ်ရေး စက်ရုပ်လက်တံ တည်ဆောက်မယ်', en: 'Wire a gentle rescue robot arm to clear fallen rubble' },
    stemBadge: { id: 'bot_builder', icon: '🤖', my: 'စက်ရုပ်တည်ဆောက်သူ', en: 'Bot Builder' },
    humanityBadge: { id: 'gentle_helper', icon: '🤲', my: 'ကူညီဖေးမသူ', en: 'Rescue Ally' },
    intro: [
      { sceneEmoji: '🤖', title: { my: 'စက်ရုပ်တွေ ဘယ်လိုအလုပ်လုပ်သလဲ?', en: 'How Helper Robots Work' }, text: { my: 'စက်ရုပ်တစ်ရုပ်မှာ ဘက်ထရီ၊ အာရုံခံကိရိယာ (Sensor)၊ ဦးနှောက် (Microchip) နဲ့ လှုပ်ရှားမော်တာတို့ ပေါင်းစပ်ထားပါတယ်။', en: 'Robots combine a battery, sensors, a tiny computer brain, and motors to perform tasks too heavy for hands.' } },
      { sceneEmoji: '🦾', title: { my: 'ဘေးကင်းသော ကယ်ဆယ်ရေး', en: 'Safe Rescue Lifting' }, text: { my: 'အာရုံခံကိရိယာက အတားအဆီးကို ကြည့်ပေးပြီး ဦးနှောက်ချစ်ပ်က လက်တံကို ညင်သာစွာ မတင်ဖို့ ညွှန်ကြားပါတယ်။', en: 'Sensors detect obstacles so the microchip moves the rescue arm gently and safely.' } }
    ],
    sim: {
      title: { my: 'ကယ်ဆယ်ရေး စက်ရုပ် ဆားကစ်', en: 'Rescue Robot Wiring' },
      instruction: { my: 'ဘက်ထရီ -> အာရုံခံ -> စက်ရုပ်ဦးနှောက် -> ကယ်ဆယ်ရေးလက်တံ အစဉ်အတိုင်း ဆက်ပါ။', en: 'Connect Battery → Sensor → Micro-Brain → Rescue Arm in safe order.' },
      nodes: [
        { id: 'bat', icon: '🔋', label: { my: 'ဘက်ထရီ', en: 'Battery' } },
        { id: 'eye', icon: '👁️', label: { my: 'အာရုံခံ', en: 'Sensor' } },
        { id: 'cpu', icon: '🧠', label: { my: 'ဦးနှောက်ချစ်ပ်', en: 'Micro-Brain' } },
        { id: 'arm', icon: '🦾', label: { my: 'စက်ရုပ်လက်', en: 'Rescue Arm' } }
      ],
      stepHints: [
        { my: 'အဆင့် ၁။ ဘက်ထရီကို စနှိပ်ပါ။', en: 'Step 1: Power on the Battery.' },
        { my: 'အဆင့် ၂။ ပတ်ဝန်းကျင်ကြည့်ဖို့ အာရုံခံကို ဆက်ပါ။', en: 'Step 2: Connect the Sensor.' },
        { my: 'အဆင့် ၃။ တွက်ချက်ဖို့ ဦးနှောက်ချစ်ပ်ကို ဆက်ပါ။', en: 'Step 3: Connect the Micro-Brain.' },
        { my: 'အဆင့် ၄။ စက်ရုပ်လက်တံကို ဆက်ပြီး မတင်မယ်!', en: 'Step 4: Connect the Rescue Arm!' }
      ],
      safetyWarning: { my: 'အာရုံခံနဲ့ ဦးနှောက်ချစ်ပ်ကို အရင်မဆက်ရင် စက်ရုပ်လက်က မမြင်ဘဲ လှုပ်ရှားမိပါမယ်။', en: 'Connect the Sensor and Micro-Brain before the Arm so it moves safely.' },
      successMsg: { my: 'စက်ရုပ် အသင့်ဖြစ်ပြီ! လမ်းပေါ်က သစ်ကိုင်းကြီးကို ဘေးကင်းစွာ ဖယ်ရှားနိုင်ပါပြီ။', en: 'Robot online! It lifts fallen branches smoothly out of the road.' },
      sliderLabel: { my: 'လက်တံအား ချိန်ညှိမှု', en: 'Arm Grip Force' },
      meterIn: { my: 'ပါဝါ', en: 'Power' },
      meterMid: { my: 'ချိတ်ဆက်မှု', en: 'Links' },
      meterOut: { my: 'မတင်နိုင်အား', en: 'Lift Load' },
      maxOutput: 80,
      outputUnit: 'kg'
    },
    humanity: {
      title: { my: 'နည်းပညာကို ဘယ်နေရာမှာ သုံးမလဲ?', en: 'Tools Serve People' },
      story: { my: 'စက်ရုပ်လက်တံနဲ့ ကျောင်းလမ်းပေါ်က သစ်ကိုင်းဖယ်ပြီးတဲ့အခါ သူငယ်ချင်းတချို့က ကစားစရာပဲ လုပ်ချင်ကြတယ်။ ဘယ်လိုတိုင်ပင်မလဲ?', en: 'After clearing the school path, friends ask what the robot should do next.' },
      sceneEmoji: '🤝',
      choices: [
        { id: 'a', emoji: '🏫', label: { my: 'သက်ကြီးရွယ်အိုတွေရဲ့ အိမ်ခြံဝင်း သန့်ရှင်းဖို့ ကူညီပြီးမှ အတူကစားမယ်', en: 'Help elders move heavy firewood safely first, then play together' }, conseq: { my: 'နည်းပညာဟာ လူသားတွေကို ကူညီဖို့ ဖန်တီးထားတာပါ။ အားလုံး ပျော်ရွှင်သွားကြပါပြီ!', en: 'Technology shines brightest when it lightens heavy burdens for neighbors.' }, isRecommended: true },
        { id: 'b', emoji: '🎮', label: { my: 'ကိုယ်တစ်ယောက်တည်း ကစားဖို့ပဲ ယူထားမယ်', en: 'Keep it only as a private toy' }, conseq: { my: 'ကစားရတာ ပျော်ပေမယ့် လူတိုင်းကို ကူညီနိုင်တဲ့ အခွင့်အရေး လွတ်သွားနိုင်ပါတယ်။', en: 'Sharing helpful tools multiplies their benefit.' }, isRecommended: false },
        { id: 'c', emoji: '🤐', label: { my: 'တခြားသူတွေ မကိုင်ရအောင် ဝှက်ထားမယ်', en: 'Hide how it works so nobody else learns' }, conseq: { my: 'အသိပညာကို မျှဝေရင် အနာဂတ် အင်ဂျင်နီယာတွေ ပိုများလာမှာပါ။', en: 'Teaching friends how robots work grows more young builders.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! စက်ရုပ်အကူ နည်းပညာရှင်', en: 'Well Done, Robotics Helper!' },
      takeaway: { my: 'အာရုံခံကိရိယာနဲ့ ဦးနှောက်ချစ်ပ် ပေါင်းစပ်တဲ့အခါ စက်ရုပ်တွေဟာ လူသားတွေရဲ့ အကောင်းဆုံး မိတ်ဆွေဖြစ်လာပါတယ်။', en: 'Sensors + logic let robots do heavy, dangerous tasks while keeping people safe.' }
    }
  }),

  // Mission 12
  defineMission({
    id: 'marine_biologist',
    pack: 'B',
    number: 12,
    engine: 'lab',
    emoji: '🐠',
    accentColor: '#38BDF8',
    title: { my: 'ပင်လယ်ဇီဝဗေဒပညာရှင်', en: 'Marine Biologist' },
    tagline: { my: 'သန္တာကျောက်တန်းနဲ့ ငါးလေးတွေကို ကာကွယ်မယ်', en: 'Balance ocean temperature, salt, and oxygen for coral reefs' },
    stemBadge: { id: 'reef_scientist', icon: '🪸', my: 'သန္တာကျောက်တန်း ပညာရှင်', en: 'Reef Scientist' },
    humanityBadge: { id: 'ocean_friend', icon: '🐟', my: 'ပင်လယ်မိတ်ဆွေ', en: 'Ocean Friend' },
    intro: [
      { sceneEmoji: '🪸', title: { my: 'ပင်လယ်အောက်က မြို့တော်', en: 'Underwater Reef Cities' }, text: { my: 'သန္တာကျောက်တန်းတွေဟာ ငါးလေးတွေ ထောင်ပေါင်းများစွာအတွက် အိမ်ဖြစ်ပြီး ကမ်းရိုးတန်းကို လှိုင်းဒဏ်က ကာကွယ်ပေးပါတယ်။', en: 'Coral reefs shelter thousands of fish species and protect coastal villages from big waves.' } },
      { sceneEmoji: '🫧', title: { my: 'အောက်ဆီဂျင်နှင့် ရေအရည်အသွေး', en: 'Oxygen & Clean Seawater' }, text: { my: 'ရေထဲမှာ အောက်ဆီဂျင်နဲ့ ဆားဓာတ် မျှတနေမှ သန္တာကျောက်တန်းတွေ အရောင်တောက်ပြီး ရှင်သန်နိုင်မှာပါ။', en: 'Balanced oxygen, clean seawater, and cool currents keep coral colorful and full of life.' } }
    ],
    sim: {
      title: { my: 'သန္တာကျောက်တန်း ဂေဟစနစ် စမ်းသပ်ခန်း', en: 'Coral Reef Water Lab' },
      instruction: { my: 'ပင်လယ်ရေသန့် ၂ + အောက်ဆီဂျင် ၂ + ရေအေးစီးကြောင်း ၁ ဖြစ်အောင် ညှိပါ။', en: 'Add 2 Seawater + 2 Oxygen bubbles + 1 Cool Current.' },
      recipeGuide: { my: 'အချိုး — ပင်လယ်ရေ ၂ + အောက်ဆီဂျင် ၂ + ရေအေး ၁', en: 'Target: 2 Seawater + 2 Oxygen + 1 Cool Current' },
      items: [
        { icon: '🌊', label: { my: 'ပင်လယ်ရေ', en: 'Seawater' }, step: 1, target: 2, unit: { my: 'L', en: 'L' } },
        { icon: '🫧', label: { my: 'အောက်ဆီဂျင်', en: 'Oxygen' }, step: 1, target: 2, unit: { my: 'ပူဖောင်း', en: 'bbl' } },
        { icon: '❄️', label: { my: 'ရေအေးစီးကြောင်း', en: 'Cool Flow' }, step: 1, target: 1, unit: { my: 'ဆင့်', en: 'lv' } }
      ],
      testBtnLabel: { my: 'သန္တာကျန်းမာရေး စစ်မယ်', en: 'Test Reef Health' },
      overWarning: { my: 'ရေအေးလွန်း သို့မဟုတ် ပမာဏများလွန်းနေတယ်။ ပြန်စကြည့်ပါ။', en: 'Too cold or unbalanced! Reset the tank and measure carefully.' },
      underWarning: { my: 'သန္တာကျောက်တန်း အားနည်းနေသေးတယ်။ ၂ - ၂ - ၁ ဖြစ်အောင် ဖြည့်ပါ။', en: 'Reef needs more balance! Try 2 Seawater, 2 Oxygen, 1 Cool Flow.' },
      successMsg: { my: 'အရောင်တွေ တောက်ပလာပြီ! ငါးလေးတွေ ပျော်ရွှင်စွာ ကူးခတ်နေကြပါပြီ။', en: 'Vibrant coral! Tiny reef fish are swimming back home.' }
    },
    humanity: {
      title: { my: 'ကမ်းခြေက ပလတ်စတစ်အမှိုက်များ', en: 'Protecting the Coast Together' },
      story: { my: 'ကမ်းခြေမှာ ပလတ်စတစ်အိတ်တွေ ပင်လယ်ထဲ မျောပါနေတာ တွေ့ရပါတယ်။ ဘာလုပ်သင့်သလဲ?', en: 'Plastic bags are blowing off the beach toward the coral reef. What can you organize?' },
      sceneEmoji: '🐚',
      choices: [
        { id: 'a', emoji: '🧹', label: { my: 'သူငယ်ချင်းတွေနဲ့ ကမ်းခြေသန့်ရှင်းရေး အတူလုပ်ပြီး အမှိုက်ပုံးထားမယ်', en: 'Organize a beach cleanup with friends and reuse cloth bags' }, conseq: { my: 'လိပ်လေးတွေနဲ့ ငါးလေးတွေ ဘေးကင်းသွားပါပြီ! သန့်ရှင်းတဲ့ ကမ်းခြေဟာ လူတိုင်းအတွက် လှပတဲ့အမွေပါ။', en: 'Sea turtles and fish stay safe from plastic! A clean coast blesses everyone.' }, isRecommended: true },
        { id: 'b', emoji: '🙈', label: { my: 'ကိုယ်ချတဲ့အမှိုက်မဟုတ်လို့ ကျော်သွားမယ်', en: 'Ignore it because someone else dropped it' }, conseq: { my: 'ပင်လယ်က ကျွန်တော်တို့အားလုံးနဲ့ ဆိုင်ပါတယ်။', en: 'Even small pieces of plastic harm ocean life if nobody picks them up.' }, isRecommended: false },
        { id: 'c', emoji: '🔥', label: { my: 'ကမ်းခြေမှာပဲ ပလတ်စတစ်တွေကို မီးရှို့မယ်', en: 'Burn the plastic right on the sand' }, conseq: { my: 'ပလတ်စတစ်မီးခိုးက အဆိပ်အတောက် ဖြစ်စေပါတယ်။', en: 'Burning plastic creates toxic smoke for children and wildlife.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ပင်လယ်ဇီဝဗေဒပညာရှင်', en: 'Well Done, Marine Biologist!' },
      takeaway: { my: 'သန္တာကျောက်တန်းတစ်ခုကို ကာကွယ်ခြင်းဟာ ပင်လယ်တစ်ခုလုံးရဲ့ ဂေဟစနစ်ကို ကူညီရာရောက်ပါတယ်။', en: 'Healthy reefs keep oceans alive and protect coastal communities.' }
    }
  }),

  // Mission 13
  defineMission({
    id: 'quake_designer',
    pack: 'B',
    number: 13,
    engine: 'balancer',
    emoji: '🏛️',
    accentColor: '#FACC15',
    title: { my: 'ငလျင်ဒဏ်ခံ ဒီဇိုင်းပညာရှင်', en: 'Earthquake Safety Designer' },
    tagline: { my: 'ငလျင်လှုပ်ချိန် မပြိုကျအောင် ကျောင်းဆောင်ဒီဇိုင်းဆွဲမယ်', en: 'Design a flexible, quake-safe village school' },
    stemBadge: { id: 'quake_architect', icon: '🏗️', my: 'ငလျင်ခံ ဗိသုကာ', en: 'Quake Architect' },
    humanityBadge: { id: 'safe_school_ally', icon: '🏫', my: 'ဘေးကင်းကျောင်း စောင့်ရှောက်သူ', en: 'Safe School Guardian' },
    intro: [
      { sceneEmoji: '🏗️', title: { my: 'ကွေးညွှတ်နိုင်မှုက ခိုင်မာစေတယ်', en: 'Why Flexibility Prevents Collapse' }, text: { my: 'ငလျင်လှုပ်တဲ့အခါ တောင့်တင်းလွန်းတဲ့ အဆောက်အဦတွေ ကွဲအက်တတ်ပေမယ့် ကြက်ခြေခတ်ဘောင်နဲ့ အောက်ခံထိန်းကိရိယာက လှုပ်ခါမှုကို စုပ်ယူပေးပါတယ်။', en: 'Cross-bracing and flexible base dampers absorb shaking energy instead of letting walls crack.' } },
      { sceneEmoji: '🏠', title: { my: 'ပေါ့ပါးသော ခေါင်မိုး', en: 'Light Roofs Save Lives' }, text: { my: 'ခေါင်မိုးကို ပေါ့ပါးခိုင်ခံ့အောင် ဆောက်ရင် အောက်ခံတိုင်တွေ ဝန်မပိဘဲ ကလေးတွေ ဘေးကင်းစေပါတယ်။', en: 'Lightweight, well-tied roofs reduce top-heavy sway during tremors.' } }
    ],
    sim: {
      title: { my: 'ငလျင်ဒဏ်ခံ အဆောက်အဦ ချိန်ညှိခန်း', en: 'Quake-Safe Building Lab' },
      instruction: { my: 'ကြက်ခြေခတ်ဘောင်၊ အောက်ခံစုပ်ယူမှု နဲ့ ခေါင်မိုးပေါ့ပါးမှုကို အစိမ်းဇုန်ထဲ ထည့်ပါ။', en: 'Balance Cross-Bracing, Base Damper, and Roof Lightness.' },
      guideMsg: { my: '၃ ချက်လုံး အစိမ်းရောင်ဘောင်ထဲ ချိန်ပြီး ငလျင်စမ်းသပ်ပါ။', en: 'Align all 3 structural sliders in the green target zones.' },
      controls: [
        { label: { my: 'ကြက်ခြေခတ်ဘောင်', en: 'Cross-Bracing' }, targetRange: [65, 92] },
        { label: { my: 'အောက်ခံလှိုင်းစုပ်စနစ်', en: 'Base Damper' }, targetRange: [58, 88] },
        { label: { my: 'ပေါ့ပါးသောခေါင်မိုး', en: 'Light Roof' }, targetRange: [60, 90] }
      ],
      defaults: [30, 40, 35],
      checkBtnLabel: { my: 'ငလျင်တုန်ခါမှု စမ်းမယ်', en: 'Run Shake Test' },
      balanceHint: { my: 'နံရံတွေ ယိမ်းနေသေးတယ်! ဘားတန်းတွေကို အစိမ်းရောင်ဇုန်ထဲ ရွှေ့ပါ။', en: 'Walls still sway too much! Bring each slider into the target range.' },
      successMsg: { my: 'ခိုင်ခံ့လိုက်တာ! ပြင်းထန်တဲ့ တုန်ခါမှုကိုတောင် ကျောင်းဆောင်က ကြံ့ကြံ့ခံနိုင်ပါပြီ။', en: 'Shake test passed! The schoolhouse stands firm and safe.' }
    },
    humanity: {
      title: { my: 'ငလျင်လေ့ကျင့်ခန်း အတူလုပ်ခြင်း', en: 'Practicing Safety Together' },
      story: { my: 'ကျောင်းမှာ "ဝပ်၊ ကာကွယ်၊ ကိုင်ထား" ငလျင်လေ့ကျင့်ခန်း လုပ်တဲ့အခါ ကလေးငယ်လေးတွေက ကြောက်နေကြတယ်။ ဘယ်လိုကူညီမလဲ?', en: 'During the school earthquake drill, younger kids look nervous. How do you lead the drill?' },
      sceneEmoji: '🫶',
      choices: [
        { id: 'a', emoji: '🧭', label: { my: 'တည်ငြိမ်စွာ လမ်းပြပြီး ကလေးငယ်တွေနဲ့အတူ ကွင်းပြင်ဆီ ဖြည်းဖြည်းချင်း ထွက်မယ်', en: 'Stay calm, guide younger kids under desks, and walk together to open ground' }, conseq: { my: 'ကြိုတင်လေ့ကျင့်ထားလို့ ကလေးတိုင်း ဘေးကင်းရေးနည်းလမ်းကို ယုံကြည်မှုရှိရှိ သိသွားပါပြီ!', en: 'Calm practice turns fear into confidence for every student!' }, isRecommended: true },
        { id: 'b', emoji: '🏃', label: { my: 'တံခါးပေါက်မှာ တွန်းထိုးပြီး အရင်ပြေးထွက်မယ်', en: 'Push to the doorway first' }, conseq: { my: 'တွန်းထိုးပြေးရင် ချော်လဲဒဏ်ရာရတတ်ပါတယ်။ စနစ်တကျ လမ်းလျှောက်ထွက်တာ ပိုမြန်ပါတယ်။', en: 'Pushing causes falls; calm orderly walking gets everyone out faster.' }, isRecommended: false },
        { id: 'c', emoji: '😅', label: { my: 'လေ့ကျင့်ခန်းကို ဂရုမစိုက်ဘဲ ရယ်မောနေမယ်', en: 'Joke around and ignore the safety drill' }, conseq: { my: 'လေ့ကျင့်ခန်းကို အလေးထားမှ တကယ့်အရေးပေါ်မှာ အဆင်သင့်ဖြစ်မှာပါ။', en: 'Taking drills seriously protects lives when real tremors happen.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ငလျင်ဒဏ်ခံ ဒီဇိုင်းပညာရှင်', en: 'Well Done, Earthquake Safety Designer!' },
      takeaway: { my: 'သိပ္ပံနည်းကျ ဒီဇိုင်းနဲ့ ကြိုတင်ပြင်ဆင်မှုဟာ အဆောက်အဦတိုင်းကို လုံခြုံစေပါတယ်။', en: 'Smart bracing plus calm practice keeps schools safe.' }
    }
  }),

  // Mission 14
  defineMission({
    id: 'eye_doctor',
    pack: 'B',
    number: 14,
    engine: 'physics',
    emoji: '👓',
    accentColor: '#38BDF8',
    title: { my: 'မျက်စိ အထူးကု ဆရာဝန်', en: 'Eye Doctor' },
    tagline: { my: 'မှန်ဘီလူးအလင်းတန်းကို ချိန်ပြီး ကြည်လင်စွာ မြင်နိုင်အောင် ကူညီမယ်', en: 'Focus light rays cleanly onto the retina with lens optics' },
    stemBadge: { id: 'optics_healer', icon: '🔬', my: 'အလင်းပညာ ဆရာဝန်', en: 'Optics Healer' },
    humanityBadge: { id: 'vision_sharer', icon: '📖', my: 'အမြင်အာရုံ မျှဝေသူ', en: 'Vision Giver' },
    intro: [
      { sceneEmoji: '👁️', title: { my: 'မျက်စိထဲက အလင်းတန်း', en: 'How Lenses Focus Light' }, text: { my: 'စာဖတ်တဲ့အခါ မျက်စိမှန်ဘီလူးက အလင်းတန်းတွေကို မျက်စိအနောက်ဘက် မြင်လွှာ (Retina) ပေါ် တည့်တည့်စုစည်းပေးရပါတယ်။', en: 'Clear vision happens when a lens bends light rays to meet right on the retina at the back of the eye.' } },
      { sceneEmoji: '👓', title: { my: 'မျက်မှန်တစ်လက်ရဲ့ စွမ်းအား', en: 'The Power of Glasses' }, text: { my: 'စာသင်ခန်းထဲမှာ ကျောက်သင်ပုန်း မမြင်ရတဲ့ ကလေးတစ်ယောက် မျက်မှန်တပ်လိုက်ရင် စာတွေ ချက်ချင်း ရှင်းလင်းသွားပါတယ်။', en: 'A simple pair of properly focused glasses opens up the whole classroom chalkboard for a child.' } }
    ],
    sim: {
      title: { my: 'မျက်စိမှန်ဘီလူး အလင်းစုစည်းခန်း', en: 'Lens Focus Simulator' },
      instruction: { my: 'မှန်ဘီလူးထောင့် နဲ့ ဆုံချက်အားကို ချိန်ပြီး အလင်းတန်းကို မြင်လွှာစက်ဝိုင်းပေါ် တည့်တည့်ကျစေပါ။', en: 'Adjust Lens Angle and Focal Power so light hits the retina target cleanly.' },
      angleLabel: { my: 'မှန်ဘီလူးထောင့်', en: 'Lens Angle' },
      powerLabel: { my: 'ဆုံချက်အား', en: 'Focal Power' },
      launchBtnLabel: { my: 'အလင်းတန်း စမ်းသပ်မယ်', en: 'Focus Light Ray' },
      targetIcon: '👁️',
      minAngle: 20,
      maxAngle: 75,
      defaultAngle: 35,
      defaultPower: 40,
      targetAngleRange: [40, 56],
      targetPowerRange: [58, 76],
      targetY: 148,
      readyMsg: { my: 'ထောင့် (40°–56°) နဲ့ ဆုံချက်အား (58%–76%) ကြား ချိန်ကြည့်ပါ။', en: 'Adjust angle and focal power, then tap Focus Light Ray.' },
      lowHint: { my: 'အလင်းတန်း မြင်လွှာမရောက်ခင် စုသွားတယ်! ဆုံချက်အား နဲ့ ထောင့်ကို တိုးကြည့်ပါ။', en: 'Focal point fell short! Increase Lens Angle or Focal Power slightly.' },
      highHint: { my: 'အလင်းတန်း လွန်သွားပြီ! ထောင့် (40°–56°) နဲ့ ဆုံချက်အား (58%–76%) ကြား ထားကြည့်ပါ။', en: 'Overshot the retina! Aim around 40°–56° and 58%–76% power.' },
      successMsg: { my: 'ပြတ်သားသွားပြီ! အလင်းတန်း မြင်လွှာပေါ် တည့်တည့်ကျပြီး စာလုံးတွေ ရှင်းလင်းသွားပါပြီ။', en: '20/20 crystal focus! The light ray lands squarely on the retina.' }
    },
    humanity: {
      title: { my: 'စာဖတ်ရခက်နေတဲ့ သူငယ်ချင်း', en: 'Noticing Quiet Struggles' },
      story: { my: 'သူငယ်ချင်းတစ်ယောက်က စာအုပ်ကို မျက်စိနဲ့ ကပ်ဖတ်နေရပေမယ့် မျက်မှန်တပ်ရမှာ ရှက်နေတယ်။ ဘယ်လိုအားပေးမလဲ?', en: 'A classmate squints at the chalkboard but feels embarrassed to ask for glasses. How do you encourage them?' },
      sceneEmoji: '👓',
      choices: [
        { id: 'a', emoji: '🌟', label: { my: 'မျက်မှန်ဟာ အာကာသယာဉ်မှူးနဲ့ သိပ္ပံပညာရှင်တွေလို စူပါပါဝါပဲလို့ အားပေးပြီး မျက်စိစစ်ဖို့ အတူသွားမယ်', en: 'Say glasses are like superhero lenses and go together for an eye check' }, conseq: { my: 'သူငယ်ချင်း မျက်မှန်တပ်ပြီး ကြယ်တွေနဲ့ စာလုံးတွေကို ပထမဆုံးအကြိမ် ရှင်းရှင်းလင်းလင်း မြင်လိုက်ရပါပြီ!', en: 'With their new glasses, they see stars and letters clearly for the first time!' }, isRecommended: true },
        { id: 'b', emoji: '🤭', label: { my: 'သူများတွေ ရယ်စရာပြောနေတာကို လိုက်ရယ်မယ်', en: 'Laugh along if others tease them' }, conseq: { my: 'စနောက်ခံရရင် သူငယ်ချင်း စိတ်အားငယ်ပြီး စာသင်ခန်းကို ကြောက်သွားနိုင်ပါတယ်။', en: 'Teasing makes children hide their needs instead of getting help.' }, isRecommended: false },
        { id: 'c', emoji: '🤷', label: { my: 'သူ့ဟာသူ နေပါစေဆိုပြီး ဘာမှမပြောဘူး', en: 'Say nothing and let them keep straining' }, conseq: { my: 'ကြင်နာတဲ့ စကားတစ်ခွန်းက သူငယ်ချင်းတစ်ယောက်ရဲ့ အနာဂတ်ကို ပြောင်းလဲပေးနိုင်ပါတယ်။', en: 'Friendly support helps friends get the care they deserve.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! မျက်စိ အထူးကု ဆရာဝန်', en: 'Well Done, Eye Doctor!' },
      takeaway: { my: 'အလင်းပညာနဲ့ မျက်မှန်တစ်လက်ဟာ ကမ္ဘာကြီးတစ်ခုလုံးကို ကြည်လင်စွာ မြင်နိုင်စေပါတယ်။', en: 'Optics restores clear sight, and kindness removes shame.' }
    }
  }),

  // Mission 15
  defineMission({
    id: 'beekeeper',
    pack: 'B',
    number: 15,
    engine: 'balancer',
    emoji: '🐝',
    accentColor: '#FACC15',
    title: { my: 'ပျားမွေးမြူရေး ဂေဟဗေဒပညာရှင်', en: 'Beekeeper Ecologist' },
    tagline: { my: 'ပျားလေးတွေ ပျော်ရွှင်ပြီး သီးနှံတွေ အောင်မြင်အောင် ထိန်းသိမ်းမယ်', en: 'Keep honeybees thriving to pollinate village orchards' },
    stemBadge: { id: 'pollinator_pro', icon: '🌼', my: 'ဝတ်မှုန်ကူးပညာရှင်', en: 'Pollination Keeper' },
    humanityBadge: { id: 'nature_partner', icon: '🍯', my: 'သဘာဝမိတ်ဆွေ', en: 'Nature Partner' },
    intro: [
      { sceneEmoji: '🐝', title: { my: 'ပျားလေးတွေ ဘာလို့အရေးကြီးသလဲ?', en: 'Why Bees Feed the World' }, text: { my: 'ပျားလေးတွေ ပန်းဝတ်ရည်စုပ်ရင်း ဝတ်မှုန်ကူးပေးလို့ သစ်သီးနဲ့ ဟင်းသီးဟင်းရွက် သီးနှံ ၃ ပုံ ၁ ပုံကျော် အသီးသီးနိုင်တာပါ။', en: 'Bees pollinate flowers as they gather nectar, helping orchards grow fruit, beans, and pumpkins.' } },
      { sceneEmoji: '🌻', title: { my: 'ပျားအိမ်လေးအတွက် ဟန်ချက်', en: 'Happy Hive Conditions' }, text: { my: 'ပန်းခင်းများ၊ သန့်ရှင်းသော ရေတိမ်ခွက်နဲ့ အပူဒဏ်ကာကွယ်တဲ့ အရိပ်ရှိမှ ပျားအုံလေး ကျန်းမာမှာပါ။', en: 'Wildflowers, shallow clean water, and cool afternoon shade keep bee colonies healthy.' } }
    ],
    sim: {
      title: { my: 'ပျားအုံ ဂေဟစနစ် ချိန်ညှိခန်း', en: 'Beehive Ecosystem Balancer' },
      instruction: { my: 'ပန်းပွင့်များ၊ ရေတိမ်ခွက် နဲ့ ပျားအုံအရိပ်ကို အစိမ်းရောင်ဇုန်ထဲ ချိန်ပါ။', en: 'Balance Wildflowers, Water Dish, and Hive Shade into the green zones.' },
      guideMsg: { my: '၃ ချက်လုံး အစိမ်းဇုန်ထဲ ချိန်ပြီး စစ်ဆေးပါ။', en: 'Bring all 3 hive conditions into their healthy ranges.' },
      controls: [
        { label: { my: 'ပန်းခင်းပမာဏ', en: 'Wildflowers' }, targetRange: [65, 95] },
        { label: { my: 'သန့်ရှင်းသော ရေ', en: 'Clean Water' }, targetRange: [50, 80] },
        { label: { my: 'နေရိပ်ကာ', en: 'Hive Shade' }, targetRange: [55, 85] }
      ],
      defaults: [40, 25, 30],
      checkBtnLabel: { my: 'ပျားအုံ ကျန်းမာရေး စစ်မယ်', en: 'Check Hive Health' },
      balanceHint: { my: 'ပျားလေးတွေ ပန်းနဲ့ ရေ ပိုလိုနေသေးတယ်! အစိမ်းဇုန်ထဲ ချိန်ကြည့်ပါ။', en: 'The colony needs better balance! Tune each slider into the target range.' },
      successMsg: { my: 'ပျားလေးတွေ ပျော်မြူးနေပြီ! သရက်ပင်နဲ့ ရွှေဖရုံပင်တွေ အသီးတွေ ဝေဆာလာပါပြီ။', en: 'Busy humming hive! Nearby orchards are bursting with blossoms and fruit.' }
    },
    humanity: {
      title: { my: 'ပိုးသတ်ဆေးဖျန်းဖို့ ပြောလာတဲ့အခါ', en: 'Protecting Pollinators' },
      story: { my: 'အိမ်နီးချင်းတစ်ယောက်က ပိုးမွှားရှင်းဖို့ ပန်းခင်းပေါ် ဓာတုဆေးပြင်း ဖျန်းချင်နေတယ်။ ဘယ်လိုအကြံပေးမလဲ?', en: 'A neighbor plans to spray strong chemical pesticides on blooming flowers. What gentle alternative can you share?' },
      sceneEmoji: '🌻',
      choices: [
        { id: 'a', emoji: '🌿', label: { my: 'တမာရွက်ရည်လို သဘာဝနည်းသုံးပြီး ပန်းပွင့်ချိန် ပျားလေးတွေကို ကာကွယ်ဖို့ ရှင်းပြမယ်', en: 'Share gentle neem-leaf spray and avoid spraying while flowers bloom' }, conseq: { my: 'ပျားလေးတွေ ဘေးကင်းပြီး သီးနှံတွေ ပိုတောင်ထွက်လာလို့ အိမ်နီးချင်းက ကျေးဇူးတင်နေပါပြီ!', en: 'The bees stay safe, harvests double, and the neighbor loves the natural solution!' }, isRecommended: true },
        { id: 'b', emoji: '💨', label: { my: 'နေ့ခင်း ပျားထွက်ချိန်မှာပဲ ဆေးပြင်းဖျန်းခိုင်းမယ်', en: 'Spray chemicals at noon when bees are flying' }, conseq: { my: 'ပျားလေးတွေ ပျောက်ကွယ်သွားရင် အပင်တွေ အသီးမသီးတော့ဘဲ ဖြစ်သွားနိုင်ပါတယ်။', en: 'Losing pollinators hurts every fruit tree in the village.' }, isRecommended: false },
        { id: 'c', emoji: '😶', label: { my: 'ကိုယ့်အပင်မဟုတ်လို့ ဘာမှဝင်မပြောဘူး', en: 'Stay quiet even though bees visit both gardens' }, conseq: { my: 'ပျားလေးတွေဟာ ခြံစည်းရိုးမခွဲဘဲ ခြံတိုင်းကို ကူးသန်းပေးနေတာပါ။', en: 'Pollinators connect every garden in the neighborhood.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ပျားမွေးမြူရေး ဂေဟဗေဒပညာရှင်', en: 'Well Done, Beekeeper Ecologist!' },
      takeaway: { my: 'သေးငယ်တဲ့ ပျားလေးတွေကို ကာကွယ်ပေးခြင်းဟာ ကျွန်တော်တို့ရဲ့ အစားအစာစနစ်တစ်ခုလုံးကို ကူညီရာရောက်ပါတယ်။', en: 'Small pollinators sustain the entire food web when we care for them.' }
    }
  }),

  // Mission 16
  defineMission({
    id: 'weather_forecaster',
    pack: 'B',
    number: 16,
    engine: 'lab',
    emoji: '⛅',
    accentColor: '#38BDF8',
    title: { my: 'မိုးလေဝသ ခန့်မှန်းသူ', en: 'Weather Forecaster' },
    tagline: { my: 'လေဖိအားနဲ့ စိုထိုင်းဆကို တိုင်းတာပြီး မုန်တိုင်းကြိုသတိပေးမယ်', en: 'Read pressure, humidity, and wind to forecast storms early' },
    stemBadge: { id: 'sky_observer', icon: '🌡️', my: 'ရာသီဥတု လေ့လာသူ', en: 'Sky Observer' },
    humanityBadge: { id: 'storm_helper', icon: '☔', my: 'မုန်တိုင်းကြို သတိပေးသူ', en: 'Storm Ally' },
    intro: [
      { sceneEmoji: '⛅', title: { my: 'တိမ်တိုက်နဲ့ လေဖိအား', en: 'Reading Sky Clues' }, text: { my: 'လေဖိအား ကျဆင်းလာပြီး စိုထိုင်းဆ မြင့်တက်လာတဲ့အခါ မိုးရွာဖို့ သို့မဟုတ် မုန်တိုင်းဝင်ဖို့ နီးကပ်နေပြီလို့ သိနိုင်ပါတယ်။', en: 'When air pressure drops and humidity rises rapidly, heavy rain or storms are forming nearby.' } },
      { sceneEmoji: '🧭', title: { my: 'တံငါသည်နဲ့ တောင်သူတွေအတွက် သတင်း', en: 'Helping Farmers & Boats' }, text: { my: 'ရာသီဥတု ကြိုသိရင် လှေတွေ ကမ်းကပ်နိုင်ပြီး စပါးနဲ့ စာအုပ်တွေကို မိုးမစိုအောင် သိမ်းနိုင်ပါတယ်။', en: 'Accurate forecasts help boaters stay ashore and families cover grain before rain arrives.' } }
    ],
    sim: {
      title: { my: 'မိုးလေဝသ တိုင်းတာရေး ဓာတ်ခွဲခန်း', en: 'Weather Station Lab' },
      instruction: { my: 'လေဖိအားတိုင်း ၁ + စိုထိုင်းဆ ၂ + လေတိုက်နှုန်း ၂ ခု မှတ်တမ်းယူပြီး ခန့်မှန်းပါ။', en: 'Log 1 Barometer Drop + 2 Humidity Readings + 2 Wind Gust Checks.' },
      recipeGuide: { my: 'စုဆောင်းရန် — ဖိအား ၁ + စိုထိုင်းဆ ၂ + လေအား ၂', en: 'Target: 1 Pressure + 2 Humidity + 2 Wind Checks' },
      items: [
        { icon: '🌡️', label: { my: 'လေဖိအား', en: 'Pressure' }, step: 1, target: 1, unit: { my: 'ခု', en: 'pt' } },
        { icon: '💧', label: { my: 'စိုထိုင်းဆ', en: 'Humidity' }, step: 1, target: 2, unit: { my: 'ခု', en: 'pt' } },
        { icon: '💨', label: { my: 'လေအား', en: 'Wind' }, step: 1, target: 2, unit: { my: 'ခု', en: 'pt' } }
      ],
      testBtnLabel: { my: 'မိုးလေဝသ ခန့်မှန်းမယ်', en: 'Compute Forecast' },
      overWarning: { my: 'မှတ်တမ်းတွေ ထပ်နေလို့ ခန့်မှန်းချက် ရှုပ်ထွေးနေတယ်။ ပြန်စကြည့်ပါ။', en: 'Duplicate sensor logs mixed the chart! Reset and collect cleanly.' },
      underWarning: { my: 'အချက်အလက် မစုံသေးပါဘူး။ ၁ - ၂ - ၂ ပြည့်အောင် တိုင်းပါ။', en: 'Need more readings! Log 1 Pressure, 2 Humidity, 2 Wind checks.' },
      successMsg: { my: 'တိကျပြီ! နောက် ၂ နာရီအတွင်း မိုးကြီးနိုင်လို့ ရွာကို အချိန်မီ သတိပေးနိုင်ပါပြီ။', en: 'Accurate forecast! Heavy rain arrives in 2 hours—alert ready!' }
    },
    humanity: {
      title: { my: 'မိုးကြီးမယ်ဆိုတာ သိလိုက်ရတဲ့အခါ', en: 'Spreading the Warning' },
      story: { my: 'မကြာခင် မိုးသက်လေပြင်း ကျတော့မယ်။ ရွာထဲက အမိုးအကာမလုံတဲ့ တဲတွေကို ဘယ်လိုကူညီမလဲ?', en: 'Your forecast shows a squall in two hours. Several families have loose tarps on their roofs.' },
      sceneEmoji: '☔',
      choices: [
        { id: 'a', emoji: '🪢', label: { my: 'အိမ်နီးချင်းတွေကို ကြိုသတိပေးပြီး အမိုးတဲကြိုးတွေ အတူဝိုင်းချည်ပေးမယ်', en: 'Warn neighbors early and help tie down roof tarps together' }, conseq: { my: 'မိုးရွာချိန်မှာ တဲအိမ်တိုင်း လုံခြုံနွေးထွေးနေပါပြီ! ကြိုတင်ကူညီမှုက ပျက်စီးမှုကို ကာကွယ်ပေးပါတယ်။', en: 'Every family stays dry inside! Early warning plus helping hands beat the storm.' }, isRecommended: true },
        { id: 'b', emoji: '🏠', label: { my: 'ကိုယ့်အိမ်တစ်ခုတည်း တံခါးပိတ်နေမယ်', en: 'Only close my own windows and stay silent' }, conseq: { my: 'သတင်းစကား မျှဝေပေးရင် တခြားမိသားစုတွေလည်း ကြိုပြင်နိုင်မှာပါ။', en: 'Sharing a 2-hour warning helps neighbors protect food and blankets.' }, isRecommended: false },
        { id: 'c', emoji: '⏳', label: { my: 'မိုးရွာမှပဲ ပြောတော့မယ်', en: 'Wait until it actually starts raining' }, conseq: { my: 'မိုးရွာပြီးမှဆိုရင် ကြိုးချည်ဖို့ နောက်ကျသွားတတ်ပါတယ်။', en: 'Forecasts only help when shared ahead of time.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! မိုးလေဝသ ခန့်မှန်းသူ', en: 'Well Done, Weather Forecaster!' },
      takeaway: { my: 'တိမ်၊ လေနဲ့ စိုထိုင်းဆကို နားလည်ရင် ရာသီဥတုဒဏ်ကို ကြိုတင်ပြင်ဆင် ကာကွယ်နိုင်ပါတယ်။', en: 'Measuring atmospheric clues turns surprise storms into safe preparation.' }
    }
  }),

  // Mission 17
  defineMission({
    id: 'microgrid',
    pack: 'B',
    number: 17,
    engine: 'balancer',
    emoji: '🔌',
    accentColor: '#FACC15',
    title: { my: 'မိုက်ခရိုဂရစ် ထိန်းချုပ်သူ', en: 'Micro-Grid Operator' },
    tagline: { my: 'ဆေးခန်း၊ ကျောင်းနဲ့ အိမ်တွေကို လျှပ်စစ်မျှတစွာ ခွဲဝေမယ်', en: 'Balance limited village grid power without blackouts' },
    stemBadge: { id: 'grid_balancer', icon: '⚡', my: 'ဂရစ်ထိန်းညှိသူ', en: 'Grid Balancer' },
    humanityBadge: { id: 'fair_allocator', icon: '🏘️', my: 'မျှတစွာ ခွဲဝေသူ', en: 'Fair Allocator' },
    intro: [
      { sceneEmoji: '⚡', title: { my: 'မိုက်ခရိုဂရစ်ဆိုတာ ဘာလဲ?', en: 'What Is a Micro-Grid?' }, text: { my: 'မိုက်ခရိုဂရစ်ဆိုတာ ရွာတစ်ရွာအတွင်း ဆိုလာနဲ့ ဘက်ထရီတွေကို စုပေါင်းပြီး အဆောက်အဦတွေဆီ ခွဲဝေပေးတဲ့ စနစ်ငယ်လေးပါ။', en: 'A micro-grid links shared solar batteries to clinics, classrooms, and homes in one local network.' } },
      { sceneEmoji: '⚖️', title: { my: 'ဝန်အားမပိအောင် ထိန်းခြင်း', en: 'Preventing Overload' }, text: { my: 'တစ်ချိန်တည်းမှာ ဝန်အားအများကြီး ဆွဲလိုက်ရင် မီးပြတ်သွားတတ်လို့ အရေးကြီးဆုံးနေရာတွေအတွက် မျှတစွာ ချိန်ညှိရပါတယ်။', en: 'If every building draws peak power at once, fuses trip—smart load balancing keeps essential power on.' } }
    ],
    sim: {
      title: { my: 'ရွာသုံး မိုက်ခရိုဂရစ် ခွဲဝေခန်း', en: 'Micro-Grid Load Balancer' },
      instruction: { my: 'ဆေးခန်း၊ ကျောင်းခန်း နဲ့ အိမ်သုံးမီး ခွဲဝေမှုကို အစိမ်းဇုန်ထဲ ချိန်ညှိပါ။', en: 'Balance Clinic, Study Hall, and Home Lighting loads safely.' },
      guideMsg: { my: '၃ နေရာလုံး မီးမပြတ်အောင် အစိမ်းရောင်ဘောင်ထဲ ချိန်ပါ။', en: 'Keep all 3 load sliders inside the green stability band.' },
      controls: [
        { label: { my: 'ဆေးပေးခန်း', en: 'Clinic Power' }, targetRange: [70, 95] },
        { label: { my: 'စာသင်ခန်း', en: 'School Lamps' }, targetRange: [50, 75] },
        { label: { my: 'အိမ်သုံးမီး', en: 'Home Lights' }, targetRange: [40, 65] }
      ],
      defaults: [40, 90, 90],
      checkBtnLabel: { my: 'ဂရစ်တည်ငြိမ်မှု စစ်မယ်', en: 'Stabilize Grid' },
      balanceHint: { my: 'ဝန်အားပိနေတယ် သို့မဟုတ် ဆေးခန်းမီးအားနည်းနေတယ်! အစိမ်းဇုန်အတိုင်း ချိန်ပါ။', en: 'Overload or clinic under-powered! Adjust sliders into target ranges.' },
      successMsg: { my: 'မီးလိုင်းတည်ငြိမ်ပြီ! ဆေးခန်း၊ ကျောင်းနဲ့ အိမ်တွေ မီးမပျက်ဘဲ လင်းနေပါပြီ။', en: 'Grid stable! Zero blackouts across the clinic, school, and homes.' }
    },
    humanity: {
      title: { my: 'ညဦးပိုင်း လျှပ်စစ်ချွေတာခြင်း', en: 'Cooperating During Peak Hours' },
      story: { my: 'ညနေ ၇ နာရီမှာ ဆေးခန်းက ရေခဲသေတ္တာအတွက် ပါဝါပိုလိုနေပါတယ်။ အိမ်တိုင်း ဘယ်လိုပူးပေါင်းနိုင်မလဲ?', en: 'At 7 PM, the clinic vaccine fridge needs extra steady power. How can households help?' },
      sceneEmoji: '❄️',
      choices: [
        { id: 'a', emoji: '💡', label: { my: 'အိမ်တိုင်း မလိုအပ်တဲ့ မီးသီးတွေ ပိတ်ပြီး ဆေးခန်းကာကွယ်ဆေးအတွက် ပါဝါချန်ပေးမယ်', en: 'Turn off spare home lights so the clinic vaccine fridge stays powered' }, conseq: { my: 'ကာကွယ်ဆေးတွေ ဘေးကင်းစွာ အေးနေပါပြီ! အသေးအဖွဲလေး ချွေတာပေးခြင်းက အသက်တွေကို ကယ်နိုင်ပါတယ်။', en: 'All vaccines stay safely chilled! Small conservation acts protect the whole village.' }, isRecommended: true },
        { id: 'b', emoji: '🔊', label: { my: 'အားလုံး စပီကာအကျယ်ကြီးတွေ တစ်ပြိုင်တည်း ဖွင့်ထားမယ်', en: 'Run heavy appliances all at once' }, conseq: { my: 'ဘက်ထရီကုန်ပြီး တစ်ရွာလုံး မီးပျက်သွားနိုင်ပါတယ်။', en: 'Sudden spikes trip the micro-grid for everyone.' }, isRecommended: false },
        { id: 'c', emoji: '🔌', label: { my: 'ဆေးခန်းကြိုးကို ဖြုတ်ထားမယ်', en: 'Disconnect the clinic first' }, conseq: { my: 'ကာကွယ်ဆေးတွေ ပူသွားရင် ပျက်စီးသွားနိုင်ပါတယ်။', en: 'Medical refrigeration is always a top community priority.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! မိုက်ခရိုဂရစ် ထိန်းချုပ်သူ', en: 'Well Done, Micro-Grid Operator!' },
      takeaway: { my: 'စွမ်းအင်ကို ညှိနှိုင်းသုံးစွဲတတ်ရင် အရင်းအမြစ်နည်းနည်းနဲ့ ရွာတစ်ရွာလုံး အဆင်ပြေနိုင်ပါတယ်။', en: 'Smart load sharing keeps vital clinics powered even on modest batteries.' }
    }
  }),

  // Mission 18
  defineMission({
    id: 'prosthetic_maker',
    pack: 'B',
    number: 18,
    engine: 'physics',
    emoji: '🦾',
    accentColor: '#FB7185',
    title: { my: 'ခြေတုလက်တု ဖန်တီးသူ', en: 'Prosthetic Maker' },
    tagline: { my: 'စက်ပိုင်းဆိုင်ရာ လက်တံလေးနဲ့ ခွက်ကို ညင်သာစွာ မတင်မယ်', en: 'Tune lever angle and cable tension to grip a cup gently' },
    stemBadge: { id: 'assistive_maker', icon: '🔧', my: 'အထောက်အကူပြု တီထွင်သူ', en: 'Assistive Inventor' },
    humanityBadge: { id: 'dignity_champion', icon: '💛', my: 'ဂုဏ်သိက္ခာ မြှင့်တင်သူ', en: 'Dignity Champion' },
    intro: [
      { sceneEmoji: '🦾', title: { my: 'လီဗာနဲ့ ကြိုးဆွဲစနစ်', en: 'Levers & Tendon Cables' }, text: { my: 'လက်တုတစ်ခုဟာ လူ့လက်ချောင်းလေးတွေလို ကွေးဆန့်နိုင်ဖို့ လီဗာထောင့်နဲ့ ကြိုးတင်းအားကို အသုံးပြုပါတယ်။', en: 'Mechanical prosthetics use simple levers and cables—just like tendons—to open and close fingers.' } },
      { sceneEmoji: '☕', title: { my: 'ညင်သာမှုက အရေးကြီးတယ်', en: 'Gentle Grip Control' }, text: { my: 'အားသိပ်ပြင်းရင် ခွက်ပြားသွားနိုင်သလို အားနည်းရင် လွတ်ကျနိုင်လို့ အတိအကျ ချိန်ညှိရပါတယ်။', en: 'Too little tension drops the cup; too much crushes it. Balanced leverage brings comfort.' } }
    ],
    sim: {
      title: { my: 'လက်တု လီဗာထောင့် စမ်းသပ်ခန်း', en: 'Prosthetic Grip Physics Lab' },
      instruction: { my: 'လီဗာထောင့် (38°–54°) နဲ့ ကြိုးဆွဲအား (52%–70%) ကြား ချိန်ပြီး ခွက်ကို မတင်ပါ။', en: 'Adjust Pivot Angle and Cable Tension to lift the cup without crushing.' },
      angleLabel: { my: 'လီဗာထောင့်', en: 'Pivot Angle' },
      powerLabel: { my: 'ကြိုးဆွဲအား', en: 'Cable Tension' },
      launchBtnLabel: { my: 'ခွက်ကို မတင်ကြည့်မယ်', en: 'Test Grip Lift' },
      targetIcon: '🥤',
      minAngle: 15,
      maxAngle: 80,
      defaultAngle: 30,
      defaultPower: 40,
      targetAngleRange: [38, 54],
      targetPowerRange: [52, 70],
      targetY: 138,
      readyMsg: { my: 'ထောင့်နဲ့ ကြိုးအားကို ချိန်ညှိပြီး စမ်းသပ်ပါ။', en: 'Tune angle and cable tension, then tap Test Grip Lift.' },
      lowHint: { my: 'ကြိုးအားနည်းလို့ ခွက်မမိသေးဘူး! ထောင့်နဲ့ ကြိုးအား နည်းနည်းတိုးပါ။', en: 'Grip slipped! Increase Pivot Angle or Cable Tension slightly.' },
      highHint: { my: 'အားများသွားပြီ! ထောင့် (38°–54°) နဲ့ ကြိုးအား (52%–70%) ကြား ထားကြည့်ပါ။', en: 'Too tight! Aim around 38°–54° and 52%–70% tension.' },
      successMsg: { my: 'ညင်သာပြီး ခိုင်မြဲပြီ! ရေခွက်ကို ဖိတ်စဉ်မှုမရှိဘဲ မတင်နိုင်ပါပြီ။', en: 'Gentle and steady! The prosthetic hand lifts the cup cleanly.' }
    },
    humanity: {
      title: { my: 'သူငယ်ချင်းအတွက် လက်တုဒီဇိုင်း', en: 'Designing With the User' },
      story: { my: 'လက်တုသုံးမယ့် သူငယ်ချင်းက ပန်းချီဆွဲရတာ ဝါသနာပါတယ်။ ဘယ်လိုဒီဇိုင်းလုပ်ပေးရင် သူအပျော်ဆုံးဖြစ်မလဲ?', en: 'Your friend loves drawing and painting. How should you finish the custom prosthetic hand?' },
      sceneEmoji: '🎨',
      choices: [
        { id: 'a', emoji: '🖌️', label: { my: 'သူကြိုက်တဲ့ အရောင်လေးသုတ်ပေးပြီး စုတ်တံကိုင်နိုင်တဲ့ ညှပ်လေး ထည့်ပေးမယ်', en: 'Ask what colors they love and add a paintbrush holder slot' }, conseq: { my: 'သူငယ်ချင်း စုတ်တံကိုင်ပြီး နေမင်းကြီးပုံ စဆွဲနေပါပြီ! ကိုယ်တိုင်ပါဝင်ဒီဇိုင်းဆွဲခြင်းက ဂုဏ်ယူစရာပါ။', en: 'They paint a bright sunrise right away! Co-designing brings joy and independence.' }, isRecommended: true },
        { id: 'b', emoji: '🔩', label: { my: 'သူ့သဘောမမေးဘဲ မီးခိုးရောင်အတုံးကြီးအတိုင်း ထားလိုက်မယ်', en: 'Leave it plain without asking what they like' }, conseq: { my: 'သုံးစွဲသူရဲ့ အိပ်မက်ကို နားထောင်ပေးရင် ပစ္စည်းလေးက ပိုအသက်ဝင်လာပါတယ်။', en: 'Listening to the user turns a tool into something empowering.' }, isRecommended: false },
        { id: 'c', emoji: '🚫', label: { my: 'ပန်းချီဆွဲဖို့ မလိုပါဘူးလို့ ပြောလိုက်မယ်', en: 'Say painting is not necessary' }, conseq: { my: 'ကလေးတိုင်း အနုပညာနဲ့ အိပ်မက်မက်ခွင့် ရှိပါတယ်။', en: 'Every child deserves tools that support their creativity.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ခြေတုလက်တု ဖန်တီးသူ', en: 'Well Done, Prosthetic Maker!' },
      takeaway: { my: 'စက်ပိုင်းဆိုင်ရာ ပညာနဲ့ ကိုယ်ချင်းစာစိတ် ပေါင်းစပ်တဲ့အခါ လူသားတွေရဲ့ စွမ်းဆောင်နိုင်စွမ်း ပြန်လည်ရှင်သန်လာပါတယ်။', en: 'Thoughtful mechanics restore independence, creativity, and dignity.' }
    }
  }),

  // Mission 19
  defineMission({
    id: 'seed_guardian',
    pack: 'B',
    number: 19,
    engine: 'lab',
    emoji: '🌾',
    accentColor: '#34D399',
    title: { my: 'မျိုးစေ့ဘဏ် စောင့်ရှောက်သူ', en: 'Seed Bank Guardian' },
    tagline: { my: 'ရှားပါးမျိုးစေ့တွေကို နှစ်ရှည်သိမ်းဆည်းနိုင်အောင် ထိန်းသိမ်းမယ်', en: 'Preserve heirloom seeds dry, cool, and airtight for future seasons' },
    stemBadge: { id: 'seed_keeper', icon: '🫘', my: 'မျိုးစေ့ထိန်းသိမ်းသူ', en: 'Seed Keeper' },
    humanityBadge: { id: 'future_planter', icon: '🌱', my: 'အနာဂတ်စိုက်ပျိုးသူ', en: 'Future Planter' },
    intro: [
      { sceneEmoji: '🌾', title: { my: 'မျိုးစေ့ထဲက အနာဂတ်', en: 'Seeds Hold Tomorrow' }, text: { my: 'မုန်တိုင်းနဲ့ မိုးခေါင်မှုတွေ ပြီးတဲ့အခါ ပြန်စိုက်ပျိုးနိုင်ဖို့ ရွာမျိုးစေ့ဘဏ်တွေဟာ အဖိုးတန် မျိုးစေ့တွေကို သိမ်းဆည်းထားကြပါတယ်။', en: 'Community seed banks protect native rice, bean, and vegetable seeds so villages can replant after droughts.' } },
      { sceneEmoji: '🫙', title: { my: 'အေးပြီး ခြောက်သွေ့သော ပုလင်း', en: 'Cool, Dry & Sealed' }, text: { my: 'မျိုးစေ့တွေ မပုပ်အောင် အစိုဓာတ်နည်းပြီး အေးမြတဲ့ လေလုံပုလင်းထဲမှာ ပြာနဲ့အတူ သိမ်းရပါတယ်။', en: 'Dry ash absorbs moisture inside sealed jars, keeping seeds alive for years.' } }
    ],
    sim: {
      title: { my: 'မျိုးစေ့သိမ်းဆည်းခန်း ဓာတ်ခွဲခန်း', en: 'Seed Preservation Lab' },
      instruction: { my: 'ခြောက်သွေ့မျိုးစေ့ ၂ ထုပ် + အစိုစုပ်ပြာ ၁ ဇွန်း + လေလုံအဖုံး ၁ ခု ထည့်ပါ။', en: 'Pack 2 Dry Seeds + 1 Dry Ash scoop + 1 Airtight Seal.' },
      recipeGuide: { my: 'အချိုး — မျိုးစေ့ ၂ + အစိုစုပ်ပြာ ၁ + လေလုံအဖုံး ၁', en: 'Formula: 2 Dry Seeds + 1 Ash + 1 Airtight Seal' },
      items: [
        { icon: '🫘', label: { my: 'မျိုးစေ့', en: 'Seeds' }, step: 1, target: 2, unit: { my: 'ထုပ်', en: 'pkt' } },
        { icon: '🌫️', label: { my: 'အစိုစုပ်ပြာ', en: 'Dry Ash' }, step: 1, target: 1, unit: { my: 'ဇွန်း', en: 'scp' } },
        { icon: '🫙', label: { my: 'လေလုံအဖုံး', en: 'Seal' }, step: 1, target: 1, unit: { my: 'ခု', en: 'lid' } }
      ],
      testBtnLabel: { my: 'မျိုးစေ့ဘဏ် စစ်မယ်', en: 'Verify Storage' },
      overWarning: { my: 'အဖုံး သို့မဟုတ် ပြာ ပိုနေပါတယ်။ ပြန်စပြီး တိတိကျကျ ထည့်ပါ။', en: 'Too much ash or extra seals! Reset and pack neatly.' },
      underWarning: { my: 'လေဝင်နိုင်သေးတယ်။ ၂ - ၁ - ၁ အတိုင်း ဖြည့်ပါ။', en: 'Not sealed yet! Pack 2 Seeds, 1 Ash, 1 Airtight Seal.' },
      successMsg: { my: 'သိမ်းဆည်းမှု ပြီးပြည့်စုံပြီ! မျိုးစေ့တွေ နှစ်ပေါင်းများစွာ ရှင်သန်နေပါမယ်။', en: 'Safely sealed! These heirloom seeds will stay viable for years.' }
    },
    humanity: {
      title: { my: 'မိုးခေါင်ပြီးနောက် မျိုးစေ့ဝေငှခြင်း', en: 'Sharing Seeds After Hard Times' },
      story: { my: 'အနီးအနားရွာတစ်ရွာမှာ ရေကြီးလို့ မျိုးစေ့တွေ အကုန်ပျက်စီးသွားပါတယ်။ မျိုးစေ့ဘဏ်ကနေ ဘယ်လိုကူညီမလဲ?', en: 'A neighboring village lost all their planting seeds in a flood. How should the seed bank respond?' },
      sceneEmoji: '🌱',
      choices: [
        { id: 'a', emoji: '🤲', label: { my: 'အရန်မျိုးစေ့တစ်ဝက်ကို မျှဝေပေးပြီး နောက်နှစ်ရိတ်သိမ်းချိန် ပြန်ဖြည့်ဖို့ လက်တွဲမယ်', en: 'Share half the reserve seeds so they can replant and replenish next harvest' }, conseq: { my: 'ရွာနှစ်ရွာလုံး စိမ်းလန်းစိုပြေလာပါပြီ! မျိုးစေ့တစ်စေ့ကို မျှဝေရင် ရိတ်သိမ်းမှု အများကြီး ပြန်ပွားလာပါတယ်။', en: 'Both villages bloom green again! Shared seeds multiply into shared harvests.' }, isRecommended: true },
        { id: 'b', emoji: '🔒', label: { my: 'ကိုယ့်ရွာအတွက်ပဲ အကုန်သိမ်းထားမယ်', en: 'Lock the seed bank and share nothing' }, conseq: { my: 'အိမ်နီးချင်းရွာ စိုက်ပျိုးဖို့ အခက်ကြုံသွားနိုင်ပါတယ်။', en: 'Seeds grow stronger when passed across communities.' }, isRecommended: false },
        { id: 'c', emoji: '🪙', label: { my: 'ဈေးကြီးကြီးနဲ့ပဲ ရောင်းမယ်', en: 'Charge a high price for every packet' }, conseq: { my: 'အရေးပေါ်ကာလမှာ မျှဝေကူညီခြင်းက အားလုံးကို မြန်မြန်ပြန်လည်ထူထောင်နိုင်စေပါတယ်။', en: 'Community seed sharing helps everyone recover faster.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! မျိုးစေ့ဘဏ် စောင့်ရှောက်သူ', en: 'Well Done, Seed Bank Guardian!' },
      takeaway: { my: 'ခြောက်သွေ့အေးမြစွာ သိမ်းဆည်းတတ်ခြင်းက အနာဂတ်မျိုးဆက်တွေအတွက် အစာရေစာကို ကာကွယ်ပေးပါတယ်။', en: 'Dry, airtight science protects biodiversity for future generations.' }
    }
  }),

  // Mission 20
  defineMission({
    id: 'satellite_nav',
    pack: 'B',
    number: 20,
    engine: 'physics',
    emoji: '📡',
    accentColor: '#38BDF8',
    title: { my: 'ဂြိုဟ်တု ဆက်သွယ်ရေး လမ်းပြ', en: 'Satellite Navigator' },
    tagline: { my: 'တောင်ကြားကျေးရွာကျောင်းဆီ ဂြိုဟ်တုအချက်ပြ ချိတ်ဆက်မယ်', en: 'Aim a ground dish cleanly toward an orbital relay satellite' },
    stemBadge: { id: 'signal_linker', icon: '📡', my: 'အချက်ပြ ဆက်သွယ်သူ', en: 'Signal Linker' },
    humanityBadge: { id: 'knowledge_bridge', icon: '📚', my: 'ပညာတံတား ခင်းသူ', en: 'Knowledge Bridge' },
    intro: [
      { sceneEmoji: '📡', title: { my: 'တောင်တန်းတွေကို ကျော်လွှားခြင်း', en: 'Beaming Over Mountains' }, text: { my: 'တောင်တန်းတွေ ကာဆီးနေတဲ့ ဝေးလံခေါင်ဖျား ကျေးရွာတွေဆီ ကောင်းကင်က ဂြိုဟ်တုကတစ်ဆင့် စာအုပ်နဲ့ သင်ခန်းစာတွေ ပို့နိုင်ပါတယ်။', en: 'When mountains block ground cables, a dish aimed at an overhead satellite carries lessons across the sky.' } },
      { sceneEmoji: '🛰️', title: { my: 'တိကျတဲ့ ချိန်ရွယ်ထောင့်', en: 'Aligning the Dish Angle' }, text: { my: 'စလောင်းထောင့် နည်းနည်းလေး လွဲသွားရင်တောင် အချက်ပြလှိုင်း လွတ်သွားတတ်လို့ ထောင့်နဲ့ ပါဝါကို မှန်အောင်ချိန်ရပါတယ်။', en: 'Even a small dish tilt misses the satellite; exact elevation and signal power lock the link.' } }
    ],
    sim: {
      title: { my: 'ဂြိုဟ်တု စလောင်း ချိန်ညှိခန်း', en: 'Satellite Dish Alignment' },
      instruction: { my: 'စလောင်းထောင့် (48°–64°) နဲ့ အချက်ပြအား (60%–82%) ကြား ချိန်ပြီး ချိတ်ဆက်ပါ။', en: 'Set Dish Elevation and Signal Power to lock onto the satellite.' },
      angleLabel: { my: 'စလောင်းထောင့်', en: 'Dish Elevation' },
      powerLabel: { my: 'အချက်ပြအား', en: 'Signal Power' },
      launchBtnLabel: { my: 'အချက်ပြ ပို့ကြည့်မယ်', en: 'Send Signal Beam' },
      targetIcon: '🛰️',
      minAngle: 20,
      maxAngle: 85,
      defaultAngle: 35,
      defaultPower: 45,
      targetAngleRange: [48, 64],
      targetPowerRange: [60, 82],
      targetY: 56,
      readyMsg: { my: 'ထောင့်နဲ့ ပါဝါကို ချိန်ပြီး ဂြိုဟ်တုဆီ ပို့ကြည့်ပါ။', en: 'Aim the dish toward the satellite ring and send signal.' },
      lowHint: { my: 'လှိုင်းအား မမီသေးဘူး! ထောင့်နဲ့ အချက်ပြအား တိုးကြည့်ပါ။', en: 'Signal fell short! Increase Dish Elevation and Signal Power.' },
      highHint: { my: 'ဂြိုဟ်တုကို ကျော်သွားပြီ! ထောင့် (48°–64°) နဲ့ အား (60%–82%) ကြား ချိန်ပါ။', en: 'Beam missed! Aim around 48°–64° and 60%–82% power.' },
      successMsg: { my: 'ချိတ်ဆက်မိပြီ! ကျေးလက်ကျောင်းစာကြည့်တိုက်ဆီ စာအုပ်အသစ်တွေ ရောက်လာပါပြီ။', en: 'Link locked! Offline storybooks synced to the village school.' }
    },
    humanity: {
      title: { my: 'တစ်ပတ်တစ်ခါ စာကြည့်တိုက်နေ့', en: 'Sharing Synced Books' },
      story: { my: 'ဂြိုဟ်တုကနေ ပုံပြင်စာအုပ်အသစ်တွေ ဒေါင်းလုဒ်ဆွဲပြီးပါပြီ။ အနီးနားက ဖုန်းမရှိတဲ့ ကလေးတွေအတွက် ဘယ်လိုလုပ်မလဲ?', en: 'New storybooks finished syncing! Several nearby children do not own a smartphone. How do you share?' },
      sceneEmoji: '📖',
      choices: [
        { id: 'a', emoji: '🌳', label: { my: 'သစ်ပင်ရိပ်အောက်မှာ စုဖတ်ပွဲလေး လုပ်ပြီး အသံဖွင့်ကာ အတူနားထောင်ဖတ်ကြမယ်', en: 'Host a shade-tree reading circle with speaker audio for everyone' }, conseq: { my: 'ကလေးတွေ အားလုံး ဝိုင်းဖွဲ့နားထောင်ပြီး စိတ်ကူးအိပ်မက်တွေ ပွင့်လန်းလာပါပြီ!', en: 'Everyone gathers under the tree, listening and dreaming together!' }, isRecommended: true },
        { id: 'b', emoji: '📱', label: { my: 'ကိုယ်တစ်ယောက်တည်း အခန်းထဲမှာ ဖတ်မယ်', en: 'Read alone indoors without telling friends' }, conseq: { my: 'ပုံပြင်ကောင်းတွေဟာ သူငယ်ချင်းတွေနဲ့ အတူဖတ်ရင် ပိုပျော်ဖို့ကောင်းပါတယ်။', en: 'Stories grow brighter when shared in a circle.' }, isRecommended: false },
        { id: 'c', emoji: '🔒', label: { my: 'ဖုန်းကို ဘယ်သူ့မှ ပေးမကြည့်ဘူး', en: 'Refuse to let friends listen' }, conseq: { my: 'တစ်လုံးတည်းသော ဖုန်းကို မျှဝေသုံးစွဲခြင်းက အသိပညာကို ပွားများစေပါတယ်။', en: 'Shared learning turns one device into a whole classroom.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ဂြိုဟ်တု ဆက်သွယ်ရေး လမ်းပြ', en: 'Well Done, Satellite Navigator!' },
      takeaway: { my: 'တိကျတဲ့ လှိုင်းချိန်ညှိမှုက ဝေးလံတဲ့ ရပ်ရွာတွေကို ကမ္ဘာ့အသိပညာတွေနဲ့ ချိတ်ဆက်ပေးနိုင်ပါတယ်။', en: 'One brief satellite sync can fill an entire village library offline.' }
    }
  }),

  // ===================== PACK C (Missions 21–30) =====================
  defineMission({
    id: 'nutritionist',
    pack: 'C',
    number: 21,
    engine: 'lab',
    emoji: '🥗',
    accentColor: '#34D399',
    title: { my: 'အာဟာရ ပညာရှင်', en: 'Nutritionist' },
    tagline: { my: 'အားအင်၊ ပရိုတင်းနဲ့ ဗီတာမင် စုံလင်တဲ့ ထမင်းပန်းကန် ပြင်ဆင်မယ်', en: 'Build a balanced rainbow meal for growing kids' },
    stemBadge: { id: 'nutrition_chef', icon: '🍲', my: 'အာဟာရ ချိန်ညှိသူ', en: 'Nutrition Planner' },
    humanityBadge: { id: 'lunch_sharer', icon: '🍱', my: 'ထမင်းဝိုင်း မျှဝေသူ', en: 'Meal Sharer' },
    intro: [
      { sceneEmoji: '🍚', title: { my: 'အစာအုပ်စု ၃ မျိုး', en: 'Three Food Superpowers' }, text: { my: 'ခန္ဓာကိုယ် ကြီးထွားဖို့ ထမင်း/အားအင် (Energy)၊ ပဲ/ဥ (Protein) နဲ့ ဟင်းသီးဟင်းရွက် (Vitamins) ၃ မျိုးလုံး လိုအပ်ပါတယ်။', en: 'Growing bodies need Energy foods (rice), Body-building foods (beans/eggs), and Protective greens.' } },
      { sceneEmoji: '🥬', title: { my: 'သက်တံရောင် ပန်းကန်', en: 'Eat a Rainbow' }, text: { my: 'အစိမ်း၊ အဝါ၊ အနီ အရောင်စုံတဲ့ ဟင်းသီးဟင်းရွက်တွေက ဖျားနာခြင်းကနေ ကာကွယ်ပေးပါတယ်။', en: 'Colorful fruits and leafy greens boost immunity naturally.' } }
    ],
    sim: {
      title: { my: 'အာဟာရပြည့် ထမင်းပန်းကန် စမ်းသပ်ခန်း', en: 'Balanced Plate Lab' },
      instruction: { my: 'ထမင်း ၂ ဇွန်း + ပဲဟင်း ၁ ဇွန်း + အစိမ်းရွက် ၂ ဇွန်း ထည့်ပြီး စစ်ဆေးပါ။', en: 'Plate 2 Rice + 1 Beans/Egg + 2 Leafy Greens.' },
      recipeGuide: { my: 'အချိုး — ထမင်း ၂ + ပဲ ၁ + ဟင်းရွက် ၂', en: 'Balance: 2 Rice + 1 Protein + 2 Greens' },
      items: [
        { icon: '🍚', label: { my: 'ထမင်း', en: 'Rice' }, step: 1, target: 2, unit: { my: 'ဇွန်း', en: 'scp' } },
        { icon: '🫘', label: { my: 'ပဲ/ဥ', en: 'Protein' }, step: 1, target: 1, unit: { my: 'ဇွန်း', en: 'scp' } },
        { icon: '🥬', label: { my: 'ဟင်းရွက်', en: 'Greens' }, step: 1, target: 2, unit: { my: 'ဇွန်း', en: 'scp' } }
      ],
      testBtnLabel: { my: 'အာဟာရ စစ်ဆေးမယ်', en: 'Check Nutrition' },
      overWarning: { my: 'တစ်မျိုးတည်း များသွားရင် အာဟာရ မညီမျှတော့ဘူး! ပြန်ပြင်ကြည့်ပါ။', en: 'Too much of one group unbalances the meal! Reset and balance.' },
      underWarning: { my: 'အစာအုပ်စု မစုံသေးဘူး! ၂ - ၁ - ၂ ဖြစ်အောင် ထည့်ပါ။', en: 'Still missing nutrients! Aim for 2 Rice, 1 Protein, 2 Greens.' },
      successMsg: { my: 'အာဟာရ အပြည့်အဝ ညီမျှပြီ! တစ်နေ့တာလုံး အားအင်ပြည့်နေမှာပါ။', en: 'Balanced rainbow plate! Ready for learning and play.' }
    },
    humanity: {
      title: { my: 'နေ့လယ်စာ မေ့ကျန်ခဲ့တဲ့ သူငယ်ချင်း', en: 'Sharing the Lunchbox' },
      story: { my: 'ကျောင်းနေ့လယ်စာစားချိန်မှာ သူငယ်ချင်းတစ်ယောက် ထမင်းဘူးမပါဘဲ ငြိမ်ငြိမ်လေး ထိုင်နေတယ်။ ဘာလုပ်မလဲ?', en: 'At lunch break, a classmate sits quietly without a lunchbox. What do you do?' },
      sceneEmoji: '🍱',
      choices: [
        { id: 'a', emoji: '🥢', label: { my: 'ကိုယ့်ထမင်းဘူးထဲက တစ်ဝက်ကို ပြုံးပြုံးလေး ခွဲပေးပြီး အတူစားမယ်', en: 'Share half your meal warmly and eat together' }, conseq: { my: 'သူငယ်ချင်း ဝမ်းသာသွားပြီး နေ့လယ်ခင်းမှာ အားအင်အပြည့်နဲ့ စာအတူလိုက်နိုင်သွားပါပြီ!', en: 'Both friends leave the table full, energized, and smiling!' }, isRecommended: true },
        { id: 'b', emoji: '🙈', label: { my: 'မမြင်ချင်ယောင်ဆောင်ပြီး တစ်ယောက်တည်း စားမယ်', en: 'Pretend not to notice and eat alone' }, conseq: { my: 'ဗိုက်ဆာနေတဲ့ သူငယ်ချင်း စာသင်ရခက်သွားပါမယ်။', en: 'It is hard to focus in class on an empty stomach.' }, isRecommended: false },
        { id: 'c', emoji: '🗣️', label: { my: 'ထမင်းမပါဘူးလားလို့ လူရှေ့မှာ အော်မေးမယ်', en: 'Announce loudly that they forgot lunch' }, conseq: { my: 'လူရှေ့မှာ အော်ပြောရင် သူငယ်ချင်း ရှက်သွားနိုင်ပါတယ်။ တိတ်တိတ်ဆိတ်ဆိတ် ခွဲပေးတာ အကောင်းဆုံးပါ။', en: 'Quiet kindness protects a friend’s feelings.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! အာဟာရ ပညာရှင်', en: 'Well Done, Nutritionist!' },
      takeaway: { my: 'အစာအုပ်စု ၃ မျိုး စုံအောင်စားခြင်းနဲ့ မျှဝေစားသုံးခြင်းက ကျန်းမာပျော်ရွှင်မှုကို ပေးပါတယ်။', en: 'Balanced plates build strong bodies, and shared meals build strong friendships.' }
    }
  }),

  // Mission 22
  defineMission({
    id: 'radio_comm',
    pack: 'C',
    number: 22,
    engine: 'circuit',
    emoji: '📻',
    accentColor: '#FACC15',
    title: { my: 'ရေဒီယို ဆက်သွယ်ရေးပညာရှင်', en: 'Radio Communicator' },
    tagline: { my: 'မီးမရှိချိန် လက်လှည့်ရေဒီယိုနဲ့ ဆေးဘက်ဆိုင်ရာ သတင်းပို့မယ်', en: 'Build a hand-crank emergency radio link when cell towers are down' },
    stemBadge: { id: 'radio_tech', icon: '📡', my: 'ရေဒီယို နည်းပညာရှင်', en: 'Radio Technician' },
    humanityBadge: { id: 'truth_messenger', icon: '🕊️', my: 'သတင်းမှန် ပို့ဆောင်သူ', en: 'Hope Messenger' },
    intro: [
      { sceneEmoji: '📻', title: { my: 'ဖုန်းလိုင်းမရှိတဲ့အခါ ရေဒီယို', en: 'Radio Without Cell Towers' }, text: { my: 'ဖုန်းတိုင်တွေ ပျက်နေချိန်မှာ လက်လှည့်ဒိုင်နမို ရေဒီယိုဟာ မိုင်ပေါင်းများစွာ ဝေးတဲ့ ဆေးခန်းတွေဆီ အသံလှိုင်း ပို့ပေးနိုင်ပါတယ်။', en: 'When phone networks fail, a hand-crank radio turns muscle motion into radio waves across miles.' } },
      { sceneEmoji: '🔋', title: { my: 'ဒိုင်နမိုမှ အင်တင်နာဆီသို့', en: 'Crank to Antenna' }, text: { my: 'လက်လှည့်ဒိုင်နမို -> ဘက်ထရီ -> အသံချဲ့စက် -> အင်တင်နာ အစဉ်အတိုင်း ဆက်မှ ကြည်လင်စွာ ပို့နိုင်မှာပါ။', en: 'Hand Crank → Battery → Amplifier → Antenna transmits clear rescue coordinates.' } }
    ],
    sim: {
      title: { my: 'အရေးပေါ် ရေဒီယို ဆားကစ်', en: 'Emergency Radio Circuit' },
      instruction: { my: 'လက်လှည့်ဒိုင်နမို -> ဘက်ထရီ -> အသံချဲ့ -> အင်တင်နာ အစဉ်အတိုင်း ဆက်ပါ။', en: 'Wire Hand Crank → Battery → Amplifier → Antenna in safe order.' },
      nodes: [
        { id: 'crank', icon: '🔄', label: { my: 'လက်လှည့်စက်', en: 'Hand Crank' } },
        { id: 'bat', icon: '🔋', label: { my: 'ဘက်ထရီ', en: 'Battery' } },
        { id: 'amp', icon: '🔊', label: { my: 'အသံချဲ့စက်', en: 'Amplifier' } },
        { id: 'ant', icon: '📡', label: { my: 'အင်တင်နာ', en: 'Antenna' } }
      ],
      stepHints: [
        { my: 'အဆင့် ၁။ လက်လှည့်ဒိုင်နမိုကို စနှိပ်ပါ။', en: 'Step 1: Spin the Hand Crank.' },
        { my: 'အဆင့် ၂။ စွမ်းအင်တည်ငြိမ်ဖို့ ဘက်ထရီကို ဆက်ပါ။', en: 'Step 2: Connect the Battery.' },
        { my: 'အဆင့် ၃။ အသံလှိုင်းမြှင့်ဖို့ အသံချဲ့စက်ကို ဆက်ပါ။', en: 'Step 3: Connect the Amplifier.' },
        { my: 'အဆင့် ၄။ အင်တင်နာကို ဆက်ပြီး သတင်းပို့မယ်!', en: 'Step 4: Connect the Antenna!' }
      ],
      safetyWarning: { my: 'ဘက်ထရီနဲ့ အသံချဲ့စက်ကို အရင်မဆက်ရင် အချက်ပြလှိုင်း မရောက်နိုင်ပါဘူး။', en: 'Store crank power in the Battery and boost via Amplifier before the Antenna.' },
      successMsg: { my: 'အချက်ပြမိပြီ! ဆေးဝါးပို့ဆောင်ရေးအဖွဲ့က အသံကြားသွားပါပြီ။', en: 'Loud and clear! The mobile medical team received your message.' },
      sliderLabel: { my: 'လက်လှည့်မြန်နှုန်း', en: 'Crank Speed' },
      meterIn: { my: 'လှည့်အား', en: 'Crank' },
      meterMid: { my: 'ချိတ်ဆက်မှု', en: 'Links' },
      meterOut: { my: 'လှိုင်းအကွာအဝေး', en: 'Range' },
      maxOutput: 25,
      outputUnit: 'km'
    },
    humanity: {
      title: { my: 'ကောလာဟလနဲ့ သတင်းမှန်', en: 'Sharing Verified Information' },
      story: { my: 'ရေဒီယိုမှာ လူအများစု စိုးရိမ်နေတဲ့ ကိစ္စတစ်ခုအတွက် မသေချာတဲ့ ကောလာဟလတစ်ခု ကြားရတယ်။ ဘာလုပ်သင့်သလဲ?', en: 'Someone asks you to broadcast an unverified rumor on the community radio. How do you respond?' },
      sceneEmoji: '🕊️',
      choices: [
        { id: 'a', emoji: '✅', label: { my: 'တိကျသေချာတဲ့ သတင်းအချက်အလက်ကိုပဲ စစ်ဆေးပြီးမှ တည်ငြိမ်စွာ ထုတ်လွှင့်မယ်', en: 'Verify facts carefully first and share calm, accurate updates' }, conseq: { my: 'သတင်းမှန်ကြောင့် ရွာသားတွေ အထိတ်တလန့်မဖြစ်ဘဲ ဘေးကင်းစွာ စီစဉ်နိုင်ခဲ့ကြပါတယ်။', en: 'Calm, accurate updates prevent panic and keep families safe.' }, isRecommended: true },
        { id: 'b', emoji: '📢', label: { my: 'မစစ်ဆေးဘဲ ချက်ချင်း အော်ပြောလိုက်မယ်', en: 'Broadcast rumors immediately without checking' }, conseq: { my: 'မမှန်သတင်းက လူတွေကို ကြောက်လန့်စေတတ်ပါတယ်။', en: 'Rumors create unnecessary fear and confusion.' }, isRecommended: false },
        { id: 'c', emoji: '🔇', label: { my: 'အရေးကြီးတဲ့ ဆေးခန်းသတင်းကိုပါ ပိတ်ထားမယ်', en: 'Turn off the radio completely' }, conseq: { my: 'သတင်းမှန်ကို မျှဝေပေးခြင်းက အသက်ကယ်နိုင်ပါတယ်။', en: 'Trusted communication helps communities coordinate help.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ရေဒီယို ဆက်သွယ်ရေးပညာရှင်', en: 'Well Done, Radio Communicator!' },
      takeaway: { my: 'လက်လှည့်ရေဒီယိုနဲ့ သတင်းမှန်မျှဝေမှုဟာ အခက်ခဲဆုံးအချိန်မှာတောင် လူသားတွေကို ဆက်သွယ်ပေးနိုင်ပါတယ်။', en: 'Simple hand-crank radio and honest reporting unite communities.' }
    }
  }),

  // Mission 23
  defineMission({
    id: 'forest_restorer',
    pack: 'C',
    number: 23,
    engine: 'balancer',
    emoji: '🌲',
    accentColor: '#34D399',
    title: { my: 'သစ်တော ပြန်လည်စိုက်ပျိုးသူ', en: 'Forest Restorer' },
    tagline: { my: 'တောင်ကုန်းပြောင်ပေါ်မှာ ဒေသရင်းသစ်ပင်တွေ ပြန်စိုက်မယ်', en: 'Replant native trees with mulch and shade balance' },
    stemBadge: { id: 'tree_planter', icon: '🌳', my: 'သစ်ပင်စိုက်ပျိုးသူ', en: 'Tree Planter' },
    humanityBadge: { id: 'earth_healer', icon: '🌿', my: 'မြေကမ္ဘာကုသသူ', en: 'Earth Healer' },
    intro: [
      { sceneEmoji: '🌲', title: { my: 'သစ်တောတွေက မိုးခေါ်ပေးတယ်', en: 'Forests Hold Rain & Soil' }, text: { my: 'သစ်ပင်အမြစ်တွေဟာ မိုးရေကို မြေကြီးထဲ ထိန်းထားပေးပြီး မြေပြိုခြင်းကနေ ကာကွယ်ပေးပါတယ်။', en: 'Tree roots anchor hillside soil and help rainwater soak underground into village wells.' } },
      { sceneEmoji: '🍂', title: { my: 'ဒေသရင်းပင်များရဲ့ အားသာချက်', en: 'Native Trees Thrive Best' }, text: { my: 'ဒေသရင်းသစ်ပင်မျိုးစိတ်တွေဟာ ငှက်နဲ့ လိပ်ပြာတွေအတွက် အကောင်းဆုံးနေအိမ် ဖြစ်ပါတယ်။', en: 'Native saplings adapt easily to local weather and welcome birds back.' } }
    ],
    sim: {
      title: { my: 'သစ်တောပြန်လည်စိုက်ပျိုး ချိန်ညှိခန်း', en: 'Reforestation Balancer' },
      instruction: { my: 'ဒေသရင်းပျိုးပင်၊ မြေဖုံးသစ်ရွက်ခြောက် နဲ့ ရေမြောင်းထိန်းမှုကို အစိမ်းဇုန်ထဲ ချိန်ပါ။', en: 'Balance Native Saplings, Leaf Mulch, and Rainwater Swales.' },
      guideMsg: { my: '၃ ချက်လုံး အစိမ်းရောင်ဇုန်ထဲ ထည့်ပြီး စစ်ဆေးပါ။', en: 'Tune all 3 restoration dials into the green target range.' },
      controls: [
        { label: { my: 'ဒေသရင်းပျိုးပင်', en: 'Native Trees' }, targetRange: [65, 95] },
        { label: { my: 'သစ်ရွက်မြေဖုံး', en: 'Leaf Mulch' }, targetRange: [55, 85] },
        { label: { my: 'မိုးရေထိန်းမြောင်း', en: 'Water Swales' }, targetRange: [55, 85] }
      ],
      defaults: [30, 35, 30],
      checkBtnLabel: { my: 'သစ်တောရှင်သန်မှု စစ်မယ်', en: 'Check Forest Growth' },
      balanceHint: { my: 'ပျိုးပင်လေးတွေ ရေနဲ့ အရိပ် ထပ်လိုနေသေးတယ်! အစိမ်းဇုန်ထဲ ချိန်ပါ။', en: 'Saplings need more mulch or water swales! Adjust into target ranges.' },
      successMsg: { my: 'စိမ်းလန်းသွားပြီ! တောင်ကုန်းပေါ်မှာ ပျိုးပင်ရာပေါင်းများစွာ ရှင်သန်နေပါပြီ။', en: 'Hillsides turning green! Hundreds of native saplings take root.' }
    },
    humanity: {
      title: { my: 'နောင်မျိုးဆက်အတွက် စိုက်ပျိုးခြင်း', en: 'Planting Shade We May Never Sit Under' },
      story: { my: 'သစ်ပင်ကြီးတွေ ကြီးထွားဖို့ နှစ်ပေါင်းများစွာ ကြာမှာမို့ တချို့က ဘာလို့အပင်ပန်းခံစိုက်နေတာလဲလို့ မေးလာတယ်။ ဘယ်လိုဖြေမလဲ?', en: 'Someone asks why plant trees that take ten years to give full shade. What do you answer?' },
      sceneEmoji: '🌳',
      choices: [
        { id: 'a', emoji: '🌱', label: { my: 'နောက်လာမယ့် ညီလေး ညီမလေးတွေ အေးမြတဲ့ အရိပ်အောက်မှာ ကစားနိုင်ဖို့ စိုက်ပေးတာပါ', en: 'We plant today so younger siblings have cool shade and clean water tomorrow' }, conseq: { my: 'အားလုံး သဘောကျပြီး သစ်ပင်စိုက်ဖို့ ပျိုးပင်တစ်ပင်စီ လာကူစိုက်ပေးနေကြပါပြီ!', en: 'Inspired by your answer, neighbors pick up shovels and plant trees too!' }, isRecommended: true },
        { id: 'b', emoji: '🪓', label: { my: 'နောက်နှစ်ကျ ထင်းခုတ်ရောင်းဖို့ပဲ စိုက်တာ', en: 'Only to cut them all down right away' }, conseq: { my: 'အပင်ငယ်တွေကို ကြီးခွင့်ပေးမှ သစ်တောပြန်ဖြစ်လာမှာပါ။', en: 'Young forests need years of protection to restore soil and streams.' }, isRecommended: false },
        { id: 'c', emoji: '🤷', label: { my: 'မစိုက်တော့ဘဲ ပြန်လိုက်ကြမယ်', en: 'Give up planting because it takes too long' }, conseq: { my: 'ခြေတစ်လှမ်းချင်း စိုက်ပျိုးမှုက တောင်ကုန်းတစ်ခုလုံးကို ပြောင်းလဲစေနိုင်ပါတယ်။', en: 'Every single sapling is a gift to the future.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! သစ်တော ပြန်လည်စိုက်ပျိုးသူ', en: 'Well Done, Forest Restorer!' },
      takeaway: { my: 'ဒီနေ့ စိုက်လိုက်တဲ့ သစ်ပင်တစ်ပင်ဟာ မနက်ဖြန်အတွက် အသန့်ရှင်းဆုံး လက်ဆောင်ပါပဲ။', en: 'Mulch + native trees heal eroding hills and recharge village wells.' }
    }
  }),

  // Mission 24
  defineMission({
    id: 'battery_recycler',
    pack: 'C',
    number: 24,
    engine: 'circuit',
    emoji: '♻️',
    accentColor: '#34D399',
    title: { my: 'ဘက်ထရီ ပြန်လည်အသုံးချသူ', en: 'Battery Recycler' },
    tagline: { my: 'ဘက်ထရီဟောင်းတွေကို ဘေးကင်းစွာ စစ်ဆေးပြီး ပြန်လည်အသုံးပြုမယ်', en: 'Safely test, discharge, and upcycle old batteries into lanterns' },
    stemBadge: { id: 'upcycle_engineer', icon: '🔋', my: 'စွမ်းအင် ပြန်လည်ဖန်တီးသူ', en: 'Upcycle Engineer' },
    humanityBadge: { id: 'zero_waste_hero', icon: '♻️', my: 'အမှိုက်လျှော့ချသူ', en: 'Clean Earth Hero' },
    intro: [
      { sceneEmoji: '🔋', title: { my: 'ဘက်ထရီဟောင်းတွေကို ဘာလို့မပစ်သင့်သလဲ?', en: 'Why Never Burn or Dump Batteries' }, text: { my: 'ဘက်ထရီထဲက သတ္တုဓာတ်တွေ မြေကြီးထဲ စိမ့်ဝင်ရင် ရေတွင်းရေကန်တွေကို ညစ်ညမ်းစေတတ်ပါတယ်။', en: 'Old battery chemicals can leak into soil and groundwater if tossed in trash or burned.' } },
      { sceneEmoji: '🏮', title: { my: 'လမ်းဘေးမီးအိမ်အဖြစ် ပြန်ဖန်တီးခြင်း', en: 'Second Life as Lanterns' }, text: { my: 'ကောင်းသေးတဲ့ ဆဲလ်တွေကို စစ်ဆေးပြီး ဘေးကင်းတဲ့ ဆားကစ်နဲ့ ချိတ်ပေးရင် စာဖတ်မီးအိမ်လေးတွေ ဖြစ်လာနိုင်ပါတယ်။', en: 'Testing healthy cells safely turns discarded packs into bright reading lanterns.' } }
    ],
    sim: {
      title: { my: 'ဘက်ထရီ ဘေးကင်း ပြန်သုံး ဆားကစ်', en: 'Safe Battery Upcycle Board' },
      instruction: { my: 'ဗို့အားစစ်စက် -> ကာကွယ်ချစ်ပ် -> ပြန်သုံးဆဲလ် -> စာဖတ်မီးအိမ် အစဉ်အတိုင်း ဆက်ပါ။', en: 'Connect Voltmeter → Protection Chip → Healthy Cell → Reading Lantern.' },
      nodes: [
        { id: 'meter', icon: '📟', label: { my: 'ဗို့အားစစ်', en: 'Voltmeter' } },
        { id: 'prot', icon: '🛡️', label: { my: 'ကာကွယ်ချစ်ပ်', en: 'Safety Chip' } },
        { id: 'cell', icon: '🔋', label: { my: 'သန့်စင်ဆဲလ်', en: 'Tested Cell' } },
        { id: 'lamp', icon: '🏮', label: { my: 'စာဖတ်မီးအိမ်', en: 'Lantern' } }
      ],
      stepHints: [
        { my: 'အဆင့် ၁။ ဗို့အားစစ်စက်ကို စနှိပ်ပါ။', en: 'Step 1: Check cells with the Voltmeter.' },
        { my: 'အဆင့် ၂။ အပူမလွန်အောင် ကာကွယ်ချစ်ပ်ကို ဆက်ပါ။', en: 'Step 2: Connect the Safety Protection Chip.' },
        { my: 'အဆင့် ၃။ ကောင်းတဲ့ဆဲလ်ကို ဆက်ပါ။', en: 'Step 3: Connect the Tested Cell.' },
        { my: 'အဆင့် ၄။ စာဖတ်မီးအိမ်ကို လင်းလိုက်မယ်!', en: 'Step 4: Power the Reading Lantern!' }
      ],
      safetyWarning: { my: 'ကာကွယ်ချစ်ပ်မပါဘဲ ဘက်ထရီဟောင်းကို တိုက်ရိုက်မသုံးရပါဘူး။ အစဉ်လိုက် ဆက်ပါ။', en: 'Never wire salvaged cells without testing and a safety protection chip first!' },
      successMsg: { my: 'မီးအိမ်လေး လင်းလာပြီ! ဘက်ထရီဟောင်းကနေ စာဖတ်မီးအိမ်အသစ် ဖြစ်သွားပါပြီ။', en: 'Bright and safe! Salvaged battery cells now light a study lantern.' },
      sliderLabel: { my: 'မီးအလင်းအား ချိန်ညှိမှု', en: 'Lantern Dimmer' },
      meterIn: { my: 'အား', en: 'Power' },
      meterMid: { my: 'အဆင့်', en: 'Safety' },
      meterOut: { my: 'မီးလင်းချိန်', en: 'Runtime' },
      maxOutput: 12,
      outputUnit: 'hr'
    },
    humanity: {
      title: { my: 'ပျက်နေတဲ့ ဘက်ထရီအဟောင်းတွေ ဘယ်လိုစုမလဲ?', en: 'Safe E-Waste Collection' },
      story: { my: 'မသုံးလို့မရတော့တဲ့ ဘက်ထရီအဟောင်းတချို့ ကျန်နေပါသေးတယ်။ မြေကြီးထဲ မစိမ့်ဝင်အောင် ဘယ်လိုစီစဉ်မလဲ?', en: 'Some dead cells cannot be reused. How should the community keep them out of soil and rivers?' },
      sceneEmoji: '📦',
      choices: [
        { id: 'a', emoji: '🗃️', label: { my: 'လုံခြုံတဲ့ ပလတ်စတစ်ပုံးတစ်ခုထဲ စုထည့်ပြီး မြို့က ပြန်လည်သန့်စင်စင်တာဆီ ပို့မယ်', en: 'Store dead cells in a labeled dry bin to send to a proper recycler' }, conseq: { my: 'ရွာထဲက ရေတွင်းတွေ သန့်ရှင်းနေပါပြီ! အမှိုက်စနစ်တကျ ခွဲခြားခြင်းက လူတိုင်းကို ကာကွယ်ပေးပါတယ်။', en: 'Village wells stay pure and toxin-free! Safe sorting protects everyone.' }, isRecommended: true },
        { id: 'b', emoji: '🏞️', label: { my: 'ချောင်းထဲ ပစ်ချလိုက်မယ်', en: 'Toss them into the stream' }, conseq: { my: 'ရေထဲက ငါးတွေနဲ့ သောက်ရေ ညစ်ညမ်းသွားနိုင်ပါတယ်။', en: 'Battery chemicals pollute streams downstream.' }, isRecommended: false },
        { id: 'c', emoji: '🔥', label: { my: 'မီးပုံထဲ ထည့်ရှို့မယ်', en: 'Throw them into a trash fire' }, conseq: { my: 'ဘက်ထရီတွေ မီးပုံထဲမှာ ပေါက်ကွဲတတ်လို့ အရမ်းအန္တရာယ်များပါတယ်။', en: 'Batteries can explode in fires and release toxic fumes.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ဘက်ထရီ ပြန်လည်အသုံးချသူ', en: 'Well Done, Battery Recycler!' },
      takeaway: { my: 'ဘေးကင်းစွာ စစ်ဆေးပြန်သုံးခြင်းက အမှိုက်ကို လျှော့ချပြီး စာဖတ်မီးအိမ်တွေ ဖန်တီးပေးနိုင်ပါတယ်။', en: 'Safe testing and protection circuits give old electronics a helpful second life.' }
    }
  }),

  // Mission 25
  defineMission({
    id: 'sanitation_eng',
    pack: 'C',
    number: 25,
    engine: 'balancer',
    emoji: '🧼',
    accentColor: '#38BDF8',
    title: { my: 'သန့်ရှင်းရေး အင်ဂျင်နီယာ', en: 'Sanitation Engineer' },
    tagline: { my: 'စခန်းထဲမှာ ရေတွင်းနဲ့ ဝေးတဲ့ သန့်ရှင်းသော လက်ဆေးနေရာ တည်ဆောက်မယ်', en: 'Design safe handwashing and latrine placement away from wells' },
    stemBadge: { id: 'hygiene_planner', icon: '🚿', my: 'သန့်ရှင်းရေး ဒီဇိုင်းပညာရှင်', en: 'Hygiene Designer' },
    humanityBadge: { id: 'dignity_builder', icon: '🧼', my: 'ကျန်းမာသန့်ရှင်း ဖန်တီးသူ', en: 'Health Protector' },
    intro: [
      { sceneEmoji: '🧼', title: { my: 'လက်ဆေးခြင်းရဲ့ အံ့ဖွယ်အစွမ်း', en: 'Soap Breaks Germ Shields' }, text: { my: 'ဆပ်ပြာနဲ့ စက္ကန့် ၂၀ ကြာ လက်ဆေးခြင်းဟာ ဝမ်းလျှောရောဂါ ထက်ဝက်နီးပါးကို ကာကွယ်ပေးနိုင်ပါတယ်။', en: 'Washing hands with soap for 20 seconds breaks germ walls and prevents half of stomach illnesses.' } },
      { sceneEmoji: '📏', title: { my: 'ရေတွင်းနဲ့ အကွာအဝေး', en: 'Safe Distance from Wells' }, text: { my: 'ရေဆိုးမြောင်းနဲ့ အိမ်သာတွေကို သောက်ရေတွင်းကနေ အနည်းဆုံး မီတာ ၃၀ အကွာ နိမ့်ရာဘက်မှာ ဆောက်ရပါတယ်။', en: 'Sanitation facilities must sit at least 30 meters downhill from drinking wells.' } }
    ],
    sim: {
      title: { my: 'သန့်ရှင်းရေးစနစ် ချိန်ညှိခန်း', en: 'Camp Hygiene Balancer' },
      instruction: { my: 'ရေတွင်းနှင့်အကွာအဝေး၊ လက်ဆေးဆပ်ပြာစင် နဲ့ လေဝင်လေထွက်ကို အစိမ်းဇုန်ထဲ ထားပါ။', en: 'Balance Well Distance, Soap Stations, and Air Ventilation.' },
      guideMsg: { my: 'ဘား ၃ ခုလုံး အစိမ်းရောင်ဘောင်ထဲ ချိန်ညှိပါ။', en: 'Set all 3 sanitation dials inside their safe green bands.' },
      controls: [
        { label: { my: 'ရေတွင်းနှင့်အကွာအဝေး', en: 'Well Distance' }, targetRange: [70, 95] },
        { label: { my: 'လက်ဆေးဆပ်ပြာစင်', en: 'Soap Stations' }, targetRange: [65, 95] },
        { label: { my: 'လေဝင်လေထွက်', en: 'Ventilation' }, targetRange: [55, 85] }
      ],
      defaults: [35, 30, 40],
      checkBtnLabel: { my: 'သန့်ရှင်းမှု စစ်ဆေးမယ်', en: 'Inspect Sanitation' },
      balanceHint: { my: 'ရေတွင်းနဲ့ နီးနေသေးတယ် သို့မဟုတ် ဆပ်ပြာစင် နည်းနေသေးတယ်! အစိမ်းဇုန်ထဲ ချိန်ပါ။', en: 'Well risk or low soap access! Adjust sliders into target ranges.' },
      successMsg: { my: 'ပြီးပြည့်စုံပြီ! သန့်ရှင်းပြီး ရောဂါကင်းတဲ့ စခန်းလေး ဖြစ်လာပါပြီ။', en: 'Spotless and safe! Clean wells and soap stations protect every family.' }
    },
    humanity: {
      title: { my: 'ကလေးငယ်တွေ လက်ဆေးချင်လာအောင် ဘယ်လိုလုပ်မလဲ?', en: 'Making Hygiene Joyful' },
      story: { my: 'ကလေးငယ်လေးတွေက ဆော့ပြီးတိုင်း လက်ဆေးဖို့ မေ့မေ့နေကြတယ်။ ဘယ်လိုကူညီပေးမလဲ?', en: 'Little kids keep forgetting to wash their hands after playing. How can we make it fun and easy?' },
      sceneEmoji: '🫧',
      choices: [
        { id: 'a', emoji: '🎶', label: { my: 'ကလေးတွေ မီတဲ့အမြင့်မှာ ရေဘုံဘိုင်ဆင်ပြီး လက်ဆေးသီချင်းလေး အတူဆိုဆေးကြမယ်', en: 'Place a kid-height tap and sing a 20-second handwash song together' }, conseq: { my: 'ကလေးတွေ သီချင်းဆိုရင်း ပျော်ပျော်ပါးပါး လက်ဆေးနေကြပါပြီ! အကျင့်ကောင်းလေးတွေ ပျော်ရွှင်မှုကနေ စတင်ပါတယ်။', en: 'Kids race to wash hands while singing! Good habits grow through joy.' }, isRecommended: true },
        { id: 'b', emoji: '😠', label: { my: 'မေ့တိုင်း အော်ငေါက်ဆူပူမယ်', en: 'Scold them angrily whenever they forget' }, conseq: { my: 'ဆူပူတာထက် နွေးထွေးစွာ သင်ပေးတာက အကျင့်မြဲစေပါတယ်။', en: 'Gentle habits stick much better than scolding.' }, isRecommended: false },
        { id: 'c', emoji: '🔒', label: { my: 'ဆပ်ပြာခဲကို သိမ်းထားလိုက်မယ်', en: 'Lock away the soap so it lasts longer' }, conseq: { my: 'ဆပ်ပြာကို သုံးမှသာ ပိုးမွှားတွေကို တားဆီးနိုင်မှာပါ။', en: 'Soap only protects children when it is out by the tap.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! သန့်ရှင်းရေး အင်ဂျင်နီယာ', en: 'Well Done, Sanitation Engineer!' },
      takeaway: { my: 'ရေတွင်းနဲ့ ဝေးကွာတဲ့ သန့်ရှင်းရေးစနစ်နဲ့ ဆပ်ပြာဟာ ကလေးတွေကို ကျန်းမာစေတဲ့ အကောင်းဆုံး ဒိုင်းလွှားပါ။', en: 'Safe well spacing + accessible soap protect communities every day.' }
    }
  }),

  // Mission 26
  defineMission({
    id: 'pediatric_nurse',
    pack: 'C',
    number: 26,
    engine: 'lab',
    emoji: '👩‍⚕️',
    accentColor: '#FB7185',
    title: { my: 'ကလေးသူနာပြု ဆရာမ', en: 'Pediatric Nurse' },
    tagline: { my: 'ကလေးငယ်လေးရဲ့ အဖျားကျအောင် နွေးထွေးစွာ ပြုစုစောင့်ရှောက်မယ်', en: 'Check pulse, cool gently with lukewarm water, and hydrate safely' },
    stemBadge: { id: 'gentle_nurse', icon: '🩺', my: 'ကြင်နာသူနာပြု', en: 'Pediatric Care Pro' },
    humanityBadge: { id: 'comfort_giver', icon: '🧸', my: 'နှစ်သိမ့်ပေးသူ', en: 'Comfort Giver' },
    intro: [
      { sceneEmoji: '🌡️', title: { my: 'ရေအေးခဲခဲ မသုံးရ', en: 'Why Lukewarm Sponging Works' }, text: { my: 'အဖျားကြီးနေတဲ့ ကလေးကို ရေခဲရေနဲ့ တိုက်ရိုက်မပွတ်ဘဲ ရေနွေးစပ်စပ် (Lukewarm) ပုဝါနဲ့ ညင်သာစွာ ပွတ်ပေးမှ ချမ်းတုန်ခြင်းမဖြစ်ဘဲ အပူကျစေပါတယ်။', en: 'Ice water causes shivering that raises fever; lukewarm sponging lets skin release heat gently.' } },
      { sceneEmoji: '💧', title: { my: 'သွေးခုန်နှုန်းနဲ့ ရေသောက်ခြင်း', en: 'Hydration & Comfort' }, text: { my: 'သွေးခုန်နှုန်းကို စစ်ဆေးပြီး ရေသန့်နည်းနည်းစီ မကြာခဏ တိုက်ပေးရင် ကလေးငယ် မြန်မြန်သက်သာလာပါတယ်။', en: 'Checking pulse and offering small sips of water keep young patients safe and calm.' } }
    ],
    sim: {
      title: { my: 'ကလေးပြုစုရေး သူနာပြုခန်း', en: 'Pediatric Care Lab' },
      instruction: { my: 'သွေးခုန်နှုန်းစစ် ၁ ကြိမ် + ရေနွေးနွေးပုဝါ ၂ ကြိမ် + ရေသန့် ၂ ငုံ တိုက်ပေးပါ။', en: 'Complete 1 Pulse Check + 2 Lukewarm Sponges + 2 Water Sips.' },
      recipeGuide: { my: 'ပြုစုမှု — သွေးခုန်နှုန်း ၁ + ရေနွေးပုဝါ ၂ + ရေသန့် ၂', en: 'Care Plan: 1 Pulse Check + 2 Lukewarm Sponges + 2 Sips' },
      items: [
        { icon: '💓', label: { my: 'သွေးခုန်နှုန်း', en: 'Pulse' }, step: 1, target: 1, unit: { my: 'ကြိမ်', en: 'chk' } },
        { icon: '🧻', label: { my: 'ရေနွေးပုဝါ', en: 'Sponge' }, step: 1, target: 2, unit: { my: 'ကြိမ်', en: 'tm' } },
        { icon: '💧', label: { my: 'ရေသန့်', en: 'Sips' }, step: 1, target: 2, unit: { my: 'ငုံ', en: 'sip' } }
      ],
      testBtnLabel: { my: 'ကလေးအခြေအနေ စစ်မယ်', en: 'Check Recovery' },
      overWarning: { my: 'တစ်ကြိမ်တည်း ရေများလွန်းသွားပြီ! နည်းနည်းချင်းစီ ညင်သာစွာ ပြုစုပါ။', en: 'Too much at once! Gentle small steps work best. Reset and retry.' },
      underWarning: { my: 'အဖျားကျဖို့ လိုသေးတယ်။ ၁ - ၂ - ၂ ပြည့်အောင် ပြုစုပေးပါ။', en: 'Needs a bit more care! Aim for 1 Pulse, 2 Sponges, 2 Sips.' },
      successMsg: { my: 'အဖျားကျသွားပြီ! ကလေးလေး အေးချမ်းစွာ အိပ်ပျော်သွားပါပြီ။', en: 'Fever dropping smoothly! The little one rests comfortably.' }
    },
    humanity: {
      title: { my: 'ညဘက် ဆေးခန်းမှာ စောင့်နေတဲ့ မိခင်', en: 'Supporting Tired Parents' },
      story: { my: 'ကလေးမိခင်ဟာ တစ်ညလုံး မအိပ်ရသေးလို့ အရမ်းပင်ပန်းနေပါတယ်။ ဘယ်လိုနှစ်သိမ့်ကူညီပေးမလဲ?', en: 'The child’s mother has been awake all night worrying and looks exhausted. How can you help?' },
      sceneEmoji: '🫖',
      choices: [
        { id: 'a', emoji: '☕', label: { my: 'ရေနွေးကြမ်းတစ်ခွက်ပေးပြီး ကလေးသက်သာနေကြောင်း နွေးထွေးစွာ ရှင်းပြပေးမယ်', en: 'Offer her warm tea, explain her child is improving, and watch for 20 minutes while she rests' }, conseq: { my: 'မိခင်ရော ကလေးပါ စိတ်သက်သာရာ ရသွားပါပြီ! ကြင်နာမှုက မိသားစုတစ်ခုလုံးကို ကုသပေးနိုင်ပါတယ်။', en: 'Both mother and child feel deeply cared for!' }, isRecommended: true },
        { id: 'b', emoji: '😐', label: { my: 'ဘာမှမပြောဘဲ မှတ်တမ်းစာရွက်ပဲ ရေးနေမယ်', en: 'Keep writing notes without reassuring her' }, conseq: { my: 'သတင်းစကားကောင်းလေး ပြောပြပေးရင် မိဘတွေ စိတ်အေးချမ်းသွားမှာပါ။', en: 'A few kind updates ease a worried parent’s heart.' }, isRecommended: false },
        { id: 'c', emoji: '🚶', label: { my: 'အပြင်ထွက်စောင့်ခိုင်းထားမယ်', en: 'Tell her to wait outside in the hallway' }, conseq: { my: 'ကလေးငယ်တွေဟာ မိဘအနားမှာ ရှိနေမှ မြန်မြန်သက်သာကြတာပါ။', en: 'Keeping families close reduces stress for young patients.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ကလေးသူနာပြု ဆရာမ', en: 'Well Done, Pediatric Nurse!' },
      takeaway: { my: 'ညင်သာတဲ့ ပြုစုမှုနဲ့ နွေးထွေးတဲ့ အားပေးစကားဟာ ကလေးတိုင်းကို ခွန်အားဖြစ်စေပါတယ်။', en: 'Gentle lukewarm care and warm reassurance heal both child and family.' }
    }
  }),

  // Mission 27
  defineMission({
    id: 'cartographer',
    pack: 'C',
    number: 27,
    engine: 'physics',
    emoji: '🧭',
    accentColor: '#FACC15',
    title: { my: 'မြေပုံရေးဆွဲသူ', en: 'Navigation Cartographer' },
    tagline: { my: 'သံလိုက်အိမ်မြှောင်နဲ့ တောင်ကြားဆေးခန်းဆီ ဘေးကင်းလမ်းကြောင်း ရေးဆွဲမယ်', en: 'Chart a safe trail across hills using compass bearing and pace' },
    stemBadge: { id: 'trail_mapper', icon: '🗺️', my: 'လမ်းကြောင်းမြေပုံပညာရှင်', en: 'Trail Mapper' },
    humanityBadge: { id: 'pathfinder', icon: '🧭', my: 'ဘေးကင်းလမ်းပြ', en: 'Safe Pathfinder' },
    intro: [
      { sceneEmoji: '🧭', title: { my: 'သံလိုက်အိမ်မြှောင်နဲ့ မြေပုံ', en: 'Compass & Distance' }, text: { my: 'မြေပုံရေးဆွဲသူတွေဟာ ထောင့် (Bearing) နဲ့ အကွာအဝေးကို တိတိကျကျ တိုင်းတာပြီး ဘေးကင်းတဲ့ လမ်းကြောင်းတွေ မှတ်တမ်းတင်ကြပါတယ်။', en: 'Cartographers measure compass angles and distances so supply teams never get lost in fog or forest.' } },
      { sceneEmoji: '🗺️', title: { my: 'ကယ်ဆယ်ရေးလမ်းပြ မြေပုံ', en: 'Mapping Safe Bridges' }, text: { my: 'မှန်ကန်တဲ့ မြေပုံတစ်ချပ်ဟာ ဆေးဝါးနဲ့ စားနပ်ရိက္ခာပို့ဆောင်သူတွေကို ရွာဆီ အမြန်ဆုံး ရောက်စေပါတယ်။', en: 'One accurate community map helps doctors and food trucks reach remote villages safely.' } }
    ],
    sim: {
      title: { my: 'သံလိုက်အိမ်မြှောင် လမ်းကြောင်းတွက်ခန်း', en: 'Compass Bearing Lab' },
      instruction: { my: 'လမ်းကြောင်းထောင့် (32°–48°) နဲ့ အကွာအဝေးအား (64%–82%) ကြား ချိန်ပြီး စခန်းဆီ ညွှန်ပါ။', en: 'Set Compass Bearing and Trail Distance to reach the valley clinic.' },
      angleLabel: { my: 'သံလိုက်ထောင့်', en: 'Compass Bearing' },
      powerLabel: { my: 'လမ်းကြောင်းအကွာအဝေး', en: 'Trail Distance' },
      launchBtnLabel: { my: 'လမ်းကြောင်း ရေးဆွဲမယ်', en: 'Chart Route' },
      targetIcon: '⛺',
      minAngle: 15,
      maxAngle: 75,
      defaultAngle: 25,
      defaultPower: 45,
      targetAngleRange: [32, 48],
      targetPowerRange: [64, 82],
      targetY: 118,
      readyMsg: { my: 'ထောင့်နဲ့ အကွာအဝေးကို ချိန်ပြီး စမ်းသပ်ပါ။', en: 'Dial compass bearing and distance, then tap Chart Route.' },
      lowHint: { my: 'စခန်းမရောက်ခင် လမ်းတိုနေသေးတယ်! အကွာအဝေး နဲ့ ထောင့် နည်းနည်းတိုးပါ။', en: 'Trail stopped short! Increase Trail Distance or Bearing slightly.' },
      highHint: { my: 'တောင်ကျော်သွားပြီ! ထောင့် (32°–48°) နဲ့ အကွာအဝေး (64%–82%) ကြား ထားပါ။', en: 'Overshot the valley! Aim around 32°–48° and 64%–82% distance.' },
      successMsg: { my: 'လမ်းကြောင်း တိကျပြီ! ဆေးဝါးကားတွေ တောင်ကြားစခန်းဆီ ဘေးကင်းစွာ ရောက်ရှိနိုင်ပါပြီ။', en: 'Exact route charted! Supply carts reach the valley camp safely.' }
    },
    humanity: {
      title: { my: 'လမ်းပေါ်က အန္တရာယ်နေရာကို မှတ်သားခြင်း', en: 'Marking Hazards for Others' },
      story: { my: 'မြေပုံဆွဲနေစဉ် ချောက်ကမ်းပါးပြိုနေတဲ့ နေရာတစ်ခု တွေ့လိုက်ရတယ်။ နောက်လူတွေ မမှားအောင် ဘာလုပ်မလဲ?', en: 'While mapping the trail, you spot a washed-out cliff edge. How do you protect future travelers?' },
      sceneEmoji: '⚠️',
      choices: [
        { id: 'a', emoji: '🚩', label: { my: 'လမ်းဘေးမှာ အလံနီအမှတ်အသား စိုက်ထားပြီး မြေပုံပေါ်မှာ ရှောင်ကွင်းလမ်း ထည့်ဆွဲမယ်', en: 'Place a clear warning marker and draw a safe detour on the shared map' }, conseq: { my: 'နောက်လာတဲ့ ခရီးသွားတွေနဲ့ ကယ်ဆယ်ရေးအဖွဲ့တွေ အားလုံး ဘေးကင်းသွားပါပြီ!', en: 'Every traveler and supply team now passes safely around the hazard!' }, isRecommended: true },
        { id: 'b', emoji: '🤫', label: { my: 'ကိုယ်တိုင်သတိထားပြီး ဖြတ်သွားရုံပဲ လုပ်မယ်', en: 'Just step around it yourself without marking it' }, conseq: { my: 'ညဘက်သွားတဲ့ ခရီးသွားတွေ မမြင်ဘဲ အန္တရာယ်ဖြစ်နိုင်ပါတယ်။', en: 'Night travelers rely on clear warning markers.' }, isRecommended: false },
        { id: 'c', emoji: '🗑️', label: { my: 'မြေပုံကို မမျှဝေဘဲ သိမ်းထားမယ်', en: 'Keep your trail notes private' }, conseq: { my: 'မြေပုံကောင်းတစ်ချပ်ဟာ မျှဝေမှ လူအများကို ကာကွယ်ပေးနိုင်တာပါ။', en: 'Maps are built to guide everyone safely.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! မြေပုံရေးဆွဲသူ', en: 'Well Done, Navigation Cartographer!' },
      takeaway: { my: 'တိကျတဲ့ မြေပုံနဲ့ သတိပေးအမှတ်အသားတွေဟာ ခရီးသွားတိုင်းအတွက် အလင်းလမ်းဖြစ်စေပါတယ်။', en: 'Compass geometry and hazard markers light safe paths for whole communities.' }
    }
  }),

  // Mission 28
  defineMission({
    id: 'greenhouse_builder',
    pack: 'C',
    number: 28,
    engine: 'balancer',
    emoji: '🏡',
    accentColor: '#34D399',
    title: { my: 'ဖန်လုံအိမ် ဆောက်လုပ်သူ', en: 'Greenhouse Builder' },
    tagline: { my: 'ရာသီဥတုအေးချိန်မှာတောင် အသီးအနှံစိုက်နိုင်မယ့် ဖန်လုံအိမ်ဆောက်မယ်', en: 'Balance sunlight, vents, and drip water in a mountain greenhouse' },
    stemBadge: { id: 'climate_grower', icon: '🌿', my: 'ရာသီထိန်း စိုက်ပျိုးသူ', en: 'Climate Grower' },
    humanityBadge: { id: 'winter_provider', icon: '🍅', my: 'ဆောင်းရာသီ အာဟာရရှင်', en: 'Winter Provider' },
    intro: [
      { sceneEmoji: '🏡', title: { my: 'ဖန်လုံအိမ် ဘယ်လိုနွေးသလဲ?', en: 'How a Greenhouse Holds Warmth' }, text: { my: 'နေရောင်ခြည်ဟာ ပလတ်စတစ်/ဖန်အမိုးကို ဖြတ်ဝင်ပြီး အထဲမှာ အပူနွေးနွေးလေး သိမ်းထားပေးလို့ ဆောင်းတွင်းမှာပါ ဟင်းသီးဟင်းရွက် စိုက်နိုင်ပါတယ်။', en: 'Clear roofs let sunlight inside and trap gentle warmth so seedlings survive chilly mountain nights.' } },
      { sceneEmoji: '💧', title: { my: 'လေပေါက်နဲ့ အစက်ချရေပေးစနစ်', en: 'Vents & Drip Irrigation' }, text: { my: 'နေ့ခင်းအရမ်းပူလာရင် လေပေါက်ဖွင့်ပေးပြီး အစက်ချရေပေးစနစ်က ရေချွေတာပေးပါတယ်။', en: 'Opening roof vents prevents overheating at noon while drip tubes save precious water.' } }
    ],
    sim: {
      title: { my: 'ဖန်လုံအိမ် ရာသီဥတု ချိန်ညှိခန်း', en: 'Greenhouse Climate Balancer' },
      instruction: { my: 'နေရောင်ဝင်မှု၊ လေဝင်ပေါက် နဲ့ အစက်ချရေကို အစိမ်းဇုန်ထဲ ချိန်ပါ။', en: 'Balance Sunlight Cover, Air Vents, and Drip Water.' },
      guideMsg: { my: '၃ ချက်လုံး အစိမ်းရောင်ဘောင်ထဲ ချိန်ပြီး စစ်ဆေးပါ။', en: 'Keep all 3 greenhouse dials inside the green target zone.' },
      controls: [
        { label: { my: 'နေရောင်ခြည်အမိုး', en: 'Sun Roof' }, targetRange: [60, 88] },
        { label: { my: 'လေဝင်ပေါက်', en: 'Air Vents' }, targetRange: [45, 75] },
        { label: { my: 'အစက်ချရေ', en: 'Drip Water' }, targetRange: [55, 80] }
      ],
      defaults: [90, 20, 30],
      checkBtnLabel: { my: 'ဖန်လုံအိမ် စစ်ဆေးမယ်', en: 'Check Greenhouse' },
      balanceHint: { my: 'အထဲမှာ ပူလွန်း သို့မဟုတ် ခြောက်သွေ့နေသေးတယ်! အစိမ်းဇုန်ထဲ ချိန်ပါ။', en: 'Too warm or dry inside! Tune each slider into the target range.' },
      successMsg: { my: 'အပူချိန် ညီမျှသွားပြီ! ခရမ်းချဉ်သီးနဲ့ မုန်ညင်းပင်တွေ ဝေဆာလာပါပြီ။', en: 'Perfect microclimate! Tomatoes and greens are thriving inside.' }
    },
    humanity: {
      title: { my: 'ဆောင်းတွင်း လတ်ဆတ်သော အသီးအရွက်', en: 'Sharing Winter Greens' },
      story: { my: 'တောင်ပေါ်မှာ အေးနေချိန် ဖန်လုံအိမ်ထဲက ပထမဆုံး ခရမ်းချဉ်သီးတွေ မှည့်လာပါပြီ။ ဘယ်သူတွေနဲ့ ဝေမျှမလဲ?', en: 'In the chilly mountain winter, your greenhouse produces bright ripe tomatoes. Who should get the first basket?' },
      sceneEmoji: '🍅',
      choices: [
        { id: 'a', emoji: '🥣', label: { my: 'ကိုယ်ဝန်ဆောင်မိခင်တွေ၊ ကလေးငယ်တွေနဲ့ ကျောင်းနေ့လယ်စာအတွက် မျှဝေပေးမယ်', en: 'Share with expectant mothers, toddlers, and the community soup pot' }, conseq: { my: 'တစ်ရွာလုံး နွေးနွေးထွေးထွေးနဲ့ အာဟာရပြည့်ဝတဲ့ ဟင်းချို ပူပူလေး သောက်နိုင်ခဲ့ကြပါပြီ!', en: 'Warm, vitamin-rich soup brings smiles across the whole mountain camp!' }, isRecommended: true },
        { id: 'b', emoji: '🏠', label: { my: 'ကိုယ့်အိမ်မှာပဲ အကုန်သိမ်းစားမယ်', en: 'Keep every single tomato for yourself' }, conseq: { my: 'တစ်ပတ်အတွင်း စားမကုန်ရင် ပျက်စီးသွားနိုင်ပါတယ်။ မျှဝေစားရင် ပိုပျော်စရာကောင်းပါတယ်။', en: 'Fresh harvests taste best when shared with neighbors.' }, isRecommended: false },
        { id: 'c', emoji: '🚪', label: { my: 'ဖန်လုံအိမ်ဆောက်နည်းကို လျှို့ဝှက်ထားမယ်', en: 'Keep the greenhouse design secret' }, conseq: { my: 'ဆောက်နည်းမျှဝေပေးရင် နောက်ထပ် ဖန်လုံအိမ်တွေ အများကြီး ပေါ်လာမှာပါ။', en: 'Teaching others multiplies fresh winter food for everyone.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ဖန်လုံအိမ် ဆောက်လုပ်သူ', en: 'Well Done, Greenhouse Builder!' },
      takeaway: { my: 'နေရောင်၊ လေပေါက်နဲ့ အစက်ချရေ ချိန်ညှိတတ်ရင် အအေးဆုံးရာသီမှာတောင် စိုက်ပျိုးနိုင်ပါတယ်။', en: 'Smart climate control grows fresh nutrition even in winter.' }
    }
  }),

  // Mission 29
  defineMission({
    id: 'first_aid',
    pack: 'C',
    number: 29,
    engine: 'lab',
    emoji: '🩹',
    accentColor: '#FB7185',
    title: { my: 'ရှေးဦးသူနာပြု ကူညီသူ', en: 'First-Aid Responder' },
    tagline: { my: 'ဒဏ်ရာကို စနစ်တကျ ဆေးကြောပြီး ဘေးကင်းစွာ စည်းနှောင်မယ်', en: 'Clean scrapes safely, press gently, and apply a sterile bandage' },
    stemBadge: { id: 'first_aid_pro', icon: '🩹', my: 'ရှေးဦးသူနာပြု ပညာရှင်', en: 'First-Aid Pro' },
    humanityBadge: { id: 'brave_helper', icon: '❤️', my: 'ရဲရင့်ကြင်နာသူ', en: 'Brave Helper' },
    intro: [
      { sceneEmoji: '💧', title: { my: 'သန့်ရှင်းတဲ့ ရေနဲ့ ဆေးကြောခြင်း', en: 'Clean Water First' }, text: { my: 'ခြစ်မိပွန်းပဲ့ဒဏ်ရာဖြစ်တဲ့အခါ သန့်ရှင်းတဲ့ ရေနဲ့ ဖုန်သဲတွေကို အရင်ဆေးချမှ ရောဂါပိုး မဝင်မှာပါ။', en: 'Rinsing scrapes gently with clean running water removes dirt and stops infection before bandaging.' } },
      { sceneEmoji: '🩹', title: { my: 'ဖိအားပေးခြင်းနှင့် ပတ်တီး', en: 'Gentle Pressure & Clean Cover' }, text: { my: 'သန့်ရှင်းတဲ့ ပတ်တီးစနဲ့ ညင်သာစွာ ဖိပေးပြီး ပလာစတာကပ်ပေးရင် သွေးတိတ်ပြီး အနာကျက်မြန်ပါတယ်။', en: 'Gentle pressure with clean gauze stops bleeding, and a clean bandage keeps germs out.' } }
    ],
    sim: {
      title: { my: 'ရှေးဦးသူနာပြု လက်တွေ့ခန်း', en: 'First-Aid Care Lab' },
      instruction: { my: 'သန့်ရှင်းရေဆေး ၂ + ညင်သာဖိအား ၁ + ပတ်တီးစ ၁ ခု အစီအစဉ်ကျ ပြုလုပ်ပါ။', en: 'Apply 2 Clean Water Rinses + 1 Gentle Press + 1 Clean Bandage.' },
      recipeGuide: { my: 'အဆင့် — ရေသန့်ဆေး ၂ + ဖိအားပေး ၁ + ပတ်တီးစ ၁', en: 'Steps: 2 Water Rinses + 1 Gentle Press + 1 Bandage' },
      items: [
        { icon: '💧', label: { my: 'ရေသန့်ဆေး', en: 'Rinse' }, step: 1, target: 2, unit: { my: 'ကြိမ်', en: 'tm' } },
        { icon: '🧻', label: { my: 'ညင်သာဖိအား', en: 'Press' }, step: 1, target: 1, unit: { my: 'ကြိမ်', en: 'tm' } },
        { icon: '🩹', label: { my: 'ပတ်တီးစ', en: 'Bandage' }, step: 1, target: 1, unit: { my: 'ခု', en: 'pc' } }
      ],
      testBtnLabel: { my: 'ဒဏ်ရာ ဘေးကင်းမှု စစ်မယ်', en: 'Check Dressing' },
      overWarning: { my: 'ပတ်တီး သို့မဟုတ် ဖိအား ထပ်နေလို့ တင်းလွန်းနေမယ်! ပြန်စကြည့်ပါ။', en: 'Too tight or layered! Reset and apply gently.' },
      underWarning: { my: 'ဒဏ်ရာ မသန့်ရှင်းသေးဘူး! ၂ - ၁ - ၁ အတိုင်း လုပ်ပေးပါ။', en: 'Finish cleaning first! Use 2 Rinses, 1 Press, 1 Bandage.' },
      successMsg: { my: 'သပ်ရပ်ဘေးကင်းပြီ! ဒဏ်ရာသန့်ရှင်းသွားပြီး သူငယ်ချင်း သက်သာသွားပါပြီ။', en: 'Clean and protected! Ready to heal safely.' }
    },
    humanity: {
      title: { my: 'ကစားကွင်းမှာ လဲကျသွားတဲ့ သူငယ်ချင်း', en: 'Standing Up for a Hurt Friend' },
      story: { my: 'သူငယ်ချင်းတစ်ယောက် ဘောလုံးကစားရင်း ဒူးပွန်းသွားလို့ တချို့က ဝိုင်းရယ်နေကြတယ်။ ဘာလုပ်မလဲ?', en: 'A teammate trips during soccer and scrapes their knee while a few kids laugh. How do you respond?' },
      sceneEmoji: '🤝',
      choices: [
        { id: 'a', emoji: '🩹', label: { my: 'ကစားပွဲခဏရပ်ပြီး သူငယ်ချင်းကို တွဲထူကာ အနာဆေးကူပေးမယ်', en: 'Pause the game, help them up kindly, and clean the scrape together' }, conseq: { my: 'သူငယ်ချင်း စိတ်ဓာတ်မကျဘဲ ပြန်ပြုံးလာပါပြီ! အသင်းဖော်ကောင်းဆိုတာ ခက်ခဲချိန်မှာ ဘေးနားရှိနေပေးသူပါ။', en: 'Everyone stops laughing and cheers them back onto the bench—true teamwork!' }, isRecommended: true },
        { id: 'b', emoji: '⚽', label: { my: 'ဂိုးသွင်းရအောင် ဆက်ကန်နေမယ်', en: 'Keep playing and ignore them on the grass' }, conseq: { my: 'ဂိုးတစ်ဂိုးထက် သူငယ်ချင်းတစ်ယောက်ရဲ့ ဘေးကင်းမှုက အများကြီး ပိုအရေးကြီးပါတယ်။', en: 'A friend’s safety always matters more than a goal.' }, isRecommended: false },
        { id: 'c', emoji: '😆', label: { my: 'လိုက်ရယ်ပြီး စနောက်မယ်', en: 'Join in teasing them for falling' }, conseq: { my: 'ဒဏ်ရာရချိန်မှာ အားပေးစကားကသာ ခွန်အားဖြစ်စေတာပါ။', en: 'Kindness heals hurt feelings just like bandages heal knees.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! ရှေးဦးသူနာပြု ကူညီသူ', en: 'Well Done, First-Aid Responder!' },
      takeaway: { my: 'ရေသန့်ဆေးကြောခြင်းနဲ့ ကြင်နာမှုဟာ ရှေးဦးသူနာပြုစုခြင်းရဲ့ အခြေခံအုတ်မြစ်ပါ။', en: 'Clean water, gentle care, and loyalty make every playground safer.' }
    }
  }),

  // Mission 30
  defineMission({
    id: 'ocean_collector',
    pack: 'C',
    number: 30,
    engine: 'physics',
    emoji: '⛵',
    accentColor: '#38BDF8',
    title: { my: 'သမုဒ္ဒရာ ပလတ်စတစ် စုဆောင်းသူ', en: 'Ocean Plastic Collector' },
    tagline: { my: 'ရေစီးကြောင်းနဲ့ လှေပိုက်တန်းထောင့်ကို ချိန်ပြီး ပင်လယ်အမှိုက်တွေ ဖမ်းယူမယ်', en: 'Steer boom angle and current speed to gather floating ocean plastic' },
    stemBadge: { id: 'ocean_cleaner', icon: '🌊', my: 'ပင်လယ်သန့်ရှင်းရေး ပညာရှင်', en: 'Ocean Cleaner' },
    humanityBadge: { id: 'planet_steward', icon: '🌏', my: 'ကမ္ဘာမြေ စောင့်ရှောက်သူ', en: 'Planet Steward' },
    intro: [
      { sceneEmoji: '⛵', title: { my: 'ရေစီးကြောင်းနဲ့ U-ပုံ ပိုက်တန်း', en: 'Working With Ocean Currents' }, text: { my: 'ပင်လယ်သန့်ရှင်းရေး လှေတွေဟာ ငါးလေးတွေကို မဖမ်းမိစေဘဲ ရေပေါ်မျောနေတဲ့ ပလတ်စတစ်တွေကိုပဲ စုပေးတဲ့ မျောတန်း (Boom) ကို သုံးကြပါတယ်။', en: 'Cleanup vessels use floating U-shaped booms that catch surface plastic while letting fish swim safely underneath.' } },
      { sceneEmoji: '🐢', title: { my: 'ရေနေသတ္တဝါများအတွက် လုံခြုံသောပင်လယ်', en: 'Safe Seas for Turtles' }, text: { my: 'မှန်ကန်တဲ့ ထောင့်နဲ့ အမြန်နှုန်းနဲ့ ဖမ်းယူနိုင်ရင် ပင်လယ်လိပ်တွေနဲ့ ပင်လယ်ငှက်တွေ ဘေးကင်းသွားပါမယ်။', en: 'Matching current angle and speed scoops floating plastic without disturbing wildlife.' } }
    ],
    sim: {
      title: { my: 'ပင်လယ်မျောတန်း ရူပဗေဒ စမ်းသပ်ခန်း', en: 'Cleanup Boom Trajectory Lab' },
      instruction: { my: 'မျောတန်းထောင့် (36°–54°) နဲ့ လှေအရှိန် (55%–75%) ကြား ချိန်ပြီး ပလတ်စတစ်အစုဆီ မောင်းနှင်ပါ။', en: 'Set Boom Angle and Boat Speed to scoop the floating plastic patch.' },
      angleLabel: { my: 'မျောတန်းထောင့်', en: 'Boom Angle' },
      powerLabel: { my: 'လှေအရှိန်', en: 'Boat Speed' },
      launchBtnLabel: { my: 'သန့်ရှင်းရေး စတင်မယ်', en: 'Steer Cleanup Boom' },
      targetIcon: '🧴',
      minAngle: 15,
      maxAngle: 75,
      defaultAngle: 30,
      defaultPower: 40,
      targetAngleRange: [36, 54],
      targetPowerRange: [55, 75],
      targetY: 132,
      readyMsg: { my: 'ထောင့်နဲ့ အရှိန်ချိန်ပြီး ပလတ်စတစ်အစုဆီ မောင်းကြည့်ပါ။', en: 'Set Boom Angle and Boat Speed, then steer.' },
      lowHint: { my: 'ရေစီးကြောင်း မမီသေးဘူး! အရှိန် နဲ့ ထောင့် နည်းနည်းတိုးပါ။', en: 'Current drifted past! Increase Boom Angle or Boat Speed slightly.' },
      highHint: { my: 'အရှိန်မြန်လွန်းလို့ ကျော်သွားပြီ! ထောင့် (36°–54°) နဲ့ အရှိန် (55%–75%) ကြား ထားပါ။', en: 'Overshot the patch! Aim around 36°–54° and 55%–75% speed.' },
      successMsg: { my: 'သန့်ရှင်းသွားပြီ! ပလတ်စတစ်ပုလင်းတွေ စုဆောင်းမိပြီး ငါးလေးတွေ ဘေးကင်းသွားပါပြီ။', en: 'Clean sweep! Floating plastic scooped up while fish swim freely underneath.' }
    },
    humanity: {
      title: { my: 'စုဆောင်းရရှိတဲ့ ပလတ်စတစ်တွေ ဘာလုပ်မလဲ?', en: 'From Ocean Trash to Village Bricks' },
      story: { my: 'ပင်လယ်ထဲက ဆယ်ယူလာတဲ့ ပလတ်စတစ်တွေ အများကြီး ရလာပါပြီ။ ရေထဲပြန်မရောက်အောင် ဘယ်လိုပြန်သုံးမလဲ?', en: 'Your boat returns with bags of collected ocean plastic. What can the community turn them into?' },
      sceneEmoji: '🧱',
      choices: [
        { id: 'a', emoji: '🪑', label: { my: 'ဆေးကြောအရည်ကျိုပြီး ကျောင်းခုံတန်းလေးတွေနဲ့ ခြံစည်းရိုးတိုင်တွေ ပြန်လုပ်မယ်', en: 'Wash and press them into sturdy school benches and garden borders' }, conseq: { my: 'ပင်လယ်အမှိုက်ကနေ ကျောင်းခုံတန်းလေးတွေ ဖြစ်လာပါပြီ! စွန့်ပစ်ပစ္စည်းကို တန်ဖိုးရှိအောင် ပြောင်းလဲနိုင်တာ အနာဂတ်ခေါင်းဆောင်ပါပဲ။', en: 'Ocean plastic becomes colorful school benches! Circular creativity heals our planet.' }, isRecommended: true },
        { id: 'b', emoji: '🌊', label: { my: 'ကမ်းခြေထောင့်မှာ ပုံထားလိုက်မယ်', en: 'Pile them back by the shore' }, conseq: { my: 'ဒီရေတက်ရင် ပင်လယ်ထဲ ပြန်မျောပါသွားနိုင်ပါတယ်။', en: 'High tides can wash coastal piles right back out to sea.' }, isRecommended: false },
        { id: 'c', emoji: '🥤', label: { my: 'တစ်ခါသုံး ပလတ်စတစ်တွေ ပိုသုံးမယ်', en: 'Keep using single-use plastic bags daily' }, conseq: { my: 'အမှိုက်လျှော့ချခြင်းက စုဆောင်းခြင်းထက် ပိုထိရောက်ပါတယ်။', en: 'Refusing single-use plastic keeps oceans clean at the source.' }, isRecommended: false }
      ]
    },
    reward: {
      title: { my: 'ဂုဏ်ယူပါတယ်! သမုဒ္ဒရာ ပလတ်စတစ် စုဆောင်းသူ', en: 'Well Done, Ocean Plastic Collector!' },
      takeaway: { my: 'ရေစီးကြောင်း ရူပဗေဒနဲ့ ပြန်လည်ဖန်တီးမှုက ပင်လယ်ပြာကြီးကို သန့်ရှင်းလှပစေပါတယ်။', en: 'Current physics cleans the sea, and upcycling turns waste into school benches.' }
    }
  })
];

export const PACK_A_IDS = MISSIONS.filter((m) => m.pack === 'A').map((m) => m.id);
export const PACK_B_IDS = MISSIONS.filter((m) => m.pack === 'B').map((m) => m.id);
export const PACK_C_IDS = MISSIONS.filter((m) => m.pack === 'C').map((m) => m.id);

export function getMissionById(id) {
  return MISSIONS.find((m) => m.id === id) || null;
}
