// BrightPath (အလင်းလမ်း) — Mission 1: Solar Engineer (ဆိုလာ အင်ဂျင်နီယာ)

export function createSolarState() {
  return {
    stage: 'story', // 'story' | 'stem' | 'humanity' | 'reward'
    storyIndex: 0,
    connectedStep: 0, // 0=none, 1=panel selected, 2=controller wired, 3=battery wired, 4=lamp+loop complete
    sunLevel: 75,
    batteryPct: 40,
    feedbackKey: 'solar_step_hint_0',
    feedbackKind: 'info',
    mistakeCount: 0,
    humanityChoice: null
  };
}

function reportSolarAi(state, lastError = null) {
  const stageNum = state.stage === 'story' ? 1 : state.stage === 'stem' ? 2 : state.stage === 'humanity' ? 3 : 4;
  window.BrightPathAI?.reportState({
    stage: stageNum,
    metrics: {
      connectedStep: state.connectedStep,
      sunLevel: state.sunLevel,
      batteryPct: Math.round(state.batteryPct)
    },
    lastError,
    mistakeCount: state.mistakeCount || 0
  });
}

function storySvg1() {
  return `
    <svg viewBox="0 0 360 190" aria-hidden="true">
      <rect width="360" height="190" rx="14" fill="#0B1324"/>
      <circle cx="290" cy="48" r="28" fill="#FACC15"/>
      <circle cx="290" cy="48" r="42" fill="#FACC15" opacity="0.18"/>
      <line x1="255" y1="68" x2="175" y2="108" stroke="#FACC15" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.7"/>
      <line x1="272" y1="84" x2="195" y2="122" stroke="#FACC15" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.7"/>
      <polygon points="78,136 164,88 214,114 128,162" fill="#1D4ED8" stroke="#38BDF8" stroke-width="3"/>
      <line x1="104" y1="121" x2="154" y2="147" stroke="#93C5FD" stroke-width="2"/>
      <line x1="134" y1="104" x2="184" y2="130" stroke="#93C5FD" stroke-width="2"/>
      <rect x="132" y="156" width="14" height="22" fill="#64748B"/>
      <rect x="108" y="174" width="62" height="8" rx="4" fill="#475569"/>
      <circle cx="62" cy="46" r="4" fill="#F8FAFC" opacity="0.6"/>
      <circle cx="110" cy="30" r="3" fill="#38BDF8" opacity="0.7"/>
    </svg>`;
}

function storySvg2() {
  return `
    <svg viewBox="0 0 360 190" aria-hidden="true">
      <rect width="360" height="190" rx="14" fill="#0B1324"/>
      <rect x="24" y="64" width="76" height="62" rx="10" fill="#1E293B" stroke="#38BDF8" stroke-width="2.5"/>
      <text x="62" y="100" text-anchor="middle" fill="#FACC15" font-size="24">☀️</text>
      <line x1="100" y1="95" x2="142" y2="95" stroke="#38BDF8" stroke-width="4" class="wire-flow"/>
      <rect x="142" y="58" width="76" height="74" rx="10" fill="#1E293B" stroke="#34D399" stroke-width="2.5"/>
      <circle cx="166" cy="82" r="5" fill="#34D399"/>
      <circle cx="194" cy="82" r="5" fill="#FACC15"/>
      <rect x="158" y="102" width="44" height="14" rx="4" fill="#0F172A"/>
      <line x1="218" y1="95" x2="260" y2="95" stroke="#FACC15" stroke-width="4" class="wire-flow"/>
      <rect x="260" y="64" width="76" height="62" rx="10" fill="#1E293B" stroke="#FACC15" stroke-width="2.5"/>
      <circle cx="298" cy="95" r="16" fill="#FEF08A" opacity="0.85"/>
      <text x="298" y="102" text-anchor="middle" fill="#0F172A" font-size="18">💡</text>
    </svg>`;
}

