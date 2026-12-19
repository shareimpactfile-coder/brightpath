// BrightPath Custom Mission: 3D Orbital Relay Rescue (Zero-Dependency WebGL 3D)
// Self-contained ES module (Blob-URL safe: zero imports or external CDNs).
// Implements mountMission(container, sdk) -> { onLanguageChange(newLang), unmount() }

const COPY = {
  en: {
    title: '3D Orbital Relay Rescue',
    exit: 'Exit to Hub',
    speak: 'Listen',
    objective: 'Fly close to each amber satellite for 1.5s to lock its signal beam, dodge drifting debris, and recharge shields through cyan solar rings.',
    satLabel: 'Satellites',
    shieldLabel: 'Shield',
    radarLabel: 'ORBITAL RADAR',
    lockText: 'SIGNAL LOCKING...',
    ringToast: '+25% Solar Shield Boost!',
    hitToast: '-20% Debris Impact!',
    repairedToast: 'Satellite Online! Beam Active ✓',
    controlsHint: 'WASD / Arrows: Steer & Thrust · Q/E or Space: Boost · Drag sky: Peek',
    touchLeft: '◀ Left',
    touchRight: 'Right ▶',
    touchBoost: '⚡ Boost',
    touchThrust: '🚀 Thrust',
    victoryTitle: 'All 4 Orbital Relays Connected!',
    victoryDesc: 'Every satellite now beams digital school lessons and early cyclone & flood warnings down to rural valley communities.',
    claimBtn: 'Claim 30 Dream Stars ⭐',
    playAgainBtn: 'Play Again',
    stemBadge: 'Orbital 3D Navigator',
    heartBadge: 'Signal Lifesaver'
  },
  my: {
    title: '3D ဂြိုဟ်ပတ်လမ်း ဆက်သွယ်ရေး ကယ်ဆယ်ရေး',
    exit: 'ပင်မစာမျက်နှာသို့',
    speak: 'နားထောင်မည်',
    objective: 'ပယင်းရောင် ဂြိုဟ်တုတစ်ခုစီအနီးတွင် ၁.၅ စက္ကန့်နေ၍ အချက်ပြလှိုင်း ချိတ်ဆက်ပေးပါ။ အာကာသအမှိုက်များကို ရှောင်ရှားပြီး ဆိုလာကွင်းများမှ ဒိုင်းအားဖြည့်ပါ။',
    satLabel: 'ဂြိုဟ်တု',
    shieldLabel: 'ဒိုင်းအား',
    radarLabel: 'ပတ်လမ်း ရေဒါ',
    lockText: 'အချက်ပြလှိုင်း ချိတ်ဆက်နေသည်...',
    ringToast: '+25% ဆိုလာဒိုင်းအား တိုးလာပြီ!',
    hitToast: '-20% ကျောက်တုံး ထိမှန်သည်!',
    repairedToast: 'ဂြိုဟ်တု ချိတ်ဆက်ပြီးပြီ! ✓',
    controlsHint: 'WASD / မြှားခလုတ်များ: မောင်းနှင်ရန် · Q/E သို့ Space: အရှိန်မြှင့် · ဆွဲကြည့်ရန်',
    touchLeft: '◀ ဘယ်',
    touchRight: 'ညာ ▶',
    touchBoost: '⚡ အရှိန်',
    touchThrust: '🚀 မောင်း',
    victoryTitle: 'ဂြိုဟ်တု ၄ လုံးလုံး ချိတ်ဆက်ပြီးပါပြီ!',
    victoryDesc: 'ယခုအခါ ဝေးလံခေါင်သီသော တောင်ကြားကျေးရွာများသို့ ဒစ်ဂျစ်တယ်စာသင်ခန်း သင်ခန်းစာများနှင့် မုန်တိုင်း/ရေကြီးမှု ကြိုတင်သတိပေးချက်များ ပေးပို့နိုင်ပါပြီ။',
    claimBtn: 'အိပ်မက်ကြယ် ၃၀ ပွင့် ရယူမည် ⭐',
    playAgainBtn: 'ထပ်မံကစားမည်',
    stemBadge: 'Orbital 3D Navigator',
    heartBadge: 'Signal Lifesaver'
  }
};

