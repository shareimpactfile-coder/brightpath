// BrightPath (အလင်းလမ်း) — Telemetry-Aware Offline Bilingual AI Mentor
// 100% offline, zero dependencies, bilingual (my + en) FSM with live simulation diagnosis,
// weighted intent scoring, 3-tier per-stage hint escalation, 35-term STEM glossary, and cross-mission memory.
import { t } from './i18n.js';
import { speak, stopSpeaking, playSfx } from './audio.js';

export const AI_STATES = [
  'GREETING',
  'EXPLAIN_GOAL',
  'CONCEPT_SCIENCE',
  'HINT_TIER_1',
  'HINT_TIER_2',
  'HINT_TIER_3',
  'DIAGNOSE_MISTAKE',
  'REAL_WORLD_LINK',
  'GLOSSARY_LOOKUP',
  'ENCOURAGEMENT'
];

const AI_MEMORY_STORAGE_KEY = 'brightpath_ai_memory_v1';

export const STEM_GLOSSARY = [
  {
    id: 'voltage',
    aliases: ['voltage', 'volt', 'volts', 'v', 'ဗို့', 'ဗို့အား'],
    term: { en: 'Voltage (V)', my: 'ဗို့အား (Voltage)' },
    def: {
      en: 'Electrical pressure that pushes electric charges through a wire, like water pressure pushing water through a pipe.',
      my: 'ဝါယာကြိုးထဲတွင် လျှပ်စစ်စီးဆင်းစေရန် တွန်းပေးသော လျှပ်စစ်ဖိအားဖြစ်ပြီး ရေပိုက်ထဲက ရေဖိအားနှင့် တူပါသည်။'
    }
  },
  {
    id: 'current',
    aliases: ['current', 'amp', 'amps', 'ampere', 'amperage', 'လျှပ်စီး', 'လျှပ်စီးကြောင်း', 'အမ်ပီယာ'],
    term: { en: 'Electric Current (A)', my: 'လျှပ်စီးကြောင်း (Current)' },
    def: {
      en: 'The steady flow rate of electric charge moving through a closed circuit each second, measured in Amperes (A).',
      my: 'ပိတ်ထားသော ဆားကစ်ပတ်လမ်းထဲတွင် တစ်စက္ကန့်အတွင်း စီးဆင်းသွားသော လျှပ်စစ်ပမာဏဖြစ်ပြီး အမ်ပီယာ (A) ဖြင့် တိုင်းတာပါသည်။'
    }
  },
  {
    id: 'circuit',
    aliases: ['circuit', 'closed circuit', 'closed loop', 'ဆားကစ်', 'လျှပ်စစ်ပတ်လမ်း'],
    term: { en: 'Closed Circuit', my: 'လျှပ်စစ်ဆားကစ် (Circuit)' },
    def: {
      en: 'A complete unbroken path from a power source through wires and devices and back again so electricity can flow safely.',
      my: 'စွမ်းအင်အရင်းအမြစ်မှ မီးလုံး/ကိရိယာများဆီသို့ ဝါယာကြိုးဖြင့် မပြတ်တမ်း ပြန်လည်ဆက်သွယ်ထားသော လျှပ်စစ်လမ်းကြောင်းဖြစ်သည်။'
    }
  },
  {
    id: 'series',
    aliases: ['series', 'series circuit', 'တန်းဆက်'],
    term: { en: 'Series Connection', my: 'တန်းဆက်ချိတ်ဆက်မှု (Series)' },
    def: {
      en: 'Connecting components end-to-end along one single path; the same current flows through each, and voltages add up.',
      my: 'အစိတ်အပိုင်းများကို လမ်းကြောင်းတစ်ခုတည်းပေါ် တန်းစီဆက်ခြင်းဖြစ်ပြီး တစ်ခုပြတ်ပါက အားလုံးရပ်သွားပါသည်။'
    }
  },
  {
    id: 'parallel',
    aliases: ['parallel', 'parallel circuit', 'ပြိုင်ဆက်'],
    term: { en: 'Parallel Connection', my: 'ပြိုင်ဆက်ချိတ်ဆက်မှု (Parallel)' },
    def: {
      en: 'Connecting devices on separate side-by-side branches so each gets full voltage and keeps working if another branch is switched off.',
      my: 'လမ်းကြောင်းခွဲများဖြင့် ယှဉ်တွဲဆက်ခြင်းဖြစ်ပြီး တစ်ခုပိတ်ထားသော်လည်း ကျန်အစိတ်အပိုင်းများ ဗို့အားအပြည့်ဖြင့် ဆက်အလုပ်လုပ်နိုင်သည်။'
    }
  },
  {
    id: 'battery_capacity',
    aliases: ['battery capacity', 'capacity', 'amp hour', 'mah', 'wh', 'kwh', 'lifepo4', 'ဘက်ထရီသိုလှောင်အား', 'ဘက်ထရီ'],
    term: { en: 'Battery Capacity', my: 'ဘက်ထရီ သိုလှောင်အား (Capacity)' },
    def: {
      en: 'How much electrical energy a battery can store and deliver before needing a recharge, measured in Wh or Ah.',
      my: 'ဘက်ထရီတစ်လုံးသည် အားပြန်မသွင်းမီ လျှပ်စစ်စွမ်းအင် မည်မျှသိမ်းဆည်းပေးနိုင်ကြောင်း ပြသသော ပမာဏ (Wh / Ah) ဖြစ်သည်။'
    }
  },
  {
    id: 'charge_controller',
    aliases: ['charge controller', 'controller', 'mppt', 'pwm', 'ထိန်းချုပ်စက်', 'ဓာတ်အားထိန်း'],
    term: { en: 'Charge Controller', my: 'ဓာတ်အားထိန်းကိရိယာ (Charge Controller)' },
    def: {
      en: 'A smart protector between a solar panel and battery that stops overcharging by day and prevents reverse drain at night.',
      my: 'နေ့ခင်းတွင် ဘက်ထရီအားလွန်ခြင်းနှင့် ညဘက်တွင် အားပြန်စီးထွက်ခြင်းမှ ကာကွယ်ပေးသော ဦးနှောက်ကိရိယာဖြစ်သည်။'
    }
  },
  {
    id: 'solar_irradiance',
    aliases: ['solar irradiance', 'irradiance', 'sunlight', 'photons', 'နေရောင်ခြည်စွမ်းအင်', 'နေရောင်ခြည်'],
    term: { en: 'Solar Irradiance', my: 'နေရောင်ခြည် စွမ်းအင်သိပ်သည်းမှု (Solar Irradiance)' },
    def: {
      en: 'The amount of sunlight power hitting each square meter of a solar panel; brighter, unshaded sun produces higher current.',
      my: 'ဆိုလာပြားမျက်နှာပြင်တစ်ယူနစ်ပေါ် ကျရောက်သော နေရောင်ခြည်စွမ်းအားဖြစ်ပြီး အရိပ်မရှိလေ လျှပ်စစ်ပိုထွက်လေဖြစ်သည်။'
    }
  },
  {
    id: 'microgrid',
    aliases: ['microgrid', 'grid', 'လျှပ်စစ်ကွန်ရက်'],
    term: { en: 'Microgrid', my: 'အသေးစား လျှပ်စစ်ကွန်ရက် (Microgrid)' },
    def: {
      en: 'A local mini power network linking solar panels, batteries, and vital buildings like clinics and schools independently.',
      my: 'ဆိုလာပြား၊ ဘက်ထရီနှင့် ဆေးခန်း/ကျောင်းတို့ကို ဒေသအလိုက် ချိတ်ဆက်ပေးထားသော ကိုယ်ပိုင်လျှပ်စစ်ကွန်ရက်ဖြစ်သည်။'
    }
  },
  {
    id: 'turbidity',
    aliases: ['turbidity', 'ntu', 'cloudy water', 'muddy', 'ရေနောက်ကျိမှု', 'နောက်ကျိ'],
    term: { en: 'Turbidity (NTU)', my: 'ရေနောက်ကျိမှု (Turbidity)' },
    def: {
      en: 'How cloudy or muddy water looks from suspended silt and tiny particles; high turbidity blocks UV sunlight from killing germs.',
      my: 'ရေထဲတွင် ရွှံ့နှင့် အမှုန်အမွှားများ ရောနှောနေသည့် အနောက်အကြည်အတိုင်းအတာဖြစ်ပြီး များလွန်းပါက UV ပိုးသတ်မှုကို ကာထားတတ်သည်။'
    }
  },
  {
    id: 'filtration',
    aliases: ['filtration', 'filter', 'bio-sand', 'biosand', 'charcoal', 'ရေစစ်', 'စစ်ထုတ်'],
    term: { en: 'Filtration', my: 'ရေစစ်ထုတ်ခြင်း (Filtration)' },
    def: {
      en: 'Passing dirty water through layers like fine sand, charcoal, and gravel to trap mud, debris, and many microbes.',
      my: 'သဲအနု၊ မီးသွေးနှင့် ကျောက်စရစ်အလွှာများကို ဖြတ်သန်းစေပြီး ရေထဲမှ အညစ်အကြေးနှင့် အနံ့များကို ဖယ်ရှားခြင်းဖြစ်သည်။'
    }
  },
  {
    id: 'uv_disinfection',
    aliases: ['uv disinfection', 'uv', 'sodis', 'ultraviolet', 'ခရမ်းလွန်', 'uv ပိုးသတ်'],
    term: { en: 'UV Disinfection (SODIS)', my: 'နေရောင်ခြည် UV ပိုးသတ်ခြင်း' },
    def: {
      en: 'Using ultraviolet sunlight rays in clear water to damage bacteria and virus DNA so the water becomes safe to drink.',
      my: 'ကြည်လင်သော ရေထဲသို့ နေရောင်ခြည် UV ဖြတ်သန်းစေပြီး ရောဂါပိုးမွှားများ ပွားများခြင်းမရှိအောင် ဖျက်ဆီးသည့်နည်းဖြစ်သည်။'
    }
  },
  {
    id: 'ph',
    aliases: ['ph', 'acidity', 'alkaline', 'acid', 'အချဉ်အငန်'],
    term: { en: 'pH Level', my: 'pH အချဉ်အငန်တန်ဖိုး' },
    def: {
      en: 'A 0–14 scale showing if water is acidic (<7), neutral (7), or alkaline (>7); safe drinking water is usually near 6.5–8.5.',
      my: 'ရေသည် အချဉ်ဓာတ် (<7)၊ ကြားနေ (7) သို့မဟုတ် အငန်ဓာတ် (>7) ရှိမရှိ တိုင်းတာသည့်စကေးဖြစ်ပြီး သောက်ရေသန့်သည် 6.5–8.5 ကြား ရှိသင့်သည်။'
    }
  },
  {
    id: 'chlorination',
    aliases: ['chlorine', 'chlorination', 'ကလိုရင်း'],
    term: { en: 'Safe Chlorination', my: 'ကလိုရင်းဖြင့် ပိုးသတ်ခြင်း' },
    def: {
      en: 'Adding a tiny, exact measured drop of chlorine to clean water to neutralize invisible waterborne germs safely.',
      my: 'ရေထဲရှိ မျက်စိဖြင့်မမြင်ရသော ဘက်တီးရီးယားပိုးမွှားများကို သတ်ရန် ကလိုရင်းကို တိကျသောအချိုးအစားဖြင့် ထည့်သွင်းခြင်းဖြစ်သည်။'
    }
  },
  {
    id: 'hydration',
    aliases: ['hydration', 'dehydration', 'rehydration', 'ရေဓာတ်', 'ရေဓာတ်ခန်းခြောက်'],
    term: { en: 'Hydration', my: 'ခန္ဓာကိုယ် ရေဓာတ် (Hydration)' },
    def: {
      en: 'Keeping enough water and vital salts inside the body so blood, muscles, and cells work properly, especially during fever.',
      my: 'အဖျားရှိချိန် သို့မဟုတ် ဝမ်းလျှောချိန်တွင် ခန္ဓာကိုယ်ထဲ၌ ရေနှင့် ဆားဓာတ်များ လုံလောက်စွာ ရှိနေစေရန် ထိန်းသိမ်းခြင်းဖြစ်သည်။'
    }
  },
  {
    id: 'ors',
    aliases: ['ors', 'oral rehydration', 'ဓာတ်ဆား', 'ဓာတ်ဆားရည်'],
    term: { en: 'Oral Rehydration Solution (ORS)', my: 'ဓာတ်ဆားရည် (ORS)' },
    def: {
      en: 'A life-saving mix of 1 L clean water, ½ spoon salt, and 6 spoons sugar that helps the gut absorb water rapidly.',
      my: 'ရေသန့် ၁ လီတာ၊ ဆား ၁/၂ ဇွန်းနှင့် သကြား ၆ ဇွန်း အချိုးတိကျစွာ ဖျော်စပ်ထားသော အသက်ကယ်ရေဓာတ်ဖြည့်အရည်ဖြစ်သည်။'
    }
  },
  {
    id: 'calorie',
    aliases: ['calorie', 'calories', 'kcal', 'nutrition', 'ကယ်လိုရီ', 'အာဟာရ'],
    term: { en: 'Calorie (Food Energy)', my: 'ကယ်လိုရီ (အစားအစာ စွမ်းအင်)' },
    def: {
      en: 'A unit measuring how much energy food gives your body to breathe, grow, run, and recover from illness.',
      my: 'အစားအစာမှ ခန္ဓာကိုယ်ကြီးထွားရန်နှင့် လှုပ်ရှားနိုင်ရန် ရရှိသော စွမ်းအင်ပမာဏကို တိုင်းတာသည့် ယူနစ်ဖြစ်သည်။'
    }
  },
  {
    id: 'fever',
    aliases: ['fever', 'temperature', 'thermometer', '38.8', 'အဖျား', 'ကိုယ်အပူချိန်'],
    term: { en: 'Fever & Temperature', my: 'ကိုယ်အပူချိန်နှင့် အဖျား' },
    def: {
      en: 'A body temperature above normal (~37°C) as the immune system fights infection; cooling and fluids help recovery.',
      my: 'ခန္ဓာကိုယ်က ရောဂါပိုးကို တိုက်ထုတ်ချိန်တွင် ပုံမှန် 37°C ထက် အပူချိန်မြင့်တက်လာခြင်းဖြစ်ပြီး ရေဓာတ်ပြန်ဖြည့်ရန် လိုအပ်ပါသည်။'
    }
  },
  {
    id: 'orbit',
    aliases: ['orbit', 'orbital', 'satellite', 'ပတ်လမ်း', 'ဂြိုဟ်ပတ်လမ်း'],
    term: { en: 'Orbit', my: 'ဂြိုဟ်ပတ်လမ်း (Orbit)' },
    def: {
      en: 'A curved path around Earth where forward sideways speed balances gravity’s inward pull so a spacecraft keeps circling without falling.',
      my: 'ကမ္ဘာ့ဆွဲငင်အားနှင့် ဘေးတိုက်အမြန်နှုန်းတို့ ဟန်ချက်ညီသဖြင့် ယာဉ် သို့မဟုတ် ဂြိုဟ်တုက ပြုတ်မကျဘဲ လှည့်ပတ်နေသော လမ်းကြောင်းဖြစ်သည်။'
    }
  },
  {
    id: 'velocity',
    aliases: ['velocity', 'speed', 'momentum', 'အလျင်', 'အမြန်နှုန်း'],
    term: { en: 'Velocity', my: 'အလျင် (Velocity)' },
    def: {
      en: 'Both how fast an object moves and the exact direction it is traveling.',
      my: 'အရာဝတ္ထုတစ်ခု ရွေ့လျားနေသော အမြန်နှုန်းသာမက ဦးတည်ရာအရပ်မျက်နှာကိုပါ တွဲဖက်ဖော်ပြသော တိုင်းတာမှုဖြစ်သည်။'
    }
  },
  {
    id: 'gravity',
    aliases: ['gravity', 'gravitational', 'ဆွဲငင်အား'],
    term: { en: 'Gravity', my: 'ဆွဲငင်အား (Gravity)' },
    def: {
      en: 'The invisible pulling force between objects with mass that keeps feet on Earth and curves rockets into orbit.',
      my: 'ဒြပ်ထုရှိသော အရာဝတ္ထုများကြား အပြန်အလှန် ဆွဲငင်သော အားဖြစ်ပြီး ကမ္ဘာမြေပေါ် မြဲနေစေကာ ဒုံးပျံလမ်းကြောင်းကို ကွေးညွတ်စေသည်။'
    }
  },
  {
    id: 'thrust',
    aliases: ['thrust', 'propulsion', 'fuel thrust', 'တွန်းကန်အား'],
    term: { en: 'Rocket Thrust', my: 'တွန်းကန်အား (Thrust)' },
    def: {
      en: 'The pushing force created when rocket engines blast exhaust backward, propelling the craft forward and upward.',
      my: 'ဒုံးပျံအင်ဂျင်မှ မီးခိုးဓာတ်ငွေ့များ အနောက်သို့ မှုတ်ထုတ်ခြင်းကြောင့် ယာဉ်ကို အရှေ့/အပေါ်သို့ တွန်းတင်ပေးသော အားဖြစ်သည်။'
    }
  },
  {
    id: 'trajectory',
    aliases: ['trajectory', 'angle', 'parabola', 'လမ်းကြောင်း'],
    term: { en: 'Trajectory', my: 'ပျံသန်းမှုလမ်းကြောင်း (Trajectory)' },
    def: {
      en: 'The curved path an object follows through air or space under the combined effect of launch angle, thrust, and gravity.',
      my: 'ပစ်လွှတ်ထောင့်၊ တွန်းကန်အားနှင့် ဆွဲငင်အားတို့ကြောင့် အရာဝတ္ထုတစ်ခု ဖြတ်သန်းသွားသော မျဉ်းကွေးလမ်းကြောင်းဖြစ်သည်။'
    }
  },
  {
    id: 'resonance',
    aliases: ['resonance', 'sway', 'vibration', 'damper', 'ပဲ့တင်', 'တုန်ခါ'],
    term: { en: 'Structural Resonance', my: 'ပဲ့တင်လှိုင်း တုန်ခါမှု (Resonance)' },
    def: {
      en: 'When earthquake wave frequency matches a building’s natural sway, amplifying shaking unless cross-braces or dampers absorb it.',
      my: 'ငလျင်လှိုင်းနှင့် အဆောက်အအုံ၏ သဘာဝတုန်ခါနှုန်း ထပ်တူကျသွားပြီး အဆောက်အအုံ ပိုမိုပြင်းထန်စွာ ယိမ်းထိုးတတ်သည့် ဖြစ်စဉ်ဖြစ်သည်။'
    }
  },
  {
    id: 'foundation',
    aliases: ['foundation', 'bedrock', 'pilings', 'အုတ်မြစ်'],
    term: { en: 'Deep Foundation', my: 'အဆောက်အအုံ အုတ်မြစ် (Foundation)' },
    def: {
      en: 'Strong underground pillars anchored down to solid bedrock so a building stays stable even when soft surface soil shakes.',
      my: 'မြေအောက်ရှိ မာကျောသော ကျောက်လွှာအထိ စိုက်ထူထားသော အောက်ခံတိုင်များဖြစ်ပြီး အပေါ်ယံမြေပျော့လှုပ်ခါချိန်၌ပင် မြဲမြံစေသည်။'
    }
  },
  {
    id: 'liquefaction',
    aliases: ['liquefaction', 'soft mud', 'loose sand', 'မြေသားအရည်ပျော်'],
    term: { en: 'Soil Liquefaction', my: 'မြေသားအရည်ပျော် ပျော့ပြောင်းမှု' },
    def: {
      en: 'When intense shaking turns wet, loose sand into a liquid-like mud that cannot support shallow walls.',
      my: 'ငလျင်ပြင်းထန်စွာ လှုပ်ခါချိန်တွင် ရေစိုနေသော သဲပွမြေလွှာသည် ရွှံ့ရည်ကဲ့သို့ ပျော့ပြောင်းသွားပြီး အုတ်မြစ်တိမ်များ နစ်မြုပ်စေတတ်သည်။'
    }
  },
  {
    id: 'buoyancy',
    aliases: ['buoyancy', 'float', 'floating', 'archimedes', 'ပေါလော', 'ရေပေါ်'],
    term: { en: 'Buoyancy', my: 'ရေပေါ်ပေါလောပေါ်နိုင်စွမ်း (Buoyancy)' },
    def: {
      en: 'The upward push of water on a submerged object; if the upward push equals the object’s weight, it floats.',
      my: 'ရေထဲရှိ အရာဝတ္ထုကို ရေက အပေါ်သို့ ပြန်တွန်းတင်ပေးသော အားဖြစ်ပြီး အလေးချိန်နှင့် ညီမျှပါက ရေပေါ်ပေါလောပေါ်နိုင်သည်။'
    }
  },
  {
    id: 'pressure',
    aliases: ['pressure', 'kpa', 'penstock', 'ဖိအား'],
    term: { en: 'Fluid Pressure (kPa)', my: 'အရည်/လေ ဖိအား (Pressure)' },
    def: {
      en: 'Force packed onto an area by water height or gas; enough pressure spins hydro turbines, while excess pressure risks bursting pipes.',
      my: 'ရေထုအမြင့် သို့မဟုတ် လေကြောင့် မျက်နှာပြင်တစ်ခုပေါ် သက်ရောက်သော တွန်းအားဖြစ်ပြီး များလွန်းပါက ပိုက်ပေါက်စေနိုင်သည်။'
    }
  },
  {
    id: 'turbine',
    aliases: ['turbine', 'pelton', 'generator', 'တာဘိုင်'],
    term: { en: 'Hydro Turbine', my: 'ရေအားတာဘိုင် (Turbine)' },
    def: {
      en: 'A spinning wheel pushed by flowing water or wind that turns a generator to create electricity.',
      my: 'ရေစီးအား သို့မဟုတ် လေအားဖြင့် လည်ပတ်ပြီး မီးစက်မှတစ်ဆင့် လျှပ်စစ်စွမ်းအင် ထုတ်လုပ်ပေးသော ဘီးစက်ဖြစ်သည်။'
    }
  },
  {
    id: 'frequency',
    aliases: ['frequency', 'hz', 'hertz', '50hz', 'ကြိမ်နှုန်း'],
    term: { en: 'AC Frequency (Hz)', my: 'လျှပ်စစ်ကြိမ်နှုန်း (Frequency)' },
    def: {
      en: 'How many cycles per second an alternating power grid runs (50 Hz in Myanmar); keeping it steady protects medical gear.',
      my: 'တစ်စက္ကန့်အတွင်း လျှပ်စစ်လှိုင်း ပြောင်းလဲမှုအကြိမ်ရေ (မြန်မာတွင် 50 Hz) ဖြစ်ပြီး တည်ငြိမ်မှ စက်ပစ္စည်းများ ဘေးကင်းသည်။'
    }
  },
  {
    id: 'compost',
    aliases: ['compost', 'humus', 'organic', 'မြေဆွေး'],
    term: { en: 'Compost', my: 'သဘာဝမြေဆွေး (Compost)' },
    def: {
      en: 'Nutrient-rich soil food made by decomposing dry leaves and kitchen fruit scraps naturally.',
      my: 'သစ်ရွက်ခြောက်နှင့် ဟင်းသီးဟင်းရွက်အခွံများကို သဘာဝအတိုင်း ဆွေးမြေ့စေပြီး မြေဆီသြဇာ ကောင်းမွန်အောင် ဖန်တီးထားသော မြေသြဇာဖြစ်သည်။'
    }
  },
  {
    id: 'photosynthesis',
    aliases: ['photosynthesis', 'chlorophyll', 'အလင်းမှီအစာချက်'],
    term: { en: 'Photosynthesis', my: 'အလင်းမှီအစာချက်ခြင်း' },
    def: {
      en: 'How green plants use sunlight, water, and carbon dioxide to make food and release fresh oxygen.',
      my: 'အပင်စိမ်းများက နေရောင်ခြည်၊ ရေနှင့် ကာဗွန်ဒိုင်အောက်ဆိုက်ကို အသုံးပြု၍ အစာချက်လုပ်ပြီး အောက်ဆီဂျင် ထုတ်လွှတ်ပေးသည့် ဖြစ်စဉ်ဖြစ်သည်။'
    }
  },
  {
    id: 'ecosystem',
    aliases: ['ecosystem', 'habitat', 'reforestation', 'ဂေဟစနစ်'],
    term: { en: 'Ecosystem', my: 'ဂေဟစနစ် (Ecosystem)' },
    def: {
      en: 'A connected community of plants, animals, soil, water, and people depending on each other in balance.',
      my: 'အပင်၊ တိရစ္ဆာန်၊ မြေဆီလွှာ၊ ရေနှင့် လူသားများ အပြန်အလှန် မှီခိုဟန်ချက်ညီစွာ ရှင်သန်နေသော သဘာဝပတ်ဝန်းကျင်စနစ်ဖြစ်သည်။'
    }
  },
  {
    id: 'sensor',
    aliases: ['sensor', 'probe', 'gauge', 'meter', 'အာရုံခံ'],
    term: { en: 'Sensor', my: 'အာရုံခံကိရိယာ (Sensor)' },
    def: {
      en: 'A device that measures real-world signals like temperature, water level, light, or vibration so engineers or robots can act.',
      my: 'အပူချိန်၊ ရေမြင့်တက်မှု၊ အလင်း သို့မဟုတ် တုန်ခါမှုကဲ့သို့ ပြင်ပအချက်အလက်များကို တိုင်းတာသတင်းပို့ပေးသော ကိရိယာဖြစ်သည်။'
    }
  },
  {
    id: 'algorithm',
    aliases: ['algorithm', 'code', 'loop', 'logic', 'ကုဒ်', 'အစီအစဉ်'],
    term: { en: 'Algorithm', my: 'အယ်လ်ဂိုရီသမ် (Algorithm)' },
    def: {
      en: 'A clear, ordered step-by-step set of instructions that tells a robot or computer exactly how to solve a task.',
      my: 'စက်ရုပ် သို့မဟုတ် ကွန်ပျူတာကို ပြဿနာတစ်ခု ဖြေရှင်းနိုင်ရန် အစီအစဉ်တကျ ရေးသားပေးထားသော ညွှန်ကြားချက်အဆင့်ဆင့်ဖြစ်သည်။'
    }
  },
  {
    id: 'resistance',
    aliases: ['resistance', 'ohm', 'resistor', 'ခုခံအား'],
    term: { en: 'Electrical Resistance', my: 'လျှပ်စစ်ခုခံအား (Resistance)' },
    def: {
      en: 'How strongly a material slows down electric current; thin or damaged wires have high resistance and waste energy as heat.',
      my: 'လျှပ်စီးကြောင်း စီးဆင်းမှုကို တားဆီးခုခံသော ဂုဏ်သတ္တိဖြစ်ပြီး ခုခံအားများပါက အပူအဖြစ် စွမ်းအင်ဆုံးရှုံးတတ်သည်။'
    }
  }
];