function villageNightSvg(litBuilding = 'none') {
  const clinicLit = litBuilding === 'a';
  const tentLit = litBuilding === 'b';
  const houseLit = litBuilding === 'c';
  return `
    <svg viewBox="0 0 360 185" aria-hidden="true">
      <rect width="360" height="185" rx="14" fill="#081020"/>
      <circle cx="46" cy="34" r="14" fill="#E2E8F0" opacity="0.85"/>
      <circle cx="38" cy="30" r="12" fill="#081020"/>
      <circle cx="150" cy="24" r="2" fill="#F8FAFC" opacity="0.7"/>
      <circle cx="240" cy="30" r="2.5" fill="#FACC15" opacity="0.7"/>
      <circle cx="315" cy="22" r="2" fill="#F8FAFC" opacity="0.6"/>
      <rect x="0" y="148" width="360" height="37" fill="#111C2E"/>

      <!-- Village Clinic -->
      ${clinicLit ? '<circle cx="68" cy="108" r="50" fill="#FACC15" opacity="0.18"/>' : ''}
      <rect x="24" y="84" width="88" height="64" rx="8" fill="${clinicLit ? '#1E3A5F' : '#162033'}" stroke="${clinicLit ? '#FACC15' : '#334155'}" stroke-width="2.5"/>
      <polygon points="18,86 68,54 118,86" fill="${clinicLit ? '#334155' : '#1E293B'}"/>
      <rect x="63" y="64" width="10" height="22" rx="2" fill="#FB7185"/>
      <rect x="57" y="70" width="22" height="10" rx="2" fill="#FB7185"/>
      <rect x="46" y="106" width="44" height="24" rx="4" fill="${clinicLit ? '#FEF08A' : '#0F172A'}"/>

      <!-- Study Tent -->
      ${tentLit ? '<circle cx="182" cy="112" r="46" fill="#FACC15" opacity="0.18"/>' : ''}
      <polygon points="134,148 182,78 230,148" fill="${tentLit ? '#26466D' : '#182236'}" stroke="${tentLit ? '#FACC15' : '#334155'}" stroke-width="2.5"/>
      <polygon points="168,148 182,110 196,148" fill="${tentLit ? '#FEF08A' : '#0F172A'}"/>

      <!-- Own House -->
      ${houseLit ? '<circle cx="292" cy="112" r="45" fill="#FACC15" opacity="0.18"/>' : ''}
      <rect x="252" y="92" width="80" height="56" rx="8" fill="${houseLit ? '#26466D' : '#162033'}" stroke="${houseLit ? '#FACC15' : '#334155'}" stroke-width="2.5"/>
      <polygon points="246,94 292,64 338,94" fill="${houseLit ? '#334155' : '#1E293B'}"/>
      <rect x="276" y="108" width="32" height="22" rx="4" fill="${houseLit ? '#FEF08A' : '#0F172A'}"/>
    </svg>`;
}

let activeChargeTimer = null;

function clearChargeTimer() {
  if (activeChargeTimer) {
    clearInterval(activeChargeTimer);
    activeChargeTimer = null;
  }
}

