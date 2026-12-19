// BrightPath (အလင်းလမ်း) — Mission 3: Space Explorer (အာကာသယာဉ်မှူး)

export function createSpaceState() {
  return {
    stage: 'story', // 'story' | 'stem' | 'humanity' | 'reward'
    storyIndex: 0,
    angle: 60,
    thrust: 66,
    launchStatus: 'ready', // 'ready' | 'flying' | 'orbit' | 'crash' | 'escape' | 'miss'
    orbitAchieved: false,
    feedbackKey: 'space_ready_msg',
    feedbackKind: 'info',
    mistakeCount: 0,
    humanityChoice: null
  };
}

function reportSpaceAi(state, lastError = null) {
  const stageNum = state.stage === 'story' ? 1 : state.stage === 'stem' ? 2 : state.stage === 'humanity' ? 3 : 4;
  window.BrightPathAI?.reportState({
    stage: stageNum,
    metrics: {
      angle: state.angle,
      thrust: state.thrust,
      launchStatus: state.launchStatus,
      orbitAchieved: state.orbitAchieved
    },
    lastError,
    mistakeCount: state.mistakeCount || 0
  });
}

function storySvg1() {
  return `
    <svg viewBox="0 0 360 190" aria-hidden="true">
      <rect width="360" height="190" rx="14" fill="#070E1D"/>
      <circle cx="48" cy="36" r="2" fill="#F8FAFC"/>
      <circle cx="312" cy="42" r="2.5" fill="#FACC15"/>
      <circle cx="280" cy="146" r="2" fill="#38BDF8"/>
      <circle cx="180" cy="108" r="46" fill="#0284C7"/>
      <path d="M156 96 Q176 84 196 98 Q186 118 158 112 Z" fill="#34D399"/>
      <path d="M194 114 Q210 110 214 126 Q198 134 190 124 Z" fill="#34D399"/>
      <ellipse cx="180" cy="106" rx="88" ry="34" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="6 5" transform="rotate(-18 180 106)"/>
      <path d="M236 52 L252 62 L238 72 L232 58 Z" fill="#F8FAFC"/>
      <path d="M233 66 L223 73" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
}

function storySvg2() {
  return `
    <svg viewBox="0 0 360 190" aria-hidden="true">
      <rect width="360" height="190" rx="14" fill="#070E1D"/>
      <circle cx="180" cy="95" r="76" fill="#0F172A" stroke="#475569" stroke-width="8"/>
      <clipPath id="cupolaClip">
        <circle cx="180" cy="95" r="70"/>
      </clipPath>
      <g clip-path="url(#cupolaClip)">
        <rect x="100" y="20" width="160" height="150" fill="#0369A1"/>
        <path d="M126 70 Q168 48 198 84 Q176 126 130 116 Z" fill="#34D399"/>
        <path d="M206 94 Q238 84 244 122 Q216 142 198 122 Z" fill="#34D399"/>
        <ellipse cx="164" cy="64" rx="34" ry="8" fill="#F8FAFC" opacity="0.45"/>
        <ellipse cx="204" cy="128" rx="30" ry="7" fill="#F8FAFC" opacity="0.4"/>
      </g>
    </svg>`;
}

function cupolaHumanitySvg(choice = 'none') {
  const fair = choice === 'a';
  const selfish = choice === 'b' || choice === 'c';
  return `
    <svg viewBox="0 0 360 185" aria-hidden="true">
      <rect width="360" height="185" rx="14" fill="#070E1D"/>
      <circle cx="180" cy="78" r="54" fill="#0284C7" stroke="#38BDF8" stroke-width="2"/>
      <path d="M150 66 Q178 48 198 76 Q176 106 148 92 Z" fill="#34D399"/>
      <path d="M196 86 Q216 82 220 102 Q200 112 190 98 Z" fill="#34D399"/>
      <ellipse cx="172" cy="56" rx="22" ry="5" fill="#F8FAFC" opacity="0.45"/>
      <!-- Crewmates & Water Sharing -->
      <rect x="34" y="132" width="292" height="40" rx="10" fill="#1E293B" stroke="${fair ? '#34D399' : selfish ? '#FB7185' : '#334155'}" stroke-width="2"/>
      <text x="90" y="159" text-anchor="middle" font-size="22">👩‍🚀</text>
      <text x="180" y="159" text-anchor="middle" font-size="22">${fair ? '💧🤝💧' : selfish ? '💧🔒' : '💧'}</text>
      <text x="270" y="159" text-anchor="middle" font-size="22">👨‍🚀</text>
    </svg>`;
}

let activeRafId = null;

function stopAnimation() {
  if (activeRafId) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
}

export function renderSpaceMission(ctx) {
  stopAnimation();
  const { container, state, t, ui } = ctx;
  container.innerHTML = '';

  if (state.stage === 'story') {
    ui.renderStoryStage({
      container,
      state,
      audioPrefix: 'space',
      cards: [
        { titleKey: 'space_intro_1_title', textKey: 'space_intro_1_text', svg: storySvg1() },
        { titleKey: 'space_intro_2_title', textKey: 'space_intro_2_text', svg: storySvg2() }
      ],
      onFinish: () => {
        state.stage = 'stem';
        reportSpaceAi(state, null);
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
    pill.textContent = `🛰️ ${t('stage_stem')}`;

    const header = document.createElement('div');
    header.className = 'section-header';

    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = t('space_sim_title');

    const simText = `${t('space_sim_title')}. ${t('space_sim_instruction')}`;
    const speakBtn = ctx.makeSpeakButton('space_sim_intro', simText);
    header.append(title, speakBtn);

    const instr = document.createElement('p');
    instr.className = 'section-subtitle';
    instr.textContent = t('space_sim_instruction');

    const simBox = document.createElement('div');
    simBox.className = 'sim-box';
    simBox.style.marginTop = '12px';

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'sim-canvas-wrap';
    const canvas = document.createElement('canvas');
    canvas.width = 360;
    canvas.height = 264;
    canvas.style.background = '#070E1D';
    canvas.style.border = '1px solid #334155';
    canvasWrap.appendChild(canvas);

    // Controls: Angle & Thrust Sliders
    const angleGroup = document.createElement('div');
    angleGroup.className = 'slider-group';
    angleGroup.innerHTML = `
      <div class="slider-label-row">
        <span>📐 ${t('space_angle_label')}</span>
        <span id="space-angle-val" style="color:var(--stem-cyan)">${state.angle}°</span>
      </div>
    `;
    const angleSlider = document.createElement('input');
    angleSlider.type = 'range';
    angleSlider.min = '30';
    angleSlider.max = '85';
    angleSlider.value = String(state.angle);
    angleSlider.className = 'touch-slider';
    angleSlider.setAttribute('aria-label', t('space_angle_label'));
    angleGroup.appendChild(angleSlider);

    const thrustGroup = document.createElement('div');
    thrustGroup.className = 'slider-group';
    thrustGroup.innerHTML = `
      <div class="slider-label-row">
        <span>🔥 ${t('space_thrust_label')}</span>
        <span id="space-thrust-val" style="color:var(--stem-amber)">${state.thrust}%</span>
      </div>
    `;
    const thrustSlider = document.createElement('input');
    thrustSlider.type = 'range';
    thrustSlider.min = '10';
    thrustSlider.max = '100';
    thrustSlider.value = String(state.thrust);
    thrustSlider.className = 'touch-slider';
    thrustSlider.setAttribute('aria-label', t('space_thrust_label'));
    thrustGroup.appendChild(thrustSlider);

    const feedback = document.createElement('div');
    feedback.className = `feedback-banner ${state.feedbackKind}`;
    const fbText = document.createElement('span');
    fbText.textContent = t(state.feedbackKey);
    const fbSpeak = ctx.makeSpeakButton(state.feedbackKey, t(state.feedbackKey));
    feedback.append(fbText, fbSpeak);

    const launchBtn = document.createElement('button');
    launchBtn.type = 'button';
    launchBtn.className = 'btn btn-amber btn-block';
    launchBtn.textContent = t('space_launch_btn');

    const finishBtn = document.createElement('button');
    finishBtn.type = 'button';
    finishBtn.className = 'btn btn-emerald btn-block';
    finishBtn.style.marginTop = '12px';
    finishBtn.disabled = !state.orbitAchieved;
    finishBtn.textContent = `${t('space_finish_sim')} →`;
    finishBtn.addEventListener('click', () => {
      stopAnimation();
      ctx.playSfx('success');
      ctx.stopSpeaking();
      state.stage = 'humanity';
      reportSpaceAi(state, null);
      ctx.rerender({ allowAutoRead: true });
    });

    // 2D Orbital Physics Renderer
    const g2d = canvas.getContext('2d');
    const cx = 180;
    const cy = 148;
    const R_EARTH = 44;
    const R_ORBIT = 88;
    const GM = 420;
    const stars = [
      [30, 24], [74, 52], [312, 32], [332, 92], [44, 210], [326, 224], [250, 28], [116, 236]
    ];

    let simObj = null;

    function drawStaticScene(trail = [], rocketPos = null, rocketAngle = -Math.PI / 2, burning = false) {
      g2d.clearRect(0, 0, canvas.width, canvas.height);

      // Stars
      g2d.fillStyle = '#E2E8F0';
      stars.forEach(([sx, sy], idx) => {
        g2d.globalAlpha = idx % 2 === 0 ? 0.75 : 0.45;
        g2d.beginPath();
        g2d.arc(sx, sy, idx % 3 === 0 ? 2 : 1.3, 0, Math.PI * 2);
        g2d.fill();
      });
      g2d.globalAlpha = 1;

      // Target Orbital Ring
      g2d.save();
      g2d.strokeStyle = state.orbitAchieved ? '#34D399' : 'rgba(56, 189, 248, 0.5)';
      g2d.lineWidth = 2;
      g2d.setLineDash([6, 5]);
      g2d.beginPath();
      g2d.arc(cx, cy, R_ORBIT, 0, Math.PI * 2);
      g2d.stroke();
      g2d.restore();

      // Space Station Target on Orbit Ring
      const stationX = cx + R_ORBIT * Math.cos(0.45);
      const stationY = cy + R_ORBIT * Math.sin(0.45);
      g2d.save();
      g2d.translate(stationX, stationY);
      g2d.fillStyle = '#FACC15';
      g2d.fillRect(-10, -2, 20, 4);
      g2d.fillStyle = '#38BDF8';
      g2d.fillRect(-14, -7, 6, 14);
      g2d.fillRect(8, -7, 6, 14);
      g2d.restore();

      // Earth Atmosphere Glow & Earth
      const glow = g2d.createRadialGradient(cx, cy, R_EARTH * 0.7, cx, cy, R_EARTH + 14);
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
      glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      g2d.fillStyle = glow;
      g2d.beginPath();
      g2d.arc(cx, cy, R_EARTH + 14, 0, Math.PI * 2);
      g2d.fill();

      g2d.fillStyle = '#0284C7';
      g2d.beginPath();
      g2d.arc(cx, cy, R_EARTH, 0, Math.PI * 2);
      g2d.fill();

      // Continents
      g2d.fillStyle = '#34D399';
      g2d.beginPath();
      g2d.arc(cx - 12, cy - 8, 13, 0, Math.PI * 2);
      g2d.arc(cx + 14, cy + 8, 10, 0, Math.PI * 2);
      g2d.fill();

      // Launch aim guide vector when ready
      const padX = cx;
      const padY = cy - R_EARTH - 4;
      if (!rocketPos) {
        const rad = (state.angle * Math.PI) / 180;
        const guideLen = 18 + (state.thrust / 100) * 26;
        g2d.save();
        g2d.strokeStyle = '#FACC15';
        g2d.lineWidth = 2;
        g2d.setLineDash([4, 4]);
        g2d.beginPath();
        g2d.moveTo(padX, padY);
        g2d.lineTo(padX + Math.cos(rad) * guideLen, padY - Math.sin(rad) * guideLen);
        g2d.stroke();
        g2d.restore();
      }

      // Flight Trail
      if (trail.length > 1) {
        g2d.save();
        g2d.strokeStyle = state.orbitAchieved ? '#34D399' : '#38BDF8';
        g2d.lineWidth = 2.5;
        g2d.beginPath();
        g2d.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          g2d.lineTo(trail[i].x, trail[i].y);
        }
        g2d.stroke();
        g2d.restore();
      }

      // Rocket Sprite
      const rx = rocketPos ? rocketPos.x : padX;
      const ry = rocketPos ? rocketPos.y : padY;
      const rot = rocketPos ? rocketAngle : -((state.angle * Math.PI) / 180);

      g2d.save();
      g2d.translate(rx, ry);
      g2d.rotate(rot);
      if (burning) {
        g2d.fillStyle = '#FACC15';
        g2d.beginPath();
        g2d.moveTo(-7, -3);
        g2d.lineTo(-16, 0);
        g2d.lineTo(-7, 3);
        g2d.closePath();
        g2d.fill();
      }
      g2d.fillStyle = '#F8FAFC';
      g2d.beginPath();
      g2d.moveTo(9, 0);
      g2d.lineTo(-6, -5);
      g2d.lineTo(-4, 0);
      g2d.lineTo(-6, 5);
      g2d.closePath();
      g2d.fill();
      g2d.fillStyle = '#FB7185';
      g2d.fillRect(-5, -2, 4, 4);
      g2d.restore();
    }

    function updateFeedbackDom(key, kind) {
      state.feedbackKey = key;
      state.feedbackKind = kind;
      feedback.className = `feedback-banner ${kind}`;
      fbText.textContent = t(key);
    }

    function startLaunch() {
      stopAnimation();
      ctx.playSfx('launch');
      state.launchStatus = 'flying';
      updateFeedbackDom('space_flying_msg', 'info');
      launchBtn.disabled = true;

      const rad = (state.angle * Math.PI) / 180;
      const speed0 = 0.75 + (state.thrust / 100) * 0.9;
      simObj = {
        x: cx,
        y: cy - R_EARTH - 4,
        vx: Math.cos(rad) * speed0,
        vy: -Math.sin(rad) * speed0,
        accelMag: (state.thrust / 100) * 0.215,
        step: 0,
        minR: 999,
        maxR: 0,
        orbitFrames: 0,
        trail: []
      };

      const tick = () => {
        if (state.stage !== 'stem') {
          stopAnimation();
          return;
        }
        const s = simObj;
        const dx = s.x - cx;
        const dy = s.y - cy;
        const r = Math.hypot(dx, dy);

        // Crash check
        if (s.step > 8 && r <= R_EARTH) {
          ctx.playSfx('alert');
          state.launchStatus = 'crash';
          state.mistakeCount = (state.mistakeCount || 0) + 1;
          launchBtn.disabled = false;
          updateFeedbackDom('space_fail_low', 'warn');
          reportSpaceAi(state, 'crash');
          drawStaticScene(s.trail, { x: s.x, y: s.y }, Math.atan2(s.vy, s.vx), false);
          return;
        }

        // Escape check
        if (r > 188) {
          ctx.playSfx('alert');
          state.launchStatus = 'escape';
          state.mistakeCount = (state.mistakeCount || 0) + 1;
          launchBtn.disabled = false;
          updateFeedbackDom('space_fail_escape', 'warn');
          reportSpaceAi(state, 'escape');
          drawStaticScene(s.trail, { x: s.x, y: s.y }, Math.atan2(s.vy, s.vx), false);
          return;
        }

        if (s.step > 22) {
          s.minR = Math.min(s.minR, r);
          s.maxR = Math.max(s.maxR, r);
        }
        if (Math.abs(r - R_ORBIT) <= 22 && s.step > 22) {
          s.orbitFrames += 1;
        }

        // Central gravity
        const g = GM / (r * r);
        let ax = -g * (dx / r);
        let ay = -g * (dy / r);

        const burning = s.step < 20;
        if (burning) {
          const tx = -dy / r;
          const ty = dx / r;
          const blend = Math.min(1, s.step / 18);
          const ux = (1 - blend) * Math.cos(rad) + blend * tx;
          const uy = (1 - blend) * -Math.sin(rad) + blend * ty;
          const um = Math.hypot(ux, uy) || 1;
          ax += s.accelMag * (ux / um);
          ay += s.accelMag * (uy / um);
        }

        s.vx += ax;
        s.vy += ay;
        s.x += s.vx;
        s.y += s.vy;
        s.step += 1;
        if (s.step % 2 === 0) {
          s.trail.push({ x: s.x, y: s.y });
          if (s.trail.length > 140) s.trail.shift();
        }

        drawStaticScene(s.trail, { x: s.x, y: s.y }, Math.atan2(s.vy, s.vx), burning);

        // Success condition: stable orbit sustained around target ring!
        if (!state.orbitAchieved && s.orbitFrames >= 75 && s.minR > R_EARTH + 4 && s.maxR < 145) {
          state.orbitAchieved = true;
          state.launchStatus = 'orbit';
          finishBtn.disabled = false;
          launchBtn.disabled = false;
          ctx.playSfx('success');
          updateFeedbackDom('space_success_orbit', 'success');
          reportSpaceAi(state, null);
        }

        if (s.step >= 290 && !state.orbitAchieved) {
          ctx.playSfx('alert');
          state.launchStatus = 'miss';
          state.mistakeCount = (state.mistakeCount || 0) + 1;
          launchBtn.disabled = false;
          updateFeedbackDom('space_fail_miss', 'warn');
          reportSpaceAi(state, 'miss');
          return;
        }

        // Keep gently animating orbit even after success until stage changes!
        if (s.step < 600) {
          activeRafId = requestAnimationFrame(tick);
        } else {
          launchBtn.disabled = false;
        }
      };

      activeRafId = requestAnimationFrame(tick);
    }

    angleSlider.addEventListener('input', (e) => {
      state.angle = Number(e.target.value);
      const el = document.getElementById('space-angle-val');
      if (el) el.textContent = `${state.angle}°`;
      if (state.launchStatus === 'ready') {
        drawStaticScene();
      }
      reportSpaceAi(state, null);
    });

    thrustSlider.addEventListener('input', (e) => {
      state.thrust = Number(e.target.value);
      const el = document.getElementById('space-thrust-val');
      if (el) el.textContent = `${state.thrust}%`;
      if (state.launchStatus === 'ready') {
        drawStaticScene();
      }
      reportSpaceAi(state, null);
    });

    launchBtn.addEventListener('click', startLaunch);

    drawStaticScene();

    simBox.append(canvasWrap, angleGroup, thrustGroup, launchBtn, feedback);
    card.append(pill, header, instr, simBox, finishBtn);
    container.appendChild(card);

    if (ctx.allowAutoRead) {
      ctx.maybeAutoRead('space_sim_intro', simText, speakBtn);
    }
    return;
  }

  if (state.stage === 'humanity') {
    ui.renderHumanityStage({
      container,
      state,
      audioPrefix: 'space',
      titleKey: 'space_hum_title',
      storyKey: 'space_hum_story',
      sceneSvg: cupolaHumanitySvg('none'),
      choices: [
        { id: 'a', emoji: '🤝', labelKey: 'space_choice_a', conseqKey: 'space_conseq_a', conseqSvg: cupolaHumanitySvg('a'), isRecommended: true },
        { id: 'b', emoji: '🥤', labelKey: 'space_choice_b', conseqKey: 'space_conseq_b', conseqSvg: cupolaHumanitySvg('b'), isRecommended: false },
        { id: 'c', emoji: '🔒', labelKey: 'space_choice_c', conseqKey: 'space_conseq_c', conseqSvg: cupolaHumanitySvg('c'), isRecommended: false }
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
    audioPrefix: 'space',
    titleKey: 'space_reward_title',
    takeawayKey: 'space_takeaway',
    stemBadge: { icon: '🛰️', labelKey: 'badge_orbit_navigator' },
    humanityBadge: { icon: '🌍', labelKey: 'badge_one_earth_guardian' }
  });
}