const STYLES = `
  .bp-or3-root {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Myanmar", sans-serif;
    background: #050a14;
    color: #f8fafc;
    border: 1px solid #26354d;
    border-radius: 18px;
    padding: 14px;
    max-width: 960px;
    margin: 0 auto;
    box-sizing: border-box;
    user-select: none;
    -webkit-user-select: none;
  }
  .bp-or3-root * { box-sizing: border-box; }
  .bp-or3-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 10px;
  }
  .bp-or3-title {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 700;
    color: #38bdf8;
  }
  .bp-or3-btn {
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid #475569;
    border-radius: 10px;
    padding: 7px 12px;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .bp-or3-btn:hover { background: #334155; border-color: #64748b; }
  .bp-or3-btn.claim { background: #16a34a; border-color: #4ade80; color: #fff; font-size: 0.95rem; padding: 10px 18px; }
  .bp-or3-btn.claim:hover { background: #15803d; }
  .bp-or3-obj {
    background: #0f172a;
    border: 1px solid #26354d;
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 0.84rem;
    color: #cbd5e1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 10px;
  }
  .bp-or3-stage {
    position: relative;
    width: 100%;
    height: 430px;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid #1e293b;
    background: #020617;
  }
  @media (max-width: 640px) {
    .bp-or3-stage { height: 380px; }
  }
  .bp-or3-gl {
    display: block;
    width: 100%;
    height: 100%;
    touch-action: none;
    cursor: grab;
  }
  .bp-or3-gl:active { cursor: grabbing; }
  .bp-or3-hud-top {
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    pointer-events: none;
    gap: 8px;
  }
  .bp-or3-stats {
    display: flex;
    flex-direction: column;
    gap: 6px;
    background: rgba(15, 23, 42, 0.78);
    backdrop-filter: blur(4px);
    border: 1px solid rgba(71, 85, 105, 0.65);
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 0.84rem;
  }
  .bp-or3-bar-bg {
    width: 120px;
    height: 8px;
    background: #020617;
    border-radius: 999px;
    overflow: hidden;
    border: 1px solid #334155;
  }
  .bp-or3-bar-fill {
    height: 100%;
    background: #22c55e;
    transition: width 0.15s;
  }
  .bp-or3-radar-box {
    background: rgba(15, 23, 42, 0.78);
    border: 1px solid rgba(56, 189, 248, 0.45);
    border-radius: 12px;
    padding: 5px;
    text-align: center;
  }
  .bp-or3-radar { display: block; width: 88px; height: 88px; }
  .bp-or3-radar-lbl { font-size: 0.62rem; color: #7dd3fc; font-weight: 700; letter-spacing: 0.04em; }
  .bp-or3-status-pill {
    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(15, 23, 42, 0.88);
    border: 1px solid #38bdf8;
    border-radius: 999px;
    padding: 5px 14px;
    font-size: 0.82rem;
    font-weight: 700;
    color: #e0f2fe;
    pointer-events: none;
    display: none;
    white-space: nowrap;
  }
  .bp-or3-touch-bar {
    position: absolute;
    bottom: 12px;
    left: 12px;
    right: 12px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    pointer-events: none;
  }
  .bp-or3-touch-grp {
    display: flex;
    gap: 8px;
    pointer-events: auto;
  }
  .bp-or3-tbtn {
    background: rgba(15, 23, 42, 0.72);
    border: 1.5px solid rgba(56, 189, 248, 0.55);
    color: #f8fafc;
    border-radius: 14px;
    padding: 12px 14px;
    font-size: 0.84rem;
    font-weight: 700;
    cursor: pointer;
    touch-action: none;
    min-width: 68px;
    text-align: center;
  }
  .bp-or3-tbtn:active, .bp-or3-tbtn.pressed {
    background: rgba(2, 132, 199, 0.85);
    border-color: #7dd3fc;
  }
  .bp-or3-victory {
    position: absolute;
    inset: 0;
    background: rgba(2, 6, 23, 0.72);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .bp-or3-victory-card {
    background: #0f172a;
    border: 1.5px solid #22c55e;
    border-radius: 16px;
    padding: 18px 20px;
    max-width: 480px;
    text-align: center;
  }
  .bp-or3-hint {
    margin-top: 8px;
    font-size: 0.78rem;
    color: #94a3b8;
    text-align: center;
  }
`;

// Minimal 4x4 Matrix Math (column-major for WebGL)
function mat4Identity() {
  return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
}
function mat4Mul(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}
function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0
  ]);
}
function mat4LookAt(eye, center, up) {
  let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len; zy /= len; zz /= len;
  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len; xy /= len; xz /= len;
  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;
  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1
  ]);
}
function mat4Transform(pos, rotY, rotX, rotZ, scale) {
  const sx = Math.sin(rotX), cx = Math.cos(rotX);
  const sy = Math.sin(rotY), cy = Math.cos(rotY);
  const sz = Math.sin(rotZ), cz = Math.cos(rotZ);
  const rx = new Float32Array([1,0,0,0, 0,cx,sx,0, 0,-sx,cx,0, 0,0,0,1]);
  const ry = new Float32Array([cy,0,-sy,0, 0,1,0,0, sy,0,cy,0, 0,0,0,1]);
  const rz = new Float32Array([cz,sz,0,0, -sz,cz,0,0, 0,0,1,0, 0,0,0,1]);
  const sc = new Float32Array([scale[0],0,0,0, 0,scale[1],0,0, 0,0,scale[2],0, 0,0,0,1]);
  const m = mat4Mul(ry, mat4Mul(rx, mat4Mul(rz, sc)));
  m[12] = pos[0]; m[13] = pos[1]; m[14] = pos[2];
  return m;
}

// Procedural Flat-Shaded Low-Poly Mesh Builders
function buildMeshFromTris(tris) {
  // tris: array of { a:[x,y,z], b:[x,y,z], c:[x,y,z], color:[r,g,b] }
  const count = tris.length * 3;
  const pos = new Float32Array(count * 3);
  const norm = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  let p = 0;
  for (const t of tris) {
    const ux = t.b[0] - t.a[0], uy = t.b[1] - t.a[1], uz = t.b[2] - t.a[2];
    const vx = t.c[0] - t.a[0], vy = t.c[1] - t.a[1], vz = t.c[2] - t.a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    const verts = [t.a, t.b, t.c];
    for (const v of verts) {
      pos[p] = v[0]; pos[p + 1] = v[1]; pos[p + 2] = v[2];
      norm[p] = nx; norm[p + 1] = ny; norm[p + 2] = nz;
      col[p] = t.color[0]; col[p + 1] = t.color[1]; col[p + 2] = t.color[2];
      p += 3;
    }
  }
  return { pos, norm, col, count };
}

function createPlanetMesh() {
  // Subdivided octahedron (level 2 = 128 facets) with continent vs ocean colors
  let faces = [
    [[0,1,0],[0,0,1],[1,0,0]], [[0,1,0],[1,0,0],[0,0,-1]],
    [[0,1,0],[0,0,-1],[-1,0,0]], [[0,1,0],[-1,0,0],[0,0,1]],
    [[0,-1,0],[1,0,0],[0,0,1]], [[0,-1,0],[0,0,-1],[1,0,0]],
    [[0,-1,0],[-1,0,0],[0,0,-1]], [[0,-1,0],[0,0,1],[-1,0,0]]
  ];
  const normV = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0]/l, v[1]/l, v[2]/l]; };
  const mid = (a, b) => normV([(a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2]);
  for (let s = 0; s < 2; s++) {
    const next = [];
    for (const [a, b, c] of faces) {
      const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
      next.push([a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]);
    }
    faces = next;
  }
  const tris = faces.map(([a, b, c]) => {
    const mx = (a[0]+b[0]+c[0])/3, my = (a[1]+b[1]+c[1])/3, mz = (a[2]+b[2]+c[2])/3;
    const n = Math.sin(mx * 4.2 + 0.5) * Math.cos(my * 3.8) + Math.sin(mz * 4.7 - 0.3) * 0.65;
    const isLand = n > 0.16;
    const color = Math.abs(my) > 0.85 ? [0.88, 0.95, 1.0] : (isLand ? [0.16, 0.74, 0.38] : [0.07, 0.48, 0.85]);
    return { a, b, c, color };
  });
  return buildMeshFromTris(tris);
}

