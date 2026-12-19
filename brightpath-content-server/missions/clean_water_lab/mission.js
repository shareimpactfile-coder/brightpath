// BrightPath Custom Mission: Solar Water Purifier & Outbreak Prevention
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const COPY = {
  en: {
    title: 'Solar Water Purifier & Outbreak Prevention',
    exit: 'Exit to Hub',
    stageLabel: 'Stage',
    speak: 'Listen',
    nextStage: 'Continue to Next Stage →',
    stage1: {
      name: 'Stage 1: River Contamination Diagnosis',
      prompt: 'Select each water sample and tap the 3 lab meters (Turbidity, Bacteria, pH) to diagnose why villagers are falling sick.',
      samples: {
        well: {
          name: 'Sample A · Village Well',
          turbidity: 4,
          bacteria: 20,
          ph: 7.1,
          note: 'Slightly cloudy, mild bacteria count. Needs caution.'
        },
        river: {
          name: 'Sample B · Flooded Riverbank',
          turbidity: 82,
          bacteria: 680,
          ph: 6.4,
          note: 'Very muddy (82 NTU) & high E. coli bacteria (680 CFU)!'
        },
        pond: {
          name: 'Sample C · Stagnant Pond',
          turbidity: 64,
          bacteria: 940,
          ph: 5.9,
          note: 'Extreme pathogen load (940 CFU) & acidic runoff!'
        }
      },
      meters: {
        turbidity: 'Turbidity Meter (NTU)',
        bacteria: 'Bacteria Meter (CFU/100mL)',
        ph: 'Acidity Sensor (pH)'
      },
      safeLimit: {
        turbidity: 'WHO Safe: < 5 NTU',
        bacteria: 'WHO Safe: 0 CFU',
        ph: 'WHO Safe: 6.5 – 8.5'
      },
      scannedLabel: 'Samples Diagnosed',
      diagTitle: 'Select Your Lab Diagnosis',
      diagLocked: 'Test all 3 water samples with the lab meters to unlock diagnosis.',
      diagOptions: [
        {
          id: 'boil_only',
          label: 'The water only has a funny smell; straining with a cloth is enough.',
          feedback: 'Dangerous! Cloth straining cannot remove microscopic bacteria (680–940 CFU).',
          ok: false
        },
        {
          id: 'uv_only',
          label: 'Shine UV sunlight directly into muddy water without filtering first.',
          feedback: 'Wait! High turbidity (82 NTU) blocks UV rays so bacteria hide behind mud particles.',
          ok: false
        },
        {
          id: 'two_step',
          label: 'Heavy mud & bacteria require a 2-step system: Bio-Sand Filtration first to clear turbidity, then Solar UV to destroy pathogens.',
          feedback: 'Spot on! Clearing turbidity first lets solar UV penetrate every drop and kill pathogens.',
          ok: true
        }
      ]
    },
    stage2: {
      name: 'Stage 2: Bio-Sand Filter & Solar UV Lab',
      prompt: 'First stack the 3 filter layers in the correct order (Top → Bottom), then focus the Solar UV reflector to reach 100% disinfection dosage.',
      partA: 'Step A · Assemble Bio-Sand Column',
      slots: {
        top: 'Top Layer (Strains silt & microbes)',
        middle: 'Middle Layer (Adsorbs odors & toxins)',
        bottom: 'Bottom Layer (Drainage & support)'
      },
      materials: {
        sand: 'Fine Sand',
        charcoal: 'Activated Charcoal',
        gravel: 'Coarse Gravel'
      },
      pickMaterial: 'Tap a slot, then choose a material (or tap material to fill next empty slot):',
      clearLayers: 'Clear Column',
      testFilter: 'Run Gravity Water Test',
      filterFail: 'Wrong layer order! Put Fine Sand on Top to catch silt, Activated Charcoal in the Middle, and Coarse Gravel at the Bottom so fine grains do not wash out.',
      filterPass: 'Crystal clear! Turbidity dropped from 82 NTU to 1.8 NTU. Now focus the Solar UV reflector!',
      partB: 'Step B · Solar UV Disinfection Reflector',
      partBLocked: 'Complete Step A (Bio-Sand Filter) first to send clear water into the UV bottle.',
      angleLabel: 'Reflector Tilt Angle',
      dosageLabel: 'UV Dosage',
      uvSafe: 'SAFE: 0 CFU Pathogens Remaining! (≥ 40 mJ/cm²)',
      uvNeed: 'Adjust the mirror angle to focus sunlight onto the bottle (target ≥ 40 mJ/cm²).'
    },
    stage3: {
      name: 'Stage 3: Humanity — Fair Water Rationing',
      prompt: 'During a dry week, the solar purifier produces 120 liters today. The health clinic, nursing mothers with infants, and displaced families walking 4 km all need water. How will you share it?',
      choices: [
        {
          id: 'sell',
          label: 'Sell half of the clean water to outside traders and keep the rest.',
          feedback: 'When neighbors are forced back to contaminated river water, waterborne outbreaks spread through the whole community.',
          ok: false
        },
        {
          id: 'one_group',
          label: 'Give all 120 liters to one group and tell others to drink untreated pond water.',
          feedback: 'Outbreak prevention protects everyone only when every family has safe drinking water.',
          ok: false
        },
        {
          id: 'fair_share',
          label: 'Prioritize the clinic & infant mothers for immediate care, allocate fair daily drinking rations to every displaced family, and start a second solar batch.',
          feedback: 'True Life Spring leadership! Clinics stay sterile, babies stay hydrated, and every displaced family receives safe water.',
          ok: true
        }
      ],
      completeTitle: 'Mission Complete!',
      completeDesc: 'You diagnosed contamination, engineered a two-stage solar purifier, and protected the community from outbreak.',
      starsLabel: 'Dream Stars Earned',
      stemBadgeLabel: 'STEM Badge',
      heartBadgeLabel: 'Humanity Badge',
      claimBtn: 'Claim Rewards & Finish Mission'
    }
  },
  my: {
    title: 'နေရောင်ခြည်သုံး ရေသန့်စင်စက်နှင့် ရောဂါကာကွယ်ရေး',
    exit: 'ပင်မစာမျက်နှာသို့',
    stageLabel: 'အဆင့်',
    speak: 'နားထောင်မည်',
    nextStage: 'နောက်တစ်ဆင့်သို့ →',
    stage1: {
      name: 'အဆင့် ၁ — မြစ်ရေညစ်ညမ်းမှု စစ်ဆေးခြင်း',
      prompt: 'ရေနမူနာ ၃ ခုစီကို ရွေးချယ်ပြီး ဓာတ်ခွဲခန်းမီတာ ၃ ခု (နောက်ကျိမှု၊ ဘက်တီးရီးယား၊ pH) ဖြင့် စစ်ဆေးကာ ရောဂါဖြစ်ပွားရသည့် အကြောင်းရင်းကို ရှာဖွေပါ။',
      samples: {
        well: {
          name: 'နမူနာ A · ရွာတွင်းရေတွင်း',
          turbidity: 4,
          bacteria: 20,
          ph: 7.1,
          note: 'အနည်းငယ်နောက်ကျိပြီး ဘက်တီးရီးယား အနည်းငယ်ရှိသည်။'
        },
        river: {
          name: 'နမူနာ B · ရေကြီးနေသော မြစ်ကမ်း',
          turbidity: 82,
          bacteria: 680,
          ph: 6.4,
          note: 'အလွန်နောက်ကျိ (82 NTU) ပြီး E. coli ဘက်တီးရီးယား များပြား (680 CFU)!'
        },
        pond: {
          name: 'နမူနာ C · ရေသေကန်',
          turbidity: 64,
          bacteria: 940,
          ph: 5.9,
          note: 'ရောဂါပိုး အလွန်များပြား (940 CFU) ပြီး အက်စစ်ဓာတ်များနေသည်။'
        }
      },
      meters: {
        turbidity: 'ရေနောက်ကျိမှု မီတာ (NTU)',
        bacteria: 'ဘက်တီးရီးယား မီတာ (CFU/100mL)',
        ph: 'အက်စစ်/အယ်လ်ကာလီ မီတာ (pH)'
      },
      safeLimit: {
        turbidity: 'WHO စံနှုန်း: < 5 NTU',
        bacteria: 'WHO စံနှုန်း: 0 CFU',
        ph: 'WHO စံနှုန်း: 6.5 – 8.5'
      },
      scannedLabel: 'စစ်ဆေးပြီးသော နမူနာ',
      diagTitle: 'သင့်ဓာတ်ခွဲစစ်ဆေးချက်ကို ရွေးချယ်ပါ',
      diagLocked: 'စစ်ဆေးချက် ရွေးချယ်ရန် ရေနမူနာ ၃ ခုလုံးကို မီတာများဖြင့် အရင်စစ်ဆေးပါ။',
      diagOptions: [
        {
          id: 'boil_only',
          label: 'ရေက အနံ့နည်းနည်းထွက်ရုံသာ ဖြစ်၍ အဝတ်စဖြင့် စစ်ယူရုံနှင့် လုံလောက်သည်။',
          feedback: 'အန္တရာယ်ရှိသည်! အဝတ်စဖြင့် စစ်ရုံမျှဖြင့် မျက်စိဖြင့်မမြင်ရသော ဘက်တီးရီးယား (680–940 CFU) များကို မဖယ်ရှားနိုင်ပါ။',
          ok: false
        },
        {
          id: 'uv_only',
          label: 'ရွှံ့နောက်နေသော ရေကို ကြိုမစစ်ဘဲ နေရောင်ခြည် UV ဖြင့် တိုက်ရိုက်ပိုးသတ်မည်။',
          feedback: 'မရပါ! ရေနောက်ကျိမှု (82 NTU) များလွန်းသဖြင့် UV ရောင်ခြည် မဖောက်ထွင်းနိုင်ဘဲ ရောဂါပိုးများ ရွှံ့မှုန်နောက်တွင် ပုန်းနေနိုင်သည်။',
          ok: false
        },
        {
          id: 'two_step',
          label: 'ရွှံ့နောက်မှုနှင့် ဘက်တီးရီးယား နှစ်မျိုးလုံးရှိသဖြင့် အဆင့် ၂ ဆင့် — သဲဇကာဖြင့် အရင်စစ်ပြီးမှ နေရောင်ခြည် UV ဖြင့် ပိုးသတ်ရမည်။',
          feedback: 'မှန်ကန်ပါသည်! ရေကြည်လင်အောင် အရင်စစ်မှသာ နေရောင်ခြည် UV က ရေစက်တိုင်းရှိ ပိုးမွှားများကို ဖျက်ဆီးနိုင်မည်ဖြစ်သည်။',
          ok: true
        }
      ]
    },
    stage2: {
      name: 'အဆင့် ၂ — သဲဇကာနှင့် နေရောင်ခြည် UV ရေသန့်စင်ဓာတ်ခွဲခန်း',
      prompt: 'ပထမဦးစွာ ရေစစ်အလွှာ ၃ ခုကို အပေါ်မှအောက် အစီအစဉ်မှန်အောင် ထည့်သွင်းပါ။ ထို့နောက် UV ပိုးသတ်မှု 100% ရရှိရန် နေရောင်ခြည်အလင်းပြန်မှန် ထောင့်ကို ချိန်ညှိပါ။',
      partA: 'အပိုင်း A · သဲဇကာအိုး တည်ဆောက်ခြင်း',
      slots: {
        top: 'အပေါ်ဆုံးအလွှာ (ရွှံ့မှုန်နှင့် ပိုးမွှားစစ်ထုတ်)',
        middle: 'အလယ်အလွှာ (အနံ့နှင့် အဆိပ်အတောက် စုပ်ယူ)',
        bottom: 'အောက်ဆုံးအလွှာ (ရေစီးဆင်းမှု ထောက်ပံ့)'
      },
      materials: {
        sand: 'သဲနု (Fine Sand)',
        charcoal: 'မီးသွေးမှုန့် (Activated Charcoal)',
        gravel: 'ကျောက်စရစ်ခဲ (Coarse Gravel)'
      },
      pickMaterial: 'အလွှာတစ်ခုကို နှိပ်ပြီး ပစ္စည်းရွေးပါ (သို့မဟုတ် ပစ္စည်းကို တိုက်ရိုက်နှိပ်ပါ)-',
      clearLayers: 'ပြန်စီမည်',
      testFilter: 'ရေစစ်စမ်းသပ်မည်',
      filterFail: 'အလွှာအစီအစဉ် မှားနေပါသည်! အပေါ်ဆုံးတွင် သဲနု၊ အလယ်တွင် မီးသွေးမှုန့်နှင့် အောက်ဆုံးတွင် ကျောက်စရစ်ခဲ (ရေထွက်ပေါက် မပိတ်စေရန်) ထားရပါမည်။',
      filterPass: 'ရေကြည်လင်သွားပါပြီ! နောက်ကျိမှု 82 NTU မှ 1.8 NTU သို့ ကျဆင်းသွားပြီ။ ယခု နေရောင်ခြည် UV မှန်ထောင့်ကို ချိန်ညှိပါ!',
      partB: 'အပိုင်း B · နေရောင်ခြည် UV ပိုးသတ်ခြင်း',
      partBLocked: 'ကြည်လင်သော ရေရရှိရန် အပိုင်း A (သဲဇကာ) ကို အရင်ပြီးဆုံးအောင် လုပ်ဆောင်ပါ။',
      angleLabel: 'အလင်းပြန်မှန် ထောင့်',
      dosageLabel: 'UV ပိုးသတ်ပမာဏ',
      uvSafe: 'ဘေးကင်းပြီ: ရောဂါပိုး 0 CFU! (≥ 40 mJ/cm²)',
      uvNeed: 'ရေပုလင်းပေါ် နေရောင်ခြည် စုစည်းကျရောက်စေရန် မှန်ထောင့်ကို ချိန်ညှိပါ (≥ 40 mJ/cm² လိုအပ်သည်)။'
    },
    stage3: {
      name: 'အဆင့် ၃ — လူသားချင်းစာနာမှု မျှတသော ရေခွဲဝေရေး',
      prompt: 'မိုးခေါင်သော ရက်သတ္တပတ်တွင် ယနေ့ ရေသန့် ၁၂၀ လီတာ ထွက်ရှိပါသည်။ ကျေးလက်ဆေးခန်း၊ နို့တိုက်မိခင်နှင့် ကလေးငယ်များ၊ ၄ ကီလိုမီတာ လမ်းလျှောက်လာသော ရွှေ့ပြောင်းမိသားစုများ အားလုံး ရေလိုအပ်နေသည်။ မည်သို့ ခွဲဝေမည်နည်း။',
      choices: [
        {
          id: 'sell',
          label: 'ရေသန့်တစ်ဝက်ကို ကုန်သည်များထံ ရောင်းချပြီး ကျန်တစ်ဝက်ကို ကိုယ်တိုင်သုံးမည်။',
          feedback: 'အိမ်နီးချင်းများ မသန့်ရှင်းသော မြစ်ရေကို ပြန်သောက်ရပါက ရေမှတစ်ဆင့် ကူးစက်ရောဂါများ တစ်ရွာလုံးသို့ ပျံ့နှံ့နိုင်သည်။',
          ok: false
        },
        {
          id: 'one_group',
          label: '၁၂၀ လီတာလုံးကို တစ်ဖွဲ့တည်းကိုသာ ပေးပြီး ကျန်သူများကို ရေကန်မှရေ သောက်ခိုင်းမည်။',
          feedback: 'လူတိုင်း သန့်ရှင်းသော သောက်သုံးရေ ရရှိမှသာ ကူးစက်ရောဂါကို အပြည့်အဝ ကာကွယ်နိုင်မည် ဖြစ်သည်။',
          ok: false
        },
        {
          id: 'fair_share',
          label: 'ဆေးခန်းနှင့် နို့စို့ကလေးမိခင်များကို ဦးစားပေး၍ ရွှေ့ပြောင်းမိသားစုတိုင်းအတွက် နေ့စဉ်သောက်ရေ မျှတစွာခွဲဝေပေးပြီး ဒုတိယအသုတ် နေရောင်ခြည်ရေသန့် ထပ်ချက်မည်။',
          feedback: 'စစ်မှန်သော ရေသန့်စောင့်ရှောက်သူပါပဲ! ဆေးခန်း၊ ကလေးငယ်များနှင့် မိသားစုတိုင်း ဘေးကင်းသော ရေရရှိပြီး ရောဂါဘေးမှ ကင်းဝေးပါပြီ။',
          ok: true
        }
      ],
      completeTitle: 'မစ်ရှင် အောင်မြင်ပါပြီ!',
      completeDesc: 'ရေညစ်ညမ်းမှုကို ဓာတ်ခွဲစစ်ဆေးပြီး အဆင့် ၂ ဆင့် နေရောင်ခြည်ရေသန့်စင်စက် တည်ဆောက်ကာ ရပ်ရွာကို ကူးစက်ရောဂါဘေးမှ ကာကွယ်နိုင်ခဲ့ပါသည်။',
      starsLabel: 'ရရှိသော အိပ်မက်ကြယ်ပွင့်များ',
      stemBadgeLabel: 'STEM တံဆိပ်',
      heartBadgeLabel: 'လူသားချင်းစာနာမှု တံဆိပ်',
      claimBtn: 'ဆုလာဘ်များရယူပြီး မစ်ရှင်ပြီးဆုံးမည်'
    }
  }
};

