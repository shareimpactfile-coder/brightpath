// BrightPath Custom Mission: Earthquake-Safe School Architect
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const COPY = {
  en: {
    title: 'Earthquake-Safe School Architect',
    exit: 'Exit to Hub',
    stageLabel: 'Stage',
    speak: 'Listen',
    nextStage: 'Continue to Next Stage →',
    stage1: {
      name: 'Stage 1: Soil & Foundation Inspection',
      prompt: 'Tap all 3 underground soil probes to inspect bearing strength and liquefaction risk, then choose the safest foundation.',
      probeHint: 'Probes inspected',
      probes: {
        mud: {
          label: 'Probe A · Soft Mud (2m)',
          layer: 'Waterlogged Clay & Silt',
          bearing: '45 kPa (Very Weak)',
          risk: 'HIGH Liquefaction Risk',
          detail: 'During shaking, trapped water pushes mud grains apart so buildings sink or tilt.'
        },
        sand: {
          label: 'Probe B · Loose Sand (6m)',
          layer: 'Saturated River Sand',
          bearing: '95 kPa (Unstable)',
          risk: 'MEDIUM-HIGH Liquefaction Risk',
          detail: 'Loose wet sand loses strength under seismic waves unless bypassed by deep pilings.'
        },
        bedrock: {
          label: 'Probe C · Solid Bedrock (12m)',
          layer: 'Dense Limestone Bedrock',
          bearing: '650 kPa (Rock Solid)',
          risk: 'NONE · Stable Anchor',
          detail: 'Solid bedrock stays rigid during quakes and can safely anchor deep concrete pilings.'
        }
      },
      foundationTitle: 'Choose School Foundation Design',
      foundationLocked: 'Inspect all 3 underground probes first to unlock foundation engineering.',
      options: [
        {
          id: 'shallow',
          label: 'Shallow Brick Footing (1.5m)',
          feedback: 'Warning! Shallow bricks sit right inside Soft Mud and will sink during liquefaction.',
          ok: false
        },
        {
          id: 'timber',
          label: 'Unbraced Timber Posts (4m)',
          feedback: 'Unsafe! Timber posts stop inside Loose Sand and cannot resist strong lateral shear.',
          ok: false
        },
        {
          id: 'pilings',
          label: 'Deep Reinforced Concrete Pilings (12m into Bedrock)',
          feedback: 'Excellent engineering! Deep steel-reinforced concrete pilings bypass mud and sand to lock into solid bedrock.',
          ok: true
        }
      ]
    },
    stage2: {
      name: 'Stage 2: Live Shake-Table Simulator (M 6.8)',
      prompt: 'Drag or tap steel cross-braces and a tuned mass damper onto the 2-story school frame, then run the Magnitude 6.8 quake test!',
      paletteTitle: 'Structural Retrofits (Drag onto Frame or Tap)',
      tools: {
        brace1: 'Ground Floor Steel X-Braces',
        brace2: 'Upper Floor Steel X-Braces',
        damper: 'Roof Tuned Mass Damper'
      },
      installed: 'Installed',
      installHint: 'Click to toggle or drag onto frame',
      runTest: 'Run Magnitude 6.8 Quake Test',
      running: 'Testing Seismic Waves...',
      resetTest: 'Reset Frame',
      swayLabel: 'Peak Roof Sway',
      limitLabel: 'Safe Drift Limit: ≤ 4.5 cm',
      statusIdle: 'Ready for shake-table test. Add structural reinforcements before testing.',
      statusPass: 'PASSED! Peak sway stayed at {sway} cm — well under the 4.5 cm collapse threshold. The frame survived Magnitude 6.8 intact!',
      statusFail: 'STRUCTURAL FAILURE! Sway reached {sway} cm (> 4.5 cm limit). Soft-story bending cracked the walls. Install both cross-braces and the tuned mass damper!'
    },
    stage3: {
      name: 'Stage 3: Humanity — Emergency Shelter Plan',
      prompt: 'The Magnitude 6.8 quake has passed and our reinforced school stands strong! Neighboring families, elderly villagers, and frightened stray animals arrive seeking shelter. How will you organize the hall?',
      choices: [
        {
          id: 'lock',
          label: 'Keep the school gates locked so classrooms stay clean for Monday lessons.',
          feedback: 'A safe building is meant to protect lives first. In emergencies, schools serve as vital community havens.',
          ok: false
        },
        {
          id: 'strong_only',
          label: 'Only allow healthy young adults inside so space stays quiet.',
          feedback: 'Elders, young children, and injured neighbors are the most vulnerable after a quake and need safe shelter most.',
          ok: false
        },
        {
          id: 'inclusive',
          label: 'Set up accessible ground-floor zones for elders & families, a calm first-aid corner, and a covered safe pen outside for stray & village animals.',
          feedback: 'Compassionate leadership! Everyone — including elders, children, and animals — stays safe, respected, and cared for.',
          ok: true
        }
      ],
      completeTitle: 'Mission Complete!',
      completeDesc: 'You combined geotechnical science, seismic engineering, and community compassion to build a resilient Safe Haven.',
      starsLabel: 'Dream Stars Earned',
      stemBadgeLabel: 'STEM Badge',
      heartBadgeLabel: 'Humanity Badge',
      claimBtn: 'Claim Rewards & Finish Mission'
    }
  },
  my: {
    title: 'ငလျင်ဒဏ်ခံ ကျောင်းတော် ဗိသုကာ',
    exit: 'ပင်မစာမျက်နှာသို့',
    stageLabel: 'အဆင့်',
    speak: 'နားထောင်မည်',
    nextStage: 'နောက်တစ်ဆင့်သို့ →',
    stage1: {
      name: 'အဆင့် ၁ — မြေအောက်လွှာနှင့် အုတ်မြစ် စစ်ဆေးခြင်း',
      prompt: 'မြေအောက် စမ်းသပ်ချောင်း ၃ ခုလုံးကို နှိပ်၍ မြေသားခံနိုင်ရည်နှင့် မြေပျော့အရည်ပျော်မှုအန္တရာယ်ကို စစ်ဆေးပြီး အလုံခြုံဆုံး အုတ်မြစ်ကို ရွေးချယ်ပါ။',
      probeHint: 'စစ်ဆေးပြီးသော စမ်းသပ်ချောင်း',
      probes: {
        mud: {
          label: 'စမ်းသပ်ချက် A · ရွှံ့နွံပျော့ (၂ မီတာ)',
          layer: 'ရေဝပ်နေသော ရွှံ့စေးနှင့် နုန်းမြေ',
          bearing: '45 kPa (အလွန်ပျော့)',
          risk: 'မြေပျော့အန္တရာယ် မြင့်မား',
          detail: 'ငလျင်လှုပ်ချိန်တွင် ရွှံ့နွံထဲမှ ရေဖိအားကြောင့် အဆောက်အအုံ နစ်မြုပ်တိမ်းစောင်းနိုင်သည်။'
        },
        sand: {
          label: 'စမ်းသပ်ချက် B · သဲမြေပျော့ (၆ မီတာ)',
          layer: 'ရေစိမ့်ဝင်နေသော မြစ်သဲလွှာ',
          bearing: '95 kPa (မတည်ငြိမ်)',
          risk: 'မြေပျော့အန္တရာယ် အသင့်အတင့်မြင့်',
          detail: 'ငလျင်လှိုင်းကြောင့် သဲမြေပျော့ ခံနိုင်ရည်ကျဆင်းသဖြင့် နက်ရှိုင်းသော တိုင်များဖြင့် ကျော်လွှားရမည်။'
        },
        bedrock: {
          label: 'စမ်းသပ်ချက် C · ကျောက်သားမာ (၁၂ မီတာ)',
          layer: 'ခိုင်မာသော ထုံးကျောက်သားလွှာ',
          bearing: '650 kPa (အလွန်ခိုင်ခံ့)',
          risk: 'အန္တရာယ်မရှိ · ခိုင်မာသော အခြေ',
          detail: 'ကျောက်သားမာသည် ငလျင်ဒဏ်တွင် ခိုင်မြဲနေသဖြင့် ကွန်ကရစ်တိုင်နက်များ စိုက်ထူရန် အကောင်းဆုံးဖြစ်သည်။'
        }
      },
      foundationTitle: 'ကျောင်းအုတ်မြစ် ဒီဇိုင်းကို ရွေးချယ်ပါ',
      foundationLocked: 'အုတ်မြစ်ဒီဇိုင်း ရွေးချယ်ရန် မြေအောက် စမ်းသပ်ချောင်း ၃ ခုလုံးကို အရင်စစ်ဆေးပါ။',
      options: [
        {
          id: 'shallow',
          label: 'အုတ်မြစ်တိမ် (၁.၅ မီတာ)',
          feedback: 'သတိပြုပါ! အုတ်မြစ်တိမ်သည် ရွှံ့နွံပျော့အလွှာထဲတွင်သာ ရှိနေသဖြင့် ငလျင်လှုပ်လျှင် နစ်မြုပ်သွားမည်။',
          ok: false
        },
        {
          id: 'timber',
          label: 'အထိန်းမပါသော သစ်သားတိုင် (၄ မီတာ)',
          feedback: 'မလုံခြုံပါ! သစ်သားတိုင်များသည် သဲမြေပျော့တွင် ရပ်တန့်နေပြီး ဘေးတိုက်ငလျင်အားကို မခံနိုင်ပါ။',
          ok: false
        },
        {
          id: 'pilings',
          label: 'ကျောက်သားမာအထိ စိုက်ထူသော သံကူကွန်ကရစ် တိုင်နက်များ (၁၂ မီတာ)',
          feedback: 'အလွန်ကောင်းမွန်သော အင်ဂျင်နီယာဆုံးဖြတ်ချက်! တိုင်နက်များက ရွှံ့နွံနှင့် သဲလွှာကို ဖြတ်ကျော်၍ ကျောက်သားမာတွင် ခိုင်မြဲစွာ တွယ်ကပ်ထားနိုင်သည်။',
          ok: true
        }
      ]
    },
    stage2: {
      name: 'အဆင့် ၂ — ငလျင်လှုပ်ခတ်မှု စမ်းသပ်စင် (ပြင်းအား ၆.၈)',
      prompt: '၂ ထပ် ကျောင်းဘောင်ပေါ်သို့ သံမဏိကြက်ခြေခတ်တန်းများနှင့် ခေါင်မိုး တုန်ခါမှုထိန်းချုပ်တုံး (Tuned Mass Damper) တို့ကို ဆွဲတင် သို့မဟုတ် နှိပ်၍တပ်ဆင်ပြီး ငလျင်ပြင်းအား ၆.၈ စမ်းသပ်မှုကို စတင်ပါ။',
      paletteTitle: 'အားဖြည့်တည်ဆောက်မှုများ (ဆွဲတင်ရန် သို့မဟုတ် နှိပ်ရန်)',
      tools: {
        brace1: 'မြေညီထပ် သံမဏိကြက်ခြေခတ်တန်း',
        brace2: 'အပေါ်ထပ် သံမဏိကြက်ခြေခတ်တန်း',
        damper: 'ခေါင်မိုး တုန်ခါမှုထိန်းချုပ်တုံး (Damper)'
      },
      installed: 'တပ်ဆင်ပြီး',
      installHint: 'တပ်ဆင်ရန်/ဖြုတ်ရန် နှိပ်ပါ သို့မဟုတ် ဆွဲထည့်ပါ',
      runTest: 'ပြင်းအား ၆.၈ ငလျင် စမ်းသပ်မည်',
      running: 'ငလျင်လှိုင်း စမ်းသပ်နေသည်...',
      resetTest: 'ပြန်လည်စတင်မည်',
      swayLabel: 'အများဆုံး ယိမ်းနွဲ့မှု',
      limitLabel: 'ဘေးကင်းကန့်သတ်ချက်: ≤ 4.5 cm',
      statusIdle: 'စမ်းသပ်ရန် အသင့်ဖြစ်ပါပြီ။ မစမ်းသပ်မီ အားဖြည့်တန်းများ တပ်ဆင်ကြည့်ပါ။',
      statusPass: 'အောင်မြင်သည်! အများဆုံး ယိမ်းနွဲ့မှုမှာ {sway} cm သာ ရှိပြီး 4.5 cm ကန့်သတ်ချက်အောက်တွင် ရှိသဖြင့် ကျောင်းဆောင် ဘေးကင်းစွာ ခံနိုင်ရည်ရှိခဲ့သည်။',
      statusFail: 'အဆောက်အအုံ ပျက်စီးနိုင်သည်! ယိမ်းနွဲ့မှု {sway} cm (> 4.5 cm) ထိ မြင့်တက်သွားသည်။ ကြက်ခြေခတ်တန်း ၂ ထပ်လုံးနှင့် Damper ကို တပ်ဆင်ပြီး ထပ်စမ်းသပ်ပါ။'
    },
    stage3: {
      name: 'အဆင့် ၃ — လူသားချင်းစာနာမှု အရေးပေါ် ခိုလှုံရာ အစီအစဉ်',
      prompt: 'ပြင်းအား ၆.၈ ငလျင် ပြီးဆုံးသွားပြီး ကျွန်ုပ်တို့၏ ကျောင်းဆောင်ကြီး ခိုင်မာစွာ ရပ်တည်နိုင်ခဲ့ပါသည်။ အိမ်နီးချင်း မိသားစုများ၊ သက်ကြီးရွယ်အိုများနှင့် ကြောက်လန့်နေသော တိရစ္ဆာန်လေးများ ခိုလှုံရန် ရောက်ရှိလာကြသည်။ ခန်းမကို မည်သို့ စီစဉ်မည်နည်း။',
      choices: [
        {
          id: 'lock',
          label: 'စာသင်ခန်းများ သန့်ရှင်းနေစေရန် ကျောင်းတံခါးကို သော့ခတ်ထားမည်။',
          feedback: 'လုံခြုံသော အဆောက်အအုံသည် လူ့အသက်များကို အရင်ကာကွယ်ပေးရန် ဖြစ်သည်။ ဘေးအန္တရာယ်ချိန်တွင် ကျောင်းများသည် ရပ်ရွာခိုလှုံရာဖြစ်သည်။',
          ok: false
        },
        {
          id: 'strong_only',
          label: 'တိတ်ဆိတ်စေရန် ကျန်းမာသန်စွမ်းသော လူငယ်လူရွယ်များကိုသာ ဝင်ခွင့်ပြုမည်။',
          feedback: 'ငလျင်အပြီးတွင် သက်ကြီးရွယ်အိုများ၊ ကလေးငယ်များနှင့် ဒဏ်ရာရသူများသည် အလုံခြုံဆုံး အကာအကွယ်ကို အလိုအပ်ဆုံး ဖြစ်ကြသည်။',
          ok: false
        },
        {
          id: 'inclusive',
          label: 'သက်ကြီးရွယ်အိုနှင့် မိသားစုများအတွက် မြေညီထပ်ဇုန်၊ ရှေးဦးသူနာပြုထောင့်နှင့် အပြင်ဘက်တွင် တိရစ္ဆာန်များအတွက် အမိုးအကာပါ ခြံငယ်တစ်ခု စီစဉ်ပေးမည်။',
          feedback: 'ဂရုဏာတရားပြည့်ဝသော ဦးဆောင်မှုပါပဲ! သက်ကြီးရွယ်အို၊ ကလေးငယ်နှင့် တိရစ္ဆာန်လေးများအပါအဝင် အားလုံး ဘေးကင်းနွေးထွေးစွာ ခိုလှုံနိုင်ပါပြီ။',
          ok: true
        }
      ],
      completeTitle: 'မစ်ရှင် အောင်မြင်ပါပြီ!',
      completeDesc: 'ဘူမိဗေဒပညာ၊ ငလျင်အင်ဂျင်နီယာပညာနှင့် လူသားချင်းစာနာမှုတို့ကို ပေါင်းစပ်၍ ဘေးကင်းလုံခြုံသော ခိုလှုံရာကို တည်ဆောက်နိုင်ခဲ့ပါသည်။',
      starsLabel: 'ရရှိသော အိပ်မက်ကြယ်ပွင့်များ',
      stemBadgeLabel: 'STEM တံဆိပ်',
      heartBadgeLabel: 'လူသားချင်းစာနာမှု တံဆိပ်',
      claimBtn: 'ဆုလာဘ်များရယူပြီး မစ်ရှင်ပြီးဆုံးမည်'
    }
  }
};