function addBoxTris(tris, cx, cy, cz, hx, hy, hz, color) {
  const v = [
    [cx-hx, cy-hy, cz+hz], [cx+hx, cy-hy, cz+hz], [cx+hx, cy+hy, cz+hz], [cx-hx, cy+hy, cz+hz],
    [cx-hx, cy-hy, cz-hz], [cx+hx, cy-hy, cz-hz], [cx+hx, cy+hy, cz-hz], [cx-hx, cy+hy, cz-hz]
  ];
  const q = [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];
  for (const [i0,i1,i2,i3] of q) {
    tris.push({ a: v[i0], b: v[i1], c: v[i2], color });
    tris.push({ a: v[i0], b: v[i2], c: v[i3], color });
  }
}

function createSatelliteMesh() {
  const tris = [];
  // Central bus + left/right solar wings + antenna dish
  addBoxTris(tris, 0, 0, 0, 0.28, 0.28, 0.28, [0.85, 0.88, 0.94]);
  addBoxTris(tris, -0.95, 0, 0, 0.52, 0.04, 0.24, [0.14, 0.45, 0.92]);
  addBoxTris(tris, 0.95, 0, 0, 0.52, 0.04, 0.24, [0.14, 0.45, 0.92]);
  addBoxTris(tris, 0, 0.36, 0, 0.12, 0.1, 0.12, [0.95, 0.72, 0.15]);
  return buildMeshFromTris(tris);
}

function createCraftMesh() {
  const tris = [];
  const nose = [0, 0.02, -0.95], left = [-0.62, -0.1, 0.55], right = [0.62, -0.1, 0.55];
  const top = [0, 0.34, 0.2], bot = [0, -0.22, 0.25];
  const bodyCol = [0.92, 0.96, 1.0], wingCol = [0.22, 0.74, 0.97], tailCol = [0.98, 0.75, 0.14];
  tris.push({ a: nose, b: left, c: top, color: bodyCol });
  tris.push({ a: nose, b: top, c: right, color: bodyCol });
  tris.push({ a: nose, b: bot, c: left, color: wingCol });
  tris.push({ a: nose, b: right, c: bot, color: wingCol });
  tris.push({ a: left, b: bot, c: top, color: tailCol });
  tris.push({ a: top, b: bot, c: right, color: tailCol });
  // Twin side pods
  addBoxTris(tris, -0.45, -0.02, 0.25, 0.12, 0.08, 0.28, [0.1, 0.55, 0.85]);
  addBoxTris(tris, 0.45, -0.02, 0.25, 0.12, 0.08, 0.28, [0.1, 0.55, 0.85]);
  return buildMeshFromTris(tris);
}

function createAsteroidMesh() {
  const raw = [
    [0, 0.95, 0], [0.85, 0.1, 0.35], [0.25, -0.15, 0.9], [-0.8, 0.2, 0.4],
    [-0.3, -0.1, -0.88], [0.75, 0.15, -0.55], [0, -0.92, 0]
  ];
  const idx = [
    [0,2,1],[0,1,5],[0,5,4],[0,4,3],[0,3,2],
    [6,1,2],[6,5,1],[6,4,5],[6,3,4],[6,2,3]
  ];
  return buildMeshFromTris(idx.map(([a,b,c], k) => ({
    a: raw[a], b: raw[b], c: raw[c],
    color: k % 2 ? [0.58, 0.42, 0.35] : [0.46, 0.34, 0.28]
  })));
}

function createRingMesh() {
  const tris = [];
  const segs = 12, R = 1.05, r = 0.11;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const c0 = Math.cos(a0), s0 = Math.sin(a0);
    const c1 = Math.cos(a1), s1 = Math.sin(a1);
    const p0i = [c0*(R-r), s0*(R-r), 0], p0o = [c0*(R+r), s0*(R+r), 0];
    const p1i = [c1*(R-r), s1*(R-r), 0], p1o = [c1*(R+r), s1*(R+r), 0];
    const p0f = [c0*R, s0*R, r], p1f = [c1*R, s1*R, r];
    const p0b = [c0*R, s0*R, -r], p1b = [c1*R, s1*R, -r];
    const col1 = [0.18, 0.85, 0.96], col2 = [0.98, 0.82, 0.2];
    tris.push({ a: p0i, b: p0f, c: p1i, color: col1 }, { a: p1i, b: p0f, c: p1f, color: col1 });
    tris.push({ a: p0f, b: p0o, c: p1f, color: col2 }, { a: p1f, b: p0o, c: p1o, color: col2 });
    tris.push({ a: p0o, b: p0b, c: p1o, color: col1 }, { a: p1o, b: p0b, c: p1b, color: col1 });
    tris.push({ a: p0b, b: p0i, c: p1b, color: col2 }, { a: p1b, b: p0i, c: p1i, color: col2 });
  }
  return buildMeshFromTris(tris);
}

function createUnitBeamMesh() {
  const tris = [];
  // Unit prism along +Z from 0 to 1
  addBoxTris(tris, 0, 0, 0.5, 0.06, 0.06, 0.5, [1, 1, 1]);
  return buildMeshFromTris(tris);
}

function createThrusterMesh() {
  const tris = [];
  const tip = [0, 0, 1.0];
  const r = 0.22;
  const pts = [[r, 0, 0], [0, r, 0], [-r, 0, 0], [0, -r, 0]];
  for (let i = 0; i < 4; i++) {
    const a = pts[i], b = pts[(i + 1) % 4];
    tris.push({ a, b, c: tip, color: [0.22, 0.88, 1.0] });
  }
  return buildMeshFromTris(tris);
}