const DEFAULT_HUB_CONTEXT = {
  missionId: null,
  conceptTag: 'offline_ecosystem',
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
    my: 'မစ်ရှင်ကတ်တစ်ခုကို နှိပ်ပြီး ဇာတ်လမ်းအစကို ဖတ်ပါ (သို့) 🔊 ခလုတ်နှိပ်၍ နားထောင်ပါ။',
    en: 'Tap any mission card to begin its story, or tap 🔊 on any card to hear it read aloud.'
  },
  hintTier2: {
    my: 'သူငယ်ချင်းများထံမှ Pack B နဲ့ C (နောက်ထပ် မစ်ရှင် ၂၀) ကို အော့ဖ်လိုင်းမျှဝေသွင်းပြီး ၃၀/၃၀ ပြည့်အောင် ဖွင့်နိုင်ပါတယ်။',
    en: 'Open "Share Offline" to export your 10 missions or import Packs B & C from friends to unlock all 30/30 missions.'
  },
  hintTier3: {
    my: '၁) မစ်ရှင်တစ်ခုကစား၍ ⭐ စုပါ → ၂) ၂၀ ⭐ ပြည့်လျှင် မုန့်ဆိုင်မှ SNACK-XXXC ကူပွန်ထုတ်ပါ → ၃) "Get New Packs" မှ စာအုပ်/မစ်ရှင်အသစ်များ ဒေါင်းလုဒ်ဆွဲ၍ .bpack.json ဖြင့် မျှဝေပါ။',
    en: '1) Complete a mission to earn ⭐ → 2) Redeem 20 ⭐ in Snack Shop for an offline SNACK-XXXC voucher → 3) Download extra packs in Get New Packs and share via .bpack.json.'
  },
  realWorld: {
    my: 'ဒီအက်ပ်ဟာ အင်တာနက်မရှိဘဲ လေယာဉ်မုဒ်မှာပါ ၁၀၀% အလုပ်လုပ်တာကြောင့် နေရာမရွေး သင်ယူနိုင်ပါတယ်။',
    en: 'Everything runs 100% offline in Airplane Mode so children anywhere can build future STEM skills and empathy.'
  },
  mistakes: {},
  customIntents: [],
  relatedConcepts: [],
  diagnose: null
};