const STYLES = `
  .bp-wq-root {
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
  .bp-wq-root * { box-sizing: border-box; }
  .bp-wq-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-bottom: 14px;
    border-bottom: 1px solid #1e293b;
    margin-bottom: 16px;
  }
  .bp-wq-title { font-size: 1.2rem; font-weight: 700; color: #2dd4bf; margin: 0; }
  .bp-wq-stage-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.85rem;
    color: #cbd5e1;
  }
  .bp-wq-dots { display: flex; gap: 6px; }
  .bp-wq-dot { width: 10px; height: 10px; border-radius: 999px; background: #334155; }
  .bp-wq-dot.active { background: #2dd4bf; }
  .bp-wq-dot.done { background: #22c55e; }
  .bp-wq-btn {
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
  }
  .bp-wq-btn:hover { background: #334155; border-color: #64748b; }
  .bp-wq-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .bp-wq-btn.primary { background: #0d9488; border-color: #2dd4bf; color: #fff; }
  .bp-wq-btn.primary:hover { background: #0f766e; }
  .bp-wq-btn.success { background: #16a34a; border-color: #4ade80; color: #fff; }
  .bp-wq-prompt-box {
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
  .bp-wq-prompt-text { margin: 0; font-size: 0.96rem; line-height: 1.55; color: #e2e8f0; }
  .bp-wq-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  @media (max-width: 740px) {
    .bp-wq-grid-2 { grid-template-columns: 1fr; }
  }
  .bp-wq-panel {
    background: #0b1220;
    border: 1px solid #26354d;
    border-radius: 14px;
    padding: 14px;
  }
  .bp-wq-vial-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }
  .bp-wq-vial-btn {
    background: #162033;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 10px 8px;
    color: #f8fafc;
    cursor: pointer;
    text-align: center;
    font-size: 0.82rem;
  }
  .bp-wq-vial-btn.selected { border-color: #2dd4bf; background: rgba(45, 212, 191, 0.14); }
  .bp-wq-vial-btn.done { border-color: #22c55e; }
  .bp-wq-meter-row {
    background: #162033;
    border: 1px solid #334155;
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 8px;
  }
  .bp-wq-bar-bg {
    height: 10px;
    background: #0f172a;
    border-radius: 999px;
    overflow: hidden;
    margin-top: 6px;
  }
  .bp-wq-bar-fill { height: 100%; border-radius: 999px; transition: width 0.35s ease; }
  .bp-wq-opt-list { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
  .bp-wq-opt {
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
    font-size: 0.91rem;
    line-height: 1.45;
  }
  .bp-wq-opt:hover { border-color: #2dd4bf; background: #1e293b; }
  .bp-wq-opt.chosen-ok { border-color: #22c55e; background: rgba(34, 197, 94, 0.14); }
  .bp-wq-opt.chosen-bad { border-color: #ef4444; background: rgba(239, 68, 68, 0.14); }
  .bp-wq-feedback {
    margin-top: 12px;
    padding: 10px 12px;
    border-radius: 10px;
    font-size: 0.9rem;
    line-height: 1.45;
  }
  .bp-wq-feedback.ok { background: rgba(34, 197, 94, 0.15); border: 1px solid #22c55e; color: #bbf7d0; }
  .bp-wq-feedback.warn { background: rgba(239, 68, 68, 0.15); border: 1px solid #ef4444; color: #fecaca; }
  .bp-wq-slot {
    background: #162033;
    border: 1px dashed #475569;
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 8px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .bp-wq-slot.active-target { border-color: #2dd4bf; border-style: solid; }
  .bp-wq-slot.filled { border-style: solid; border-color: #38bdf8; }
  .bp-wq-canvas {
    display: block;
    width: 100%;
    height: 230px;
    background: #070d18;
    border-radius: 10px;
    border: 1px solid #26354d;
  }
  .bp-wq-reward-card {
    background: linear-gradient(135deg, rgba(45,212,191,0.16), rgba(34,197,94,0.16));
    border: 1px solid #2dd4bf;
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    margin-top: 16px;
  }
  .bp-wq-badges {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin: 14px 0;
  }
  .bp-wq-badge {
    background: #0f172a;
    border: 1px solid #475569;
    border-radius: 12px;
    padding: 10px 14px;
    min-width: 150px;
  }
  .bp-wq-footer-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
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
    activeSample: 'well',
    tested: {
      well: { turbidity: false, bacteria: false, ph: false },
      river: { turbidity: false, bacteria: false, ph: false },
      pond: { turbidity: false, bacteria: false, ph: false }
    },
    diagChoice: null,
    diagPassed: false,
    activeSlot: 'top',
    filterSlots: { top: null, middle: null, bottom: null },
    filterTested: false,
    filterPassed: false,
    uvAngle: 25,
    uvPassed: false,
    stage3Choice: null,
    stage3Passed: false
  };

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'clean_water_lab');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-wq-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'clean_water_lab',
      title: {
        en: 'Solar Water Purifier & Outbreak Prevention',
        my: 'နေရောင်ခြည်သုံး ရေသန့်စင်စက်နှင့် ရောဂါကာကွယ်ရေး'
      },
      goal: {
        en: 'Diagnose river water samples, build a layered bio-sand filter + solar UV reflector, and ration clean water fairly to prevent outbreaks.',
        my: 'မြစ်ရေနမူနာများကို စစ်ဆေးပြီး သဲဇကာနှင့် နေရောင်ခြည် UV ရေသန့်စင်စနစ် တည်ဆောက်ကာ ရောဂါကာကွယ်ရန် ရေကို မျှတစွာ ခွဲဝေပါ။'
      },
      scienceConcept: {
        en: 'High turbidity shields bacteria from UV light, so physical filtration must precede Solar Disinfection (SODIS ≥ 40 mJ/cm²).',
        my: 'ရေနောက်ကျိမှုမြင့်မားပါက ဘက်တီးရီးယားများ UV ရောင်ခြည်မှ ကွယ်နေနိုင်သဖြင့် ရေကြည်လင်အောင် အရင်စစ်ထုတ်ပြီးမှ နေရောင်ခြည် UV ဖြင့် ပိုးသတ်ရသည်။'
      },
      hintTier1: {
        en: 'Check both Turbidity (NTU) and Bacteria (CFU) readings across all 3 samples before choosing your treatment plan.',
        my: 'ကုသနည်းမရွေးမီ ရေနမူနာ ၃ ခုလုံး၏ နောက်ကျိမှု (NTU) နှင့် ဘက်တီးရီးယား (CFU) ပမာဏကို နှိုင်းယှဉ်စစ်ဆေးပါ။'
      },
      hintTier2: {
        en: 'In the filter column, finest particles sit on top to strain silt while coarse stones stay at the bottom to support drainage; aim the mirror near the sun elevation angle.',
        my: 'ရေစစ်အိုးတွင် အနုဆုံးသဲကို အပေါ်၌ထားပြီး ရေစီးထောက်ပံ့ရန် ကျောက်စရစ်ခဲကို အောက်ဆုံး၌ထားပါ။ မှန်ထောင့်ကို နေရောင်စုစည်းမည့်ထောင့်သို့ ချိန်ပါ။'
      },
      realWorld: {
        en: 'After monsoon floods in rural regions, combining bio-sand filtration with solar UV prevents cholera and diarrheal outbreaks without fuel.',
        my: 'ရေကြီးပြီးနောက် ကျေးလက်ဒေသများတွင် သဲဇကာနှင့် နေရောင်ခြည် UV ပေါင်းစပ်အသုံးပြုခြင်းဖြင့် လောင်စာမလိုဘဲ ဝမ်းရောဂါကူးစက်မှုကို ကာကွယ်နိုင်သည်။'
      },
      mistakes: {
        incomplete_treatment: {
          en: 'Cloth straining leaves microscopic bacteria behind, while UV alone fails in muddy water because silt blocks sunlight.',
          my: 'အဝတ်ဖြင့်စစ်ရုံဖြင့် ဘက်တီးရီးယားမသေနိုင်သလို ရွှံ့နောက်ရေထဲ UV တိုက်ရိုက်ထိုးပါက ရွှံ့မှုန်များက အလင်းကို ကာထားနိုင်သည်။'
        },
        wrong_filter_order: {
          en: 'Think from top to bottom: which layer catches fine silt first, which adsorbs odor/toxins, and which stops grains washing out the spout?',
          my: 'အပေါ်မှအောက် စဉ်းစားကြည့်ပါ- မည်သည့်အလွှာက ရွှံ့မှုန်အရင်စစ်မည်နည်း၊ မည်သည့်အလွှာက အနံ့စုပ်မည်နည်း၊ မည်သည့်အလွှာက ရေထွက်ပေါက်မပိတ်အောင် ထိန်းမည်နည်း။'
        },
        unfair_rationing: {
          en: 'Waterborne outbreaks spread rapidly if vulnerable groups or neighbors have to drink untreated pond water.',
          my: 'ထိခိုက်လွယ်သူများ သို့မဟုတ် အိမ်နီးချင်းများ မသန့်ရှင်းသောရေ သောက်ရပါက ရောဂါပိုးများ တစ်ရွာလုံးသို့ ပျံ့နှံ့နိုင်သည်။'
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

  function stopUvLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function sampleFullyTested(key) {
    const rec = state.tested[key];
    return rec.turbidity && rec.bacteria && rec.ph;
  }

  function render() {
    if (unmounted) return;
    stopUvLoop();

    const copy = t();
    const stageTitles = [copy.stage1.name, copy.stage2.name, copy.stage3.name];
    const stagePrompts = [copy.stage1.prompt, copy.stage2.prompt, copy.stage3.prompt];

    root.innerHTML = `
      <div class="bp-wq-header">
        <div>
          <h2 class="bp-wq-title">${copy.title}</h2>
          <div class="bp-wq-stage-pill">
            <span>${copy.stageLabel} ${state.stage}/3 · ${stageTitles[state.stage - 1]}</span>
            <div class="bp-wq-dots">
              <span class="bp-wq-dot ${state.stage === 1 ? 'active' : state.stage > 1 ? 'done' : ''}"></span>
              <span class="bp-wq-dot ${state.stage === 2 ? 'active' : state.stage > 2 ? 'done' : ''}"></span>
              <span class="bp-wq-dot ${state.stage === 3 ? 'active' : state.stage3Passed ? 'done' : ''}"></span>
            </div>
          </div>
        </div>
        <button type="button" class="bp-wq-btn" data-action="exit">← ${copy.exit}</button>
      </div>

      <div class="bp-wq-prompt-box">
        <p class="bp-wq-prompt-text">${stagePrompts[state.stage - 1]}</p>
        <button type="button" class="bp-wq-btn" data-speak="${escapeAttr(stagePrompts[state.stage - 1])}">🔊 ${copy.speak}</button>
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
    const sampleKeys = ['well', 'river', 'pond'];
    const scannedCount = sampleKeys.filter(sampleFullyTested).length;
    const allScanned = scannedCount === 3;
    const curKey = state.activeSample;
    const curSample = s1.samples[curKey];
    const curTested = state.tested[curKey];

    const vialColors = { well: '#7dd3fc', river: '#b45309', pond: '#65a30d' };

    body.innerHTML = `
      <div class="bp-wq-grid-2">
        <div class="bp-wq-panel">
          <div class="bp-wq-vial-row">
            ${sampleKeys.map((key) => {
              const done = sampleFullyTested(key);
              const sel = state.activeSample === key;
              return `
                <button type="button" class="bp-wq-vial-btn ${sel ? 'selected' : ''} ${done ? 'done' : ''}" data-sample="${key}">
                  <svg viewBox="0 0 48 56" width="36" height="42" style="display:block; margin:0 auto 4px;">
                    <rect x="14" y="6" width="20" height="44" rx="6" fill="#0f172a" stroke="${sel ? '#2dd4bf' : '#64748b'}" stroke-width="2"/>
                    <rect x="16" y="20" width="16" height="28" rx="4" fill="${vialColors[key]}" opacity="0.85"/>
                  </svg>
                  <div style="font-weight:600;">${s1.samples[key].name}</div>
                  <div style="font-size:0.74rem; color:${done ? '#4ade80' : '#94a3b8'};">${done ? '✓' : '•'}</div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="bp-wq-meter-row">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.88rem; font-weight:600;">${s1.meters.turbidity}</span>
              <button type="button" class="bp-wq-btn" style="padding:4px 10px; font-size:0.8rem;" data-meter="turbidity">
                ${curTested.turbidity ? `${curSample.turbidity} NTU` : 'Scan'}
              </button>
            </div>
            <div class="bp-wq-bar-bg">
              <div class="bp-wq-bar-fill" style="width:${curTested.turbidity ? Math.min(100, curSample.turbidity) : 0}%; background:${curSample.turbidity > 5 ? '#f59e0b' : '#22c55e'};"></div>
            </div>
            <div style="font-size:0.74rem; color:#94a3b8; margin-top:4px;">${s1.safeLimit.turbidity}</div>
          </div>

          <div class="bp-wq-meter-row">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.88rem; font-weight:600;">${s1.meters.bacteria}</span>
              <button type="button" class="bp-wq-btn" style="padding:4px 10px; font-size:0.8rem;" data-meter="bacteria">
                ${curTested.bacteria ? `${curSample.bacteria} CFU` : 'Scan'}
              </button>
            </div>
            <div class="bp-wq-bar-bg">
              <div class="bp-wq-bar-fill" style="width:${curTested.bacteria ? Math.min(100, (curSample.bacteria / 1000) * 100) : 0}%; background:${curSample.bacteria > 0 ? '#ef4444' : '#22c55e'};"></div>
            </div>
            <div style="font-size:0.74rem; color:#94a3b8; margin-top:4px;">${s1.safeLimit.bacteria}</div>
          </div>

          <div class="bp-wq-meter-row">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.88rem; font-weight:600;">${s1.meters.ph}</span>
              <button type="button" class="bp-wq-btn" style="padding:4px 10px; font-size:0.8rem;" data-meter="ph">
                ${curTested.ph ? `pH ${curSample.ph}` : 'Scan'}
              </button>
            </div>
            <div class="bp-wq-bar-bg">
              <div class="bp-wq-bar-fill" style="width:${curTested.ph ? (curSample.ph / 14) * 100 : 0}%; background:${curSample.ph < 6.5 ? '#fbbf24' : '#2dd4bf'};"></div>
            </div>
            <div style="font-size:0.74rem; color:#94a3b8; margin-top:4px;">${s1.safeLimit.ph}</div>
          </div>

          ${sampleFullyTested(curKey) ? `
            <div style="font-size:0.84rem; color:#e2e8f0; background:#1e293b; padding:8px 10px; border-radius:8px;">
              📋 ${curSample.note}
            </div>
          ` : ''}
          <div style="margin-top:8px; font-size:0.84rem; color:#94a3b8;">
            ${s1.scannedLabel}: <strong style="color:#2dd4bf;">${scannedCount} / 3</strong>
          </div>
        </div>

        <div class="bp-wq-panel">
          <h3 style="margin:0 0 8px 0; font-size:0.98rem;">${s1.diagTitle}</h3>
          ${!allScanned ? `
            <div style="font-size:0.86rem; color:#fbbf24; padding:10px; background:rgba(245,158,11,0.1); border:1px solid #f59e0b; border-radius:10px;">
              🔒 ${s1.diagLocked}
            </div>
          ` : `
            <div class="bp-wq-opt-list">
              ${s1.diagOptions.map((opt) => {
                const isChosen = state.diagChoice === opt.id;
                const cls = isChosen ? (opt.ok ? 'chosen-ok' : 'chosen-bad') : '';
                return `
                  <div class="bp-wq-opt ${cls}" data-diag="${opt.id}" role="button" tabindex="0">
                    <span>${opt.label}</span>
                    <button type="button" class="bp-wq-btn" style="padding:4px 8px; font-size:0.78rem;" data-speak-opt="${escapeAttr(opt.label)}">🔊</button>
                  </div>
                `;
              }).join('')}
            </div>
          `}

          ${state.diagChoice ? (() => {
            const chosen = s1.diagOptions.find((o) => o.id === state.diagChoice);
            return chosen ? `<div class="bp-wq-feedback ${chosen.ok ? 'ok' : 'warn'}">${chosen.feedback}</div>` : '';
          })() : ''}
        </div>
      </div>

      ${state.diagPassed ? `
        <div class="bp-wq-footer-actions">
          <button type="button" class="bp-wq-btn success" data-action="next">${t().nextStage}</button>
        </div>
      ` : ''}
    `;

    body.querySelectorAll('[data-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSample = btn.getAttribute('data-sample');
        playSound('tap');
        render();
      });
    });

    body.querySelectorAll('[data-meter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const meter = btn.getAttribute('data-meter');
        state.tested[state.activeSample][meter] = true;
        playSound('tap');
        render();
      });
    });

    body.querySelectorAll('[data-diag]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-speak-opt]')) return;
        const id = el.getAttribute('data-diag');
        const chosen = s1.diagOptions.find((o) => o.id === id);
        state.diagChoice = id;
        state.diagPassed = Boolean(chosen && chosen.ok);
        if (!state.diagPassed) {
          state.mistakeCount += 1;
          state.lastError = 'incomplete_treatment';
          sdk.ai?.reportState({ stage: 1, lastError: state.lastError, mistakeCount: state.mistakeCount });
        }
        playSound(state.diagPassed ? 'success' : 'warning');
        render();
      });
    });

    body.querySelectorAll('[data-speak-opt]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('tap');
        speak(btn.getAttribute('data-speak-opt'), btn);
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
    const matColors = {
      sand: '#facc15',
      charcoal: '#475569',
      gravel: '#94a3b8'
    };
    const allFilled = state.filterSlots.top && state.filterSlots.middle && state.filterSlots.bottom;

    // Calculate UV dosage from reflector angle (target sun elevation ~60 deg)
    const diff = Math.abs(state.uvAngle - 60);
    const uvFocus = Math.max(0, 1 - diff / 35);
    const uvDosage = Math.round(uvFocus * 48); // max 48 mJ/cm² (safe >= 40)
    if (state.filterPassed && uvDosage >= 40) {
      state.uvPassed = true;
    }

    body.innerHTML = `
      <div class="bp-wq-grid-2">
        <div class="bp-wq-panel">
          <h3 style="margin:0 0 10px 0; font-size:0.98rem;">${s2.partA}</h3>
          <div style="display:grid; grid-template-columns:110px 1fr; gap:12px; align-items:center;">
            <svg viewBox="0 0 110 190" width="110" height="190" aria-label="Bio-sand filter column">
              <!-- Funnel top (muddy water) -->
              <polygon points="15,10 95,10 78,42 32,42" fill="#92400e" stroke="#64748b" stroke-width="2"/>
              <!-- Column body -->
              <rect x="30" y="42" width="50" height="114" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
              <rect x="32" y="44" width="46" height="36" fill="${state.filterSlots.top ? matColors[state.filterSlots.top] : '#1e293b'}" opacity="0.9"/>
              <rect x="32" y="82" width="46" height="36" fill="${state.filterSlots.middle ? matColors[state.filterSlots.middle] : '#1e293b'}" opacity="0.9"/>
              <rect x="32" y="120" width="46" height="34" fill="${state.filterSlots.bottom ? matColors[state.filterSlots.bottom] : '#1e293b'}" opacity="0.9"/>
              <!-- Spout -->
              <rect x="50" y="156" width="10" height="16" fill="#64748b"/>
              ${state.filterPassed ? `
                <circle cx="55" cy="180" r="4" fill="#38bdf8"/>
              ` : ''}
            </svg>

            <div>
              ${['top', 'middle', 'bottom'].map((slotKey) => {
                const matKey = state.filterSlots[slotKey];
                const isTarget = state.activeSlot === slotKey;
                return `
                  <div class="bp-wq-slot ${isTarget ? 'active-target' : ''} ${matKey ? 'filled' : ''}" data-slot="${slotKey}">
                    <div>
                      <div style="font-size:0.76rem; color:#94a3b8;">${s2.slots[slotKey]}</div>
                      <div style="font-weight:600; font-size:0.88rem; color:${matKey ? '#38bdf8' : '#cbd5e1'};">
                        ${matKey ? s2.materials[matKey] : '—'}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div style="font-size:0.8rem; color:#94a3b8; margin:8px 0 6px;">${s2.pickMaterial}</div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            ${['sand', 'charcoal', 'gravel'].map((matKey) => `
              <button type="button" class="bp-wq-btn" data-mat="${matKey}">${s2.materials[matKey]}</button>
            `).join('')}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="bp-wq-btn primary" data-action="test-filter" ${!allFilled ? 'disabled' : ''}>${s2.testFilter}</button>
            <button type="button" class="bp-wq-btn" data-action="clear-filter">${s2.clearLayers}</button>
          </div>

          ${state.filterTested ? `
            <div class="bp-wq-feedback ${state.filterPassed ? 'ok' : 'warn'}">
              ${state.filterPassed ? s2.filterPass : s2.filterFail}
            </div>
          ` : ''}
        </div>

        <div class="bp-wq-panel">
          <h3 style="margin:0 0 10px 0; font-size:0.98rem;">${s2.partB}</h3>
          ${!state.filterPassed ? `
            <div style="font-size:0.86rem; color:#fbbf24; padding:12px; background:rgba(245,158,11,0.1); border:1px solid #f59e0b; border-radius:10px;">
              🔒 ${s2.partBLocked}
            </div>
          ` : `
            <canvas class="bp-wq-canvas" width="420" height="230"></canvas>
            <div style="margin-top:10px;">
              <div style="display:flex; justify-content:space-between; font-size:0.86rem; margin-bottom:4px;">
                <span>${s2.angleLabel}: <strong data-angle-val>${state.uvAngle}°</strong></span>
                <span>${s2.dosageLabel}: <strong data-dose-val style="color:${uvDosage >= 40 ? '#4ade80' : '#fbbf24'};">${uvDosage} mJ/cm²</strong></span>
              </div>
              <input type="range" min="0" max="90" value="${state.uvAngle}" data-uv-slider style="width:100%; accent-color:#2dd4bf;" />
            </div>
            <div class="bp-wq-feedback ${uvDosage >= 40 ? 'ok' : 'warn'}" data-uv-msg>
              ${uvDosage >= 40 ? s2.uvSafe : s2.uvNeed}
            </div>
          `}
        </div>
      </div>

      ${state.uvPassed ? `
        <div class="bp-wq-footer-actions">
          <button type="button" class="bp-wq-btn success" data-action="next">${t().nextStage}</button>
        </div>
      ` : ''}
    `;

    body.querySelectorAll('[data-slot]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeSlot = el.getAttribute('data-slot');
        playSound('tap');
        render();
      });
    });

    body.querySelectorAll('[data-mat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mat = btn.getAttribute('data-mat');
        // Clear mat from any previous slot so each material appears once
        for (const k of ['top', 'middle', 'bottom']) {
          if (state.filterSlots[k] === mat) state.filterSlots[k] = null;
        }
        state.filterSlots[state.activeSlot] = mat;
        // Advance activeSlot to next empty slot
        const order = ['top', 'middle', 'bottom'];
        const nextEmpty = order.find((k) => !state.filterSlots[k]);
        if (nextEmpty) state.activeSlot = nextEmpty;
        state.filterTested = false;
        playSound('tap');
        render();
      });
    });

    body.querySelector('[data-action="clear-filter"]').addEventListener('click', () => {
      state.filterSlots = { top: null, middle: null, bottom: null };
      state.activeSlot = 'top';
      state.filterTested = false;
      state.filterPassed = false;
      state.uvPassed = false;
      playSound('tap');
      render();
    });

    body.querySelector('[data-action="test-filter"]').addEventListener('click', () => {
      state.filterTested = true;
      state.filterPassed = (
        state.filterSlots.top === 'sand' &&
        state.filterSlots.middle === 'charcoal' &&
        state.filterSlots.bottom === 'gravel'
      );
      if (!state.filterPassed) {
        state.mistakeCount += 1;
        state.lastError = 'wrong_filter_order';
        sdk.ai?.reportState({ stage: 2, lastError: state.lastError, mistakeCount: state.mistakeCount });
      }
      playSound(state.filterPassed ? 'success' : 'warning');
      render();
    });

    if (state.filterPassed) {
      const canvas = body.querySelector('canvas');
      const slider = body.querySelector('[data-uv-slider]');
      const angleValEl = body.querySelector('[data-angle-val]');
      const doseValEl = body.querySelector('[data-dose-val]');
      const uvMsgEl = body.querySelector('[data-uv-msg]');

      const computeDosage = (angle) => {
        const d = Math.abs(angle - 60);
        return Math.round(Math.max(0, 1 - d / 35) * 48);
      };

      slider.addEventListener('input', () => {
        state.uvAngle = Number(slider.value);
        const dose = computeDosage(state.uvAngle);
        angleValEl.textContent = `${state.uvAngle}°`;
        doseValEl.textContent = `${dose} mJ/cm²`;
        doseValEl.style.color = dose >= 40 ? '#4ade80' : '#fbbf24';
        if (dose >= 40 && !state.uvPassed) {
          state.uvPassed = true;
          playSound('success');
          render();
          return;
        }
        uvMsgEl.className = `bp-wq-feedback ${dose >= 40 ? 'ok' : 'warn'}`;
        uvMsgEl.textContent = dose >= 40 ? s2.uvSafe : s2.uvNeed;
      });

      const animateUv = (now) => {
        if (unmounted || state.stage !== 2 || !state.filterPassed) return;
        drawSolarUvCanvas(canvas, state.uvAngle, computeDosage(state.uvAngle), now / 1000);
        rafId = requestAnimationFrame(animateUv);
      };
      rafId = requestAnimationFrame(animateUv);
    }

    const nextBtn = body.querySelector('[data-action="next"]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        stopUvLoop();
        playSound('tap');
        state.stage = 3;
        state.lastError = null;
        sdk.ai?.reportState({ stage: 3, lastError: null, mistakeCount: state.mistakeCount });
        render();
      });
    }
  }

  function drawSolarUvCanvas(canvas, angleDeg, dosage, timeSec) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Sky gradient
    ctx.fillStyle = '#070d18';
    ctx.fillRect(0, 0, w, h);

    // Sun at top-left
    const sunX = 68;
    const sunY = 48;
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
    ctx.fill();

    // Bottle on stand
    const bottleX = 240;
    const bottleY = 128;

    // Parabolic reflector tilted by angleDeg
    const rad = ((angleDeg - 60) * Math.PI) / 180;
    ctx.save();
    ctx.translate(290, 175);
    ctx.rotate(rad);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, -35, 58, 0.35 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.restore();

    // Sunrays hitting reflector and bouncing toward or away from bottle
    const bounceOffset = (angleDeg - 60) * 2.2;
    const targetX = bottleX + bounceOffset;
    const targetY = bottleY + bounceOffset * 0.4;

    ctx.strokeStyle = dosage >= 40 ? 'rgba(250, 204, 21, 0.9)' : 'rgba(250, 204, 21, 0.45)';
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      const mirrorX = 265 + i * 18;
      const mirrorY = 186 + i * 10;
      ctx.beginPath();
      ctx.moveTo(sunX + 18, sunY + 12 + i * 8);
      ctx.lineTo(mirrorX, mirrorY);
      ctx.lineTo(targetX, targetY + i * 6);
      ctx.stroke();
    }

    // Glass water bottle
    ctx.fillStyle = dosage >= 40 ? 'rgba(45, 212, 191, 0.45)' : 'rgba(56, 189, 248, 0.25)';
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(bottleX - 42, bottleY - 18, 84, 36, 12);
    ctx.fill();
    ctx.stroke();

    // Microbes inside bottle (fade out as dosage reaches 40)
    const aliveRatio = Math.max(0, 1 - dosage / 40);
    if (aliveRatio > 0.05) {
      ctx.fillStyle = `rgba(248, 113, 113, ${aliveRatio})`;
      for (let i = 0; i < 6; i++) {
        const mx = bottleX - 24 + i * 10 + Math.sin(timeSec * 3 + i) * 3;
        const my = bottleY + Math.cos(timeSec * 2.5 + i) * 6;
        ctx.beginPath();
        ctx.arc(mx, my, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#4ade80';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('UV SAFE ✓', bottleX, bottleY + 4);
    }
  }

  function renderStage3(body) {
    const s3 = t().stage3;

    body.innerHTML = `
      <div class="bp-wq-panel">
        <div class="bp-wq-opt-list">
          ${s3.choices.map((ch) => {
            const isChosen = state.stage3Choice === ch.id;
            const cls = isChosen ? (ch.ok ? 'chosen-ok' : 'chosen-bad') : '';
            return `
              <div class="bp-wq-opt ${cls}" data-choice="${ch.id}" role="button" tabindex="0">
                <span>${ch.label}</span>
                <button type="button" class="bp-wq-btn" style="padding:4px 8px; font-size:0.78rem;" data-speak-ch="${escapeAttr(ch.label)}">🔊</button>
              </div>
            `;
          }).join('')}
        </div>

        ${state.stage3Choice ? (() => {
          const chosen = s3.choices.find((c) => c.id === state.stage3Choice);
          return chosen ? `<div class="bp-wq-feedback ${chosen.ok ? 'ok' : 'warn'}">${chosen.feedback}</div>` : '';
        })() : ''}

        ${state.stage3Passed ? `
          <div class="bp-wq-reward-card">
            <h3 style="margin:0 0 8px 0; color:#4ade80; font-size:1.25rem;">🎉 ${s3.completeTitle}</h3>
            <p style="margin:0; color:#e2e8f0; font-size:0.94rem;">${s3.completeDesc}</p>
            <div class="bp-wq-badges">
              <div class="bp-wq-badge">
                <div style="font-size:1.3rem;">⭐ 25</div>
                <div style="font-size:0.78rem; color:#94a3b8;">${s3.starsLabel}</div>
              </div>
              <div class="bp-wq-badge">
                <div style="font-size:1rem; font-weight:700; color:#2dd4bf;">🔬 Water Scientist</div>
                <div style="font-size:0.78rem; color:#94a3b8;">${s3.stemBadgeLabel}</div>
              </div>
              <div class="bp-wq-badge">
                <div style="font-size:1rem; font-weight:700; color:#f472b6;">💧 Life Spring Guardian</div>
                <div style="font-size:0.78rem; color:#94a3b8;">${s3.heartBadgeLabel}</div>
              </div>
            </div>
            <button type="button" class="bp-wq-btn success" data-action="complete">✓ ${s3.claimBtn}</button>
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
          state.lastError = 'unfair_rationing';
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
          stemBadge: 'Water Scientist',
          heartBadge: 'Life Spring Guardian'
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
      stopUvLoop();
      sdk.ai?.clearContext();
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
