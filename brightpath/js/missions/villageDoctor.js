// BrightPath (အလင်းလမ်း) — Mission 2: Village Doctor (ကျေးလက် ဆရာဝန်)

export function createDoctorState() {
  return {
    stage: 'story', // 'story' | 'stem' | 'humanity' | 'reward'
    storyIndex: 0,
    stemSubStep: 1, // 1 = Fever check, 2 = ORS mixing lab
    feverChecked: false,
    waterLiters: 0,
    saltSpoons: 0,
    sugarSpoons: 0,
    orsComplete: false,
    feedbackKey: 'doctor_patient_ok',
    feedbackKind: 'info',
    mistakeCount: 0,
    humanityChoice: null
  };
}

function reportDoctorAi(state, lastError = null) {
  const stageNum = state.stage === 'story' ? 1 : state.stage === 'stem' ? (state.stemSubStep === 2 ? 2.5 : 2) : state.stage === 'humanity' ? 3 : 4;
  window.BrightPathAI?.reportState({
    stage: stageNum,
    metrics: {
      stemSubStep: state.stemSubStep,
      feverChecked: state.feverChecked,
      waterLiters: state.waterLiters,
      saltSpoons: state.saltSpoons,
      sugarSpoons: state.sugarSpoons,
      orsComplete: state.orsComplete
    },
    lastError,
    mistakeCount: state.mistakeCount || 0
  });
}

function storySvg1() {
  return `
    <svg viewBox="0 0 360 190" aria-hidden="true">
      <rect width="360" height="190" rx="14" fill="#0B1324"/>
      <rect x="65" y="106" width="230" height="44" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
      <circle cx="114" cy="86" r="24" fill="#FDBA74"/>
      <path d="M92 78 Q114 54 136 78" fill="#1E293B"/>
      <circle cx="105" cy="86" r="2.5" fill="#0F172A"/>
      <circle cx="123" cy="86" r="2.5" fill="#0F172A"/>
      <path d="M107 98 Q114 94 121 98" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="142" y="96" width="136" height="32" rx="10" fill="#38BDF8" opacity="0.35"/>
      <rect x="242" y="34" width="66" height="50" rx="10" fill="#1E293B" stroke="#FB7185" stroke-width="2"/>
      <text x="275" y="65" text-anchor="middle" fill="#FB7185" font-size="16" font-weight="700">38.8°C</text>
    </svg>`;
}

function storySvg2() {
  return `
    <svg viewBox="0 0 360 190" aria-hidden="true">
      <rect width="360" height="190" rx="14" fill="#0B1324"/>
      <!-- Pitcher -->
      <path d="M136 46 L224 46 L212 152 L148 152 Z" fill="#1E293B" stroke="#38BDF8" stroke-width="3" stroke-linejoin="round"/>
      <path d="M144 92 L216 92 L210 148 L150 148 Z" fill="#38BDF8" opacity="0.45"/>
      <path d="M224 60 C248 60, 248 110, 218 112" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <!-- Droplet, Salt, Sugar icons -->
      <circle cx="72" cy="70" r="22" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
      <text x="72" y="77" text-anchor="middle" font-size="20">💧</text>
      <circle cx="72" cy="126" r="22" fill="#1E293B" stroke="#F8FAFC" stroke-width="2"/>
      <text x="72" y="133" text-anchor="middle" font-size="20">🧂</text>
      <circle cx="288" cy="96" r="22" fill="#1E293B" stroke="#FACC15" stroke-width="2"/>
      <text x="288" y="103" text-anchor="middle" font-size="20">🍬</text>
    </svg>`;
}

