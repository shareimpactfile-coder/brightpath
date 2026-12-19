// BrightPath (အလင်းလမ်း) — 4 Reusable Interactive STEM Simulation Engines
// Powers Missions 4–30 with genuine hands-on STEM interactivity, SVG/Canvas visuals, and instant bilingual updates.

let activeAnimId = null;

function stopEngineAnim() {
  if (activeAnimId) {
    cancelAnimationFrame(activeAnimId);
    activeAnimId = null;
  }
}

export function createGenericMissionState(mission) {
  const sim = mission.sim || {};
  return {
    stage: 'story', // 'story' | 'stem' | 'humanity' | 'reward'
    storyIndex: 0,
    humanityChoice: null,
    // Circuit state
    circuitStep: 0,
    circuitIntensity: 75,
    // Lab state
    labAmounts: [0, 0, 0],
    labSolved: false,
    // Physics state
    physAngle: sim.defaultAngle ?? 45,
    physPower: sim.defaultPower ?? 50,
    physStatus: 'ready', // 'ready' | 'running' | 'solved' | 'low' | 'high'
    physSolved: false,
    // Balancer state
    balValues: sim.defaults ? [...sim.defaults] : [50, 50, 50],
    balSolved: false,
    mistakeCount: 0,
    // Shared feedback
    feedbackText: null, // { my, en }
    feedbackKind: 'info'
  };
}

function reportEngineAi(mission, state, lastError = null, incrementMistake = false) {
  if (incrementMistake) {
    state.mistakeCount = (state.mistakeCount || 0) + 1;
  }
  const stageNum = state.stage === 'story' ? 1 : state.stage === 'stem' ? 2 : state.stage === 'humanity' ? 3 : 4;
  let metrics = {};
  if (mission.engine === 'circuit') {
    metrics = { circuitStep: state.circuitStep, circuitIntensity: state.circuitIntensity };
  } else if (mission.engine === 'lab') {
    metrics = { amounts: [...state.labAmounts], solved: state.labSolved };
  } else if (mission.engine === 'physics') {
    metrics = { angle: state.physAngle, power: state.physPower, solved: state.physSolved };
  } else {
    metrics = { values: [...state.balValues], solved: state.balSolved };
  }
  window.BrightPathAI?.reportState({
    stage: stageNum,
    metrics,
    lastError,
    mistakeCount: state.mistakeCount || 0
  });
}

function pick(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || obj.my || '';
}

function buildGenericStorySvg(card, accentColor, idx) {
  const accent = accentColor || '#38BDF8';
  return `
    <svg viewBox="0 0 360 180" aria-hidden="true">
      <rect width="360" height="180" rx="14" fill="#0B1324"/>
      <circle cx="180" cy="86" r="56" fill="${accent}" opacity="0.14"/>
      <circle cx="180" cy="86" r="38" fill="#1E293B" stroke="${accent}" stroke-width="2.5"/>
      <text x="180" y="99" text-anchor="middle" font-size="38">${card.sceneEmoji || '✨'}</text>
      <circle cx="72" cy="48" r="3" fill="#FACC15" opacity="0.7"/>
      <circle cx="292" cy="44" r="3" fill="#34D399" opacity="0.7"/>
      <circle cx="276" cy="134" r="2.5" fill="#38BDF8" opacity="0.7"/>
      <rect x="132" y="148" width="96" height="8" rx="4" fill="#1E293B"/>
      <rect x="${idx === 0 ? 132 : 180}" y="148" width="48" height="8" rx="4" fill="${accent}"/>
    </svg>`;
}

function buildGenericHumanitySvg(mission, choiceObj) {
  const accent = choiceObj ? (choiceObj.isRecommended ? '#34D399' : '#FB7185') : '#FB7185';
  const centerEmoji = choiceObj ? choiceObj.emoji : (mission.humanity.sceneEmoji || '🤝');
  return `
    <svg viewBox="0 0 360 175" aria-hidden="true">
      <rect width="360" height="175" rx="14" fill="#0B1324"/>
      <circle cx="180" cy="86" r="54" fill="${accent}" opacity="0.15"/>
      <rect x="64" y="34" width="232" height="106" rx="16" fill="#1E293B" stroke="${accent}" stroke-width="2.5"/>
      <text x="180" y="100" text-anchor="middle" font-size="44">${centerEmoji}</text>
    </svg>`;
}