const INTENT_RULES = [
  {
    intent: 'why_failed',
    state: 'DIAGNOSE_MISTAKE',
    weight: 1.35,
    keywords: [
      'why failed', 'why did', 'error', 'wrong', 'mistake', 'broken', 'stuck', 'fail', 'burst',
      'why not', 'problem', 'diagnose', 'fix', 'not working', 'crash', 'overflow',
      'ဘာလို့', 'ဘာကြောင့်မရ', 'အမှား', 'မှား', 'မရဘူး', 'ပျက်', 'ပြဿနာ', 'ဘာဖြစ်', 'စစ်ဆေး', 'ပိတ်', 'ပေါက်'
    ]
  },
  {
    intent: 'glossary_lookup',
    state: 'GLOSSARY_LOOKUP',
    weight: 1.3,
    keywords: [
      'what is', 'what does', 'define', 'definition', 'meaning of', 'glossary', 'explain term',
      'ဆိုတာဘာလဲ', 'ဆိုတာ ဘာလဲ', 'အဓိပ္ပာယ်', 'ဝေါဟာရ', 'ဘာကိုခေါ်'
    ]
  },
  {
    intent: 'next_step',
    state: 'HINT_TIER_1',
    weight: 1.15,
    keywords: [
      'next', 'next step', 'step', 'how', 'hint', 'help', 'clue', 'guide', 'tip', 'answer',
      'tell me', 'what do i do', 'more hint', 'still stuck',
      'ဘယ်လို', 'မသိ', 'အဖြေ', 'အရိပ်အမြွက်', 'ကူညီ', 'နည်းလမ်း', 'လမ်းညွှန်', 'ဘာလုပ်', 'နောက်တစ်ဆင့်', 'အတိအကျ', 'ထပ်ပြော'
    ]
  },
  {
    intent: 'science_concept',
    state: 'CONCEPT_SCIENCE',
    weight: 1.1,
    keywords: [
      'science', 'why', 'physics', 'chemistry', 'concept', 'principle', 'formula', 'work',
      'volt', 'voltage', 'water', 'energy', 'ratio', 'orbit',
      'သိပ္ပံ', 'ဘာကြောင့်', 'သဘောတရား', 'ရူပဗေဒ', 'ဓာတု', 'အချိုး', 'ဗို့', 'ရေ', 'စွမ်းအင်'
    ]
  },
  {
    intent: 'real_world',
    state: 'REAL_WORLD_LINK',
    weight: 1.1,
    keywords: [
      'real', 'world', 'example', 'life', 'village', 'community', 'earth', 'matter', 'myanmar',
      'လက်တွေ့', 'တကယ့်ဘဝ', 'ဥပမာ', 'ရွာ', 'ကမ္ဘာ', 'အသုံးဝင်'
    ]
  },
  {
    intent: 'encouragement',
    state: 'ENCOURAGEMENT',
    weight: 1.05,
    keywords: [
      'tired', 'hard', 'difficult', 'give up', 'cant', "can't", 'scared', 'encourage', 'motivate', 'good job',
      'ခက်', 'ပင်ပန်း', 'မလုပ်တတ်', 'အားပေး', 'ကြိုးစား', 'တော်'
    ]
  },
  {
    intent: 'explain_goal',
    state: 'EXPLAIN_GOAL',
    weight: 1.0,
    keywords: [
      'goal', 'objective', 'mission', 'start', 'task', 'purpose',
      'ရည်ရွယ်ချက်', 'ပန်းတိုင်', 'စမလဲ'
    ]
  },
  {
    intent: 'greeting',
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

function loadMemoryStore() {
  try {
    const raw = window.localStorage.getItem(AI_MEMORY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveMemoryStore(store) {
  try {
    window.localStorage.setItem(AI_MEMORY_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage limits
  }
}

function findGlossaryMatch(queryText) {
  const q = String(queryText || '').toLowerCase().trim();
  if (!q) return null;

  let bestEntry = null;
  let bestScore = 0;

  for (const entry of STEM_GLOSSARY) {
    let score = 0;
    for (const alias of entry.aliases) {
      const a = alias.toLowerCase();
      if (!a) continue;
      if (q === a) {
        score = Math.max(score, a.length + 20);
      } else if (a.length <= 2) {
        const re = new RegExp(`(^|[^a-z0-9])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
        if (re.test(q)) score = Math.max(score, a.length + 4);
      } else if (q.includes(a)) {
        score = Math.max(score, a.length + (q.includes('what is') || q.includes('ဆိုတာဘာလဲ') ? 8 : 2));
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }
  return bestEntry;
}

class BrightPathAIMentor {
  constructor() {
    this.lang = 'my';
    this.activeProfileId = null;
    this.fsmState = 'GREETING';
    this.context = DEFAULT_HUB_CONTEXT;
    this.telemetry = { stage: 0, metrics: {}, lastError: null, mistakeCount: 0 };
    this.hasAlertDot = false;
    this.isOpen = false;
    this.hintTiersByKey = new Map();
    this.activeGlossaryEntry = null;
    this.currentReplyText = '';
    this.typeTimer = null;
    this.dom = null;
  }

  getHintKey(stageOverride = null) {
    const mid = this.context?.missionId || 'hub';
    const stg = stageOverride !== null ? stageOverride : (this.telemetry?.stage || 0);
    return `${mid}::${stg}`;
  }

  getCurrentHintTier() {
    return this.hintTiersByKey.get(this.getHintKey()) || 1;
  }

  setCurrentHintTier(tier) {
    const clamped = Math.max(1, Math.min(3, Number(tier) || 1));
    this.hintTiersByKey.set(this.getHintKey(), clamped);
    return clamped;
  }

  setActiveProfile(profileId) {
    this.activeProfileId = profileId || null;
  }

  recordMasteredConcept(profileId, conceptTag, meta = {}) {
    const pid = profileId || this.activeProfileId;
    if (!pid || !conceptTag) return;
    const store = loadMemoryStore();
    if (!store[pid] || typeof store[pid] !== 'object') {
      store[pid] = { concepts: {} };
    }
    if (!store[pid].concepts || typeof store[pid].concepts !== 'object') {
      store[pid].concepts = {};
    }
    store[pid].concepts[conceptTag] = {
      missionId: meta.missionId || null,
      title: meta.title || null,
      learnedAt: Date.now()
    };
    saveMemoryStore(store);
  }

  getMasteredConcepts(profileId = this.activeProfileId) {
    if (!profileId) return {};
    const store = loadMemoryStore();
    return store[profileId]?.concepts || {};
  }

  findCrossMissionBridge() {
    const ctx = this.context;
    if (!ctx || !Array.isArray(ctx.relatedConcepts) || ctx.relatedConcepts.length === 0) return '';
    const mastered = this.getMasteredConcepts();
    for (const rel of ctx.relatedConcepts) {
      if (rel && rel.tag && mastered[rel.tag]) {
        const rec = mastered[rel.tag];
        if (rec.missionId && rec.missionId === ctx.missionId) continue;
        const msg = pick(rel.linkText, this.lang);
        if (msg) return msg;
      }
    }
    return '';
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
      customIntents: Array.isArray(config.customIntents) ? config.customIntents : [],
      relatedConcepts: Array.isArray(config.relatedConcepts) ? config.relatedConcepts : [],
      diagnose: typeof config.diagnose === 'function' ? config.diagnose : null
    };
    this.telemetry = { stage: 1, metrics: {}, lastError: null, mistakeCount: 0 };
    this.activeGlossaryEntry = null;
    this.hasAlertDot = false;
    this.fsmState = 'GREETING';
    this.syncUiLabels();
    this.showStateMessage('GREETING', false);
  }

  reportState({ stage, metrics = null, lastError = null, mistakeCount = 0 } = {}) {
    this.initDom();
    if (typeof stage !== 'undefined' && stage !== null) {
      this.telemetry.stage = stage;
    }
    if (metrics && typeof metrics === 'object') {
      this.telemetry.metrics = { ...this.telemetry.metrics, ...metrics };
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
    this.telemetry = { stage: 0, metrics: {}, lastError: null, mistakeCount: 0 };
    this.activeGlossaryEntry = null;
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

  runDiagnoseRule() {
    const ctx = this.context || DEFAULT_HUB_CONTEXT;
    if (typeof ctx.diagnose === 'function') {
      try {
        const res = ctx.diagnose(this.telemetry.metrics || {}, this.lang, this.telemetry);
        const text = pick(res, this.lang);
        if (text) return text;
      } catch {
        // Fallback safely to error/hints below
      }
    }
    return '';
  }

  buildWalkthroughTier3() {
    const lang = this.lang;
    const ctx = this.context || DEFAULT_HUB_CONTEXT;
    const explicit = pick(ctx.hintTier3, lang);
    if (explicit) return explicit;
    const t2 = pick(ctx.hintTier2, lang) || pick(ctx.hintTier1, lang);
    const goal = pick(ctx.goal, lang);
    return lang === 'my'
      ? `အဆင့်ဆင့် လမ်းညွှန်: ၁) ${goal} ၂) ${t2}`
      : `Step-by-step walkthrough: 1) ${goal} 2) ${t2}`;
  }

  buildGlossaryReply(entry = this.activeGlossaryEntry) {
    const lang = this.lang;
    if (entry) {
      const term = pick(entry.term, lang);
      const def = pick(entry.def, lang);
      return `📘 ${term}: ${def}`;
    }
    // Suggest 4 relevant terms for the user to ask about
    const sample = STEM_GLOSSARY.slice(0, 5).map((e) => pick(e.term, lang)).join(' • ');
    return lang === 'my'
      ? `သိပ္ပံဝေါဟာရ ၃၆ ခုထဲမှ မေးမြန်းနိုင်ပါတယ် (ဥပမာ: "ဗို့အား ဆိုတာဘာလဲ" သို့ "What is turbidity?"): ${sample}`
      : `Ask "what is <term>" for any of 36 offline STEM terms (e.g. "what is voltage" or "what is turbidity"): ${sample}`;
  }

  buildReplyForState(state) {
    const lang = this.lang;
    const ctx = this.context || DEFAULT_HUB_CONTEXT;
    const title = pick(ctx.title, lang);
    const bridge = this.findCrossMissionBridge();

    switch (state) {
      case 'GREETING': {
        if (ctx.missionId) {
          const base = lang === 'my'
            ? `မင်္ဂလာပါ! "${title}" မစ်ရှင်မှာ အတူစူးစမ်းကြရအောင်။ ဘယ်နေရာမဆို "ဘာလို့"၊ "ဘယ်လို" ဒါမှမဟုတ် "<ဝေါဟာရ> ဆိုတာဘာလဲ" လို့ မေးနိုင်ပါတယ်။`
            : `Hello! Let's explore "${title}" together. Ask "why", "how", "what is <term>", or tap a quick chip anytime!`;
          return bridge ? `${base} 🔗 ${bridge}` : base;
        }
        return lang === 'my'
          ? 'မင်္ဂလာပါ! BrightPath အော့ဖ်လိုင်း AI ဆရာလေးပါ။ မစ်ရှင်တွေ၊ သိပ္ပံဝေါဟာရ ၃၆ ခုနဲ့ အော့ဖ်လိုင်းမျှဝေနည်းတွေကို မေးမြန်းနိုင်ပါတယ်။'
          : 'Hello! I am your offline BrightPath mentor. Ask about missions, any of 36 STEM glossary terms, or offline sharing!';
      }

      case 'EXPLAIN_GOAL':
        return pick(ctx.goal, lang);

      case 'CONCEPT_SCIENCE': {
        const concept = pick(ctx.scienceConcept, lang);
        return bridge ? `${concept} 🔗 ${bridge}` : concept;
      }

      case 'HINT_TIER_1':
        return `${lang === 'my' ? '💡 [အရိပ်အမြွက် ၁/၃]' : '💡 [Hint 1/3]'} ${pick(ctx.hintTier1, lang)}`;

      case 'HINT_TIER_2': {
        const diag = this.runDiagnoseRule();
        const t2 = pick(ctx.hintTier2, lang) || pick(ctx.hintTier1, lang);
        const body = diag ? `${diag} ${t2}` : t2;
        return `${lang === 'my' ? '🔎 [အရိပ်အမြွက် ၂/၃]' : '🔎 [Hint 2/3]'} ${body}`;
      }

      case 'HINT_TIER_3': {
        const diag = this.runDiagnoseRule();
        const t3 = this.buildWalkthroughTier3();
        const body = diag ? `${diag} ${t3}` : t3;
        return `${lang === 'my' ? '🧭 [အဆင့်ဆင့် လမ်းညွှန် ၃/၃]' : '🧭 [Walkthrough 3/3]'} ${body}`;
      }

      case 'DIAGNOSE_MISTAKE': {
        const diag = this.runDiagnoseRule();
        if (diag) {
          return bridge && this.telemetry.mistakeCount >= 2 ? `${diag} 🔗 ${bridge}` : diag;
        }
        const errCode = this.telemetry.lastError;
        if (errCode && ctx.mistakes && ctx.mistakes[errCode]) {
          return pick(ctx.mistakes[errCode], lang);
        }
        if (this.telemetry.mistakeCount >= 2 || errCode) {
          const hint = pick(ctx.hintTier2, lang) || pick(ctx.hintTier1, lang);
          const msg = lang === 'my'
            ? `အဆင့် ${this.telemetry.stage || 1} မှာ အခက်အခဲရှိနေပုံရတယ်! ဒီလိုစမ်းကြည့်ပါ — ${hint}`
            : `Looks like Stage ${this.telemetry.stage || 1} needs a careful adjustment! Try this: ${hint}`;
          return bridge ? `${msg} 🔗 ${bridge}` : msg;
        }
        return lang === 'my'
          ? `လက်ရှိမှာ အမှားမတွေ့သေးပါဘူး။ စမ်းသပ်ခန်းထဲက ညွှန်ကြားချက်အတိုင်း ဆက်လုပ်ကြည့်ပါ — ${pick(ctx.hintTier1, lang)}`
          : `No error detected right now! Here is a helpful tip: ${pick(ctx.hintTier1, lang)}`;
      }

      case 'REAL_WORLD_LINK':
        return pick(ctx.realWorld, lang);

      case 'GLOSSARY_LOOKUP':
        return this.buildGlossaryReply(this.activeGlossaryEntry);

      case 'ENCOURAGEMENT':
        return lang === 'my'
          ? `သင် တကယ်တော်ပါတယ်! သိပ္ပံပညာရှင်ကောင်းတွေဟာ အကြိမ်ကြိမ် စမ်းသပ်ရင်း သင်ယူကြတာပါ။ ${pick(ctx.hintTier1, lang)}`
          : `You are doing great! Real engineers learn by testing, adjusting, and trying again. ${pick(ctx.hintTier1, lang)}`;

      default:
        return pick(ctx.goal, lang);
    }
  }

  classifyIntent(inputText) {
    const query = String(inputText || '').toLowerCase().trim();
    const ctx = this.context || DEFAULT_HUB_CONTEXT;

    // 1. Check glossary match early if query explicitly asks for a definition or names a glossary term
    const glossaryMatch = findGlossaryMatch(query);
    const hasGlossaryPhrase =
      /what\s+is|what\s+does|define|definition|meaning\s+of|glossary|ဆိုတာ\s*ဘာလဲ|အဓိပ္ပာယ်|ဝေါဟာရ/.test(query);
    if (glossaryMatch && hasGlossaryPhrase) {
      return { state: 'GLOSSARY_LOOKUP', glossaryEntry: glossaryMatch, customReply: null };
    }

    // 2. Check mission-specific customIntents first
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
        glossaryEntry: null,
        customReply: pick(bestCustom.reply, this.lang)
      };
    }

    // 3. Weighted bilingual intent classification
    let bestRule = null;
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
        bestRule = rule;
      }
    }

    // If user typed a STEM term directly without extra intent keywords, serve glossary
    if (glossaryMatch && (!bestRule || bestScore < 1.2)) {
      return { state: 'GLOSSARY_LOOKUP', glossaryEntry: glossaryMatch, customReply: null };
    }

    if (!bestRule) {
      if (this.telemetry.lastError || this.telemetry.mistakeCount >= 2) {
        return { state: 'DIAGNOSE_MISTAKE', glossaryEntry: null, customReply: null };
      }
      return { state: this.advanceHintTier(), glossaryEntry: null, customReply: null };
    }

    if (bestRule.state === 'HINT_TIER_1') {
      return { state: this.advanceHintTier(), glossaryEntry: null, customReply: null };
    }

    return { state: bestRule.state, glossaryEntry: glossaryMatch, customReply: null };
  }

  advanceHintTier() {
    const isAlreadyHinting =
      this.fsmState === 'HINT_TIER_1' ||
      this.fsmState === 'HINT_TIER_2' ||
      this.fsmState === 'HINT_TIER_3';
    const current = this.getCurrentHintTier();
    const next = isAlreadyHinting ? Math.min(3, current + 1) : current;
    this.setCurrentHintTier(next);
    return `HINT_TIER_${next}`;
  }

  ask(promptText, forcedState = null) {
    this.initDom();

    if (forcedState === 'MORE_HINT') {
      const current = this.getCurrentHintTier();
      const next = Math.min(3, current + 1);
      this.setCurrentHintTier(next);
      this.showStateMessage(`HINT_TIER_${next}`, true);
      return;
    }

    if (forcedState && AI_STATES.includes(forcedState)) {
      if (forcedState === 'HINT_TIER_1') {
        const tier = this.getCurrentHintTier();
        this.showStateMessage(`HINT_TIER_${tier}`, true);
        return;
      }
      if (forcedState === 'GLOSSARY_LOOKUP') {
        this.activeGlossaryEntry = null;
      }
      this.showStateMessage(forcedState, true);
      return;
    }

    const { state, glossaryEntry, customReply } = this.classifyIntent(promptText);
    this.activeGlossaryEntry = glossaryEntry || null;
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
    const tier = this.getCurrentHintTier();
    const inHintState =
      this.fsmState === 'HINT_TIER_1' ||
      this.fsmState === 'HINT_TIER_2' ||
      this.fsmState === 'HINT_TIER_3';

    this.dom.fabLabel.textContent = t('ai_ask_btn', lang);
    this.dom.fabDot.classList.toggle('hidden', !this.hasAlertDot);
    this.dom.drawerTitle.textContent = t('ai_drawer_title', lang);
    this.dom.engineBadge.textContent = t('ai_engine_badge', lang);
    this.dom.contextPill.textContent = `${ctx.missionId ? '🎯' : '🗺️'} ${pick(ctx.title, lang)}`;
    this.dom.fsmPill.textContent = `${this.fsmState} • ${lang === 'my' ? `အဆင့် ${tier}/3` : `Tier ${tier}/3`}`;
    this.dom.listenBtn.textContent = t('ai_listen_btn', lang);
    this.dom.input.placeholder = t('ai_input_placeholder', lang);
    this.dom.sendBtn.textContent = t('ai_send_btn', lang);

    const chips = ctx.missionId
      ? [
          { state: 'EXPLAIN_GOAL', label: t('ai_chip_goal', lang) },
          { state: 'CONCEPT_SCIENCE', label: t('ai_chip_science', lang) },
          inHintState && tier < 3
            ? { state: 'MORE_HINT', label: t('ai_chip_more_hint', lang) }
            : { state: 'HINT_TIER_1', label: t('ai_chip_hint', lang) },
          hasMistakeAlert
            ? { state: 'DIAGNOSE_MISTAKE', label: t('ai_chip_diagnose', lang) }
            : { state: 'REAL_WORLD_LINK', label: t('ai_chip_real_world', lang) },
          { state: 'GLOSSARY_LOOKUP', label: t('ai_chip_glossary', lang) },
          inHintState && tier < 3 && !hasMistakeAlert
            ? { state: 'DIAGNOSE_MISTAKE', label: t('ai_chip_diagnose', lang) }
            : { state: 'MORE_HINT', label: t('ai_chip_more_hint', lang) }
        ]
      : [
          { state: 'EXPLAIN_GOAL', label: t('ai_chip_hub_goal', lang) },
          { state: 'HINT_TIER_1', label: t('ai_chip_hub_share', lang) },
          { state: 'GLOSSARY_LOOKUP', label: t('ai_chip_glossary', lang) },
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