function clinicStrangerSvg(choice = 'none') {
  const welcomed = choice === 'a';
  const waiting = choice === 'b';
  const turned = choice === 'c';
  return `
    <svg viewBox="0 0 360 185" aria-hidden="true">
      <rect width="360" height="185" rx="14" fill="#0B1324"/>
      <!-- Warm Clinic Doorway -->
      <rect x="26" y="34" width="142" height="128" rx="10" fill="${welcomed ? '#1E3A5F' : '#162033'}" stroke="${welcomed ? '#34D399' : '#334155'}" stroke-width="2.5"/>
      <rect x="86" y="46" width="8" height="22" rx="2" fill="#FB7185"/>
      <rect x="79" y="53" width="22" height="8" rx="2" fill="#FB7185"/>
      ${welcomed ? '<circle cx="98" cy="112" r="46" fill="#34D399" opacity="0.16"/>' : ''}

      <!-- Child visitor -->
      <circle cx="${welcomed ? 120 : waiting ? 210 : 282}" cy="92" r="18" fill="#FDBA74"/>
      <rect x="${welcomed ? 105 : waiting ? 195 : 267}" y="112" width="30" height="42" rx="10" fill="${welcomed ? '#34D399' : '#64748B'}"/>
      ${welcomed ? '<text x="150" y="108" font-size="20">💧</text><text x="148" y="134" font-size="18">🩹</text>' : ''}
      ${waiting ? '<text x="236" y="84" font-size="18">⏳</text>' : ''}
      ${turned ? '<path d="M235 104 L258 104" stroke="#FB7185" stroke-width="3" stroke-linecap="round"/>' : ''}
      <rect x="0" y="162" width="360" height="23" fill="#111C2E"/>
    </svg>`;
}