// ---------------- ENGINE 1: CIRCUIT / WIRING BUILDER ----------------
function renderCircuitEngine(ctx, mission, card) {
  const { state, lang } = ctx;
  const sim = mission.sim;
  const nodes = sim.nodes; // 4 nodes: [{ id, icon, label:{my,en} }, ...]
  const isComplete = state.circuitStep >= 4;
  const nextNode = !isComplete ? nodes[state.circuitStep] : null;
  const speedSec = Math.max(0.35, 1.45 - (state.circuitIntensity / 100) * 1.05).toFixed(2);
  const flowActive = state.circuitIntensity > 5;

  const simBox = document.createElement('div');
  simBox.className = 'sim-box';
  simBox.style.marginTop = '12px';

  const svgWrap = document.createElement('div');
  svgWrap.className = 'sim-canvas-wrap';
  svgWrap.innerHTML = `
    <svg viewBox="0 0 360 242" aria-label="${pick(sim.title, lang)}">
      <rect width="360" height="242" rx="12" fill="#0B1324"/>
      <!-- Wire 1 -->
      <path d="M 142 54 L 218 54" fill="none" stroke="${state.circuitStep >= 2 ? '#38BDF8' : '#334155'}" stroke-width="5" stroke-linecap="round"/>
      ${state.circuitStep >= 2 && flowActive ? `<path d="M 142 54 L 218 54" fill="none" stroke="#FACC15" stroke-width="4" stroke-linecap="round" class="wire-flow" style="animation-duration:${speedSec}s"/>` : ''}
      <!-- Wire 2 -->
      <path d="M 248 92 L 248 122 L 84 122 L 84 150" fill="none" stroke="${state.circuitStep >= 3 ? '#34D399' : '#334155'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      ${state.circuitStep >= 3 && flowActive ? `<path d="M 248 92 L 248 122 L 84 122 L 84 150" fill="none" stroke="#FACC15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="wire-flow" style="animation-duration:${speedSec}s"/>` : ''}
      <!-- Wire 3 -->
      <path d="M 292 92 L 292 150" fill="none" stroke="${state.circuitStep >= 4 ? '#FACC15' : '#334155'}" stroke-width="5" stroke-linecap="round"/>
      ${isComplete && flowActive ? `<path d="M 292 92 L 292 150" fill="none" stroke="#FEF08A" stroke-width="4" stroke-linecap="round" class="wire-flow" style="animation-duration:${speedSec}s"/>` : ''}
      <!-- Return Loop -->
      <path d="M 218 188 L 142 188" fill="none" stroke="${isComplete ? '#38BDF8' : '#1E293B'}" stroke-width="4" stroke-dasharray="${isComplete ? 'none' : '4 4'}"/>
      ${isComplete && flowActive ? `<path d="M 218 188 L 142 188" fill="none" stroke="#38BDF8" stroke-width="3.5" class="wire-flow" style="animation-duration:${speedSec}s"/>` : ''}

      ${[
        { idx: 0, x: 20, y: 18 },
        { idx: 1, x: 218, y: 18 },
        { idx: 2, x: 20, y: 150 },
        { idx: 3, x: 218, y: 150 }
      ].map((pos) => {
        const n = nodes[pos.idx];
        const active = state.circuitStep > pos.idx;
        const isNext = nextNode && nextNode.id === n.id;
        return `
          <g data-cnode="${n.id}" style="cursor:pointer" class="${isNext ? 'node-pulse' : ''}">
            <rect x="${pos.x}" y="${pos.y}" width="122" height="74" rx="12" fill="#1E293B" stroke="${active ? '#34D399' : isNext ? '#FACC15' : '#475569'}" stroke-width="2.5"/>
            <text x="${pos.x + 61}" y="${pos.y + 38}" text-anchor="middle" font-size="24">${n.icon}</text>
            <text x="${pos.x + 61}" y="${pos.y + 62}" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700">${pick(n.label, lang)}</text>
          </g>`;
      }).join('')}
    </svg>`;

  const handleTap = (nodeId) => {
    if (isComplete) return;
    const expected = nodes[state.circuitStep];
    if (nodeId === expected.id) {
      state.circuitStep += 1;
      if (state.circuitStep >= 4) {
        ctx.playSfx('circuit');
        state.feedbackText = sim.successMsg;
        state.feedbackKind = 'success';
      } else {
        ctx.playSfx('step');
        state.feedbackText = sim.stepHints[state.circuitStep];
        state.feedbackKind = 'info';
      }
      reportEngineAi(mission, state, null, false);
    } else {
      ctx.playSfx('alert');
      state.feedbackText = sim.safetyWarning;
      state.feedbackKind = 'warn';
      reportEngineAi(mission, state, 'circuit_wrong_order', true);
    }
    ctx.rerender({ allowAutoRead: false });
  };

  svgWrap.querySelectorAll('[data-cnode]').forEach((el) => {
    el.addEventListener('click', () => handleTap(el.getAttribute('data-cnode')));
  });

  const btnRow = document.createElement('div');
  btnRow.className = 'btn-row';
  nodes.forEach((n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `btn ${nextNode && nextNode.id === n.id ? 'btn-amber' : 'btn-secondary'}`;
    b.style.fontSize = '0.84rem';
    b.style.padding = '8px 10px';
    b.disabled = isComplete;
    b.textContent = `${n.icon} ${pick(n.label, lang)}`;
    b.addEventListener('click', () => handleTap(n.id));
    btnRow.appendChild(b);
  });

  const sliderGroup = document.createElement('div');
  sliderGroup.className = 'slider-group';
  sliderGroup.innerHTML = `
    <div class="slider-label-row">
      <span>⚡ ${pick(sim.sliderLabel, lang)}</span>
      <span id="eng-c-val" style="color:var(--stem-amber)">${state.circuitIntensity}%</span>
    </div>`;
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '10';
  slider.max = '100';
  slider.value = String(state.circuitIntensity);
  slider.className = 'touch-slider';
  sliderGroup.appendChild(slider);

  const meters = document.createElement('div');
  meters.className = 'meter-grid';
  const calcOut = (v, done) => (done ? `${Math.round((v / 100) * (sim.maxOutput || 100))} ${sim.outputUnit || '%'}` : `0 ${sim.outputUnit || '%'}`);
  meters.innerHTML = `
    <div class="meter-box">
      <div class="meter-label">${pick(sim.meterIn, lang)}</div>
      <div class="meter-value" id="eng-c-in">${state.circuitIntensity}%</div>
    </div>
    <div class="meter-box">
      <div class="meter-label">${pick(sim.meterMid, lang)}</div>
      <div class="meter-value">${state.circuitStep}/4</div>
    </div>
    <div class="meter-box">
      <div class="meter-label">${pick(sim.meterOut, lang)}</div>
      <div class="meter-value" id="eng-c-out" style="color:var(--humanity-emerald)">${calcOut(state.circuitIntensity, isComplete)}</div>
    </div>`;

  slider.addEventListener('input', (e) => {
    state.circuitIntensity = Number(e.target.value);
    const vEl = document.getElementById('eng-c-val');
    const inEl = document.getElementById('eng-c-in');
    const outEl = document.getElementById('eng-c-out');
    if (vEl) vEl.textContent = `${state.circuitIntensity}%`;
    if (inEl) inEl.textContent = `${state.circuitIntensity}%`;
    if (outEl) outEl.textContent = calcOut(state.circuitIntensity, state.circuitStep >= 4);
    svgWrap.querySelectorAll('.wire-flow').forEach((w) => {
      w.style.animationDuration = `${Math.max(0.35, 1.45 - (state.circuitIntensity / 100) * 1.05).toFixed(2)}s`;
    });
  });

  const fbObj = state.feedbackText || sim.stepHints[0];
  const fb = document.createElement('div');
  fb.className = `feedback-banner ${state.feedbackKind}`;
  const fbSpan = document.createElement('span');
  fbSpan.textContent = pick(fbObj, lang);
  fb.append(fbSpan, ctx.makeSpeakButton(`${mission.id}_sim_fb`, pick(fbObj, lang)));

  simBox.append(svgWrap, btnRow, sliderGroup, meters, fb);

  const actions = document.createElement('div');
  actions.className = 'btn-row';
  actions.style.marginTop = '12px';

  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'btn btn-secondary';
  resetBtn.textContent = ctx.t('reset_btn');
  resetBtn.addEventListener('click', () => {
    ctx.playSfx('tap');
    state.circuitStep = 0;
    state.feedbackText = sim.stepHints[0];
    state.feedbackKind = 'info';
    reportEngineAi(mission, state, null, false);
    ctx.rerender({ allowAutoRead: false });
  });

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-emerald';
  nextBtn.disabled = !isComplete;
  nextBtn.textContent = `${ctx.t('next_btn')} →`;
  nextBtn.addEventListener('click', () => {
    ctx.playSfx('success');
    ctx.stopSpeaking();
    state.stage = 'humanity';
    reportEngineAi(mission, state, null, false);
    ctx.rerender({ allowAutoRead: true });
  });

  actions.append(resetBtn, nextBtn);
  card.append(simBox, actions);
}

// ---------------- ENGINE 2: LAB MEASUREMENT / MIXING ----------------
function renderLabEngine(ctx, mission, card) {
  const { state, lang } = ctx;
  const sim = mission.sim;
  const items = sim.items; // 3 items: [{ icon, label:{my,en}, step, target, unit:{my,en} }]

  const simBox = document.createElement('div');
  simBox.className = 'sim-box';
  simBox.style.marginTop = '12px';

  const guide = document.createElement('div');
  guide.className = 'feedback-banner info';
  guide.textContent = pick(sim.recipeGuide, lang);

  const fillRatio = Math.min(1, state.labAmounts[0] / Math.max(1, items[0].target));
  const fillH = Math.round(fillRatio * 78);
  const overAny = items.some((it, i) => state.labAmounts[i] > it.target);
  const liquidColor = state.labSolved ? '#34D399' : overAny ? '#FB7185' : (mission.accentColor || '#38BDF8');

  const svgWrap = document.createElement('div');
  svgWrap.className = 'sim-canvas-wrap';
  svgWrap.innerHTML = `
    <svg viewBox="0 0 360 175" aria-label="${pick(sim.title, lang)}">
      <rect width="360" height="175" rx="12" fill="#0B1324"/>
      <path d="M128 28 L232 28 L220 146 L140 146 Z" fill="#1E293B" stroke="${state.labSolved ? '#34D399' : '#38BDF8'}" stroke-width="3" stroke-linejoin="round"/>
      ${fillH > 0 ? `<path d="M135 ${142 - fillH} L225 ${142 - fillH} L218 142 L142 142 Z" fill="${liquidColor}" opacity="0.52"/>` : ''}
      <text x="82" y="94" text-anchor="middle" font-size="28">${items[0].icon}</text>
      <text x="278" y="72" text-anchor="middle" font-size="24">${items[1].icon}</text>
      <text x="278" y="118" text-anchor="middle" font-size="24">${items[2].icon}</text>
      ${state.labSolved ? `<text x="180" y="96" text-anchor="middle" font-size="30">✨</text>` : ''}
    </svg>`;

  const meters = document.createElement('div');
  meters.className = 'meter-grid';
  meters.innerHTML = items.map((it, i) => {
    const val = state.labAmounts[i];
    const color = val > it.target ? 'var(--humanity-coral)' : val === it.target ? 'var(--humanity-emerald)' : 'var(--stem-cyan)';
    return `
      <div class="meter-box">
        <div class="meter-label">${it.icon} ${pick(it.label, lang)}</div>
        <div class="meter-value" style="color:${color}">${val} / ${it.target} ${pick(it.unit, lang)}</div>
      </div>`;
  }).join('');

  const ingRow = document.createElement('div');
  ingRow.className = 'btn-row';
  items.forEach((it, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn ${i === 0 ? 'btn-primary' : i === 1 ? 'btn-secondary' : 'btn-amber'}`;
    btn.disabled = state.labSolved;
    btn.textContent = `${it.icon} +${it.step} ${pick(it.unit, lang)}`;
    btn.addEventListener('click', () => {
      state.labAmounts[i] = Number((state.labAmounts[i] + it.step).toFixed(2));
      if (state.labAmounts[i] > it.target) {
        ctx.playSfx('alert');
        state.feedbackText = sim.overWarning;
        state.feedbackKind = 'warn';
        reportEngineAi(mission, state, 'lab_over_target', true);
      } else {
        ctx.playSfx(i === 0 ? 'water' : 'tap');
        state.feedbackText = sim.recipeGuide;
        state.feedbackKind = 'info';
        reportEngineAi(mission, state, null, false);
      }
      ctx.rerender({ allowAutoRead: false });
    });
    ingRow.appendChild(btn);
  });

  const actionRow = document.createElement('div');
  actionRow.className = 'btn-row';

  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'btn btn-secondary';
  resetBtn.textContent = ctx.t('reset_btn');
  resetBtn.addEventListener('click', () => {
    ctx.playSfx('water');
    state.labAmounts = [0, 0, 0];
    state.labSolved = false;
    state.feedbackText = sim.recipeGuide;
    state.feedbackKind = 'info';
    reportEngineAi(mission, state, null, false);
    ctx.rerender({ allowAutoRead: false });
  });

  const testBtn = document.createElement('button');
  testBtn.type = 'button';
  testBtn.className = 'btn btn-emerald';
  testBtn.disabled = state.labSolved;
  testBtn.textContent = `🧪 ${pick(sim.testBtnLabel, lang)}`;
  testBtn.addEventListener('click', () => {
    const exact = items.every((it, i) => Math.abs(state.labAmounts[i] - it.target) < 0.01);
    const over = items.some((it, i) => state.labAmounts[i] > it.target);
    if (exact) {
      ctx.playSfx('success');
      state.labSolved = true;
      state.feedbackText = sim.successMsg;
      state.feedbackKind = 'success';
      reportEngineAi(mission, state, null, false);
    } else if (over) {
      ctx.playSfx('alert');
      state.feedbackText = sim.overWarning;
      state.feedbackKind = 'warn';
      reportEngineAi(mission, state, 'lab_over_target', true);
    } else {
      ctx.playSfx('alert');
      state.feedbackText = sim.underWarning;
      state.feedbackKind = 'warn';
      reportEngineAi(mission, state, 'lab_under_target', true);
    }
    ctx.rerender({ allowAutoRead: true });
  });

  actionRow.append(resetBtn, testBtn);

  const fbObj = state.feedbackText || sim.recipeGuide;
  const fb = document.createElement('div');
  fb.className = `feedback-banner ${state.feedbackKind}`;
  const fbSpan = document.createElement('span');
  fbSpan.textContent = pick(fbObj, lang);
  fb.append(fbSpan, ctx.makeSpeakButton(`${mission.id}_sim_fb`, pick(fbObj, lang)));

  simBox.append(guide, svgWrap, meters, ingRow, actionRow, fb);

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-emerald btn-block';
  nextBtn.style.marginTop = '12px';
  nextBtn.disabled = !state.labSolved;
  nextBtn.textContent = `${ctx.t('next_btn')} →`;
  nextBtn.addEventListener('click', () => {
    ctx.playSfx('success');
    ctx.stopSpeaking();
    state.stage = 'humanity';
    reportEngineAi(mission, state, null, false);
    ctx.rerender({ allowAutoRead: true });
  });

  card.append(simBox, nextBtn);
}