export function renderSolarMission(ctx) {
  clearChargeTimer();
  const { container, state, t, ui } = ctx;
  container.innerHTML = '';

  if (state.stage === 'story') {
    ui.renderStoryStage({
      container,
      state,
      audioPrefix: 'solar',
      cards: [
        { titleKey: 'solar_intro_1_title', textKey: 'solar_intro_1_text', svg: storySvg1() },
        { titleKey: 'solar_intro_2_title', textKey: 'solar_intro_2_text', svg: storySvg2() }
      ],
      onFinish: () => {
        state.stage = 'stem';
        reportSolarAi(state, null);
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
    pill.textContent = `⚡ ${t('stage_stem')}`;

    const header = document.createElement('div');
    header.className = 'section-header';

    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = t('solar_sim_title');

    const simIntroText = `${t('solar_sim_title')}. ${t('solar_sim_instruction')}`;
    const speakBtn = ctx.makeSpeakButton('solar_sim_intro', simIntroText);
    header.append(title, speakBtn);

    const instr = document.createElement('p');
    instr.className = 'section-subtitle';
    instr.textContent = t('solar_sim_instruction');

    // Interactive Circuit Box
    const simBox = document.createElement('div');
    simBox.className = 'sim-box';
    simBox.style.marginTop = '12px';

    const isComplete = state.connectedStep >= 4;
    const nextTarget =
      state.connectedStep === 0 ? 'panel' :
      state.connectedStep === 1 ? 'controller' :
      state.connectedStep === 2 ? 'battery' :
      state.connectedStep === 3 ? 'lamp' : null;

    const svgWrap = document.createElement('div');
    svgWrap.className = 'sim-canvas-wrap';

    const wireSpeedSec = Math.max(0.35, 1.5 - (state.sunLevel / 100) * 1.1).toFixed(2);
    const lampActive = isComplete && (state.sunLevel > 5 || state.batteryPct > 5);
    const sunAlpha = (0.15 + (state.sunLevel / 100) * 0.85).toFixed(2);

    svgWrap.innerHTML = `
      <svg viewBox="0 0 360 248" aria-label="${t('solar_sim_title')}">
        <rect width="360" height="248" rx="12" fill="#0B1324"/>

        <!-- Wire 1: Panel -> Controller -->
        <path d="M 142 56 L 218 56" fill="none" stroke="${state.connectedStep >= 2 ? '#38BDF8' : '#334155'}" stroke-width="5" stroke-linecap="round"/>
        ${state.connectedStep >= 2 && state.sunLevel > 0 ? `<path d="M 142 56 L 218 56" fill="none" stroke="#FACC15" stroke-width="4" stroke-linecap="round" class="wire-flow" style="animation-duration:${wireSpeedSec}s"/>` : ''}

        <!-- Wire 2: Controller -> Battery -->
        <path d="M 248 94 L 248 124 L 84 124 L 84 152" fill="none" stroke="${state.connectedStep >= 3 ? '#34D399' : '#334155'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        ${state.connectedStep >= 3 && state.sunLevel > 0 ? `<path d="M 248 94 L 248 124 L 84 124 L 84 152" fill="none" stroke="#FACC15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="wire-flow" style="animation-duration:${wireSpeedSec}s"/>` : ''}

        <!-- Wire 3: Controller -> LED Lamp -->
        <path d="M 294 94 L 294 152" fill="none" stroke="${state.connectedStep >= 4 ? '#FACC15' : '#334155'}" stroke-width="5" stroke-linecap="round"/>
        ${lampActive ? `<path d="M 294 94 L 294 152" fill="none" stroke="#FEF08A" stroke-width="4" stroke-linecap="round" class="wire-flow" style="animation-duration:${wireSpeedSec}s"/>` : ''}

        <!-- Wire 4: Closed Return Loop (Lamp <-> Battery) -->
        <path d="M 218 190 L 142 190" fill="none" stroke="${state.connectedStep >= 4 ? '#38BDF8' : '#1E293B'}" stroke-width="4" stroke-dasharray="${state.connectedStep >= 4 ? 'none' : '4 4'}"/>
        ${lampActive ? `<path d="M 218 190 L 142 190" fill="none" stroke="#38BDF8" stroke-width="3.5" class="wire-flow" style="animation-duration:${wireSpeedSec}s"/>` : ''}

        <!-- Node: Solar Panel -->
        <g data-node="panel" style="cursor:pointer" class="${nextTarget === 'panel' ? 'node-pulse' : ''}">
          <rect x="20" y="18" width="122" height="76" rx="12" fill="#1E293B" stroke="${state.connectedStep >= 1 ? '#38BDF8' : nextTarget === 'panel' ? '#FACC15' : '#475569'}" stroke-width="2.5"/>
          <circle cx="42" cy="40" r="10" fill="#FACC15" opacity="${sunAlpha}"/>
          <polygon points="58,58 96,34 126,50 88,72" fill="#1D4ED8" stroke="#60A5FA" stroke-width="2"/>
          <text x="81" y="86" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700">${t('solar_comp_panel')}</text>
        </g>

        <!-- Node: Charge Controller -->
        <g data-node="controller" style="cursor:pointer" class="${nextTarget === 'controller' ? 'node-pulse' : ''}">
          <rect x="218" y="18" width="122" height="76" rx="12" fill="#1E293B" stroke="${state.connectedStep >= 2 ? '#34D399' : nextTarget === 'controller' ? '#FACC15' : '#475569'}" stroke-width="2.5"/>
          <rect x="242" y="32" width="74" height="32" rx="6" fill="#0F172A" stroke="#334155"/>
          <circle cx="260" cy="48" r="5" fill="${state.connectedStep >= 2 ? '#34D399' : '#475569'}"/>
          <circle cx="279" cy="48" r="5" fill="${state.connectedStep >= 3 ? '#38BDF8' : '#475569'}"/>
          <circle cx="298" cy="48" r="5" fill="${state.connectedStep >= 4 ? '#FACC15' : '#475569'}"/>
          <text x="279" y="86" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700">${t('solar_comp_controller')}</text>
        </g>

        <!-- Node: Battery -->
        <g data-node="battery" style="cursor:pointer" class="${nextTarget === 'battery' ? 'node-pulse' : ''}">
          <rect x="20" y="152" width="122" height="76" rx="12" fill="#1E293B" stroke="${state.connectedStep >= 3 ? '#34D399' : nextTarget === 'battery' ? '#FACC15' : '#475569'}" stroke-width="2.5"/>
          <rect x="46" y="168" width="68" height="30" rx="5" fill="#0F172A" stroke="#64748B" stroke-width="2"/>
          <rect x="114" y="177" width="6" height="12" rx="2" fill="#64748B"/>
          <rect id="svg-bat-fill" x="50" y="172" width="${Math.round((state.batteryPct / 100) * 60)}" height="22" rx="3" fill="#34D399"/>
          <text x="81" y="218" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700">${t('solar_comp_battery')}</text>
        </g>

        <!-- Node: LED Lamp -->
        <g data-node="lamp" style="cursor:pointer" class="${nextTarget === 'lamp' ? 'node-pulse' : ''}">
          <rect x="218" y="152" width="122" height="76" rx="12" fill="#1E293B" stroke="${state.connectedStep >= 4 ? '#FACC15' : nextTarget === 'lamp' ? '#FACC15' : '#475569'}" stroke-width="2.5"/>
          ${lampActive ? `<circle cx="279" cy="180" r="24" fill="#FACC15" opacity="${(0.18 + (state.sunLevel / 100) * 0.25).toFixed(2)}"/>` : ''}
          <circle cx="279" cy="180" r="14" fill="${lampActive ? '#FEF08A' : '#334155'}" stroke="${lampActive ? '#FACC15' : '#64748B'}" stroke-width="2"/>
          <rect x="272" y="194" width="14" height="8" rx="2" fill="#94A3B8"/>
          <text x="279" y="218" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700">${t('solar_comp_lamp')}</text>
        </g>
      </svg>`;

    const handleNodeTap = (nodeId) => {
      if (state.connectedStep >= 4) return;
      let errCode = null;
      if (nodeId === 'panel' && state.connectedStep === 0) {
        ctx.playSfx('tap');
        state.connectedStep = 1;
        state.feedbackKey = 'solar_step_hint_1';
        state.feedbackKind = 'info';
      } else if (nodeId === 'controller' && state.connectedStep === 1) {
        ctx.playSfx('step');
        state.connectedStep = 2;
        state.feedbackKey = 'solar_step_hint_2';
        state.feedbackKind = 'info';
      } else if (nodeId === 'battery' && state.connectedStep === 2) {
        ctx.playSfx('step');
        state.connectedStep = 3;
        state.feedbackKey = 'solar_step_hint_3';
        state.feedbackKind = 'info';
      } else if (nodeId === 'lamp' && state.connectedStep === 3) {
        ctx.playSfx('circuit');
        state.connectedStep = 4;
        state.feedbackKey = 'solar_sim_connected';
        state.feedbackKind = 'success';
      } else {
        ctx.playSfx('alert');
        state.feedbackKind = 'warn';
        state.mistakeCount = (state.mistakeCount || 0) + 1;
        if (state.connectedStep === 1 && (nodeId === 'battery' || nodeId === 'lamp')) {
          state.feedbackKey = 'solar_err_controller_first';
          errCode = 'err_controller_first';
        } else if (state.connectedStep === 2 && nodeId === 'lamp') {
          state.feedbackKey = 'solar_err_battery_next';
          errCode = 'err_battery_next';
        } else {
          state.feedbackKey = 'solar_err_wrong_order';
          errCode = 'err_wrong_order';
        }
      }
      reportSolarAi(state, errCode);
      ctx.rerender({ allowAutoRead: false });
    };

    svgWrap.querySelectorAll('[data-node]').forEach((nodeEl) => {
      nodeEl.addEventListener('click', () => handleNodeTap(nodeEl.getAttribute('data-node')));
    });

    // Accessible quick-tap buttons under SVG for low-precision touch screens
    const tapRow = document.createElement('div');
    tapRow.className = 'btn-row';
    const orderNodes = [
      { id: 'panel', icon: '☀️', labelKey: 'solar_comp_panel' },
      { id: 'controller', icon: '🎛️', labelKey: 'solar_comp_controller' },
      { id: 'battery', icon: '🔋', labelKey: 'solar_comp_battery' },
      { id: 'lamp', icon: '💡', labelKey: 'solar_comp_lamp' }
    ];
    orderNodes.forEach((n) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn ${nextTarget === n.id ? 'btn-amber' : 'btn-secondary'}`;
      btn.style.fontSize = '0.86rem';
      btn.style.padding = '8px 10px';
      btn.setAttribute('data-solar-btn', n.id);
      btn.textContent = `${n.icon} ${t(n.labelKey)}`;
      btn.disabled = isComplete;
      btn.addEventListener('click', () => handleNodeTap(n.id));
      tapRow.appendChild(btn);
    });

    // Sun Brightness Slider + Live Telemetry Meters
    const sliderGroup = document.createElement('div');
    sliderGroup.className = 'slider-group';
    sliderGroup.innerHTML = `
      <div class="slider-label-row">
        <span>☀️ ${t('solar_sun_slider')}</span>
        <span id="solar-sun-val" style="color:var(--stem-amber)">${state.sunLevel}%</span>
      </div>
    `;
    const sunSlider = document.createElement('input');
    sunSlider.type = 'range';
    sunSlider.min = '0';
    sunSlider.max = '100';
    sunSlider.value = String(state.sunLevel);
    sunSlider.className = 'touch-slider';
    sunSlider.setAttribute('aria-label', t('solar_sun_slider'));
    sliderGroup.appendChild(sunSlider);

    const meters = document.createElement('div');
    meters.className = 'meter-grid';
    const calcVoltage = (s) => (s === 0 ? '0.0 V' : `${(11.8 + (s / 100) * 6.4).toFixed(1)} V`);
    const calcSpeed = (s, active) => (active ? `${((s / 100) * 4.5).toFixed(1)} A` : '0.0 A');
    meters.innerHTML = `
      <div class="meter-box">
        <div class="meter-label">${t('solar_meter_voltage')}</div>
        <div class="meter-value" id="solar-v-val">${calcVoltage(state.sunLevel)}</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">${t('solar_meter_speed')}</div>
        <div class="meter-value" id="solar-a-val">${calcSpeed(state.sunLevel, isComplete)}</div>
      </div>
      <div class="meter-box">
        <div class="meter-label">${t('solar_meter_battery')}</div>
        <div class="meter-value" id="solar-b-val" style="color:var(--humanity-emerald)">${Math.round(state.batteryPct)}%</div>
      </div>
    `;

    sunSlider.addEventListener('input', (e) => {
      state.sunLevel = Number(e.target.value);
      const sunValEl = document.getElementById('solar-sun-val');
      const vEl = document.getElementById('solar-v-val');
      const aEl = document.getElementById('solar-a-val');
      if (sunValEl) sunValEl.textContent = `${state.sunLevel}%`;
      if (vEl) vEl.textContent = calcVoltage(state.sunLevel);
      if (aEl) aEl.textContent = calcSpeed(state.sunLevel, state.connectedStep >= 4);

      svgWrap.querySelectorAll('.wire-flow').forEach((w) => {
        const sp = Math.max(0.35, 1.5 - (state.sunLevel / 100) * 1.1).toFixed(2);
        w.style.animationDuration = `${sp}s`;
      });
      reportSolarAi(state, null);
    });

    if (isComplete) {
      activeChargeTimer = setInterval(() => {
        if (state.stage !== 'stem') {
          clearChargeTimer();
          return;
        }
        const delta = state.sunLevel > 10 ? (state.sunLevel / 100) * 1.8 : -0.4;
        state.batteryPct = Math.max(10, Math.min(100, state.batteryPct + delta));
        const bEl = document.getElementById('solar-b-val');
        const batFill = document.getElementById('svg-bat-fill');
        if (bEl) bEl.textContent = `${Math.round(state.batteryPct)}%`;
        if (batFill) batFill.setAttribute('width', String(Math.round((state.batteryPct / 100) * 60)));
      }, 450);
    }

    // Feedback Banner with Speaker button
    const feedback = document.createElement('div');
    feedback.className = `feedback-banner ${state.feedbackKind}`;
    const fbText = document.createElement('span');
    fbText.textContent = t(state.feedbackKey);
    const fbSpeak = ctx.makeSpeakButton(state.feedbackKey, t(state.feedbackKey));
    feedback.append(fbText, fbSpeak);

    simBox.append(svgWrap, tapRow, sliderGroup, meters, feedback);

    const actionsRow = document.createElement('div');
    actionsRow.className = 'btn-row';
    actionsRow.style.marginTop = '12px';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-secondary';
    resetBtn.textContent = t('reset_btn');
    resetBtn.addEventListener('click', () => {
      ctx.playSfx('tap');
      state.connectedStep = 0;
      state.batteryPct = 40;
      state.mistakeCount = 0;
      state.feedbackKey = 'solar_step_hint_0';
      state.feedbackKind = 'info';
      reportSolarAi(state, null);
      ctx.rerender({ allowAutoRead: false });
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-emerald';
    nextBtn.disabled = !isComplete;
    nextBtn.textContent = `${t('solar_finish_sim')} →`;
    nextBtn.addEventListener('click', () => {
      clearChargeTimer();
      ctx.playSfx('success');
      ctx.stopSpeaking();
      state.stage = 'humanity';
      reportSolarAi(state, null);
      ctx.rerender({ allowAutoRead: true });
    });

    actionsRow.append(resetBtn, nextBtn);
    card.append(pill, header, instr, simBox, actionsRow);
    container.appendChild(card);

    if (ctx.allowAutoRead) {
      ctx.maybeAutoRead('solar_sim_intro', simIntroText, speakBtn);
    }
    return;
  }

  if (state.stage === 'humanity') {
    ui.renderHumanityStage({
      container,
      state,
      audioPrefix: 'solar',
      titleKey: 'solar_hum_title',
      storyKey: 'solar_hum_story',
      sceneSvg: villageNightSvg('none'),
      choices: [
        { id: 'a', emoji: '🏥', labelKey: 'solar_choice_a', conseqKey: 'solar_conseq_a', conseqSvg: villageNightSvg('a'), isRecommended: true },
        { id: 'b', emoji: '⛺', labelKey: 'solar_choice_b', conseqKey: 'solar_conseq_b', conseqSvg: villageNightSvg('b'), isRecommended: false },
        { id: 'c', emoji: '🏠', labelKey: 'solar_choice_c', conseqKey: 'solar_conseq_c', conseqSvg: villageNightSvg('c'), isRecommended: false }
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
    audioPrefix: 'solar',
    titleKey: 'solar_reward_title',
    takeawayKey: 'solar_takeaway',
    stemBadge: { icon: '⚡', labelKey: 'badge_circuit_builder' },
    humanityBadge: { icon: '🕯️', labelKey: 'badge_light_sharer' }
  });
}