const STYLES = `
  .bp-eq-root {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Myanmar", sans-serif;
    background: #0f172a;
    color: #f8fafc;
    border-radius: 18px;
    padding: 18px;
    max-width: 900px;
    margin: 0 auto;
    box-sizing: border-box;
    border: 1px solid #334155;
  }
  .bp-eq-root * { box-sizing: border-box; }
  .bp-eq-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-bottom: 14px;
    border-bottom: 1px solid #1e293b;
    margin-bottom: 16px;
  }
  .bp-eq-title-wrap { display: flex; flex-direction: column; gap: 4px; }
  .bp-eq-title { font-size: 1.2rem; font-weight: 700; color: #38bdf8; margin: 0; }
  .bp-eq-stage-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.85rem;
    color: #cbd5e1;
  }
  .bp-eq-dots { display: flex; gap: 6px; }
  .bp-eq-dot {
    width: 10px; height: 10px; border-radius: 999px;
    background: #334155; transition: background 0.2s;
  }
  .bp-eq-dot.active { background: #38bdf8; }
  .bp-eq-dot.done { background: #22c55e; }
  .bp-eq-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 10px;
    padding: 8px 14px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: transform 0.1s, background 0.15s, border-color 0.15s;
  }
  .bp-eq-btn:hover { background: #334155; border-color: #64748b; }
  .bp-eq-btn:active { transform: scale(0.98); }
  .bp-eq-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .bp-eq-btn.primary { background: #0284c7; border-color: #38bdf8; color: #ffffff; }
  .bp-eq-btn.primary:hover { background: #0369a1; }
  .bp-eq-btn.success { background: #16a34a; border-color: #4ade80; color: #ffffff; }
  .bp-eq-btn.success:hover { background: #15803d; }
  .bp-eq-prompt-box {
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 12px 14px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }
  .bp-eq-prompt-text { margin: 0; font-size: 0.96rem; line-height: 1.55; color: #e2e8f0; }
  .bp-eq-grid-2 {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 16px;
  }
  @media (max-width: 720px) {
    .bp-eq-grid-2 { grid-template-columns: 1fr; }
  }
  .bp-eq-panel {
    background: #0b1220;
    border: 1px solid #26354d;
    border-radius: 14px;
    padding: 14px;
  }
  .bp-eq-svg-wrap { width: 100%; overflow: hidden; border-radius: 10px; }
  .bp-eq-probe-card {
    background: #162033;
    border: 1px solid #334155;
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 10px;
  }
  .bp-eq-probe-card h4 { margin: 0 0 4px 0; font-size: 0.95rem; color: #7dd3fc; }
  .bp-eq-probe-meta { font-size: 0.82rem; color: #cbd5e1; line-height: 1.45; }
  .bp-eq-risk-high { color: #f87171; font-weight: 700; }
  .bp-eq-risk-med { color: #fbbf24; font-weight: 700; }
  .bp-eq-risk-ok { color: #4ade80; font-weight: 700; }
  .bp-eq-opt-list { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
  .bp-eq-opt {
    text-align: left;
    background: #162033;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 12px 14px;
    color: #f1f5f9;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 0.92rem;
    line-height: 1.4;
  }
  .bp-eq-opt:hover { border-color: #38bdf8; background: #1e293b; }
  .bp-eq-opt.chosen-ok { border-color: #22c55e; background: rgba(34, 197, 94, 0.14); }
  .bp-eq-opt.chosen-bad { border-color: #ef4444; background: rgba(239, 68, 68, 0.14); }
  .bp-eq-feedback {
    margin-top: 12px;
    padding: 10px 12px;
    border-radius: 10px;
    font-size: 0.9rem;
    line-height: 1.45;
  }
  .bp-eq-feedback.ok { background: rgba(34, 197, 94, 0.15); border: 1px solid #22c55e; color: #bbf7d0; }
  .bp-eq-feedback.warn { background: rgba(239, 68, 68, 0.15); border: 1px solid #ef4444; color: #fecaca; }
  .bp-eq-canvas-box {
    background: #070d18;
    border: 1px solid #26354d;
    border-radius: 12px;
    overflow: hidden;
    position: relative;
  }
  .bp-eq-canvas { display: block; width: 100%; height: 290px; }
  .bp-eq-tool-chip {
    background: #162033;
    border: 1px dashed #475569;
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 8px;
    cursor: grab;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.88rem;
  }
  .bp-eq-tool-chip.active {
    border-style: solid;
    border-color: #22c55e;
    background: rgba(34, 197, 94, 0.14);
  }
  .bp-eq-hud {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
    margin-top: 10px;
    font-size: 0.88rem;
  }
  .bp-eq-reward-card {
    background: linear-gradient(135deg, rgba(14,165,233,0.16), rgba(34,197,94,0.16));
    border: 1px solid #38bdf8;
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    margin-top: 16px;
  }
  .bp-eq-badges {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin: 14px 0;
  }
  .bp-eq-badge {
    background: #0f172a;
    border: 1px solid #475569;
    border-radius: 12px;
    padding: 10px 14px;
    min-width: 150px;
  }
  .bp-eq-footer-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
    gap: 10px;
  }
`;

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;

  const state = {
    stage: 1,
    mistakeCount: 0,
    lastError: null,
    probed: { mud: false, sand: false, bedrock: false },
    activeProbe: null,
    foundationChoice: null,
    foundationPassed: false,
    retrofits: { brace1: false, brace2: false, damper: false },
    simRunning: false,
    simTime: 0,
    simPeakSway: 0,
    simOutcome: null, // null | 'pass' | 'fail'
    stage3Choice: null,
    stage3Passed: false
  };

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'earthquake_architect');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-eq-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'earthquake_architect',
      title: {
        en: 'Earthquake-Safe School Architect',
        my: 'ငလျင်ဒဏ်ခံ ကျောင်းတော် ဗိသုကာ'
      },
      goal: {
        en: 'Inspect soil bearing strength, reinforce a 2-story school frame against a Magnitude 6.8 quake, and organize an inclusive emergency shelter.',
        my: 'မြေသားခံနိုင်ရည်ကို စစ်ဆေးပြီး ၆.၈ ပြင်းအား ငလျင်ဒဏ်ခံ ကျောင်းဆောင် တည်ဆောက်ကာ အားလုံးပါဝင်နိုင်သော အရေးပေါ်ခိုလှုံရာ စီစဉ်ပါ။'
      },
      scienceConcept: {
        en: 'Liquefaction weakens saturated loose soil during shaking; triangular cross-bracing resists lateral shear, and tuned mass dampers absorb resonance.',
        my: 'ငလျင်လှုပ်ချိန် ရေဝပ်သဲမြေနှင့် ရွှံ့နွံသည် မြေပျော့အရည်ပျော်မှုကြောင့် အားပျော့သွားတတ်ပြီး ကြက်ခြေခတ်တန်းနှင့် Damper တို့က ဘေးတိုက်ယိမ်းနွဲ့မှုကို လျှော့ချပေးသည်။'
      },
      hintTier1: {
        en: 'Compare the bearing capacity (kPa) and liquefaction risk across all three probes before picking a foundation.',
        my: 'အုတ်မြစ်မရွေးမီ စမ်းသပ်ချောင်း ၃ ခုလုံး၏ မြေသားခံနိုင်ရည် (kPa) နှင့် မြေပျော့အန္တရာယ်ကို နှိုင်းယှဉ်ကြည့်ပါ။'
      },
      hintTier2: {
        en: 'Deep pilings need to reach the rigid 650 kPa layer, and both stories plus the roof need lateral stabilization to keep sway ≤ 4.5 cm.',
        my: 'တိုင်နက်များသည် 650 kPa ရှိသော ကျောက်သားမာအလွှာအထိ ရောက်ရန်လိုပြီး ၂ ထပ်လုံးနှင့် ခေါင်မိုးတွင် တုန်ခါမှုထိန်းစနစ် တပ်ဆင်မှသာ 4.5 cm အောက် ရှိမည်။'
      },
      realWorld: {
        en: 'In seismic zones across Myanmar, anchoring school foundations to firm strata and bracing soft ground stories turns schools into safe community shelters.',
        my: 'မြန်မာနိုင်ငံရှိ ငလျင်ဇုန်များတွင် ကျောင်းအဆောက်အအုံများကို ခိုင်မာစွာတည်ဆောက်ခြင်းဖြင့် ဘေးအန္တရာယ်ချိန်တွင် ရပ်ရွာခိုလှုံရာ ဖြစ်လာစေသည်။'
      },
      mistakes: {
        weak_foundation: {
          en: 'Shallow or timber footings stop inside saturated mud/sand layers that lose stiffness under seismic waves.',
          my: 'အုတ်မြစ်တိမ်နှင့် သစ်သားတိုင်များသည် ငလျင်လှုပ်ချိန် အားပျော့သွားသော ရွှံ့နွံနှင့် သဲလွှာထဲတွင်သာ ရပ်တန့်နေသည်။'
        },
        excess_sway: {
          en: 'Unbraced stories experience soft-story drift above 4.5 cm. Check which floor or roof lacks damping.',
          my: 'အထိန်းတန်းမပါသော အထပ်များသည် 4.5 cm ထက် ပိုယိမ်းနွဲ့နိုင်သည်။ မည်သည့်အထပ် သို့မဟုတ် ခေါင်မိုးတွင် အားဖြည့်ရန်လိုသနည်း စစ်ဆေးပါ။'
        },
        shelter_exclusion: {
          en: 'Emergency shelters work best when vulnerable elders, families, and animals are all safely accommodated.',
          my: 'အရေးပေါ်ခိုလှုံရာသည် သက်ကြီးရွယ်အိုများ၊ မိသားစုများနှင့် တိရစ္ဆာန်များအားလုံး ဘေးကင်းစွာ နေထိုင်နိုင်မှသာ ပြည့်စုံသည်။'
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

  function stopSim() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    state.simRunning = false;
  }

  function render() {
    if (unmounted) return;
    const copy = t();
    const stageTitles = [copy.stage1.name, copy.stage2.name, copy.stage3.name];
    const stagePrompts = [copy.stage1.prompt, copy.stage2.prompt, copy.stage3.prompt];

    root.innerHTML = `
      <div class="bp-eq-header">
        <div class="bp-eq-title-wrap">
          <h2 class="bp-eq-title">${copy.title}</h2>
          <div class="bp-eq-stage-pill">
            <span>${copy.stageLabel} ${state.stage}/3 · ${stageTitles[state.stage - 1]}</span>
            <div class="bp-eq-dots">
              <span class="bp-eq-dot ${state.stage === 1 ? 'active' : state.stage > 1 ? 'done' : ''}"></span>
              <span class="bp-eq-dot ${state.stage === 2 ? 'active' : state.stage > 2 ? 'done' : ''}"></span>
              <span class="bp-eq-dot ${state.stage === 3 ? 'active' : state.stage3Passed ? 'done' : ''}"></span>
            </div>
          </div>
        </div>
        <button type="button" class="bp-eq-btn" data-action="exit">← ${copy.exit}</button>
      </div>

      <div class="bp-eq-prompt-box">
        <p class="bp-eq-prompt-text">${stagePrompts[state.stage - 1]}</p>
        <button type="button" class="bp-eq-btn" data-speak="${escapeAttr(stagePrompts[state.stage - 1])}">🔊 ${copy.speak}</button>
      </div>

      <div data-stage-body></div>
    `;

    root.querySelector('[data-action="exit"]').addEventListener('click', () => {
      playSound('tap');
      sdk.exitToHub?.();
    });

    root.querySelectorAll('[data-speak]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('tap');
        speak(btn.getAttribute('data-speak'), btn);
      });
    });

    const body = root.querySelector('[data-stage-body]');
    if (state.stage === 1) renderStage1(body);
    else if (state.stage === 2) renderStage2(body);
    else renderStage3(body);
  }

  function renderStage1(body) {
    const s1 = t().stage1;
    const inspectedCount = Object.values(state.probed).filter(Boolean).length;
    const allProbed = inspectedCount === 3;
    const activeData = state.activeProbe ? s1.probes[state.activeProbe] : null;
    const pilingsDriven = state.foundationPassed;

    body.innerHTML = `
      <div class="bp-eq-grid-2">
        <div class="bp-eq-panel">
          <div class="bp-eq-svg-wrap">
            <svg viewBox="0 0 420 270" width="100%" aria-label="Soil cross section">
              <defs>
                <linearGradient id="eqSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.25"/>
                  <stop offset="100%" stop-color="#0f172a"/>
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="420" height="58" fill="url(#eqSky)"/>
              <!-- Small school silhouette on surface -->
              <rect x="130" y="24" width="160" height="34" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
              <polygon points="122,24 210,6 298,24" fill="#0284c7"/>
              <!-- Surface grass -->
              <rect x="0" y="56" width="420" height="8" fill="#16a34a"/>
              <!-- Layer 1: Soft Mud -->
              <rect x="0" y="64" width="420" height="56" fill="#78350f"/>
              <text x="12" y="84" fill="#fde68a" font-size="11" font-weight="600">0–3m · ${s1.probes.mud.layer}</text>
              <!-- Layer 2: Loose Sand -->
              <rect x="0" y="120" width="420" height="68" fill="#b45309"/>
              <text x="12" y="142" fill="#fef3c7" font-size="11" font-weight="600">3–9m · ${s1.probes.sand.layer}</text>
              <!-- Layer 3: Solid Bedrock -->
              <rect x="0" y="188" width="420" height="82" fill="#475569"/>
              <path d="M0 194 L45 188 L95 196 L150 188 L210 195 L270 189 L340 197 L420 188" fill="none" stroke="#94a3b8" stroke-width="2"/>
              <text x="12" y="214" fill="#e2e8f0" font-size="11" font-weight="600">9–15m · ${s1.probes.bedrock.layer}</text>

              ${pilingsDriven ? `
                <rect x="148" y="58" width="12" height="164" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.5"/>
                <rect x="204" y="58" width="12" height="164" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.5"/>
                <rect x="260" y="58" width="12" height="164" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.5"/>
              ` : ''}

              <!-- Interactive Probes -->
              <g data-probe="mud" style="cursor:pointer;">
                <line x1="78" y1="54" x2="78" y2="95" stroke="#38bdf8" stroke-width="3"/>
                <circle cx="78" cy="95" r="14" fill="${state.probed.mud ? '#22c55e' : '#ef4444'}" stroke="#ffffff" stroke-width="2"/>
                <text x="78" y="99" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">A</text>
              </g>
              <g data-probe="sand" style="cursor:pointer;">
                <line x1="210" y1="54" x2="210" y2="152" stroke="#38bdf8" stroke-width="3"/>
                <circle cx="210" cy="152" r="14" fill="${state.probed.sand ? '#22c55e' : '#f59e0b'}" stroke="#ffffff" stroke-width="2"/>
                <text x="210" y="156" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">B</text>
              </g>
              <g data-probe="bedrock" style="cursor:pointer;">
                <line x1="340" y1="54" x2="340" y2="232" stroke="#38bdf8" stroke-width="3"/>
                <circle cx="340" cy="232" r="14" fill="${state.probed.bedrock ? '#22c55e' : '#0284c7'}" stroke="#ffffff" stroke-width="2"/>
                <text x="340" y="236" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">C</text>
              </g>
            </svg>
          </div>
          <div style="margin-top:8px; font-size:0.85rem; color:#94a3b8;">
            ${s1.probeHint}: <strong style="color:#38bdf8;">${inspectedCount} / 3</strong>
          </div>
        </div>

        <div class="bp-eq-panel">
          ${activeData ? `
            <div class="bp-eq-probe-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <h4>${activeData.label}</h4>
                <button type="button" class="bp-eq-btn" style="padding:4px 8px; font-size:0.78rem;" data-speak-dynamic="${escapeAttr(activeData.label + '. ' + activeData.detail)}">🔊</button>
              </div>
              <div class="bp-eq-probe-meta">
                <div>• ${activeData.layer}</div>
                <div>• ${activeData.bearing}</div>
                <div class="${state.activeProbe === 'bedrock' ? 'bp-eq-risk-ok' : state.activeProbe === 'sand' ? 'bp-eq-risk-med' : 'bp-eq-risk-high'}">• ${activeData.risk}</div>
                <div style="margin-top:6px; color:#e2e8f0;">${activeData.detail}</div>
              </div>
            </div>
          ` : `
            <div class="bp-eq-probe-card">
              <div class="bp-eq-probe-meta">${s1.prompt}</div>
            </div>
          `}

          <h3 style="margin:10px 0 6px 0; font-size:0.98rem; color:#f8fafc;">${s1.foundationTitle}</h3>
          ${!allProbed ? `
            <div style="font-size:0.86rem; color:#fbbf24; padding:10px; background:rgba(245,158,11,0.1); border:1px solid #f59e0b; border-radius:10px;">
              🔒 ${s1.foundationLocked}
            </div>
          ` : `
            <div class="bp-eq-opt-list">
              ${s1.options.map((opt) => {
                const isChosen = state.foundationChoice === opt.id;
                const cls = isChosen ? (opt.ok ? 'chosen-ok' : 'chosen-bad') : '';
                return `
                  <div class="bp-eq-opt ${cls}" data-foundation="${opt.id}" role="button" tabindex="0">
                    <span>${opt.label}</span>
                    <button type="button" class="bp-eq-btn" style="padding:4px 8px; font-size:0.78rem;" data-speak-opt="${escapeAttr(opt.label)}">🔊</button>
                  </div>
                `;
              }).join('')}
            </div>
          `}

          ${state.foundationChoice ? (() => {
            const chosen = s1.options.find((o) => o.id === state.foundationChoice);
            return chosen ? `<div class="bp-eq-feedback ${chosen.ok ? 'ok' : 'warn'}">${chosen.feedback}</div>` : '';
          })() : ''}
        </div>
      </div>

      ${state.foundationPassed ? `
        <div class="bp-eq-footer-actions">
          <button type="button" class="bp-eq-btn success" data-action="next">${t().nextStage}</button>
        </div>
      ` : ''}
    `;

    body.querySelectorAll('[data-probe]').forEach((el) => {
      el.addEventListener('click', () => {
        const key = el.getAttribute('data-probe');
        state.probed[key] = true;
        state.activeProbe = key;
        playSound('tap');
        render();
      });
    });

    body.querySelectorAll('[data-foundation]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-speak-opt]')) return;
        const id = el.getAttribute('data-foundation');
        const chosen = s1.options.find((o) => o.id === id);
        state.foundationChoice = id;
        state.foundationPassed = Boolean(chosen && chosen.ok);
        if (!state.foundationPassed) {
          state.mistakeCount += 1;
          state.lastError = 'weak_foundation';
          sdk.ai?.reportState({ stage: 1, lastError: state.lastError, mistakeCount: state.mistakeCount });
        }
        playSound(state.foundationPassed ? 'success' : 'warning');
        render();
      });
    });

    body.querySelectorAll('[data-speak-dynamic], [data-speak-opt]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('tap');
        const text = btn.getAttribute('data-speak-dynamic') || btn.getAttribute('data-speak-opt');
        speak(text, btn);
      });
    });

    const nextBtn = body.querySelector('[data-action="next"]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        playSound('tap');
        state.stage = 2;
        state.lastError = null;
        sdk.ai?.reportState({ stage: 2, lastError: null, mistakeCount: state.mistakeCount });
        render();
      });
    }
  }

  function renderStage2(body) {
    const s2 = t().stage2;
    const allInstalled = state.retrofits.brace1 && state.retrofits.brace2 && state.retrofits.damper;

    let statusText = s2.statusIdle;
    let statusClass = '';
    if (state.simOutcome === 'pass') {
      statusText = s2.statusPass.replace('{sway}', state.simPeakSway.toFixed(1));
      statusClass = 'ok';
    } else if (state.simOutcome === 'fail') {
      statusText = s2.statusFail.replace('{sway}', state.simPeakSway.toFixed(1));
      statusClass = 'warn';
    }

    body.innerHTML = `
      <div class="bp-eq-grid-2">
        <div class="bp-eq-panel">
          <div class="bp-eq-canvas-box" data-dropzone>
            <canvas class="bp-eq-canvas" width="520" height="300"></canvas>
          </div>
          <div class="bp-eq-hud">
            <span>${s2.swayLabel}: <strong data-sway-val style="color:${state.simPeakSway > 4.5 ? '#f87171' : '#38bdf8'};">${state.simPeakSway.toFixed(1)} cm</strong></span>
            <span style="color:#94a3b8;">${s2.limitLabel}</span>
          </div>
          <div style="display:flex; gap:10px; margin-top:12px; flex-wrap:wrap;">
            <button type="button" class="bp-eq-btn primary" data-action="run-sim" ${state.simRunning ? 'disabled' : ''}>
              ${state.simRunning ? s2.running : '⚡ ' + s2.runTest}
            </button>
            <button type="button" class="bp-eq-btn" data-action="reset-sim">${s2.resetTest}</button>
          </div>
        </div>

        <div class="bp-eq-panel">
          <h3 style="margin:0 0 10px 0; font-size:0.98rem;">${s2.paletteTitle}</h3>
          ${['brace1', 'brace2', 'damper'].map((key) => {
            const active = state.retrofits[key];
            return `
              <div class="bp-eq-tool-chip ${active ? 'active' : ''}" draggable="true" data-tool="${key}" role="button" tabindex="0">
                <div>
                  <div style="font-weight:600;">${active ? '✓ ' : '+ '}${s2.tools[key]}</div>
                  <div style="font-size:0.78rem; color:#94a3b8;">${active ? s2.installed : s2.installHint}</div>
                </div>
                <button type="button" class="bp-eq-btn" style="padding:4px 8px; font-size:0.78rem;" data-speak-tool="${escapeAttr(s2.tools[key])}">🔊</button>
              </div>
            `;
          }).join('')}

          <div class="bp-eq-feedback ${statusClass}" style="${statusClass ? '' : 'background:#162033; border:1px solid #334155; color:#cbd5e1;'}">
            ${statusText}
          </div>
        </div>
      </div>

      ${state.simOutcome === 'pass' ? `
        <div class="bp-eq-footer-actions">
          <button type="button" class="bp-eq-btn success" data-action="next">${t().nextStage}</button>
        </div>
      ` : ''}
    `;

    const canvas = body.querySelector('canvas');
    const swayValEl = body.querySelector('[data-sway-val]');

    const toggleTool = (key) => {
      if (state.simRunning) return;
      state.retrofits[key] = !state.retrofits[key];
      state.simOutcome = null;
      state.simPeakSway = 0;
      playSound('tap');
      render();
    };

    body.querySelectorAll('[data-tool]').forEach((chip) => {
      const key = chip.getAttribute('data-tool');
      chip.addEventListener('click', (e) => {
        if (e.target.closest('[data-speak-tool]')) return;
        toggleTool(key);
      });
      chip.addEventListener('dragstart', (e) => {
        e.dataTransfer?.setData('text/plain', key);
      });
    });

    const dropzone = body.querySelector('[data-dropzone]');
    dropzone.addEventListener('dragover', (e) => e.preventDefault());
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      const key = e.dataTransfer?.getData('text/plain');
      if (key && !state.simRunning) {
        state.retrofits[key] = true;
        state.simOutcome = null;
        playSound('tap');
        render();
      }
    });

    body.querySelectorAll('[data-speak-tool]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('tap');
        speak(btn.getAttribute('data-speak-tool'), btn);
      });
    });

    body.querySelector('[data-action="reset-sim"]').addEventListener('click', () => {
      stopSim();
      state.simTime = 0;
      state.simPeakSway = 0;
      state.simOutcome = null;
      playSound('tap');
      render();
    });

    body.querySelector('[data-action="run-sim"]').addEventListener('click', () => {
      if (state.simRunning) return;
      stopSim();
      state.simRunning = true;
      state.simTime = 0;
      state.simPeakSway = 0;
      state.simOutcome = null;
      playSound('tap');

      // Update button state immediately without wiping canvas
      const runBtn = body.querySelector('[data-action="run-sim"]');
      if (runBtn) {
        runBtn.disabled = true;
        runBtn.textContent = s2.running;
      }

      const startTs = performance.now();
      const durationMs = 3600;
      // Compute structural stiffness & damping based on retrofits
      const hasB1 = state.retrofits.brace1;
      const hasB2 = state.retrofits.brace2;
      const hasD = state.retrofits.damper;

      const step = (now) => {
        if (unmounted || !state.simRunning) return;
        const elapsed = now - startTs;
        const progress = Math.min(elapsed / durationMs, 1);
        state.simTime = elapsed / 1000;

        // Envelope peaks mid-quake then decays
        const envelope = Math.sin(progress * Math.PI);
        const groundX = envelope * 16 * Math.sin(state.simTime * 19);

        // Floor drift amplitudes depend on installed retrofits
        const amp1 = (hasB1 ? 1.1 : 6.8) * (hasD ? 0.72 : 1.0);
        const amp2 = (hasB2 ? 1.8 : 11.4) * (hasD ? 0.7 : 1.0);
        const sway1 = envelope * amp1 * Math.sin(state.simTime * 16 - 0.5);
        const sway2 = sway1 + envelope * amp2 * Math.sin(state.simTime * 14 - 0.9);
        const currentSwayCm = Math.abs(sway2);
        if (currentSwayCm > state.simPeakSway) {
          state.simPeakSway = currentSwayCm;
        }
        if (swayValEl) {
          swayValEl.textContent = `${state.simPeakSway.toFixed(1)} cm`;
          swayValEl.style.color = state.simPeakSway > 4.5 ? '#f87171' : '#38bdf8';
        }

        drawShakeTable(canvas, groundX, sway1 * 2.8, sway2 * 2.8, progress, state.retrofits, state.simPeakSway > 4.5);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          state.simRunning = false;
          rafId = null;
          state.simOutcome = (allInstalled && state.simPeakSway <= 4.5) ? 'pass' : 'fail';
          if (state.simOutcome === 'fail') {
            state.mistakeCount += 1;
            state.lastError = 'excess_sway';
            sdk.ai?.reportState({ stage: 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
          }
          playSound(state.simOutcome === 'pass' ? 'success' : 'warning');
          render();
        }
      };
      rafId = requestAnimationFrame(step);
    });

    const nextBtn = body.querySelector('[data-action="next"]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        stopSim();
        playSound('tap');
        state.stage = 3;
        state.lastError = null;
        sdk.ai?.reportState({ stage: 3, lastError: null, mistakeCount: state.mistakeCount });
        render();
      });
    }

    drawShakeTable(canvas, 0, 0, 0, 0, state.retrofits, state.simOutcome === 'fail');
  }

  function drawShakeTable(canvas, groundX, floor1Dx, floor2Dx, progress, retrofits, danger) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background grid
    ctx.fillStyle = '#070d18';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.35)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 26) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 26) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Seismograph strip at top
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < 160; i++) {
      const px = 20 + (i / 160) * (w - 40);
      const tNorm = i / 160;
      const amp = tNorm <= progress ? Math.sin(tNorm * Math.PI) * 10 : 0;
      const py = 24 + amp * Math.sin(i * 0.9);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const baseX = w / 2 + groundX;
    const baseY = 250;
    const frameW = 190;
    const floorH = 72;

    // Shake table base
    ctx.fillStyle = '#334155';
    ctx.fillRect(baseX - frameW / 2 - 26, baseY, frameW + 52, 16);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(40, baseY + 18, w - 80, 10);

    // Coordinates of frame joints
    const xL0 = baseX - frameW / 2;
    const xR0 = baseX + frameW / 2;
    const xM0 = baseX;

    const y1 = baseY - floorH;
    const xL1 = xL0 + floor1Dx;
    const xR1 = xR0 + floor1Dx;
    const xM1 = xM0 + floor1Dx;

    const y2 = y1 - floorH;
    const xL2 = xL0 + floor2Dx;
    const xR2 = xR0 + floor2Dx;
    const xM2 = xM0 + floor2Dx;

    // Draw cross braces if installed
    if (retrofits.brace1) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(xL0, baseY); ctx.lineTo(xM1, y1);
      ctx.moveTo(xM0, baseY); ctx.lineTo(xL1, y1);
      ctx.moveTo(xM0, baseY); ctx.lineTo(xR1, y1);
      ctx.moveTo(xR0, baseY); ctx.lineTo(xM1, y1);
      ctx.stroke();
    }
    if (retrofits.brace2) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(xL1, y1); ctx.lineTo(xM2, y2);
      ctx.moveTo(xM1, y1); ctx.lineTo(xL2, y2);
      ctx.moveTo(xM1, y1); ctx.lineTo(xR2, y2);
      ctx.moveTo(xR1, y1); ctx.lineTo(xM2, y2);
      ctx.stroke();
    }

    // Main columns & beams
    ctx.strokeStyle = danger ? '#ef4444' : '#e2e8f0';
    ctx.lineWidth = 5;
    ctx.beginPath();
    // Floor 1 columns
    ctx.moveTo(xL0, baseY); ctx.lineTo(xL1, y1);
    ctx.moveTo(xM0, baseY); ctx.lineTo(xM1, y1);
    ctx.moveTo(xR0, baseY); ctx.lineTo(xR1, y1);
    // Floor 1 slab
    ctx.moveTo(xL1 - 6, y1); ctx.lineTo(xR1 + 6, y1);
    // Floor 2 columns
    ctx.moveTo(xL1, y1); ctx.lineTo(xL2, y2);
    ctx.moveTo(xM1, y1); ctx.lineTo(xM2, y2);
    ctx.moveTo(xR1, y1); ctx.lineTo(xR2, y2);
    // Roof slab
    ctx.moveTo(xL2 - 10, y2); ctx.lineTo(xR2 + 10, y2);
    ctx.stroke();

    // Pitched roof outline
    ctx.fillStyle = danger ? 'rgba(239, 68, 68, 0.3)' : 'rgba(14, 165, 233, 0.25)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(xL2 - 12, y2);
    ctx.lineTo(xM2, y2 - 34);
    ctx.lineTo(xR2 + 12, y2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tuned Mass Damper on roof
    if (retrofits.damper) {
      const damperLag = (floor2Dx - floor1Dx) * -0.45;
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = '#bbf7d0';
      ctx.lineWidth = 2;
      ctx.fillRect(xM2 - 18 + damperLag, y2 - 22, 36, 16);
      ctx.strokeRect(xM2 - 18 + damperLag, y2 - 22, 36, 16);
    }
  }

  function renderStage3(body) {
    const s3 = t().stage3;

    body.innerHTML = `
      <div class="bp-eq-panel">
        <div class="bp-eq-opt-list">
          ${s3.choices.map((ch) => {
            const isChosen = state.stage3Choice === ch.id;
            const cls = isChosen ? (ch.ok ? 'chosen-ok' : 'chosen-bad') : '';
            return `
              <div class="bp-eq-opt ${cls}" data-choice="${ch.id}" role="button" tabindex="0">
                <span>${ch.label}</span>
                <button type="button" class="bp-eq-btn" style="padding:4px 8px; font-size:0.78rem;" data-speak-ch="${escapeAttr(ch.label)}">🔊</button>
              </div>
            `;
          }).join('')}
        </div>

        ${state.stage3Choice ? (() => {
          const chosen = s3.choices.find((c) => c.id === state.stage3Choice);
          return chosen ? `<div class="bp-eq-feedback ${chosen.ok ? 'ok' : 'warn'}">${chosen.feedback}</div>` : '';
        })() : ''}

        ${state.stage3Passed ? `
          <div class="bp-eq-reward-card">
            <h3 style="margin:0 0 8px 0; color:#4ade80; font-size:1.25rem;">🎉 ${s3.completeTitle}</h3>
            <p style="margin:0; color:#e2e8f0; font-size:0.94rem;">${s3.completeDesc}</p>
            <div class="bp-eq-badges">
              <div class="bp-eq-badge">
                <div style="font-size:1.3rem;">⭐ 25</div>
                <div style="font-size:0.78rem; color:#94a3b8;">${s3.starsLabel}</div>
              </div>
              <div class="bp-eq-badge">
                <div style="font-size:1rem; font-weight:700; color:#38bdf8;">🏛️ Seismic Engineer</div>
                <div style="font-size:0.78rem; color:#94a3b8;">${s3.stemBadgeLabel}</div>
              </div>
              <div class="bp-eq-badge">
                <div style="font-size:1rem; font-weight:700; color:#f472b6;">💛 Safe Haven Builder</div>
                <div style="font-size:0.78rem; color:#94a3b8;">${s3.heartBadgeLabel}</div>
              </div>
            </div>
            <button type="button" class="bp-eq-btn success" data-action="complete">✓ ${s3.claimBtn}</button>
          </div>
        ` : ''}
      </div>
    `;

    body.querySelectorAll('[data-choice]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-speak-ch]')) return;
        const id = el.getAttribute('data-choice');
        const chosen = s3.choices.find((c) => c.id === id);
        state.stage3Choice = id;
        state.stage3Passed = Boolean(chosen && chosen.ok);
        if (!state.stage3Passed) {
          state.mistakeCount += 1;
          state.lastError = 'shelter_exclusion';
          sdk.ai?.reportState({ stage: 3, lastError: state.lastError, mistakeCount: state.mistakeCount });
        }
        playSound(state.stage3Passed ? 'celebrate' : 'warning');
        render();
      });
    });

    body.querySelectorAll('[data-speak-ch]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('tap');
        speak(btn.getAttribute('data-speak-ch'), btn);
      });
    });

    const completeBtn = body.querySelector('[data-action="complete"]');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        playSound('celebrate');
        sdk.completeMission?.({
          stars: 25,
          stemBadge: 'Seismic Engineer',
          heartBadge: 'Safe Haven Builder'
        });
      });
    }
  }

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  render();

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      render();
    },
    unmount() {
      unmounted = true;
      stopSim();
      sdk.ai?.clearContext();
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