// ---------------- ENGINE 3: TRAJECTORY / ANGLE PHYSICS ----------------
function renderPhysicsEngine(ctx, mission, card) {
  const { state, lang } = ctx;
  const sim = mission.sim;
  const targetA = sim.targetAngleRange || [40, 60];
  const targetP = sim.targetPowerRange || [50, 75];

  const simBox = document.createElement('div');
  simBox.className = 'sim-box';
  simBox.style.marginTop = '12px';

  const canvasWrap = document.createElement('div');
  canvasWrap.className = 'sim-canvas-wrap';
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 220;
  canvas.style.background = '#070E1D';
  canvas.style.border = '1px solid #334155';
  canvasWrap.appendChild(canvas);

  const angleGroup = document.createElement('div');
  angleGroup.className = 'slider-group';
  angleGroup.innerHTML = `
    <div class="slider-label-row">
      <span>📐 ${pick(sim.angleLabel, lang)}</span>
      <span id="phys-ang-val" style="color:var(--stem-cyan)">${state.physAngle}°</span>
    </div>`;
  const angleSlider = document.createElement('input');
  angleSlider.type = 'range';
  angleSlider.min = String(sim.minAngle ?? 15);
  angleSlider.max = String(sim.maxAngle ?? 85);
  angleSlider.value = String(state.physAngle);
  angleSlider.className = 'touch-slider';
  angleGroup.appendChild(angleSlider);

  const powerGroup = document.createElement('div');
  powerGroup.className = 'slider-group';
  powerGroup.innerHTML = `
    <div class="slider-label-row">
      <span>⚡ ${pick(sim.powerLabel, lang)}</span>
      <span id="phys-pow-val" style="color:var(--stem-amber)">${state.physPower}%</span>
    </div>`;
  const powerSlider = document.createElement('input');
  powerSlider.type = 'range';
  powerSlider.min = '10';
  powerSlider.max = '100';
  powerSlider.value = String(state.physPower);
  powerSlider.className = 'touch-slider';
  powerGroup.appendChild(powerSlider);

  const testBtn = document.createElement('button');
  testBtn.type = 'button';
  testBtn.className = 'btn btn-amber btn-block';
  testBtn.textContent = `${mission.emoji} ${pick(sim.launchBtnLabel, lang)}`;

  const fbObj = state.feedbackText || sim.readyMsg;
  const fb = document.createElement('div');
  fb.className = `feedback-banner ${state.feedbackKind}`;
  const fbSpan = document.createElement('span');
  fbSpan.textContent = pick(fbObj, lang);
  fb.append(fbSpan, ctx.makeSpeakButton(`${mission.id}_sim_fb`, pick(fbObj, lang)));

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-emerald btn-block';
  nextBtn.style.marginTop = '12px';
  nextBtn.disabled = !state.physSolved;
  nextBtn.textContent = `${ctx.t('next_btn')} →`;
  nextBtn.addEventListener('click', () => {
    stopEngineAnim();
    ctx.playSfx('success');
    ctx.stopSpeaking();
    state.stage = 'humanity';
    reportEngineAi(mission, state, null, false);
    ctx.rerender({ allowAutoRead: true });
  });

  const g = canvas.getContext('2d');
  const startX = 48;
  const startY = 172;
  const targetX = 294;
  const targetY = sim.targetY ?? 148;

  function drawScene(progress = 0, points = []) {
    g.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle reference grid
    g.strokeStyle = 'rgba(51, 65, 85, 0.35)';
    g.lineWidth = 1;
    for (let x = 40; x < 360; x += 40) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 220);
      g.stroke();
    }

    // Horizon / surface
    g.fillStyle = '#111C2E';
    g.fillRect(0, 184, 360, 36);

    // Target ring
    g.save();
    g.strokeStyle = state.physSolved ? '#34D399' : '#38BDF8';
    g.lineWidth = 3;
    g.setLineDash([5, 4]);
    g.beginPath();
    g.arc(targetX, targetY, 22, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = state.physSolved ? 'rgba(52, 211, 153, 0.25)' : 'rgba(56, 189, 248, 0.14)';
    g.fill();
    g.restore();

    // Target emoji
    g.font = '20px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(sim.targetIcon || '🎯', targetX, targetY);

    // Aim vector line
    const rad = (state.physAngle * Math.PI) / 180;
    const guideLen = 20 + (state.physPower / 100) * 35;
    g.save();
    g.strokeStyle = '#FACC15';
    g.lineWidth = 2;
    g.setLineDash([4, 4]);
    g.beginPath();
    g.moveTo(startX, startY);
    g.lineTo(startX + Math.cos(rad) * guideLen, startY - Math.sin(rad) * guideLen);
    g.stroke();
    g.restore();

    // Trajectory / beam trail
    if (points.length > 1) {
      const limit = Math.max(2, Math.floor(points.length * progress));
      g.save();
      g.strokeStyle = state.physSolved ? '#34D399' : '#38BDF8';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < limit; i++) {
        g.lineTo(points[i].x, points[i].y);
      }
      g.stroke();
      const head = points[limit - 1];
      g.fillStyle = '#FACC15';
      g.beginPath();
      g.arc(head.x, head.y, 5, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Origin icon
    g.fillText(mission.emoji, startX, startY);
  }

  function computePath() {
    const aMid = (targetA[0] + targetA[1]) / 2;
    const pMid = (targetP[0] + targetP[1]) / 2;
    const inAngle = state.physAngle >= targetA[0] && state.physAngle <= targetA[1];
    const inPower = state.physPower >= targetP[0] && state.physPower <= targetP[1];
    const hit = inAngle && inPower;

    const endX = hit
      ? targetX
      : Math.max(70, Math.min(345, startX + (state.physPower / pMid) * (targetX - startX)));
    const arcLift = (state.physAngle / aMid) * 85;
    const endY = hit ? targetY : Math.max(32, Math.min(182, targetY + (aMid - state.physAngle) * 1.4));

    const pts = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = startX + (endX - startX) * t;
      const y = (1 - t) * startY + t * endY - Math.sin(t * Math.PI) * arcLift;
      pts.push({ x, y });
    }
    return { pts, hit, tooLow: state.physPower < targetP[0] || state.physAngle < targetA[0] };
  }

  testBtn.addEventListener('click', () => {
    stopEngineAnim();
    ctx.playSfx('launch');
    testBtn.disabled = true;
    const { pts, hit, tooLow } = computePath();
    let frame = 0;
    const total = 28;

    const tick = () => {
      if (state.stage !== 'stem') {
        stopEngineAnim();
        return;
      }
      frame += 1;
      const p = frame / total;
      drawScene(p, pts);
      if (frame < total) {
        activeAnimId = requestAnimationFrame(tick);
      } else {
        testBtn.disabled = false;
        if (hit) {
          ctx.playSfx('success');
          state.physSolved = true;
          state.feedbackText = sim.successMsg;
          state.feedbackKind = 'success';
          nextBtn.disabled = false;
          reportEngineAi(mission, state, null, false);
        } else {
          ctx.playSfx('alert');
          state.feedbackText = tooLow ? sim.lowHint : sim.highHint;
          state.feedbackKind = 'warn';
          reportEngineAi(mission, state, tooLow ? 'physics_too_low' : 'physics_too_high', true);
        }
        fb.className = `feedback-banner ${state.feedbackKind}`;
        fbSpan.textContent = pick(state.feedbackText, lang);
        drawScene(1, pts);
      }
    };
    activeAnimId = requestAnimationFrame(tick);
  });

  angleSlider.addEventListener('input', (e) => {
    state.physAngle = Number(e.target.value);
    const el = document.getElementById('phys-ang-val');
    if (el) el.textContent = `${state.physAngle}°`;
    reportEngineAi(mission, state, null, false);
    drawScene();
  });

  powerSlider.addEventListener('input', (e) => {
    state.physPower = Number(e.target.value);
    const el = document.getElementById('phys-pow-val');
    if (el) el.textContent = `${state.physPower}%`;
    reportEngineAi(mission, state, null, false);
    drawScene();
  });

  drawScene(state.physSolved ? 1 : 0, state.physSolved ? computePath().pts : []);
  simBox.append(canvasWrap, angleGroup, powerGroup, testBtn, fb);
  card.append(simBox, nextBtn);
}

