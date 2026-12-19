// BrightPath Custom Mission: Hydro-Power Dam Engineer (3-Stage Deep Journey)
// Demonstrates the mountMission(container, sdk) API with Canvas physics, SVG diagnostics,
// instant my/en switching, and offline completion rewards.

const TEXT = {
  my: {
    stage1_badge: 'အဆင့် ၁ / ၃ • ရေဖိအားနှင့် စီးဆင်းမှု စစ်ဆေးခြင်း',
    stage2_badge: 'အဆင့် ၂ / ၃ • တာဘိုင်ဂိတ်နှင့် ဗို့အား ချိန်ညှိခြင်း (Canvas)',
    stage3_badge: 'အဆင့် ၃ / ၃ • မုတ်သုံရေကြီးမှု အရေးပေါ် ဆုံးဖြတ်ချက်',
    stage4_badge: 'မစ်ရှင် အောင်မြင်ပြီးစီးမှု',

    s1_title: 'ရေကာတာ ရေဖိအား ကျဆင်းမှု စစ်ဆေးခန်း',
    s1_intro: 'တောင်ပေါ်ရေအားလျှပ်စစ်စက်ရုံက ထွက်တဲ့ပါဝါဟာ 120 kW ကနေ 18 kW အထိ ရုတ်တရက် ကျဆင်းသွားပါတယ်။ ရွာဆေးခန်းနဲ့ ရေစုပ်စက် မရပ်သွားအောင် ပုံထဲက အာရုံခံ ၃ ခုကို နှိပ်ပြီး စစ်ဆေးပါ။',
    s1_sensor_rack: '၁။ ရေဝင်ဇကာ (Intake Rack)',
    s1_sensor_pipe: '၂။ ရေပြွန်ဖိအားတိုင်း (Pressure Gauge)',
    s1_sensor_flow: '၃။ တာဘိုင်ရေစီးတိုင်း (Flow Meter)',
    s1_diag_rack: '⚠️ သစ်ရွက်နဲ့ နုန်းမြေ ၆၅% ပိတ်ဆို့နေလို့ ရေဝင်နည်းနေပါတယ်!',
    s1_diag_pipe: '📉 ရေဖိအား: 82 kPa (ပုံမှန် 180–220 kPa ထက် အရမ်းနည်းနေတယ်)',
    s1_diag_flow: '💧 ရေစီးနှုန်း: 1.4 m³/s (တာဘိုင်လည်ဖို့ 4.2–5.4 m³/s လိုတယ်)',
    s1_clean_btn: '🧹 ရေဝင်ဇကာ သန့်ရှင်းမယ်',
    s1_silt_label: 'ပိတ်ဆို့မှု',
    s1_press_label: 'ပိုက်ဖိအား',
    s1_flow_label: 'ရေစီးနှုန်း',
    s1_gate_slider: 'ရေတံခါးဖွင့်မှု (Head Gate)',
    s1_bypass_slider: 'ဖိအားလျှော့ဗား (Relief Valve)',
    s1_verify_btn: '🔧 ရေဖိအား စစ်ဆေးပြီး အဆင့် ၂ သွားမယ်',
    s1_warn_clean: 'အာရုံခံ ၃ ခုလုံးကို အရင်စစ်ဆေးပြီး ရေဝင်ဇကာကို 0% အထိ သန့်ရှင်းပေးပါ!',
    s1_warn_burst: '🚨 အန္တရာယ်! ဖိအား 250 kPa ကျော်လို့ ပိုက်ပေါက်နိုင်ပါတယ်။ Bypass ဗားကို နည်းနည်းဖွင့်ပြီး 180–220 kPa ကြား ထားပါ။',
    s1_warn_range: 'ဖိအား (180–220 kPa) နဲ့ ရေစီးနှုန်း (4.2–5.4 m³/s) နှစ်ခုလုံး အစိမ်းဇုန်ထဲ ရောက်အောင် ချိန်ပါ။',
    s1_ok: '✅ အတိအကျ မှန်ကန်ပြီ! ရေပိုက်ဖိအားနဲ့ စီးဆင်းမှု တည်ငြိမ်သွားပါပြီ။',

    s2_title: 'တာဘိုင်ရေပန်းနှင့် ဗို့အား ထိန်းညှိခန်း',
    s2_intro: 'တစ်နေ့တာအတွင်း ရွာသုံးလျှပ်စစ်ဝန်အား အပြောင်းအလဲ ၃ ကြိမ် (Shift 1–3) ကို 212V–232V ကြား တည်ငြိမ်အောင် Nozzle Gate နဲ့ Governor Damper ကို တိုက်ရိုက်ချိန်ညှိပါ။',
    s2_shifts: [
      'Shift 1/3 — မနက်ပိုင်း ဆေးခန်းနှင့် ရေစုပ်စက် (65 kW)',
      'Shift 2/3 — နေ့လယ် ကျောင်းနှင့် လက်သမားရုံ (95 kW)',
      'Shift 3/3 — ညဦးပိုင်း တစ်ရွာလုံးမီးနှင့် ဆေးခန်း (115 kW)'
    ],
    s2_nozzle: '🌊 တာဘိုင်ရေပန်း (Nozzle Gate)',
    s2_damper: '🎛️ ဝန်ထိန်းဘရိတ် (Governor Damper)',
    s2_volt: 'ဗို့အား',
    s2_freq: 'ကြိမ်နှုန်း',
    s2_hold: 'တည်ငြိမ်ချိန်',
    s2_status_low: '⚡ ဗို့အားနည်းနေတယ် (<212V)! Nozzle Gate ကို ပိုဖွင့်ပါ။',
    s2_status_high: '🚨 ဗို့အားများလွန်းတယ် (>232V)! Nozzle လျှော့ သို့ Damper တိုးပါ။',
    s2_status_hold: '🟢 ကောင်းတယ်! အစိမ်းရောင် ဗို့အားဇုန်ထဲမှာ ထိန်းထားပါ...',
    s2_done: '🎉 Shift ၃ ခုလုံး အောင်မြင်စွာ ထိန်းညှိနိုင်ခဲ့ပါပြီ! အဆင့် ၃ သို့ သွားပါ။',
    s2_next_btn: 'အဆင့် ၃ (မုတ်သုံရေဘေး) သို့ →',

    s3_title: 'မုတ်သုံမိုးနှင့် ရေကြီးမှု အရေးပေါ် ဆုံးဖြတ်ချက်',
    s3_story: 'ညဉ့်နက်ချိန်မှာ မိုးသည်းထန်စွာရွာလို့ ရေကာတာရေပြင်ဟာ အန္တရာယ်အမှတ်ကို ရောက်လာပါပြီ။ မြစ်အောက်ဘက်မှာ ရွာသားတွေရဲ့ စိုက်ခင်းနဲ့ ဆေးခန်းရှိနေတယ်။ ဘယ်လိုဆုံးဖြတ်မလဲ?',
    s3_choices: [
      {
        id: 'a',
        emoji: '📢',
        label: '၄၅ မိနစ်ကြိုတင် ရေဒီယို/အသံချဲ့စက် သတိပေးပြီး ကျွဲနွားနဲ့ ဆေးပစ္စည်းတွေ ကုန်းမြင့်ရွှေ့ကာ ရေတံခါးကို ဖြည်းဖြည်းချင်း ဖွင့်လျှော့မယ်',
        conseq: 'အမြော်အမြင်ကြီးတဲ့ အင်ဂျင်နီယာပါပဲ! မိနစ် ၄၅ ကြိုတင်သတိပေးနိုင်လို့ မြစ်အောက်ပိုင်းက မိသားစုအားလုံး ဘေးကင်းရာ ရွှေ့နိုင်ခဲ့သလို ရေကာတာကြီးလည်း မကျိုးပေါက်ဘဲ ကြံ့ကြံ့ခံနိုင်ခဲ့ပါတယ်။',
        best: true
      },
      {
        id: 'b',
        emoji: '🧱',
        label: 'စိုက်ခင်းတွေ မနစ်မြုပ်အောင် တစ်ညလုံး ရေတံခါး လုံးဝမဖွင့်ဘဲ ပိတ်ထားမယ်',
        conseq: 'စေတနာကောင်းပေမယ့် ရေပြည့်လျှံပြီး ရေကာတာကျိုးပေါက်သွားရင် တစ်မြစ်ဝှမ်းလုံး အချိန်မရဘဲ ကြီးမားတဲ့ ရေဘေးကြုံရနိုင်ပါတယ်။ ကြိုတင်သတိပေးပြီး ဖြည်းဖြည်းလျှော့ချတာ အလုံခြုံဆုံးပါ။',
        best: false
      },
      {
        id: 'c',
        emoji: '🚨',
        label: 'သတိပေးစရာမလိုဘဲ အရေးပေါ် ရေတံခါးအားလုံး ချက်ချင်း အပြည့်ဖွင့်ချလိုက်မယ်',
        conseq: 'ရေကာတာ ဘေးကင်းသွားပေမယ့် ကြိုတင်သတိပေးချက် မရလိုက်တဲ့ မြစ်အောက်ဘက်က ရွာသားတွေ ရုတ်တရက် ရေတက်လာမှုကြောင့် အန္တရာယ်ဖြစ်သွားနိုင်ပါတယ်။',
        best: false
      }
    ],
    s3_rethink: 'အခြားဆုံးဖြတ်ချက် စဉ်းစားမယ်',
    s3_finish: 'မစ်ရှင်ပြီးဆုံးပြီး ဆုတံဆိပ်ယူမယ် →',

    rew_title: 'ဂုဏ်ယူပါတယ်! ရေအားလျှပ်စစ် အင်ဂျင်နီယာ',
    rew_takeaway: 'ရေအားလျှပ်စစ် အင်ဂျင်နီယာကောင်းတစ်ယောက်ဟာ ရေဖိအားနဲ့ တာဘိုင်ဗို့အားကို တိကျစွာ ထိန်းညှိတတ်သလို၊ အရေးပေါ်အချိန်မှာ မြစ်ဝှမ်းတစ်ခုလုံးရဲ့ ဘေးကင်းမှုကို ဦးစားပေး ကာကွယ်ပေးပါတယ်။',
    rew_back: 'ပင်မမြေပုံသို့ ပြန်မယ်',
    rew_stars: 'အိပ်မက်ကြယ်ပွင့် +20 ⭐ ရရှိပြီ'
  },

  en: {
    stage1_badge: 'Stage 1 / 3 • Pressure & Flow Diagnosis',
    stage2_badge: 'Stage 2 / 3 • Live Canvas Turbine & Voltage Control',
    stage3_badge: 'Stage 3 / 3 • Monsoon Flood Emergency Ethics',
    stage4_badge: 'Mission Complete',

    s1_title: 'Penstock Pressure & Flow Diagnosis',
    s1_intro: 'Power output at the mountain hydro plant suddenly collapsed from 120 kW to 18 kW. Tap all 3 diagnostic sensors on the dam schematic, clear any blockage, and restore safe pressure without bursting the pipe.',
    s1_sensor_rack: '1. Inspect Intake Screen',
    s1_sensor_pipe: '2. Read Pressure Gauge',
    s1_sensor_flow: '3. Check Flow Meter',
    s1_diag_rack: '⚠️ Intake trash rack is 65% clogged with monsoon leaves and silt!',
    s1_diag_pipe: '📉 Penstock Pressure: 82 kPa (far below the 180–220 kPa operating zone)',
    s1_diag_flow: '💧 Flow Rate: 1.4 m³/s (turbine needs 4.2–5.4 m³/s to generate full power)',
    s1_clean_btn: '🧹 Clean Intake Screen',
    s1_silt_label: 'Silt Blockage',
    s1_press_label: 'Pressure',
    s1_flow_label: 'Flow Rate',
    s1_gate_slider: 'Head Gate Opening',
    s1_bypass_slider: 'Pressure Relief Valve',
    s1_verify_btn: '🔧 Verify System & Start Stage 2',
    s1_warn_clean: 'Inspect all 3 sensors first and clean the intake screen down to 0% blockage!',
    s1_warn_burst: '🚨 Pipe Burst Risk (>250 kPa)! Open the Pressure Relief Valve slightly to keep pressure between 180–220 kPa.',
    s1_warn_range: 'Tune Head Gate and Relief Valve so Pressure is 180–220 kPa AND Flow is 4.2–5.4 m³/s.',
    s1_ok: '✅ Penstock stabilized! Safe pressure and steady turbine flow restored.',

    s2_title: 'Turbine Nozzle & Grid Voltage Balancing',
    s2_intro: 'Village electricity demand changes across 3 shifts! Adjust the Nozzle Gate and Governor Damper in real time so Grid Voltage stays inside 212V–232V (near 220V) for 3 seconds per shift.',
    s2_shifts: [
      'Shift 1/3 — Morning Clinic & Water Pump (65 kW)',
      'Shift 2/3 — Afternoon School & Workshop (95 kW)',
      'Shift 3/3 — Evening Homes & Clinic (115 kW)'
    ],
    s2_nozzle: '🌊 Turbine Nozzle Gate',
    s2_damper: '🎛️ Governor Load Damper',
    s2_volt: 'Voltage',
    s2_freq: 'Frequency',
    s2_hold: 'Stability Hold',
    s2_status_low: '⚡ Under-voltage (<212V)! Open Nozzle Gate wider or lower Damper.',
    s2_status_high: '🚨 Over-voltage (>232V)! Reduce Nozzle Gate or raise Damper.',
    s2_status_hold: '🟢 Locked in green zone! Keep voltage steady...',
    s2_done: '🎉 All 3 grid shifts balanced smoothly! Ready for Stage 3.',
    s2_next_btn: 'Continue to Stage 3 (Flood Ethics) →',

    s3_title: 'Monsoon Flood Emergency Decision',
    s3_story: 'Heavy monsoon rain fills the reservoir fast toward the crest. Downstream sit riverside crops, homes, and the village clinic. How do you manage the spillway tonight?',
    s3_choices: [
      {
        id: 'a',
        emoji: '📢',
        label: 'Send 45-minute early radio/runner alerts so families move cattle & clinic gear uphill, then open controlled spillway gates gradually',
        conseq: 'Wise engineering leadership! With 45 minutes of warning, every downstream family moved safely uphill and the gradual release saved the dam without a sudden wall of water.',
        best: true
      },
      {
        id: 'b',
        emoji: '🧱',
        label: 'Keep the spillway locked shut all night to protect downstream fields',
        conseq: 'Trying to save fields is kind, yet overtopping a dam risks sudden collapse—sending an unstoppable flood down the valley with zero warning.',
        best: false
      },
      {
        id: 'c',
        emoji: '🚨',
        label: 'Open all emergency floodgates at full blast immediately without alerting villages',
        conseq: 'The dam stays safe, yet downstream families caught asleep by a sudden surge face terrible danger. Technical skill must always pair with human warning.',
        best: false
      }
    ],
    s3_rethink: 'Reconsider Decision',
    s3_finish: 'Complete Mission & Claim Rewards →',

    rew_title: 'Well Done, Hydro-Power Dam Engineer!',
    rew_takeaway: 'Real-World Takeaway: Hydro engineers pair fluid pressure physics and live grid control with early community warning to protect whole river valleys.',
    rew_back: 'Back to Dream Map',
    rew_stars: '+20 Dream Stars Earned!'
  }
};