export function mountMission(container, sdk = {}) {
  let lang = sdk.lang === 'my' ? 'my' : 'en';
  let unmounted = false;
  let rafId = null;
  let gl = null;
  let loseCtxExt = null;

  const state = {
    won: false,
    mistakeCount: 0,
    lastError: null,
    shield: 100,
    invuln: 0,
    earthRot: 0,
    toast: '',
    toastTimer: 0,
    craft: { x: 0, y: 0.3, z: 10.2, yaw: Math.PI * 0.5, pitch: 0, speed: 2.2 },
    peekYaw: 0,
    peekPitch: 0,
    dragging: false,
    lastPtr: null,
    keys: new Set(),
    touch: { left: false, right: false, thrust: false, boost: false },
    sats: [],
    debris: [],
    rings: []
  };

  function initEntities() {
    state.won = false;
    state.shield = 100;
    state.invuln = 0;
    state.toast = '';
    state.toastTimer = 0;
    state.craft = { x: 0, y: 0.3, z: 10.2, yaw: Math.PI * 0.5, pitch: 0, speed: 2.2 };
    state.peekYaw = 0;
    state.peekPitch = 0;

    state.sats = [0, 1, 2, 3].map((i) => {
      const ang = (i / 4) * Math.PI * 2 + 0.45;
      const r = 9.2 + (i % 2) * 1.4;
      return {
        id: i,
        angle: ang,
        radius: r,
        yBase: (i % 2 === 0 ? 0.9 : -0.8),
        x: Math.cos(ang) * r,
        y: (i % 2 === 0 ? 0.9 : -0.8),
        z: Math.sin(ang) * r,
        repaired: false,
        lockProgress: 0,
        spin: i * 1.1
      };
    });

    state.debris = Array.from({ length: 6 }, (_, i) => {
      const ang = (i / 6) * Math.PI * 2 + 0.2;
      const r = 7.4 + (i % 3) * 1.8;
      return {
        angle: ang,
        radius: r,
        orbitSpeed: (i % 2 === 0 ? 0.18 : -0.15),
        y: ((i % 3) - 1) * 1.1,
        x: Math.cos(ang) * r,
        z: Math.sin(ang) * r,
        rot: i * 0.8
      };
    });

    state.rings = Array.from({ length: 4 }, (_, i) => {
      const ang = (i / 4) * Math.PI * 2 + 0.95;
      const r = 8.4 + (i % 2) * 2.1;
      return {
        angle: ang,
        x: Math.cos(ang) * r,
        y: (i % 2 === 0 ? -0.4 : 0.7),
        z: Math.sin(ang) * r,
        cooldown: 0,
        rot: 0
      };
    });
  }
  initEntities();

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-mission-style', 'orbital_rescue_3d');
  styleEl.textContent = STYLES;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.className = 'bp-or3-root';
  container.innerHTML = '';
  container.appendChild(root);

  if (sdk.ai) {
    sdk.ai.registerContext({
      missionId: 'orbital_rescue_3d',
      title: {
        en: '3D Orbital Relay Rescue',
        my: '3D ဂြိုဟ်ပတ်လမ်း ဆက်သွယ်ရေး ကယ်ဆယ်ရေး'
      },
      goal: {
        en: 'Pilot your 3D rescue craft in orbit to lock signal beams onto all 4 offline relay satellites while avoiding space debris.',
        my: '3D အာကာသပတ်လမ်းထဲတွင် ကယ်ဆယ်ရေးယာဉ်ကို မောင်းနှင်၍ ဂြိုဟ်တု ၄ လုံးလုံးကို အချက်ပြလှိုင်း ပြန်လည်ချိတ်ဆက်ပေးပါ။'
      },
      scienceConcept: {
        en: 'Communications satellites orbit Earth along curved trajectories; staying within line-of-sight lock range enables directional microwave/optical relay alignment.',
        my: 'ဆက်သွယ်ရေးဂြိုဟ်တုများသည် ကမ္ဘာပတ်လမ်းအတွင်း လှည့်ပတ်နေကြပြီး အကွာအဝေးအတွင်း ချိန်ညှိနိုင်မှသာ မြေပြင်သို့ အချက်ပြလှိုင်း ပေးပို့နိုင်သည်။'
      },
      hintTier1: {
        en: 'Use the top-right Orbital Radar: amber dots show offline satellites, red dots show drifting debris, and cyan squares show shield rings.',
        my: 'ညာဘက်အပေါ်ရှိ ရေဒါကို ကြည့်ပါ- ပယင်းရောင်အစက်များမှာ ပြုပြင်ရမည့် ဂြိုဟ်တုများဖြစ်ပြီး အနီရောင်မှာ အာကာသအမှိုက်များ ဖြစ်သည်။'
      },
      hintTier2: {
        en: 'Hold position near an amber satellite for 1.5 seconds until its signal lock bar reaches 100% and turns emerald green.',
        my: 'ပယင်းရောင်ဂြိုဟ်တုအနီးတွင် ၁.၅ စက္ကန့်ခန့် တည်ငြိမ်စွာနေ၍ အချက်ပြလှိုင်း 100% အစိမ်းရောင်ပြောင်းသည်အထိ ချိတ်ဆက်ပါ။'
      },
      realWorld: {
        en: 'Relay satellites deliver storm early warnings and offline-capable educational broadcasts to mountainous and flood-prone valleys.',
        my: 'ဂြိုဟ်တုဆက်သွယ်ရေးစနစ်များက ဝေးလံသောတောင်တန်းဒေသများသို့ မုန်တိုင်းသတိပေးချက်နှင့် ပညာရေးအချက်အလက်များ ပေးပို့ကူညီပေးသည်။'
      },
      mistakes: {
        debris_impact: {
          en: 'Space debris hits drop shields by 20%. Use Q/E altitude boost or steer around red dots on the radar, and fly through cyan solar rings to recharge.',
          my: 'အာကာသကျောက်တုံးနှင့် တိုက်မိပါက ဒိုင်းအား 20% ကျဆင်းသည်။ ရေဒါရှိ အနီစက်များကို ရှောင်ပြီး စိမ်းပြာရောင်ဆိုလာကွင်းများမှ ဒိုင်းပြန်ဖြည့်ပါ။'
        }
      }
    });
  }

  const t = () => COPY[lang] || COPY.en;
  const playSound = (type) => { try { sdk.playSound?.(type); } catch (_) {} };
  const speak = (text, btn) => { try { sdk.speakText?.(text, btn); } catch (_) {} };

  const onKeyDown = (e) => {
    if (unmounted || state.won) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
    state.keys.add(e.key.toLowerCase());
  };
  const onKeyUp = (e) => {
    state.keys.delete(e.key.toLowerCase());
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  let dom = {};
  let glRes = null;

  function buildShell() {
    root.innerHTML = `
      <div class="bp-or3-header">
        <h2 class="bp-or3-title" data-title></h2>
        <button type="button" class="bp-or3-btn" data-action="exit"></button>
      </div>
      <div class="bp-or3-obj">
        <span data-obj-text></span>
        <button type="button" class="bp-or3-btn" data-action="speak"></button>
      </div>
      <div class="bp-or3-stage">
        <canvas class="bp-or3-gl"></canvas>
        <div class="bp-or3-hud-top">
          <div class="bp-or3-stats" data-stats></div>
          <div class="bp-or3-radar-box">
            <canvas class="bp-or3-radar" width="88" height="88"></canvas>
            <div class="bp-or3-radar-lbl" data-radar-lbl></div>
          </div>
        </div>
        <div class="bp-or3-status-pill" data-status-pill></div>
        <div data-stage-overlay></div>
      </div>
      <div class="bp-or3-hint" data-hint></div>
    `;

    root.querySelector('[data-action="exit"]').addEventListener('click', () => {
      playSound('tap');
      sdk.exitToHub?.();
    });
    root.querySelector('[data-action="speak"]').addEventListener('click', (e) => {
      playSound('tap');
      speak(t().objective, e.currentTarget);
    });

    const glCanvas = root.querySelector('.bp-or3-gl');
    glCanvas.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      state.lastPtr = { x: e.clientX, y: e.clientY };
    });
    glCanvas.addEventListener('pointermove', (e) => {
      if (!state.dragging || !state.lastPtr) return;
      const dx = e.clientX - state.lastPtr.x;
      const dy = e.clientY - state.lastPtr.y;
      state.lastPtr = { x: e.clientX, y: e.clientY };
      state.peekYaw = Math.max(-1.2, Math.min(1.2, state.peekYaw - dx * 0.006));
      state.peekPitch = Math.max(-0.5, Math.min(0.6, state.peekPitch + dy * 0.005));
    });
    const endDrag = () => { state.dragging = false; state.lastPtr = null; };
    glCanvas.addEventListener('pointerup', endDrag);
    glCanvas.addEventListener('pointercancel', endDrag);

    dom = {
      glCanvas,
      radarCanvas: root.querySelector('.bp-or3-radar'),
      statusPill: root.querySelector('[data-status-pill]'),
      overlay: root.querySelector('[data-stage-overlay]'),
      stats: root.querySelector('[data-stats]')
    };
  }

  function renderOverlay() {
    if (unmounted) return;
    const copy = t();
    const repairedCount = state.sats.filter((s) => s.repaired).length;

    root.querySelector('[data-title]').textContent = `🛰️ ${copy.title}`;
    root.querySelector('[data-action="exit"]').textContent = `← ${copy.exit}`;
    root.querySelector('[data-obj-text]').textContent = copy.objective;
    root.querySelector('[data-action="speak"]').textContent = `🔊 ${copy.speak}`;
    root.querySelector('[data-radar-lbl]').textContent = copy.radarLabel;
    root.querySelector('[data-hint]').textContent = copy.controlsHint;

    dom.stats.innerHTML = `
      <div>🛰️ ${copy.satLabel}: <strong data-sat-count>${repairedCount} / 4</strong></div>
      <div>🛡️ ${copy.shieldLabel}: <strong data-shield-pct>${Math.round(state.shield)}%</strong></div>
      <div class="bp-or3-bar-bg"><div class="bp-or3-bar-fill" data-shield-bar style="width:${state.shield}%;"></div></div>
    `;
    dom.satCount = dom.stats.querySelector('[data-sat-count]');
    dom.shieldPct = dom.stats.querySelector('[data-shield-pct]');
    dom.shieldBar = dom.stats.querySelector('[data-shield-bar]');

    if (!state.won) {
      dom.overlay.innerHTML = `
        <div class="bp-or3-touch-bar">
          <div class="bp-or3-touch-grp">
            <button type="button" class="bp-or3-tbtn" data-touch="left">${copy.touchLeft}</button>
            <button type="button" class="bp-or3-tbtn" data-touch="right">${copy.touchRight}</button>
          </div>
          <div class="bp-or3-touch-grp">
            <button type="button" class="bp-or3-tbtn" data-touch="boost">${copy.touchBoost}</button>
            <button type="button" class="bp-or3-tbtn" data-touch="thrust">${copy.touchThrust}</button>
          </div>
        </div>
      `;
      dom.overlay.querySelectorAll('[data-touch]').forEach((btn) => {
        const key = btn.getAttribute('data-touch');
        const setPressed = (val) => {
          state.touch[key] = val;
          btn.classList.toggle('pressed', val);
        };
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          btn.setPointerCapture?.(e.pointerId);
          setPressed(true);
        });
        btn.addEventListener('pointerup', () => setPressed(false));
        btn.addEventListener('pointercancel', () => setPressed(false));
      });
    } else {
      dom.overlay.innerHTML = `
        <div class="bp-or3-victory">
          <div class="bp-or3-victory-card">
            <h3 style="margin:0 0 8px; color:#4ade80; font-size:1.25rem;">🎉 ${copy.victoryTitle}</h3>
            <p style="margin:0 0 14px; color:#e2e8f0; font-size:0.9rem; line-height:1.5;">${copy.victoryDesc}</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center;">
              <button type="button" class="bp-or3-btn claim" data-action="claim">${copy.claimBtn}</button>
              <button type="button" class="bp-or3-btn" data-action="play-again">↻ ${copy.playAgainBtn}</button>
            </div>
          </div>
        </div>
      `;
      dom.overlay.querySelector('[data-action="claim"]').addEventListener('click', () => {
        playSound('celebrate');
        sdk.completeMission?.({
          stars: 30,
          stemBadge: 'Orbital 3D Navigator',
          heartBadge: 'Signal Lifesaver'
        });
      });
      dom.overlay.querySelector('[data-action="play-again"]').addEventListener('click', () => {
        playSound('tap');
        initEntities();
        renderOverlay();
      });
    }
  }

  function initWebGL() {
    const canvas = dom.glCanvas;
    if (!canvas) return;
    canvas.width = canvas.clientWidth || 720;
    canvas.height = canvas.clientHeight || 430;
    gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) return;
    loseCtxExt = gl.getExtension('WEBGL_lose_context');

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vsMesh = `
      attribute vec3 aPos, aNorm, aCol;
      uniform mat4 uMvp, uModel;
      varying vec3 vNorm, vCol;
      void main() {
        gl_Position = uMvp * vec4(aPos, 1.0);
        vNorm = mat3(uModel) * aNorm;
        vCol = aCol;
      }
    `;
    const fsMesh = `
      precision mediump float;
      varying vec3 vNorm, vCol;
      uniform vec3 uTint, uEmissive, uLightDir;
      void main() {
        float diff = max(dot(normalize(vNorm), normalize(uLightDir)), 0.0);
        vec3 lit = vCol * uTint * (0.34 + 0.78 * diff) + uEmissive;
        gl_FragColor = vec4(lit, 1.0);
      }
    `;
    const vsStars = `
      attribute vec3 aPos;
      uniform mat4 uVp;
      void main() {
        gl_Position = uVp * vec4(aPos, 1.0);
        gl_PointSize = 2.2;
      }
    `;
    const fsStars = `
      precision mediump float;
      void main() { gl_FragColor = vec4(0.85, 0.92, 1.0, 0.85); }
    `;

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsMesh));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsMesh));
    gl.linkProgram(prog);

    const starProg = gl.createProgram();
    gl.attachShader(starProg, compile(gl.VERTEX_SHADER, vsStars));
    gl.attachShader(starProg, compile(gl.FRAGMENT_SHADER, fsStars));
    gl.linkProgram(starProg);

    const upload = (mesh) => {
      const makeBuf = (arr) => {
        const b = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
        return b;
      };
      return {
        pos: makeBuf(mesh.pos),
        norm: makeBuf(mesh.norm),
        col: makeBuf(mesh.col),
        count: mesh.count
      };
    };

    const starCoords = new Float32Array(260 * 3);
    for (let i = 0; i < 260; i++) {
      const th = i * 2.39996;
      const ph = Math.acos(1 - 2 * ((i + 0.5) / 260));
      const r = 42;
      starCoords[i*3] = r * Math.sin(ph) * Math.cos(th);
      starCoords[i*3+1] = r * Math.cos(ph);
      starCoords[i*3+2] = r * Math.sin(ph) * Math.sin(th);
    }
    const starBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
    gl.bufferData(gl.ARRAY_BUFFER, starCoords, gl.STATIC_DRAW);

    glRes = {
      prog,
      starProg,
      starBuf,
      starCount: 260,
      loc: {
        aPos: gl.getAttribLocation(prog, 'aPos'),
        aNorm: gl.getAttribLocation(prog, 'aNorm'),
        aCol: gl.getAttribLocation(prog, 'aCol'),
        uMvp: gl.getUniformLocation(prog, 'uMvp'),
        uModel: gl.getUniformLocation(prog, 'uModel'),
        uTint: gl.getUniformLocation(prog, 'uTint'),
        uEmissive: gl.getUniformLocation(prog, 'uEmissive'),
        uLightDir: gl.getUniformLocation(prog, 'uLightDir'),
        sPos: gl.getAttribLocation(starProg, 'aPos'),
        sVp: gl.getUniformLocation(starProg, 'uVp')
      },
      meshes: {
        planet: upload(createPlanetMesh()),
        sat: upload(createSatelliteMesh()),
        craft: upload(createCraftMesh()),
        debris: upload(createAsteroidMesh()),
        ring: upload(createRingMesh()),
        beam: upload(createUnitBeamMesh()),
        thruster: upload(createThrusterMesh())
      }
    };

    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0.015, 0.03, 0.08, 1.0);
  }

  function drawMesh(buf, vp, model, tint, emissive) {
    const l = glRes.loc;
    const mvp = mat4Mul(vp, model);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf.pos);
    gl.enableVertexAttribArray(l.aPos);
    gl.vertexAttribPointer(l.aPos, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, buf.norm);
    gl.enableVertexAttribArray(l.aNorm);
    gl.vertexAttribPointer(l.aNorm, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, buf.col);
    gl.enableVertexAttribArray(l.aCol);
    gl.vertexAttribPointer(l.aCol, 3, gl.FLOAT, false, 0, 0);

    gl.uniformMatrix4fv(l.uMvp, false, mvp);
    gl.uniformMatrix4fv(l.uModel, false, model);
    gl.uniform3fv(l.uTint, tint);
    gl.uniform3fv(l.uEmissive, emissive);
    gl.drawArrays(gl.TRIANGLES, 0, buf.count);
  }

  function drawBeamBetween(vp, a, b, thickness, emissive) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz) || 0.001;
    const yaw = Math.atan2(dx, dz);
    const pitch = -Math.asin(Math.max(-1, Math.min(1, dy / len)));
    const model = mat4Transform(a, yaw, pitch, 0, [thickness, thickness, len]);
    drawMesh(glRes.meshes.beam, vp, model, [1, 1, 1], emissive);
  }

  function showToast(msg) {
    state.toast = msg;
    state.toastTimer = 1.6;
  }

  function updateSim(dt, nowSec) {
    state.earthRot += dt * 0.14;
    if (state.invuln > 0) state.invuln = Math.max(0, state.invuln - dt);
    if (state.toastTimer > 0) state.toastTimer = Math.max(0, state.toastTimer - dt);

    if (!state.dragging) {
      state.peekYaw *= Math.max(0, 1 - dt * 5);
      state.peekPitch *= Math.max(0, 1 - dt * 5);
    }

    // Update orbital debris & rings
    for (const d of state.debris) {
      d.angle += d.orbitSpeed * dt;
      d.x = Math.cos(d.angle) * d.radius;
      d.z = Math.sin(d.angle) * d.radius;
      d.rot += dt * 0.9;
    }
    for (const rg of state.rings) {
      rg.rot += dt * 1.4;
      if (rg.cooldown > 0) rg.cooldown = Math.max(0, rg.cooldown - dt);
    }
    for (const s of state.sats) {
      s.spin += dt * 0.55;
      s.y = s.yBase + Math.sin(nowSec * 1.4 + s.id) * 0.28;
    }

    if (state.won) return;

    const c = state.craft;
    const k = state.keys;
    const turnInput =
      (k.has('a') || k.has('arrowleft') || state.touch.left ? 1 : 0) -
      (k.has('d') || k.has('arrowright') || state.touch.right ? 1 : 0);
    c.yaw += turnInput * 2.15 * dt;

    const thrustInput =
      (k.has('w') || k.has('arrowup') || state.touch.thrust ? 1 : 0) -
      (k.has('s') || k.has('arrowdown') ? 1 : 0);
    const boosting = k.has(' ') || k.has('q') || k.has('e') || state.touch.boost;
    const targetSpeed = boosting ? 5.6 : (thrustInput > 0 ? 4.2 : thrustInput < 0 ? -1.4 : 1.7);
    c.speed += (targetSpeed - c.speed) * Math.min(1, dt * 4.5);

    const climbInput = (k.has('q') ? 1 : 0) - (k.has('e') ? 1 : 0);
    if (climbInput !== 0) {
      c.y = Math.max(-3.0, Math.min(3.0, c.y + climbInput * 2.5 * dt));
    } else if (boosting) {
      c.y += (0 - c.y) * Math.min(1, dt * 1.2);
    }
    c.pitch = climbInput * 0.25;

    const fx = -Math.sin(c.yaw), fz = -Math.cos(c.yaw);
    c.x += fx * c.speed * dt;
    c.z += fz * c.speed * dt;

    // Keep craft in safe orbital band around Earth (r between 5.8 and 14.5)
    const r = Math.hypot(c.x, c.z) || 1;
    if (r < 5.8) {
      c.x = (c.x / r) * 5.8;
      c.z = (c.z / r) * 5.8;
    } else if (r > 14.5) {
      c.x = (c.x / r) * 14.5;
      c.z = (c.z / r) * 14.5;
    }

    // Satellite signal lock check (1.5s within range)
    let lockingSat = null;
    for (const s of state.sats) {
      if (s.repaired) continue;
      const dist = Math.hypot(c.x - s.x, c.y - s.y, c.z - s.z);
      if (dist < (s.lockProgress > 0 ? 3.4 : 2.7)) {
        lockingSat = s;
        s.lockProgress += dt;
        if (s.lockProgress >= 1.5) {
          s.repaired = true;
          s.lockProgress = 1.5;
          const repNow = state.sats.filter((sat) => sat.repaired).length;
          sdk.ai?.reportState({ stage: repNow + 1, lastError: null, mistakeCount: state.mistakeCount });
          playSound('success');
          showToast(t().repairedToast);
        }
      } else {
        s.lockProgress = Math.max(0, s.lockProgress - dt * 0.8);
      }
    }

    // Debris collision check
    if (state.invuln <= 0) {
      for (const d of state.debris) {
        if (Math.hypot(c.x - d.x, c.y - d.y, c.z - d.z) < 1.25) {
          state.shield = Math.max(20, state.shield - 20);
          state.invuln = 1.5;
          state.mistakeCount += 1;
          state.lastError = 'debris_impact';
          const repNow = state.sats.filter((sat) => sat.repaired).length;
          sdk.ai?.reportState({ stage: repNow + 1, lastError: state.lastError, mistakeCount: state.mistakeCount });
          playSound('warning');
          showToast(t().hitToast);
          break;
        }
      }
    }

    // Solar energy ring recharge check
    for (const rg of state.rings) {
      if (rg.cooldown <= 0 && Math.hypot(c.x - rg.x, c.y - rg.y, c.z - rg.z) < 1.55) {
        rg.cooldown = 5.0;
        state.shield = Math.min(100, state.shield + 25);
        c.speed = Math.max(c.speed, 5.2);
        playSound('tap');
        showToast(t().ringToast);
      }
    }

    // Update HUD DOM
    const rep = state.sats.filter((s) => s.repaired).length;
    if (dom.satCount) dom.satCount.textContent = `${rep} / 4`;
    if (dom.shieldPct) dom.shieldPct.textContent = `${Math.round(state.shield)}%`;
    if (dom.shieldBar) {
      dom.shieldBar.style.width = `${state.shield}%`;
      dom.shieldBar.style.background = state.shield > 40 ? '#22c55e' : '#f59e0b';
    }
    if (dom.statusPill) {
      if (lockingSat) {
        const pct = Math.min(100, Math.round((lockingSat.lockProgress / 1.5) * 100));
        dom.statusPill.textContent = `📡 ${t().lockText} ${pct}%`;
        dom.statusPill.style.display = 'block';
      } else if (state.toastTimer > 0) {
        dom.statusPill.textContent = state.toast;
        dom.statusPill.style.display = 'block';
      } else {
        dom.statusPill.style.display = 'none';
      }
    }

    if (rep === 4 && !state.won) {
      state.won = true;
      playSound('celebrate');
      renderOverlay();
    }
  }

  function renderWebGL(nowSec) {
    if (!gl || !glRes) return;
    const canvas = dom.glCanvas;
    if (canvas && (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) && canvas.clientWidth > 0) {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const aspect = canvas.width / (canvas.height || 1);
    const proj = mat4Perspective((56 * Math.PI) / 180, aspect, 0.2, 120);

    let eye, target;
    if (state.won) {
      const pan = nowSec * 0.28;
      eye = [Math.cos(pan) * 17.5, 6.2, Math.sin(pan) * 17.5];
      target = [0, 0, 0];
    } else {
      const c = state.craft;
      const camYaw = c.yaw + state.peekYaw;
      const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
      eye = [c.x - fx * 4.8, c.y + 2.0 + state.peekPitch * 3.0, c.z - fz * 4.8];
      target = [c.x + fx * 3.2, c.y * 0.6, c.z + fz * 3.2];
    }

    const view = mat4LookAt(eye, target, [0, 1, 0]);
    const vp = mat4Mul(proj, view);

    // Draw starfield
    gl.useProgram(glRes.starProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, glRes.starBuf);
    gl.enableVertexAttribArray(glRes.loc.sPos);
    gl.vertexAttribPointer(glRes.loc.sPos, 3, gl.FLOAT, false, 0, 0);
    gl.uniformMatrix4fv(glRes.loc.sVp, false, vp);
    gl.drawArrays(gl.POINTS, 0, glRes.starCount);

    // Draw 3D meshes
    gl.useProgram(glRes.prog);
    gl.uniform3fv(glRes.loc.uLightDir, [0.7, 0.55, 0.6]);

    // Central Earth Planet
    drawMesh(
      glRes.meshes.planet,
      vp,
      mat4Transform([0, 0, 0], state.earthRot, 0.15, 0, [4.2, 4.2, 4.2]),
      [1, 1, 1],
      [0.02, 0.05, 0.1]
    );

    // 4 Relay Satellites + Signal Beams
    const c = state.craft;
    for (const s of state.sats) {
      const tint = s.repaired ? [0.35, 1.0, 0.6] : [1.0, 0.72, 0.18];
      const em = s.repaired ? [0.05, 0.35, 0.18] : [0.28, 0.15, 0.0];
      drawMesh(
        glRes.meshes.sat,
        vp,
        mat4Transform([s.x, s.y, s.z], s.spin, 0.25, 0, [0.78, 0.78, 0.78]),
        tint,
        em
      );
      if (s.repaired) {
        const pulse = 0.25 + 0.25 * Math.sin(nowSec * 5 + s.id);
        drawBeamBetween(vp, [s.x, s.y, s.z], [0, 0, 0], 0.45, [0.05, 0.65 + pulse, 0.35]);
      } else if (s.lockProgress > 0 && !state.won) {
        drawBeamBetween(vp, [c.x, c.y, c.z], [s.x, s.y, s.z], 0.55, [0.15, 0.85, 1.0]);
      }
    }

    // 6 Drifting Debris Asteroids
    for (const d of state.debris) {
      drawMesh(
        glRes.meshes.debris,
        vp,
        mat4Transform([d.x, d.y, d.z], d.rot, d.rot * 0.7, 0, [0.68, 0.68, 0.68]),
        [1, 1, 1],
        [0.08, 0.03, 0.02]
      );
    }

    // Glowing Solar Rings
    for (const rg of state.rings) {
      const active = rg.cooldown <= 0;
      drawMesh(
        glRes.meshes.ring,
        vp,
        mat4Transform([rg.x, rg.y, rg.z], rg.angle + Math.PI / 2, 0.2, rg.rot, [1.0, 1.0, 1.0]),
        active ? [1, 1, 1] : [0.35, 0.45, 0.55],
        active ? [0.05, 0.32, 0.42] : [0, 0, 0]
      );
    }

    // Player Rescue Craft (flash during invulnerability)
    if (!state.won && (state.invuln <= 0 || Math.floor(nowSec * 14) % 2 === 0)) {
      drawMesh(
        glRes.meshes.craft,
        vp,
        mat4Transform([c.x, c.y, c.z], c.yaw, c.pitch, 0, [0.88, 0.88, 0.88]),
        [1, 1, 1],
        c.speed > 3.2 ? [0.06, 0.22, 0.35] : [0.02, 0.06, 0.12]
      );
      const fx = -Math.sin(c.yaw), fz = -Math.cos(c.yaw);
      const flameLen = (c.speed > 3.2 ? 0.85 : 0.4) + 0.15 * Math.sin(nowSec * 32);
      drawMesh(
        glRes.meshes.thruster,
        vp,
        mat4Transform([c.x - fx * 0.45, c.y, c.z - fz * 0.45], c.yaw, c.pitch, 0, [0.75, 0.75, flameLen]),
        [1, 1, 1],
        c.speed > 3.2 ? [0.2, 0.85, 1.0] : [0.95, 0.65, 0.1]
      );
    }
  }

  function renderRadar() {
    const rc = dom.radarCanvas;
    if (!rc) return;
    const ctx = rc.getContext('2d');
    const w = rc.width, h = rc.height, cx = w / 2, cy = h / 2;
    const scale = 2.6;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, cx * 0.62, 0, Math.PI * 2);
    ctx.stroke();

    // Earth dot
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();

    // Rings (cyan)
    ctx.fillStyle = '#22d3ee';
    for (const rg of state.rings) {
      if (rg.cooldown > 0) continue;
      ctx.fillRect(cx + rg.x * scale - 1.5, cy + rg.z * scale - 1.5, 3, 3);
    }

    // Debris (red)
    ctx.fillStyle = '#ef4444';
    for (const d of state.debris) {
      ctx.beginPath();
      ctx.arc(cx + d.x * scale, cy + d.z * scale, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Satellites (amber or emerald)
    for (const s of state.sats) {
      ctx.fillStyle = s.repaired ? '#22c55e' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx + s.x * scale, cy + s.z * scale, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Craft position & heading arrow
    const c = state.craft;
    const px = cx + c.x * scale, py = cy + c.z * scale;
    const fx = -Math.sin(c.yaw), fz = -Math.cos(c.yaw);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + fx * 7, py + fz * 7);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  let lastTs = performance.now();
  function startLoop() {
    const tick = (now) => {
      if (unmounted) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      updateSim(dt, now / 1000);
      renderWebGL(now / 1000);
      renderRadar();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  buildShell();
  renderOverlay();
  initWebGL();
  startLoop();

  return {
    onLanguageChange(newLang) {
      lang = newLang === 'my' ? 'my' : 'en';
      renderOverlay();
    },
    unmount() {
      unmounted = true;
      sdk.ai?.clearContext();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      try { loseCtxExt?.loseContext(); } catch (_) {}
      gl = null;
      glRes = null;
      styleEl.remove();
      container.innerHTML = '';
    }
  };
}