// ---------------- ENGINE 4: RESOURCE / SYSTEM BALANCER ----------------
function renderBalancerEngine(ctx, mission, card) {
  const { state, lang } = ctx;
  const sim = mission.sim;
  const controls = sim.controls; // 3 sliders: [{ label:{my,en}, min, max, targetRange:[lo,hi] }]

  const evalBalanced = () =>
    controls.every((c, i) => state.balValues[i] >= c.targetRange[0] && state.balValues[i] <= c.targetRange[1]);

  const simBox = document.createElement('div');
  simBox.className = 'sim-box';
  simBox.style.marginTop = '12px';

  const svgWrap = document.createElement('div');
  svgWrap.className = 'sim-canvas-wrap';

  function renderBalancerSvg() {
    const okCount = controls.filter((c, i) => state.balValues[i] >= c.targetRange[0] && state.balValues[i] <= c.targetRange[1]).length;
    const allOk = okCount === 3;
    svgWrap.innerHTML = `
      <svg viewBox="0 0 360 156" aria-label="${pick(sim.title, lang)}">
        <rect width="360" height="156" rx="12" fill="#0B1324"/>
        <circle cx="180" cy="78" r="52" fill="${allOk ? '#34D399' : '#38BDF8'}" opacity="0.14"/>
        ${controls.map((c, i) => {
          const val = state.balValues[i];
          const inZone = val >= c.targetRange[0] && val <= c.targetRange[1];
          const barX = 48 + i * 114;
          const barH = Math.round((val / 100) * 76);
          const color = inZone ? '#34D399' : val > c.targetRange[1] ? '#FB7185' : '#FACC15';
          return `
            <rect x="${barX}" y="30" width="36" height="82" rx="8" fill="#1E293B" stroke="#334155" stroke-width="2"/>
            <rect x="${barX + 4}" y="${108 - barH}" width="28" height="${barH}" rx="5" fill="${color}"/>
            <text x="${barX + 18}" y="134" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="700">${val}%</text>
          `;
        }).join('')}
        <text x="180" y="22" text-anchor="middle" fill="${allOk ? '#34D399' : '#CBD5E1'}" font-size="13" font-weight="700">${mission.emoji} ${okCount}/3</text>
      </svg>`;
  }

  renderBalancerSvg();

  const meters = document.createElement('div');
  meters.className = 'meter-grid';
  function updateMeters() {
    meters.innerHTML = controls.map((c, i) => {
      const val = state.balValues[i];
      const inZone = val >= c.targetRange[0] && val <= c.targetRange[1];
      const color = inZone ? 'var(--humanity-emerald)' : val > c.targetRange[1] ? 'var(--humanity-coral)' : 'var(--stem-amber)';
      return `
        <div class="meter-box">
          <div class="meter-label">${pick(c.label, lang)}</div>
          <div class="meter-value" style="color:${color}">${val}% (${c.targetRange[0]}–${c.targetRange[1]}%)</div>
        </div>`;
    }).join('');
  }
  updateMeters();

  const slidersWrap = document.createElement('div');
  slidersWrap.style.display = 'flex';
  slidersWrap.style.flexDirection = 'column';
  slidersWrap.style.gap = '10px';

  const fb = document.createElement('div');
  const fbSpan = document.createElement('span');
  const fbBtn = ctx.makeSpeakButton(`${mission.id}_sim_fb`, '');

  const checkBtn = document.createElement('button');
  checkBtn.type = 'button';
  checkBtn.className = 'btn btn-amber btn-block';
  checkBtn.textContent = `⚖️ ${pick(sim.checkBtnLabel, lang)}`;

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-emerald btn-block';
  nextBtn.style.marginTop = '12px';
  nextBtn.disabled = !state.balSolved;
  nextBtn.textContent = `${ctx.t('next_btn')} →`;
  nextBtn.addEventListener('click', () => {
    ctx.playSfx('success');
    ctx.stopSpeaking();
    state.stage = 'humanity';
    reportEngineAi(mission, state, null, false);
    ctx.rerender({ allowAutoRead: true });
  });

  controls.forEach((c, i) => {
    const grp = document.createElement('div');
    grp.className = 'slider-group';
    grp.innerHTML = `
      <div class="slider-label-row">
        <span>${pick(c.label, lang)}</span>
        <span id="bal-v-${i}" style="color:var(--stem-cyan)">${state.balValues[i]}%</span>
      </div>`;
    const sl = document.createElement('input');
    sl.type = 'range';
    sl.min = '0';
    sl.max = '100';
    sl.value = String(state.balValues[i]);
    sl.className = 'touch-slider';
    sl.addEventListener('input', (e) => {
      state.balValues[i] = Number(e.target.value);
      const valEl = document.getElementById(`bal-v-${i}`);
      if (valEl) valEl.textContent = `${state.balValues[i]}%`;
      renderBalancerSvg();
      updateMeters();
      reportEngineAi(mission, state, null, false);
    });
    grp.appendChild(sl);
    slidersWrap.appendChild(grp);
  });

  checkBtn.addEventListener('click', () => {
    if (evalBalanced()) {
      ctx.playSfx('success');
      state.balSolved = true;
      state.feedbackText = sim.successMsg;
      state.feedbackKind = 'success';
      nextBtn.disabled = false;
      reportEngineAi(mission, state, null, false);
    } else {
      ctx.playSfx('alert');
      state.feedbackText = sim.balanceHint;
      state.feedbackKind = 'warn';
      reportEngineAi(mission, state, 'balancer_out_of_range', true);
    }
    fb.className = `feedback-banner ${state.feedbackKind}`;
    fbSpan.textContent = pick(state.feedbackText, lang);
  });

  const initFb = state.feedbackText || sim.guideMsg;
  fb.className = `feedback-banner ${state.feedbackKind}`;
  fbSpan.textContent = pick(initFb, lang);
  fb.append(fbSpan, fbBtn);

  simBox.append(svgWrap, meters, slidersWrap, checkBtn, fb);
  card.append(simBox, nextBtn);
}