export function mountMission(container, sdk) {
  let lang = sdk.lang === 'en' ? 'en' : 'my';
  let rafId = null;

  const state = {
    stage: 1, // 1, 2, 3, 4(reward)
    mistakeCount: 0,
    lastS2ErrTs: 0,
    // Stage 1
    inspected: { rack: false, pipe: false, flow: false },
    siltPct: 65,
    gatePct: 40,
    reliefPct: 20,
    s1MsgKey: null,
    s1Kind: 'info',
    // Stage 2
    shiftIdx: 0,
    nozzlePct: 45,
    damperPct: 35,
    holdSec: 0,
    s2Done: false,
    // Stage 3
    choiceId: null
  };

  if (sdk.ai && typeof sdk.ai.registerContext === 'function') {
    sdk.ai.registerContext({
      missionId: 'hydro_engineer',
      title: {
        my: 'ရေအားလျှပ်စစ် အင်ဂျင်နီယာ',
        en: 'Hydro Turbine Engineer'
      },
      goal: {
        my: 'အဆင့် ၁ မှာ အမှိုက်ရှင်းပြီး ရေဖိအား 180–220 kPa နဲ့ စီးနှုန်း 4.2–5.4 L/s ညှိပါ။ အဆင့် ၂ မှာ ဗို့အား 212–232 V အတွင်း ၂.၅ စက္ကန့် ထိန်းထားပါ။',
        en: 'In Stage 1, inspect all 3 sensors, clear silt to 0%, and balance Pressure (180–220 kPa) and Flow (4.2–5.4 L/s). In Stage 2, hold Turbine Voltage between 212–232 V for 2.5s across all 3 village loads.'
      },
      scienceConcept: {
        my: 'မြင့်တဲ့နေရာက စီးကျတဲ့ ရေရဲ့ တည်မြဲစွမ်းအင် (Potential Energy) ဟာ ပိုက်ထဲမှာ ရွေ့လျားစွမ်းအင် (Kinetic Energy) ဖြစ်လာပြီး Pelton တာဘိုင်ကို လှည့်ပေးခြင်းဖြင့် ၅၀ Hz လျှပ်စစ် 220V ထုတ်ပေးပါတယ်။',
        en: 'Gravitational potential energy of elevated river water converts into kinetic energy through the penstock nozzle, spinning a Pelton wheel generator to produce steady 220V / 50Hz AC electricity.'
      },
      hintTier1: {
        my: 'အဆင့် ၁ မှာ အာရုံခံကိရိယာ ၃ ခုလုံးကို နှိပ်စစ်ဆေးပြီး "အမှိုက်ရှင်းမည်" ကို 0% ထိနှိပ်ပါ။ ပြီးရင် Intake Gate ကို 70–85% ဝန်းကျင် ချိန်ကြည့်ပါ။',
        en: 'In Stage 1, inspect all 3 spots and clear silt down to 0%. Then adjust Intake Gate around 72–82% with Relief Valve around 10–30%.'
      },
      hintTier2: {
        my: 'အတိအကျ စမ်းကြည့်ရန်: Stage 1 မှာ Gate ≈ 76%, Relief Valve ≈ 22% ထားရင် Pressure ≈ 210 kPa နဲ့ Flow ≈ 4.8 L/s ရပါမယ်။ Stage 2 မှာ ဝန်အားတက်လာတိုင်း Nozzle ကို ချဲ့ပေးပါ။',
        en: 'Exact solution guide: In Stage 1, set Gate ≈ 76% and Relief Valve ≈ 22% (Pressure ≈ 210 kPa, Flow ≈ 4.8 L/s). In Stage 2, raise Nozzle % when Night Clinic or Morning Mill loads increase, and fine-tune Damper.'
      },
      realWorld: {
        my: 'မြန်မာနိုင်ငံ ရှမ်းပြည်နယ်နဲ့ ချင်းတောင်တန်း ကျေးရွာတွေမှာ Micro-Hydro ရေအားလျှပ်စစ်စက်ငယ်တွေက ဆေးခန်းနဲ့ ကျောင်းတွေအတွက် ၂၄ နာရီ မီးပေးနေပါတယ်။',
        en: 'Community micro-hydro systems in mountainous villages (such as Shan and Chin hills) deliver clean, 24/7 power to rural clinics and schools without diesel fuel.'
      },
      mistakes: {
        silt_not_cleaned: {
          my: 'အာရုံခံကိရိယာ ၃ ခုလုံး စစ်ဆေးပြီး အမှိုက် (Silt) 0% ထိ ရှင်းမှ ရေစီးအား တိကျပါမယ်။',
          en: 'Inspect all 3 sensors first and click "Clear Debris" until Silt Blockage reaches 0% so water pressure can pass cleanly.'
        },
        pipe_burst: {
          my: 'သတိ! ဖိအား 250 kPa ကျော်လို့ ပိုက်ပေါက်နိုင်ပါတယ်။ Gate ကို နည်းနည်းလျှော့ပြီး Relief Valve ကို ဖွင့်ချပေးပါ။',
          en: 'Careful! Pressure exceeded 250 kPa (pipe burst risk). Lower the Intake Gate or open the Relief Valve slightly.'
        },
        range_off: {
          my: 'ဖိအား 180–220 kPa နှင့် စီးနှုန်း 4.2–5.4 L/s ကြား ရောက်အောင် Gate နှင့် Relief Valve ကို ညှိပါ။',
          en: 'Pressure (180–220 kPa) and Flow (4.2–5.4 L/s) are not yet in the green target window. Adjust Gate and Relief Valve together.'
        },
        voltage_low: {
          my: 'ဗို့အား 212 V အောက် နည်းနေပါတယ်! Nozzle Jet ကို တိုးပေးပြီး Damper ကို လျှော့ကြည့်ပါ။',
          en: 'Voltage dropped below 212 V under village load! Increase the Nozzle Jet % or lower the Damper %.'
        },
        voltage_high: {
          my: 'ဗို့အား 232 V ထက် များနေလို့ မီးလုံးကျွမ်းနိုင်ပါတယ်! Nozzle Jet ကို လျှော့ပါ သို့မဟုတ် Damper ကို တိုးပါ။',
          en: 'Voltage spiked above 232 V (overload risk)! Reduce Nozzle Jet % or raise Damper Load % to bring it back into 212–232 V.'
        }
      },
      customIntents: [
        {
          keywords: ['pelton', 'turbine', 'generator', 'တာဘိုင်', 'မီးစက်', '50hz', 'hz'],
          weight: 3,
          state: 'CONCEPT_SCIENCE',
          reply: {
            my: 'Pelton တာဘိုင်ဟာ ရေပန်းထွက်အား (Nozzle Jet) နဲ့ လည်ပတ်ပြီး တစ်စက္ကန့် ၅၀ ကြိမ် (50 Hz) တည်ငြိမ်တဲ့ လှိုင်းထုတ်ပေးရပါတယ်။',
            en: 'A Pelton wheel uses spoon-shaped buckets pushed by a high-speed water jet so the generator spins at a steady frequency near 50.0 Hz.'
          }
        },
        {
          keywords: ['gate', 'valve', 'relief', 'silt', 'အမှိုက်', 'ရေတံခါး', 'ဖိအား'],
          weight: 3,
          state: 'HINT_TIER_1',
          reply: {
            my: 'Silt 0% ဖြစ်အောင် အရင်ရှင်းပါ။ ပြီးရင် Intake Gate ~76% နဲ့ Relief Valve ~22% ထားကြည့်ရင် ဖိအားနဲ့ စီးနှုန်း စိမ်းရောင်ဘောင်ထဲ ဝင်ပါမယ်။',
            en: 'First clear Silt to 0%, then try Intake Gate near 76% and Relief Valve near 22% to hit 180–220 kPa and 4.2–5.4 L/s.'
          }
        }
      ]
    });
  }

  function reportAiState(lastError = null, incrementMistake = false) {
    if (incrementMistake) state.mistakeCount += 1;
    if (sdk.ai && typeof sdk.ai.reportState === 'function') {
      sdk.ai.reportState({
        stage: state.stage,
        lastError,
        mistakeCount: state.mistakeCount
      });
    }
  }

  function L(key) {
    return (TEXT[lang] && TEXT[lang][key]) || TEXT.en[key] || key;
  }

  function stopAnim() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function calcStage1Metrics() {
    const cleanFactor = (100 - state.siltPct) / 100;
    const pressure = Math.round(cleanFactor * (state.gatePct * 3.1 - state.reliefPct * 1.15) + (1 - cleanFactor) * 82);
    const flow = Number((cleanFactor * (state.gatePct * 0.068 - state.reliefPct * 0.015) + (1 - cleanFactor) * 1.4).toFixed(1));
    return { pressure: Math.max(0, pressure), flow: Math.max(0, flow) };
  }

  function makeSpeakBtn(textToSpeak) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'speak-btn';
    b.textContent = '🔊';
    b.setAttribute('aria-label', 'Listen');
    b.addEventListener('click', () => {
      sdk.speakText(textToSpeak, b);
    });
    return b;
  }

  function render() {
    stopAnim();
    container.innerHTML = '';

    if (state.stage === 1) renderStage1();
    else if (state.stage === 2) renderStage2();
    else if (state.stage === 3) renderStage3();
    else renderReward();
  }

  function renderStage1() {
    const { pressure, flow } = calcStage1Metrics();
    const allInspected = state.inspected.rack && state.inspected.pipe && state.inspected.flow;
    const isBurst = pressure > 250;
    const isSafe = allInspected && state.siltPct === 0 && pressure >= 180 && pressure <= 220 && flow >= 4.2 && flow <= 5.4;

    const card = document.createElement('section');
    card.className = 'card card-accent-stem';
    card.innerHTML = `<div class="rank-pill" style="margin-bottom:10px;">🌊 ${L('stage1_badge')}</div>`;

    const hdr = document.createElement('div');
    hdr.className = 'section-header';
    const h2 = document.createElement('h2');
    h2.className = 'section-title';
    h2.textContent = L('s1_title');
    hdr.append(h2, makeSpeakBtn(`${L('s1_title')}. ${L('s1_intro')}`));

    const intro = document.createElement('p');
    intro.className = 'section-subtitle';
    intro.textContent = L('s1_intro');

    // Interactive Dam & Penstock SVG
    const simBox = document.createElement('div');
    simBox.className = 'sim-box';
    simBox.style.marginTop = '12px';

    const svgWrap = document.createElement('div');
    svgWrap.className = 'sim-canvas-wrap';
    svgWrap.innerHTML = `
      <svg viewBox="0 0 360 190" aria-label="${L('s1_title')}">
        <rect width="360" height="190" rx="12" fill="#0B1324"/>
        <!-- Reservoir Water -->
        <rect x="16" y="42" width="110" height="118" rx="8" fill="#0284C7" opacity="0.6"/>
        <path d="M16 42 Q44 36 72 42 T126 42" fill="none" stroke="#38BDF8" stroke-width="3"/>
        <!-- Concrete Dam Wall -->
        <polygon points="116,32 148,32 162,162 116,162" fill="#334155" stroke="#475569" stroke-width="2"/>
        <!-- Penstock Pipe -->
        <path d="M126 116 L248 142 L286 142" fill="none" stroke="${isBurst ? '#FB7185' : isSafe ? '#34D399' : '#38BDF8'}" stroke-width="14" stroke-linecap="round"/>
        ${state.siltPct < 65 ? `<path d="M126 116 L248 142 L286 142" fill="none" stroke="#BAE6FD" stroke-width="6" class="wire-flow"/>` : ''}
        <!-- Silt Trash Rack -->
        <g data-sensor="rack" style="cursor:pointer" class="${!state.inspected.rack ? 'node-pulse' : ''}">
          <rect x="96" y="96" width="28" height="36" rx="6" fill="${state.siltPct > 0 ? '#92400E' : '#1E293B'}" stroke="#FACC15" stroke-width="2.5"/>
          <text x="110" y="119" text-anchor="middle" font-size="16">${state.siltPct > 0 ? '🍂' : '✅'}</text>
        </g>
        <!-- Pressure Gauge -->
        <g data-sensor="pipe" style="cursor:pointer" class="${!state.inspected.pipe ? 'node-pulse' : ''}">
          <circle cx="198" cy="108" r="18" fill="#1E293B" stroke="${isBurst ? '#FB7185' : '#38BDF8'}" stroke-width="2.5"/>
          <text x="198" y="113" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700">${pressure}</text>
        </g>
        <!-- Powerhouse / Flow Meter -->
        <g data-sensor="flow" style="cursor:pointer" class="${!state.inspected.flow ? 'node-pulse' : ''}">
          <rect x="278" y="102" width="64" height="58" rx="10" fill="#1E293B" stroke="${isSafe ? '#34D399' : '#475569'}" stroke-width="2.5"/>
          <text x="310" y="132" text-anchor="middle" font-size="22">⚙️</text>
          <text x="310" y="152" text-anchor="middle" fill="#38BDF8" font-size="10" font-weight="700">${flow} m³/s</text>
        </g>
      </svg>`;

    const inspectSensor = (key) => {
      sdk.playSound('tap');
      state.inspected[key] = true;
      state.s1MsgKey = key === 'rack' ? 's1_diag_rack' : key === 'pipe' ? 's1_diag_pipe' : 's1_diag_flow';
      state.s1Kind = 'warn';
      render();
    };

    svgWrap.querySelectorAll('[data-sensor]').forEach((el) => {
      el.addEventListener('click', () => inspectSensor(el.getAttribute('data-sensor')));
    });

    // Diagnostic buttons row
    const sensorRow = document.createElement('div');
    sensorRow.className = 'btn-row';
    [
      { k: 'rack', label: L('s1_sensor_rack') },
      { k: 'pipe', label: L('s1_sensor_pipe') },
      { k: 'flow', label: L('s1_sensor_flow') }
    ].forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `btn ${state.inspected[s.k] ? 'btn-secondary' : 'btn-amber'}`;
      b.style.fontSize = '0.82rem';
      b.style.padding = '8px 10px';
      b.setAttribute('data-hydro-sensor', s.k);
      b.textContent = `${state.inspected[s.k] ? '✓ ' : ''}${s.label}`;
      b.addEventListener('click', () => inspectSensor(s.k));
      sensorRow.appendChild(b);
    });

    // Clean Silt Screen button
    const cleanBtn = document.createElement('button');
    cleanBtn.type = 'button';
    cleanBtn.id = 'hydro-clean-btn';
    cleanBtn.className = 'btn btn-primary btn-block';
    cleanBtn.disabled = state.siltPct === 0;
    cleanBtn.textContent = `${L('s1_clean_btn')} (${state.siltPct}%)`;
    cleanBtn.addEventListener('click', () => {
      sdk.playSound('water');
      state.siltPct = Math.max(0, state.siltPct - 25);
      if (state.siltPct < 15) state.siltPct = 0;
      render();
    });

    // Meters
    const meters = document.createElement('div');
    meters.className = 'meter-grid';
    meters.innerHTML = `
      <div class="meter-box">
        <div class="meter-label">${L('s1_silt_label')}</div>
        <div class="meter-value" style="color:${state.siltPct === 0 ? 'var(--humanity-emerald)' : 'var(--humanity-coral)'}">${state.siltPct}%</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">${L('s1_press_label')}</div>
        <div class="meter-value" id="h-p-val" style="color:${isBurst ? 'var(--humanity-coral)' : pressure >= 180 && pressure <= 220 ? 'var(--humanity-emerald)' : 'var(--stem-amber)'}">${pressure} kPa</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">${L('s1_flow_label')}</div>
        <div class="meter-value" id="h-f-val" style="color:${flow >= 4.2 && flow <= 5.4 ? 'var(--humanity-emerald)' : 'var(--stem-cyan)'}">${flow} m³/s</div>
      </div>
    `;

    // Sliders for Gate & Relief Valve
    const gateGrp = document.createElement('div');
    gateGrp.className = 'slider-group';
    gateGrp.innerHTML = `<div class="slider-label-row"><span>${L('s1_gate_slider')}</span><span id="h-gate-lbl">${state.gatePct}%</span></div>`;
    const gateSl = document.createElement('input');
    gateSl.type = 'range';
    gateSl.min = '10';
    gateSl.max = '100';
    gateSl.value = String(state.gatePct);
    gateSl.className = 'touch-slider';
    gateSl.setAttribute('data-hydro-slider', 'gate');
    gateGrp.appendChild(gateSl);

    const reliefGrp = document.createElement('div');
    reliefGrp.className = 'slider-group';
    reliefGrp.innerHTML = `<div class="slider-label-row"><span>${L('s1_bypass_slider')}</span><span id="h-rel-lbl">${state.reliefPct}%</span></div>`;
    const reliefSl = document.createElement('input');
    reliefSl.type = 'range';
    reliefSl.min = '0';
    reliefSl.max = '80';
    reliefSl.value = String(state.reliefPct);
    reliefSl.className = 'touch-slider';
    reliefSl.setAttribute('data-hydro-slider', 'relief');
    reliefGrp.appendChild(reliefSl);

    const fb = document.createElement('div');
    const fbText = state.s1MsgKey ? L(state.s1MsgKey) : L('s1_warn_range');
    fb.className = `feedback-banner ${isBurst ? 'warn' : isSafe ? 'success' : state.s1Kind}`;
    fb.textContent = isBurst ? L('s1_warn_burst') : isSafe ? L('s1_ok') : fbText;

    const verifyBtn = document.createElement('button');
    verifyBtn.type = 'button';
    verifyBtn.id = 'hydro-s1-next';
    verifyBtn.className = 'btn btn-emerald btn-block';
    verifyBtn.style.marginTop = '12px';
    verifyBtn.textContent = `${L('s1_verify_btn')} →`;

    const onSliderUpdate = () => {
      const m = calcStage1Metrics();
      const gateLbl = document.getElementById('h-gate-lbl');
      const relLbl = document.getElementById('h-rel-lbl');
      const pEl = document.getElementById('h-p-val');
      const fEl = document.getElementById('h-f-val');
      if (gateLbl) gateLbl.textContent = `${state.gatePct}%`;
      if (relLbl) relLbl.textContent = `${state.reliefPct}%`;
      if (pEl) pEl.textContent = `${m.pressure} kPa`;
      if (fEl) fEl.textContent = `${m.flow} m³/s`;
    };

    gateSl.addEventListener('input', (e) => {
      state.gatePct = Number(e.target.value);
      onSliderUpdate();
    });
    reliefSl.addEventListener('input', (e) => {
      state.reliefPct = Number(e.target.value);
      onSliderUpdate();
    });

    verifyBtn.addEventListener('click', () => {
      const m = calcStage1Metrics();
      if (!allInspected || state.siltPct > 0) {
        sdk.playSound('alert');
        state.s1MsgKey = 's1_warn_clean';
        state.s1Kind = 'warn';
        reportAiState('silt_not_cleaned', true);
        render();
        return;
      }
      if (m.pressure > 250) {
        sdk.playSound('alert');
        state.s1MsgKey = 's1_warn_burst';
        state.s1Kind = 'warn';
        reportAiState('pipe_burst', true);
        render();
        return;
      }
      if (m.pressure >= 180 && m.pressure <= 220 && m.flow >= 4.2 && m.flow <= 5.4) {
        sdk.playSound('success');
        state.stage = 2;
        reportAiState(null, false);
        render();
      } else {
        sdk.playSound('alert');
        state.s1MsgKey = 's1_warn_range';
        state.s1Kind = 'warn';
        reportAiState('range_off', true);
        render();
      }
    });

    simBox.append(svgWrap, sensorRow, cleanBtn, meters, gateGrp, reliefGrp, fb);
    card.append(hdr, intro, simBox, verifyBtn);
    container.appendChild(card);
  }

  function renderStage2() {
    const shiftLoads = [65, 95, 115];
    const card = document.createElement('section');
    card.className = 'card card-accent-stem';
    card.innerHTML = `<div class="rank-pill" style="margin-bottom:10px;">⚙️ ${L('stage2_badge')}</div>`;

    const hdr = document.createElement('div');
    hdr.className = 'section-header';
    const h2 = document.createElement('h2');
    h2.className = 'section-title';
    h2.textContent = L('s2_title');
    hdr.append(h2, makeSpeakBtn(`${L('s2_title')}. ${L('s2_intro')}`));

    const intro = document.createElement('p');
    intro.className = 'section-subtitle';
    intro.textContent = L('s2_intro');

    const simBox = document.createElement('div');
    simBox.className = 'sim-box';
    simBox.style.marginTop = '12px';

    const shiftBanner = document.createElement('div');
    shiftBanner.className = 'feedback-banner info';
    shiftBanner.id = 'h-shift-banner';
    shiftBanner.style.fontWeight = '700';
    shiftBanner.textContent = L('s2_shifts')[state.shiftIdx] || L('s2_shifts')[2];

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'sim-canvas-wrap';
    const canvas = document.createElement('canvas');
    canvas.width = 360;
    canvas.height = 216;
    canvas.style.background = '#070E1D';
    canvas.style.border = '1px solid #334155';
    canvasWrap.appendChild(canvas);

    const meters = document.createElement('div');
    meters.className = 'meter-grid';
    meters.innerHTML = `
      <div class="meter-box">
        <div class="meter-label">${L('s2_volt')}</div>
        <div class="meter-value" id="h-v-val">220 V</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">${L('s2_freq')}</div>
        <div class="meter-value" id="h-hz-val">50.0 Hz</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">${L('s2_hold')}</div>
        <div class="meter-value" id="h-hold-val" style="color:var(--humanity-emerald)">0.0 / 2.5s</div>
      </div>
    `;

    const nozGrp = document.createElement('div');
    nozGrp.className = 'slider-group';
    nozGrp.innerHTML = `<div class="slider-label-row"><span>${L('s2_nozzle')}</span><span id="h-noz-lbl">${state.nozzlePct}%</span></div>`;
    const nozSl = document.createElement('input');
    nozSl.type = 'range';
    nozSl.min = '10';
    nozSl.max = '100';
    nozSl.value = String(state.nozzlePct);
    nozSl.className = 'touch-slider';
    nozSl.setAttribute('data-hydro-s2', 'nozzle');
    nozGrp.appendChild(nozSl);

    const dampGrp = document.createElement('div');
    dampGrp.className = 'slider-group';
    dampGrp.innerHTML = `<div class="slider-label-row"><span>${L('s2_damper')}</span><span id="h-damp-lbl">${state.damperPct}%</span></div>`;
    const dampSl = document.createElement('input');
    dampSl.type = 'range';
    dampSl.min = '0';
    dampSl.max = '80';
    dampSl.value = String(state.damperPct);
    dampSl.className = 'touch-slider';
    dampSl.setAttribute('data-hydro-s2', 'damper');
    dampGrp.appendChild(dampSl);

    nozSl.addEventListener('input', (e) => {
      state.nozzlePct = Number(e.target.value);
      const el = document.getElementById('h-noz-lbl');
      if (el) el.textContent = `${state.nozzlePct}%`;
    });
    dampSl.addEventListener('input', (e) => {
      state.damperPct = Number(e.target.value);
      const el = document.getElementById('h-damp-lbl');
      if (el) el.textContent = `${state.damperPct}%`;
    });

    const statusFb = document.createElement('div');
    statusFb.className = 'feedback-banner info';
    statusFb.id = 'h-s2-fb';
    statusFb.textContent = L('s2_status_hold');

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.id = 'hydro-s2-next';
    nextBtn.className = 'btn btn-emerald btn-block';
    nextBtn.style.marginTop = '12px';
    nextBtn.disabled = !state.s2Done;
    nextBtn.textContent = L('s2_next_btn');
    nextBtn.addEventListener('click', () => {
      stopAnim();
      sdk.playSound('success');
      state.stage = 3;
      reportAiState(null, false);
      render();
    });

    simBox.append(shiftBanner, canvasWrap, meters, nozGrp, dampGrp, statusFb);
    card.append(hdr, intro, simBox, nextBtn);
    container.appendChild(card);

    // Real-time Canvas Physics + Oscilloscope Loop
    const g = canvas.getContext('2d');
    let wheelAngle = 0;
    let phase = 0;
    let lastTs = performance.now();

    function frame(now) {
      if (state.stage !== 2) {
        stopAnim();
        return;
      }
      const dt = Math.min(0.25, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const demandKw = shiftLoads[state.shiftIdx] || 115;
      const genKw = state.nozzlePct * 1.95 - state.damperPct * 0.65;
      const voltage = Math.round(Math.max(150, Math.min(280, 220 + (genKw - demandKw) * 1.15)));
      const freq = Number((50 + (voltage - 220) * 0.045).toFixed(1));
      const inZone = voltage >= 212 && voltage <= 232;

      if (!state.s2Done) {
        if (inZone) {
          state.holdSec += dt;
          if (state.holdSec >= 2.5) {
            if (state.shiftIdx < 2) {
              state.shiftIdx += 1;
              state.holdSec = 0;
              sdk.playSound('step');
              shiftBanner.textContent = L('s2_shifts')[state.shiftIdx];
            } else {
              state.s2Done = true;
              state.holdSec = 2.5;
              sdk.playSound('success');
              nextBtn.disabled = false;
              statusFb.className = 'feedback-banner success';
              statusFb.textContent = L('s2_done');
            }
          }
        } else {
          state.holdSec = Math.max(0, state.holdSec - dt * 0.5);
        }
      }

      // Update live telemetry DOM
      const vEl = document.getElementById('h-v-val');
      const hzEl = document.getElementById('h-hz-val');
      const hEl = document.getElementById('h-hold-val');
      if (vEl) {
        vEl.textContent = `${voltage} V`;
        vEl.style.color = inZone ? 'var(--humanity-emerald)' : voltage > 232 ? 'var(--humanity-coral)' : 'var(--stem-amber)';
      }
      if (hzEl) hzEl.textContent = `${freq} Hz`;
      if (hEl) hEl.textContent = `${state.holdSec.toFixed(1)} / 2.5s`;

      if (!state.s2Done) {
        statusFb.className = `feedback-banner ${inZone ? 'success' : 'warn'}`;
        statusFb.textContent = voltage < 212 ? L('s2_status_low') : voltage > 232 ? L('s2_status_high') : L('s2_status_hold');
        if (!inZone && now - state.lastS2ErrTs > 2600) {
          state.lastS2ErrTs = now;
          reportAiState(voltage < 212 ? 'voltage_low' : 'voltage_high', false);
        }
      }

      // Draw Canvas
      const spinSpeed = 1.5 + (state.nozzlePct / 100) * 7.0;
      wheelAngle += spinSpeed * dt;
      phase += (freq / 50) * 6 * dt;

      g.clearRect(0, 0, canvas.width, canvas.height);

      // Water nozzle jet
      g.fillStyle = '#0284C7';
      g.fillRect(14, 98, 72, 16);
      g.fillStyle = '#38BDF8';
      const jetW = Math.max(6, Math.round((state.nozzlePct / 100) * 14));
      g.fillRect(86, 106 - jetW / 2, 46, jetW);

      // Spinning Pelton Turbine Wheel
      const wx = 136;
      const wy = 114;
      g.save();
      g.translate(wx, wy);
      g.rotate(wheelAngle);
      g.strokeStyle = inZone ? '#34D399' : '#38BDF8';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(0, 0, 34, 0, Math.PI * 2);
      g.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * 38, Math.sin(a) * 38);
        g.stroke();
      }
      g.fillStyle = '#FACC15';
      g.beginPath();
      g.arc(0, 0, 10, 0, Math.PI * 2);
      g.fill();
      g.restore();

      // Voltage Oscilloscope Box on right half
      g.fillStyle = '#0F172A';
      g.strokeStyle = '#334155';
      g.lineWidth = 2;
      g.fillRect(194, 24, 152, 168);
      g.strokeRect(194, 24, 152, 168);

      // Safe target band
      g.fillStyle = 'rgba(52, 211, 153, 0.14)';
      g.fillRect(196, 86, 148, 44);

      // Sine Wave
      g.strokeStyle = inZone ? '#34D399' : voltage > 232 ? '#FB7185' : '#FACC15';
      g.lineWidth = 2.5;
      g.beginPath();
      const amp = Math.min(62, Math.max(12, ((voltage - 140) / 140) * 58));
      for (let x = 0; x <= 144; x += 3) {
        const y = 108 + Math.sin(phase + x * 0.08) * amp;
        if (x === 0) g.moveTo(198 + x, y);
        else g.lineTo(198 + x, y);
      }
      g.stroke();

      g.fillStyle = '#CBD5E1';
      g.font = 'bold 12px sans-serif';
      g.fillText(`${voltage}V (${demandKw}kW)`, 204, 44);

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  function renderStage3() {
    const choices = L('s3_choices');
    const selected = choices.find((c) => c.id === state.choiceId);

    const card = document.createElement('section');
    card.className = 'card card-accent-humanity';
    card.innerHTML = `<div class="rank-pill" style="margin-bottom:10px; color:var(--humanity-coral); border-color:rgba(251,113,133,0.45);">💛 ${L('stage3_badge')}</div>`;

    const illu = document.createElement('div');
    illu.className = 'story-illustration';
    illu.innerHTML = `
      <svg viewBox="0 0 360 165" aria-hidden="true">
        <rect width="360" height="165" rx="14" fill="#0B1324"/>
        <rect x="24" y="34" width="96" height="96" rx="8" fill="#0284C7" opacity="0.65"/>
        <rect x="116" y="28" width="28" height="106" rx="4" fill="#475569"/>
        <path d="M144 96 Q210 100 328 128" fill="none" stroke="${selected && selected.id === 'c' ? '#FB7185' : '#38BDF8'}" stroke-width="${selected && selected.id === 'c' ? 14 : 6}" stroke-linecap="round"/>
        <text x="240" y="96" text-anchor="middle" font-size="30">🏘️</text>
        <text x="296" y="102" text-anchor="middle" font-size="26">${selected && selected.best ? '📢🐄' : '🌾'}</text>
      </svg>`;
    card.appendChild(illu);

    if (!selected) {
      const hdr = document.createElement('div');
      hdr.className = 'section-header';
      hdr.style.marginTop = '12px';
      const h2 = document.createElement('h2');
      h2.className = 'section-title';
      h2.textContent = L('s3_title');
      hdr.append(h2, makeSpeakBtn(`${L('s3_title')}. ${L('s3_story')}`));

      const story = document.createElement('p');
      story.className = 'section-subtitle';
      story.textContent = L('s3_story');

      const list = document.createElement('div');
      list.className = 'choice-list';
      list.style.marginTop = '14px';

      choices.forEach((ch) => {
        const row = document.createElement('div');
        row.className = 'choice-item';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.setAttribute('data-hydro-choice', ch.id);
        btn.innerHTML = `<span class="choice-emoji">${ch.emoji}</span><span>${ch.label}</span>`;
        btn.addEventListener('click', () => {
          sdk.playSound(ch.best ? 'success' : 'step');
          state.choiceId = ch.id;
          reportAiState(null, false);
          render();
        });
        row.append(btn, makeSpeakBtn(ch.label));
        list.appendChild(row);
      });

      card.append(hdr, story, list);
    } else {
      const hdr = document.createElement('div');
      hdr.className = 'section-header';
      hdr.style.marginTop = '12px';
      const h2 = document.createElement('h2');
      h2.className = 'section-title';
      h2.textContent = `${selected.emoji} ${selected.label}`;
      hdr.append(h2, makeSpeakBtn(selected.conseq));

      const fb = document.createElement('div');
      fb.className = `feedback-banner ${selected.best ? 'success' : 'info'}`;
      fb.style.marginTop = '12px';
      fb.textContent = selected.conseq;

      const row = document.createElement('div');
      row.className = 'btn-row';
      row.style.marginTop = '14px';

      const rethink = document.createElement('button');
      rethink.type = 'button';
      rethink.className = 'btn btn-secondary';
      rethink.textContent = L('s3_rethink');
      rethink.addEventListener('click', () => {
        sdk.playSound('tap');
        state.choiceId = null;
        render();
      });

      const finish = document.createElement('button');
      finish.type = 'button';
      finish.id = 'hydro-finish-btn';
      finish.className = 'btn btn-emerald';
      finish.textContent = L('s3_finish');
      finish.addEventListener('click', () => {
        sdk.playSound('celebrate');
        sdk.completeMission({
          stars: 20,
          stemBadge: {
            id: 'hydro_turbine_master',
            icon: '⚙️',
            my: 'ရေအားတာဘိုင် ပညာရှင်',
            en: 'Hydro Turbine Master'
          },
          heartBadge: {
            id: 'valley_guardian',
            icon: '🌊',
            my: 'မြစ်ဝှမ်း စောင့်ရှောက်သူ',
            en: 'Valley Guardian'
          }
        });
        state.stage = 4;
        render();
      });

      row.append(rethink, finish);
      card.append(hdr, fb, row);
    }

    container.appendChild(card);
  }

  function renderReward() {
    const card = document.createElement('section');
    card.className = 'card card-accent-emerald';
    card.innerHTML = `<div class="rank-pill" style="margin-bottom:10px;">🎉 ${L('stage4_badge')}</div>`;

    const hdr = document.createElement('div');
    hdr.className = 'section-header';
    const h2 = document.createElement('h2');
    h2.className = 'section-title';
    h2.textContent = L('rew_title');
    hdr.append(h2, makeSpeakBtn(`${L('rew_title')}. ${L('rew_takeaway')}`));

    const badges = document.createElement('div');
    badges.className = 'reward-badges-row';
    badges.style.marginTop = '12px';
    badges.innerHTML = `
      <div class="reward-badge-card stem">
        <div style="font-size:2.2rem;">⚙️</div>
        <div style="font-weight:700;">${lang === 'my' ? 'ရေအားတာဘိုင် ပညာရှင်' : 'Hydro Turbine Master'}</div>
      </div>
      <div class="reward-badge-card humanity">
        <div style="font-size:2.2rem;">🌊</div>
        <div style="font-weight:700;">${lang === 'my' ? 'မြစ်ဝှမ်း စောင့်ရှောက်သူ' : 'Valley Guardian'}</div>
      </div>`;

    const stars = document.createElement('div');
    stars.className = 'feedback-banner info';
    stars.style.marginTop = '12px';
    stars.style.justifyContent = 'center';
    stars.style.fontWeight = '700';
    stars.textContent = L('rew_stars');

    const takeaway = document.createElement('div');
    takeaway.className = 'feedback-banner success';
    takeaway.style.marginTop = '12px';
    takeaway.textContent = L('rew_takeaway');

    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'btn btn-primary btn-block';
    back.style.marginTop = '16px';
    back.textContent = L('rew_back');
    back.addEventListener('click', () => sdk.exitToHub());

    card.append(hdr, badges, stars, takeaway, back);
    container.appendChild(card);
  }

  render();

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'en' ? 'en' : 'my';
      render();
    },
    unmount() {
      stopAnim();
      if (sdk.ai && typeof sdk.ai.clearContext === 'function') {
        sdk.ai.clearContext();
      }
    }
  };
}