export function renderDoctorMission(ctx) {
  const { container, state, t, ui } = ctx;
  container.innerHTML = '';

  if (state.stage === 'story') {
    ui.renderStoryStage({
      container,
      state,
      audioPrefix: 'doctor',
      cards: [
        { titleKey: 'doctor_intro_1_title', textKey: 'doctor_intro_1_text', svg: storySvg1() },
        { titleKey: 'doctor_intro_2_title', textKey: 'doctor_intro_2_text', svg: storySvg2() }
      ],
      onFinish: () => {
        state.stage = 'stem';
        reportDoctorAi(state, null);
        ctx.rerender({ allowAutoRead: true });
      }
    });
    return;
  }

  if (state.stage === 'stem') {
    ui.renderStageBar(container, 1, 'stage_stem');

    const card = document.createElement('section');
    card.className = 'card card-accent-stem';

    const pill = document.createElement('div');
    pill.className = 'rank-pill';
    pill.style.marginBottom = '10px';
    pill.style.color = 'var(--stem-cyan)';
    pill.style.borderColor = 'rgba(56, 189, 248, 0.45)';
    pill.style.background = 'rgba(56, 189, 248, 0.12)';
    pill.textContent = `🩺 ${t('stage_stem')}`;

    const header = document.createElement('div');
    header.className = 'section-header';

    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = t('doctor_sim_title');

    const subText = state.stemSubStep === 1 ? t('doctor_step1_title') : `${t('doctor_step2_title')}. ${t('doctor_recipe_guide')}`;
    const speakBtn = ctx.makeSpeakButton(`doctor_sim_step_${state.stemSubStep}`, `${t('doctor_sim_title')}. ${subText}`);
    header.append(title, speakBtn);

    const stepSub = document.createElement('p');
    stepSub.className = 'section-subtitle';
    stepSub.textContent = state.stemSubStep === 1 ? t('doctor_step1_title') : t('doctor_step2_title');

    const simBox = document.createElement('div');
    simBox.className = 'sim-box';
    simBox.style.marginTop = '12px';

    if (state.stemSubStep === 1) {
      // Step 1: Fever Check (Tap or drag thermometer onto patient)
      const svgWrap = document.createElement('div');
      svgWrap.className = 'sim-canvas-wrap';
      const thermoX = state.feverChecked ? 152 : 274;
      const thermoY = state.feverChecked ? 66 : 92;

      svgWrap.innerHTML = `
        <svg viewBox="0 0 360 200" aria-label="${t('doctor_step1_title')}">
          <rect width="360" height="200" rx="12" fill="#0B1324"/>
          <!-- Patient -->
          <rect x="40" y="122" width="160" height="46" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
          <circle id="patient-head" cx="118" cy="82" r="34" fill="#FDBA74" stroke="${state.feverChecked ? '#FB7185' : '#475569'}" stroke-width="3"/>
          <path d="M88 72 Q118 42 148 72" fill="#1E293B"/>
          <!-- Tired / fever eyes & dry lips -->
          <circle cx="106" cy="82" r="3.5" fill="#0F172A"/>
          <circle cx="130" cy="82" r="3.5" fill="#0F172A"/>
          <path d="M108 100 Q118 95 128 100" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>
          ${state.feverChecked ? `
            <circle cx="99" cy="91" r="6" fill="#FB7185" opacity="0.55"/>
            <circle cx="137" cy="91" r="6" fill="#FB7185" opacity="0.55"/>
            <rect x="218" y="30" width="112" height="52" rx="10" fill="#1E293B" stroke="#FB7185" stroke-width="2.5"/>
            <text x="274" y="63" text-anchor="middle" fill="#FB7185" font-size="22" font-weight="700">38.8°C</text>
          ` : ''}
          <!-- Interactive Thermometer -->
          <g id="drag-thermo" style="cursor:pointer" class="${state.feverChecked ? '' : 'node-pulse'}">
            <rect x="${thermoX}" y="${thermoY}" width="18" height="66" rx="9" fill="#E2E8F0" stroke="#38BDF8" stroke-width="2.5"/>
            <circle cx="${thermoX + 9}" cy="${thermoY + 58}" r="11" fill="#FB7185"/>
            <rect x="${thermoX + 6}" y="${state.feverChecked ? thermoY + 12 : thermoY + 34}" width="6" height="${state.feverChecked ? 42 : 20}" rx="3" fill="#FB7185"/>
          </g>
        </svg>`;

      const measureFever = () => {
        if (state.feverChecked) return;
        ctx.playSfx('alert');
        state.feverChecked = true;
        state.feedbackKey = 'doctor_patient_fever';
        state.feedbackKind = 'warn';
        reportDoctorAi(state, null);
        ctx.rerender({ allowAutoRead: true });
      };

      const thermoEl = svgWrap.querySelector('#drag-thermo');
      const headEl = svgWrap.querySelector('#patient-head');
      if (thermoEl) {
        thermoEl.addEventListener('click', measureFever);
        thermoEl.addEventListener('pointerdown', () => {
          // Support smooth touch-or-drag trigger when moved toward patient
          const onMove = (ev) => {
            const rect = svgWrap.getBoundingClientRect();
            const relX = ((ev.clientX - rect.left) / rect.width) * 360;
            if (relX < 210) {
              window.removeEventListener('pointermove', onMove);
              measureFever();
            }
          };
          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        });
      }
      if (headEl) headEl.addEventListener('click', measureFever);

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = `btn ${state.feverChecked ? 'btn-secondary' : 'btn-amber'} btn-block`;
      checkBtn.textContent = t('doctor_thermo_btn');
      checkBtn.disabled = state.feverChecked;
      checkBtn.addEventListener('click', measureFever);

      const fb = document.createElement('div');
      fb.className = `feedback-banner ${state.feedbackKind}`;
      const fbText = document.createElement('span');
      fbText.textContent = t(state.feedbackKey);
      const fbSpeak = ctx.makeSpeakButton(state.feedbackKey, t(state.feedbackKey));
      fb.append(fbText, fbSpeak);

      simBox.append(svgWrap, checkBtn, fb);

      const goStep2Btn = document.createElement('button');
      goStep2Btn.type = 'button';
      goStep2Btn.className = 'btn btn-primary btn-block';
      goStep2Btn.style.marginTop = '12px';
      goStep2Btn.disabled = !state.feverChecked;
      goStep2Btn.textContent = `${t('doctor_go_step2')} →`;
      goStep2Btn.addEventListener('click', () => {
        ctx.playSfx('step');
        ctx.stopSpeaking();
        state.stemSubStep = 2;
        state.feedbackKey = 'doctor_recipe_guide';
        state.feedbackKind = 'info';
        reportDoctorAi(state, null);
        ctx.rerender({ allowAutoRead: true });
      });

      card.append(pill, header, stepSub, simBox, goStep2Btn);
      container.appendChild(card);

      if (ctx.allowAutoRead) {
        ctx.maybeAutoRead(state.feverChecked ? 'doctor_patient_fever' : 'doctor_sim_step_1', state.feverChecked ? t('doctor_patient_fever') : subText, speakBtn);
      }
      return;
    }

    // Step 2: Safe ORS Mixing Lab
    const guide = document.createElement('div');
    guide.className = 'feedback-banner info';
    guide.textContent = t('doctor_recipe_guide');

    const waterFillHeight = state.waterLiters >= 1 ? 82 : 0;
    const liquidColor = state.orsComplete
      ? '#34D399'
      : state.saltSpoons > 0.5
        ? '#FB7185'
        : '#38BDF8';

    const pitcherSvg = document.createElement('div');
    pitcherSvg.className = 'sim-canvas-wrap';
    pitcherSvg.innerHTML = `
      <svg viewBox="0 0 360 190" aria-label="${t('doctor_step2_title')}">
        <rect width="360" height="190" rx="12" fill="#0B1324"/>
        <!-- Mixing Pitcher -->
        <path d="M126 32 L234 32 L220 158 L140 158 Z" fill="#1E293B" stroke="${state.orsComplete ? '#34D399' : '#38BDF8'}" stroke-width="3" stroke-linejoin="round"/>
        ${waterFillHeight > 0 ? `<path d="M134 ${154 - waterFillHeight} L226 ${154 - waterFillHeight} L218 154 L142 154 Z" fill="${liquidColor}" opacity="0.52"/>` : ''}
        <path d="M234 48 C264 48, 264 114, 226 116" fill="none" stroke="${state.orsComplete ? '#34D399' : '#38BDF8'}" stroke-width="5" stroke-linecap="round"/>

        <!-- Visual dissolved particles for salt & sugar -->
        ${state.saltSpoons > 0 ? `<circle cx="164" cy="134" r="4" fill="#F8FAFC"/><circle cx="192" cy="142" r="4" fill="#F8FAFC"/>` : ''}
        ${Array.from({ length: Math.min(6, state.sugarSpoons) }, (_, i) => {
          const x = 152 + (i % 3) * 26;
          const y = 104 + Math.floor(i / 3) * 20;
          return `<circle cx="${x}" cy="${y}" r="4.5" fill="#FACC15"/>`;
        }).join('')}

        <!-- Patient reaction on right -->
        <circle cx="305" cy="92" r="24" fill="#FDBA74" stroke="${state.orsComplete ? '#34D399' : '#475569'}" stroke-width="2.5"/>
        <circle cx="297" cy="88" r="2.5" fill="#0F172A"/>
        <circle cx="313" cy="88" r="2.5" fill="#0F172A"/>
        ${state.orsComplete
          ? '<path d="M296 100 Q305 110 314 100" fill="none" stroke="#065F46" stroke-width="3" stroke-linecap="round"/>'
          : '<path d="M298 102 Q305 98 312 102" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>'}
      </svg>`;

    const meters = document.createElement('div');
    meters.className = 'meter-grid';
    const saltColor = state.saltSpoons > 0.5 ? 'var(--humanity-coral)' : state.saltSpoons === 0.5 ? 'var(--humanity-emerald)' : 'var(--stem-cyan)';
    const sugarColor = state.sugarSpoons > 6 ? 'var(--humanity-coral)' : state.sugarSpoons === 6 ? 'var(--humanity-emerald)' : 'var(--stem-amber)';
    const waterColor = state.waterLiters === 1 ? 'var(--humanity-emerald)' : 'var(--stem-cyan)';

    meters.innerHTML = `
      <div class="meter-box">
        <div class="meter-label">💧 ${t('doctor_label_water')}</div>
        <div class="meter-value" style="color:${waterColor}">${state.waterLiters} / 1 ${t('doctor_unit_liter')}</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">🧂 ${t('doctor_label_salt')}</div>
        <div class="meter-value" style="color:${saltColor}">${state.saltSpoons === 0.5 ? '½' : state.saltSpoons} / ½ ${t('doctor_unit_spoon')}</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">🍬 ${t('doctor_label_sugar')}</div>
        <div class="meter-value" style="color:${sugarColor}">${state.sugarSpoons} / 6 ${t('doctor_unit_spoon')}</div>
      </div>
    `;

    // Ingredient Tap Buttons
    const ingRow = document.createElement('div');
    ingRow.className = 'btn-row';

    const waterBtn = document.createElement('button');
    waterBtn.type = 'button';
    waterBtn.className = 'btn btn-primary';
    waterBtn.disabled = state.waterLiters >= 1 || state.orsComplete;
    waterBtn.textContent = t('doctor_add_water');
    waterBtn.addEventListener('click', () => {
      ctx.playSfx('water');
      state.waterLiters = 1;
      state.feedbackKey = 'doctor_recipe_guide';
      state.feedbackKind = 'info';
      reportDoctorAi(state, null);
      ctx.rerender({ allowAutoRead: false });
    });

    const saltBtn = document.createElement('button');
    saltBtn.type = 'button';
    saltBtn.className = 'btn btn-secondary';
    saltBtn.disabled = state.orsComplete;
    saltBtn.textContent = t('doctor_add_salt');
    saltBtn.addEventListener('click', () => {
      state.saltSpoons = Number((state.saltSpoons + 0.5).toFixed(1));
      if (state.saltSpoons > 0.5) {
        ctx.playSfx('alert');
        state.mistakeCount = (state.mistakeCount || 0) + 1;
        state.feedbackKey = 'doctor_warn_too_salty';
        state.feedbackKind = 'warn';
        reportDoctorAi(state, 'too_salty');
      } else {
        ctx.playSfx('tap');
        reportDoctorAi(state, null);
      }
      ctx.rerender({ allowAutoRead: false });
    });

    const sugarBtn = document.createElement('button');
    sugarBtn.type = 'button';
    sugarBtn.className = 'btn btn-amber';
    sugarBtn.disabled = state.orsComplete;
    sugarBtn.textContent = t('doctor_add_sugar');
    sugarBtn.addEventListener('click', () => {
      ctx.playSfx('tap');
      state.sugarSpoons += 1;
      if (state.sugarSpoons > 6) {
        ctx.playSfx('alert');
        state.mistakeCount = (state.mistakeCount || 0) + 1;
        state.feedbackKey = 'doctor_warn_unbalanced';
        state.feedbackKind = 'warn';
        reportDoctorAi(state, 'unbalanced');
      } else {
        reportDoctorAi(state, null);
      }
      ctx.rerender({ allowAutoRead: false });
    });

    ingRow.append(waterBtn, saltBtn, sugarBtn);

    const mixRow = document.createElement('div');
    mixRow.className = 'btn-row';

    const rinseBtn = document.createElement('button');
    rinseBtn.type = 'button';
    rinseBtn.className = 'btn btn-secondary';
    rinseBtn.textContent = t('doctor_rinse_btn');
    rinseBtn.addEventListener('click', () => {
      ctx.playSfx('water');
      state.waterLiters = 0;
      state.saltSpoons = 0;
      state.sugarSpoons = 0;
      state.orsComplete = false;
      state.feedbackKey = 'doctor_recipe_guide';
      state.feedbackKind = 'info';
      reportDoctorAi(state, null);
      ctx.rerender({ allowAutoRead: false });
    });

    const mixBtn = document.createElement('button');
    mixBtn.type = 'button';
    mixBtn.className = 'btn btn-emerald';
    mixBtn.disabled = state.orsComplete;
    mixBtn.textContent = t('doctor_mix_btn');
    mixBtn.addEventListener('click', () => {
      let errCode = null;
      if (state.waterLiters < 1) {
        ctx.playSfx('alert');
        state.mistakeCount = (state.mistakeCount || 0) + 1;
        state.feedbackKey = 'doctor_warn_no_water';
        state.feedbackKind = 'warn';
        errCode = 'no_water';
      } else if (state.saltSpoons > 0.5) {
        ctx.playSfx('alert');
        state.mistakeCount = (state.mistakeCount || 0) + 1;
        state.feedbackKey = 'doctor_warn_too_salty';
        state.feedbackKind = 'warn';
        errCode = 'too_salty';
      } else if (state.waterLiters === 1 && state.saltSpoons === 0.5 && state.sugarSpoons === 6) {
        ctx.playSfx('success');
        state.orsComplete = true;
        state.feedbackKey = 'doctor_ors_perfect';
        state.feedbackKind = 'success';
      } else {
        ctx.playSfx('alert');
        state.mistakeCount = (state.mistakeCount || 0) + 1;
        state.feedbackKey = 'doctor_warn_unbalanced';
        state.feedbackKind = 'warn';
        errCode = 'unbalanced';
      }
      reportDoctorAi(state, errCode);
      ctx.rerender({ allowAutoRead: true });
    });

    mixRow.append(rinseBtn, mixBtn);

    const fb = document.createElement('div');
    fb.className = `feedback-banner ${state.feedbackKind}`;
    const fbText = document.createElement('span');
    fbText.textContent = t(state.feedbackKey);
    const fbSpeak = ctx.makeSpeakButton(state.feedbackKey, t(state.feedbackKey));
    fb.append(fbText, fbSpeak);

    simBox.append(guide, pitcherSvg, meters, ingRow, mixRow, fb);

    const finishBtn = document.createElement('button');
    finishBtn.type = 'button';
    finishBtn.className = 'btn btn-emerald btn-block';
    finishBtn.style.marginTop = '12px';
    finishBtn.disabled = !state.orsComplete;
    finishBtn.textContent = `${t('doctor_finish_sim')} →`;
    finishBtn.addEventListener('click', () => {
      ctx.playSfx('success');
      ctx.stopSpeaking();
      state.stage = 'humanity';
      reportDoctorAi(state, null);
      ctx.rerender({ allowAutoRead: true });
    });

    card.append(pill, header, stepSub, simBox, finishBtn);
    container.appendChild(card);

    if (ctx.allowAutoRead) {
      ctx.maybeAutoRead(state.feedbackKey, t(state.feedbackKey), fbSpeak);
    }
    return;
  }

  if (state.stage === 'humanity') {
    ui.renderHumanityStage({
      container,
      state,
      audioPrefix: 'doctor',
      titleKey: 'doctor_hum_title',
      storyKey: 'doctor_hum_story',
      sceneSvg: clinicStrangerSvg('none'),
      choices: [
        { id: 'a', emoji: '🤝', labelKey: 'doctor_choice_a', conseqKey: 'doctor_conseq_a', conseqSvg: clinicStrangerSvg('a'), isRecommended: true },
        { id: 'b', emoji: '⏳', labelKey: 'doctor_choice_b', conseqKey: 'doctor_conseq_b', conseqSvg: clinicStrangerSvg('b'), isRecommended: false },
        { id: 'c', emoji: '🚪', labelKey: 'doctor_choice_c', conseqKey: 'doctor_conseq_c', conseqSvg: clinicStrangerSvg('c'), isRecommended: false }
      ],
      onFinish: () => {
        ctx.completeAndSave();
        state.stage = 'reward';
        ctx.rerender({ allowAutoRead: true });
      }
    });
    return;
  }

  ui.renderRewardStage({
    container,
    audioPrefix: 'doctor',
    titleKey: 'doctor_reward_title',
    takeawayKey: 'doctor_takeaway',
    stemBadge: { icon: '🧪', labelKey: 'badge_care_scientist' },
    humanityBadge: { icon: '💗', labelKey: 'badge_compassionate_healer' }
  });
}