// ---------------- MAIN GENERIC MISSION RENDERER ----------------
export function renderGenericMission(ctx, mission) {
  stopEngineAnim();
  const { container, state, lang, ui } = ctx;
  container.innerHTML = '';

  if (state.stage === 'story') {
    ui.renderStageBar(container, 0, 'stage_story');
    const idx = state.storyIndex || 0;
    const cardData = mission.intro[idx];

    const card = document.createElement('section');
    card.className = 'card card-accent-stem';

    const badge = document.createElement('div');
    badge.className = 'rank-pill';
    badge.style.marginBottom = '10px';
    badge.textContent = `${ctx.t('stage_story')} • ${ctx.t('story_card_label')} ${idx + 1}/${mission.intro.length}`;

    const illu = document.createElement('div');
    illu.className = 'story-illustration';
    illu.innerHTML = buildGenericStorySvg(cardData, mission.accentColor, idx);

    const header = document.createElement('div');
    header.className = 'section-header';
    header.style.marginTop = '14px';

    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = pick(cardData.title, lang);

    const fullText = `${pick(cardData.title, lang)}. ${pick(cardData.text, lang)}`;
    const speakBtn = ctx.makeSpeakButton(`${mission.id}_intro_${idx + 1}`, fullText);
    header.append(title, speakBtn);

    const body = document.createElement('p');
    body.className = 'section-subtitle';
    body.style.fontSize = '1rem';
    body.style.marginTop = '8px';
    body.textContent = pick(cardData.text, lang);

    const navRow = document.createElement('div');
    navRow.className = 'btn-row';
    navRow.style.marginTop = '16px';

    if (idx > 0) {
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'btn btn-secondary';
      prevBtn.textContent = `← ${ctx.t('back_btn')}`;
      prevBtn.addEventListener('click', () => {
        ctx.playSfx('tap');
        ctx.stopSpeaking();
        state.storyIndex = idx - 1;
        ctx.rerender({ allowAutoRead: true });
      });
      navRow.appendChild(prevBtn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-primary';
    nextBtn.textContent = `${ctx.t('next_btn')} →`;
    nextBtn.addEventListener('click', () => {
      ctx.playSfx('step');
      ctx.stopSpeaking();
      if (idx + 1 < mission.intro.length) {
        state.storyIndex = idx + 1;
        ctx.rerender({ allowAutoRead: true });
      } else {
        state.stage = 'stem';
        reportEngineAi(mission, state, null, false);
        ctx.rerender({ allowAutoRead: true });
      }
    });
    navRow.appendChild(nextBtn);

    card.append(badge, illu, header, body, navRow);
    container.appendChild(card);

    if (ctx.allowAutoRead) {
      ctx.maybeAutoRead(`${mission.id}_intro_${idx + 1}`, fullText, speakBtn);
    }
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
    pill.textContent = `${mission.emoji} ${ctx.t('stage_stem')}`;

    const header = document.createElement('div');
    header.className = 'section-header';

    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = pick(mission.sim.title, lang);

    const simText = `${pick(mission.sim.title, lang)}. ${pick(mission.sim.instruction, lang)}`;
    const speakBtn = ctx.makeSpeakButton(`${mission.id}_sim_intro`, simText);
    header.append(title, speakBtn);

    const instr = document.createElement('p');
    instr.className = 'section-subtitle';
    instr.textContent = pick(mission.sim.instruction, lang);

    card.append(pill, header, instr);

    if (mission.engine === 'circuit') renderCircuitEngine(ctx, mission, card);
    else if (mission.engine === 'lab') renderLabEngine(ctx, mission, card);
    else if (mission.engine === 'physics') renderPhysicsEngine(ctx, mission, card);
    else renderBalancerEngine(ctx, mission, card);

    container.appendChild(card);
    if (ctx.allowAutoRead) {
      ctx.maybeAutoRead(`${mission.id}_sim_intro`, simText, speakBtn);
    }
    return;
  }

  if (state.stage === 'humanity') {
    ui.renderStageBar(container, 2, 'stage_humanity');
    const hum = mission.humanity;
    const selected = hum.choices.find((c) => c.id === state.humanityChoice);

    const card = document.createElement('section');
    card.className = 'card card-accent-humanity';

    const pill = document.createElement('div');
    pill.className = 'rank-pill';
    pill.style.marginBottom = '10px';
    pill.style.color = 'var(--humanity-coral)';
    pill.style.borderColor = 'rgba(251, 113, 133, 0.45)';
    pill.style.background = 'rgba(251, 113, 133, 0.12)';
    pill.textContent = `💛 ${ctx.t('stage_humanity')}`;

    const illu = document.createElement('div');
    illu.className = 'story-illustration';
    illu.innerHTML = buildGenericHumanitySvg(mission, selected);
    card.append(pill, illu);

    if (!selected) {
      const header = document.createElement('div');
      header.className = 'section-header';
      header.style.marginTop = '14px';

      const title = document.createElement('h2');
      title.className = 'section-title';
      title.textContent = pick(hum.title, lang);

      const promptText = `${pick(hum.title, lang)}. ${pick(hum.story, lang)}`;
      const speakBtn = ctx.makeSpeakButton(`${mission.id}_hum_prompt`, promptText);
      header.append(title, speakBtn);

      const story = document.createElement('p');
      story.className = 'section-subtitle';
      story.style.marginTop = '8px';
      story.textContent = pick(hum.story, lang);

      const list = document.createElement('div');
      list.className = 'choice-list';
      list.style.marginTop = '14px';

      hum.choices.forEach((choice) => {
        const row = document.createElement('div');
        row.className = 'choice-item';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.setAttribute('data-choice-id', choice.id);
        btn.innerHTML = `<span class="choice-emoji">${choice.emoji}</span><span>${pick(choice.label, lang)}</span>`;
        btn.addEventListener('click', () => {
          ctx.playSfx(choice.isRecommended ? 'success' : 'step');
          ctx.stopSpeaking();
          state.humanityChoice = choice.id;
          ctx.rerender({ allowAutoRead: true });
        });

        row.append(btn, ctx.makeSpeakButton(`${mission.id}_choice_${choice.id}`, pick(choice.label, lang)));
        list.appendChild(row);
      });

      card.append(header, story, list);
      if (ctx.allowAutoRead) {
        ctx.maybeAutoRead(`${mission.id}_hum_prompt`, promptText, speakBtn);
      }
    } else {
      const header = document.createElement('div');
      header.className = 'section-header';
      header.style.marginTop = '14px';

      const title = document.createElement('h2');
      title.className = 'section-title';
      title.textContent = `${selected.emoji} ${pick(selected.label, lang)}`;

      const conseqText = pick(selected.conseq, lang);
      const speakBtn = ctx.makeSpeakButton(`${mission.id}_conseq_${selected.id}`, conseqText);
      header.append(title, speakBtn);

      const banner = document.createElement('div');
      banner.className = `feedback-banner ${selected.isRecommended ? 'success' : 'info'}`;
      banner.style.marginTop = '12px';
      banner.textContent = conseqText;

      const btnRow = document.createElement('div');
      btnRow.className = 'btn-row';
      btnRow.style.marginTop = '16px';

      const rethinkBtn = document.createElement('button');
      rethinkBtn.type = 'button';
      rethinkBtn.className = 'btn btn-secondary';
      rethinkBtn.textContent = ctx.t('solar_rethink_btn');
      rethinkBtn.addEventListener('click', () => {
        ctx.playSfx('tap');
        ctx.stopSpeaking();
        state.humanityChoice = null;
        ctx.rerender({ allowAutoRead: false });
      });

      const rewardBtn = document.createElement('button');
      rewardBtn.type = 'button';
      rewardBtn.className = 'btn btn-emerald';
      rewardBtn.textContent = `${ctx.t('solar_continue_reward')} →`;
      rewardBtn.addEventListener('click', () => {
        ctx.playSfx('celebrate');
        ctx.stopSpeaking();
        ctx.completeAndSave();
        state.stage = 'reward';
        ctx.rerender({ allowAutoRead: true });
      });

      btnRow.append(rethinkBtn, rewardBtn);
      card.append(header, banner, btnRow);

      if (ctx.allowAutoRead) {
        ctx.maybeAutoRead(`${mission.id}_conseq_${selected.id}`, conseqText, speakBtn);
      }
    }

    container.appendChild(card);
    return;
  }

  // Reward stage
  ui.renderStageBar(container, 3, 'stage_reward');
  const reward = mission.reward;
  const rankText = ctx.t(ctx.getRankKey());

  const card = document.createElement('section');
  card.className = 'card card-accent-emerald';

  const header = document.createElement('div');
  header.className = 'section-header';

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = `🎉 ${pick(reward.title, lang)}`;

  const fullAudio = `${pick(reward.title, lang)}. ${pick(reward.takeaway, lang)}`;
  const speakBtn = ctx.makeSpeakButton(`${mission.id}_reward`, fullAudio);
  header.append(title, speakBtn);

  const badgesRow = document.createElement('div');
  badgesRow.className = 'reward-badges-row';
  badgesRow.style.marginTop = '14px';
  badgesRow.innerHTML = `
    <div class="reward-badge-card stem">
      <div style="font-size:2.2rem;">${mission.stemBadge.icon}</div>
      <div style="font-size:0.78rem; color:var(--stem-cyan); font-weight:700;">${ctx.t('reward_stem_label')}</div>
      <div style="font-size:1.02rem; font-weight:700;">${pick(mission.stemBadge, lang)}</div>
    </div>
    <div class="reward-badge-card humanity">
      <div style="font-size:2.2rem;">${mission.humanityBadge.icon}</div>
      <div style="font-size:0.78rem; color:var(--humanity-coral); font-weight:700;">${ctx.t('reward_humanity_label')}</div>
      <div style="font-size:1.02rem; font-weight:700;">${pick(mission.humanityBadge, lang)}</div>
    </div>`;

  const starsBanner = document.createElement('div');
  starsBanner.className = 'feedback-banner info';
  starsBanner.style.marginTop = '12px';
  starsBanner.style.justifyContent = 'center';
  starsBanner.style.fontWeight = '700';
  starsBanner.textContent = `⭐ +10 ${ctx.t('dream_stars_label')} • 🏅 ${ctx.t('reward_rank_now')}: ${rankText}`;

  const takeaway = document.createElement('div');
  takeaway.className = 'feedback-banner success';
  takeaway.style.marginTop = '12px';
  takeaway.textContent = pick(reward.takeaway, lang);

  const homeBtn = document.createElement('button');
  homeBtn.type = 'button';
  homeBtn.className = 'btn btn-primary btn-block';
  homeBtn.style.marginTop = '16px';
  homeBtn.textContent = ctx.t('reward_back_hub');
  homeBtn.addEventListener('click', () => {
    ctx.playSfx('tap');
    ctx.exitToHub();
  });

  card.append(header, badgesRow, starsBanner, takeaway, homeBtn);
  container.appendChild(card);

  if (ctx.allowAutoRead) {
    ctx.maybeAutoRead(`${mission.id}_reward`, fullAudio, speakBtn);
  }
}
