// An original mechanical watch, built entirely from code (no model files).
// The z axis of the watch points at the viewer. While the craft section scrolls, one camera move
// follows the watch from a single loose gear to the finished piece (see SHOTS and part()).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);

/* ---------- lighting: a small photo studio made of softboxes ---------- */
function studio(renderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x0b0f0d);
  const box = (w, h, x, y, z, power, color = 0xffffff) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  box(7, 3, 0, 7, 3, 9);
  box(2, 8, -7, 1, 3, 6);
  box(1.2, 8, 7, 0, 2, 7, 0xffe9c4);
  box(9, 1, 0, -6, 4, 2.2);
  box(4, 4, 2, 3, 9, 1.6);
  box(8, 6, 0, 0, -9, 0.8, 0xbfe8d4);
  box(7, 7, -8, 0.5, -3.6, 1.9, 0xfff4de); // lights the flat faces when the watch is turned side-on
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return env;
}

/* ---------- textures ---------- */
function canvasTexture(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const dialTexture = (day) =>
  canvasTexture(1024, (g, s) => {
    const c = s / 2;
    const sun = g.createConicGradient(0.4, c, c);
    for (let i = 0; i <= 16; i++) sun.addColorStop(i / 16, i % 2 ? '#063d29' : '#12794f');
    g.fillStyle = sun;
    g.fillRect(0, 0, s, s);
    const v = g.createRadialGradient(c, c, s * 0.15, c, c, c);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,12,8,.62)');
    g.fillStyle = v;
    g.fillRect(0, 0, s, s);

    g.strokeStyle = '#efe6cf';
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU;
      const r1 = i % 5 ? 0.478 : 0.47;
      g.lineWidth = i % 5 ? 2.5 : 5;
      g.beginPath();
      g.moveTo(c + Math.cos(a) * s * r1, c + Math.sin(a) * s * r1);
      g.lineTo(c + Math.cos(a) * s * 0.492, c + Math.sin(a) * s * 0.492);
      g.stroke();
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#f3ead2';
    g.font = '600 46px "Inter Tight Variable", Helvetica, Arial, sans-serif';
    g.letterSpacing = '5px';
    g.fillText('NOUPOUWO', c, s * 0.3);
    g.font = '500 23px "Inter Tight Variable", Helvetica, Arial, sans-serif';
    g.fillText('KIGALI', c, s * 0.345);

    // date window at six o'clock
    const w = 88, h = 66, y = s * 0.735;
    g.fillStyle = '#d9b873';
    g.fillRect(c - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12);
    g.fillStyle = '#f7f5ee';
    g.fillRect(c - w / 2, y - h / 2, w, h);
    g.fillStyle = '#0b1f17';
    g.letterSpacing = '0px';
    g.font = '650 50px "Inter Tight Variable", Helvetica, Arial, sans-serif';
    g.fillText(String(day), c, y + 3);
  });

const stripes = () =>
  canvasTexture(512, (g, s) => {
    for (let x = 0; x < s; x += 32) {
      const k = g.createLinearGradient(x, 0, x + 32, 0);
      k.addColorStop(0, '#8f979a');
      k.addColorStop(0.5, '#e4e8e9');
      k.addColorStop(1, '#9aa2a5');
      g.fillStyle = k;
      g.fillRect(x, 0, 32, s);
    }
  });

const perlage = () =>
  canvasTexture(512, (g, s) => {
    g.fillStyle = '#c4a25f';
    g.fillRect(0, 0, s, s);
    for (let y = 0; y < s + 20; y += 22)
      for (let x = 0; x < s + 20; x += 22) {
        const k = g.createRadialGradient(x, y, 0, x, y, 16);
        k.addColorStop(0, '#e6cd93');
        k.addColorStop(0.8, '#a88647');
        k.addColorStop(1, 'rgba(120,90,40,0)');
        g.fillStyle = k;
        g.beginPath();
        g.arc(x, y, 16, 0, TAU);
        g.fill();
      }
  });

/* ---------- geometry helpers ---------- */
const lathe = (pts, seg = 128) =>
  new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg).rotateX(Math.PI / 2);
const disc = (r, h, seg = 48) => new THREE.CylinderGeometry(r, r, h, seg).rotateX(Math.PI / 2);

function gearGeometry(r) {
  const teeth = Math.round(r * 74);
  const d = Math.min(0.055, r * 0.16);
  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    [[0, r - d], [0.22, r], [0.5, r], [0.72, r - d]].forEach(([f, q], j) => {
      const a = ((i + f) / teeth) * TAU;
      shape[i || j ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
    });
  }
  shape.closePath();
  const n = 5, ro = r * 0.74, ri = r * 0.26, gap = 0.2;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU + gap / 2, a1 = ((i + 1) / n) * TAU - gap / 2;
    const h = new THREE.Path();
    h.absarc(0, 0, ro, a0, a1, false);
    h.absarc(0, 0, ri, a1 - 0.12, a0 + 0.12, true);
    h.closePath();
    shape.holes.push(h);
  }
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.045, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 1, curveSegments: 14,
  });
}

/* ---------- the watch ---------- */
function buildWatch() {
  const M = {
    steel: new THREE.MeshStandardMaterial({ color: 0xd5dadb, metalness: 1, roughness: 0.24 }),
    brushed: new THREE.MeshStandardMaterial({ color: 0xb9c0c2, metalness: 1, roughness: 0.36 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xe0b768, metalness: 1, roughness: 0.17 }),
    hand: new THREE.MeshStandardMaterial({ color: 0xf2cf86, metalness: 0.75, roughness: 0.38, emissive: 0x5a3d10, emissiveIntensity: 0.55 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd2a552, metalness: 1, roughness: 0.3 }),
    ruby: new THREE.MeshPhysicalMaterial({ color: 0xc4123f, roughness: 0.08, clearcoat: 1 }),
    blued: new THREE.MeshStandardMaterial({ color: 0x2f62c9, metalness: 1, roughness: 0.25 }),
    lume: new THREE.MeshStandardMaterial({ color: 0xf4f6ea, roughness: 0.5 }),
  };
  const root = new THREE.Group();
  // part(home z, where it flies in from, [start, end] in scenes, extra spin while travelling)
  const parts = [];
  const part = (z, from, span, spin = [0, 0, 0], parent = root) => {
    const g = new THREE.Group();
    g.position.z = z;
    parent.add(g);
    parts.push({ g, z, from, span, spin });
    return g;
  };
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  /* case, lugs, bracelet, crown */
  const body = part(0, [0, -9, -7], [2.2, 2.75], [1.2, 0, 0]);
  add(body, lathe([[1.6, -0.3], [1.86, -0.3], [1.98, -0.2], [2.02, 0], [1.98, 0.16], [1.88, 0.24], [1.6, 0.24], [1.6, -0.3]]), M.steel);
  add(body, disc(1.62, 0.04, 96), M.brushed, 0, 0, -0.29);
  const lug = new RoundedBoxGeometry(0.36, 0.95, 0.36, 5, 0.15);
  for (const sx of [-1, 1])
    for (const sy of [-1, 1]) {
      const l = add(body, lug, M.brushed, sx * 1.14, sy * 1.62, -0.08);
      l.rotation.set(sy * 0.24, 0, sx * sy * 0.14);
    }
  const N = 10;
  const side = new THREE.InstancedMesh(new RoundedBoxGeometry(0.56, 0.35, 0.2, 3, 0.05), M.brushed, N * 4);
  const mid = new THREE.InstancedMesh(new RoundedBoxGeometry(0.7, 0.35, 0.22, 3, 0.07), M.steel, N * 2);
  const o = new THREE.Object3D();
  let si = 0, mi = 0;
  for (const sy of [-1, 1]) {
    let y = 1.66, z = -0.06, a = 0.12;
    for (let i = 0; i < N; i++) {
      const w = 1 - i * 0.022;
      y += Math.cos(a) * 0.375;
      z -= Math.sin(a) * 0.375;
      o.rotation.set(sy * a, 0, 0);
      o.scale.set(w, 1, 1);
      o.position.set(0, sy * y, z);
      o.updateMatrix();
      mid.setMatrixAt(mi++, o.matrix);
      for (const sx of [-1, 1]) {
        o.position.x = sx * 0.64 * w;
        o.updateMatrix();
        side.setMatrixAt(si++, o.matrix);
      }
      a += 0.15;
    }
  }
  side.frustumCulled = mid.frustumCulled = false;
  body.add(side, mid);
  const crown = new THREE.Group();
  crown.position.set(2.16, 0, -0.03);
  body.add(crown);
  add(crown, new THREE.CylinderGeometry(0.2, 0.2, 0.24, 40).rotateZ(Math.PI / 2), M.gold);
  const ridge = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.025, 0.03), M.gold, 28);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU;
    o.scale.set(1, 1, 1);
    o.position.set(0, Math.cos(a) * 0.2, Math.sin(a) * 0.2);
    o.rotation.set(a, 0, 0);
    o.updateMatrix();
    ridge.setMatrixAt(i, o.matrix);
  }
  crown.add(ridge);

  /* movement: plate, gear train, bridge, balance */
  const mv = new THREE.Group();
  mv.position.z = -0.1;
  root.add(mv);
  const base = part(0, [1, -2, -12], [0.3, 0.8], [0, 0, 2], mv);
  const plate = new THREE.MeshStandardMaterial({ map: perlage(), metalness: 1, roughness: 0.34 });
  add(base, disc(1.52, 0.08, 96), plate, 0, 0, -0.08);
  add(base, lathe([[1.5, -0.13], [1.56, -0.13], [1.56, 0.0], [1.5, 0.0], [1.5, -0.13]]), M.gold);
  const train = [
    [-0.62, 0.5, 0.6, 1], [0.28, 0.17, 0.36, -1], [0.71, 0.68, 0.3, 1], [0.63, -0.44, 0.34, 1], [0.145, -0.72, 0.22, -1],
  ].map(([x, y, r, dir], i) => {
    const from = [[0, 0, 0], [4, 1.5, 3], [2, 4, 5], [4, -3, 2], [-2, -4, 6]][i];
    const at = part(0, from, i ? [0.3 + i * 0.09, 0.75 + i * 0.06] : [0, 0.01], i ? [2, 1, 0] : [0, 0, 0], mv);
    const g = add(at, gearGeometry(r), i % 2 ? M.steel : M.brass, x, y, -0.02 + (i % 2) * 0.012);
    add(at, disc(0.055, 0.1, 24), M.ruby, x, y, 0.03);
    add(at, new THREE.TorusGeometry(0.062, 0.013, 10, 28), M.gold, x, y, 0.08);
    return { g, speed: (dir * 0.5) / r };
  });
  const bridgeTex = stripes();
  bridgeTex.wrapS = bridgeTex.wrapT = THREE.RepeatWrapping;
  const bs = new THREE.Shape();
  bs.absarc(0, 0, 1.46, 1.95, 3.0, false);
  bs.lineTo(-0.95, 0.14);
  bs.quadraticCurveTo(-0.55, 0.05, -0.4, 0.55);
  bs.closePath();
  add(
    part(0, [-4, 4, 5], [0.72, 1], [0, 1, 0.6], mv),
    new THREE.ExtrudeGeometry(bs, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, curveSegments: 40 }),
    new THREE.MeshStandardMaterial({ map: bridgeTex, metalness: 1, roughness: 0.28 }), 0, 0, 0.05,
  );
  for (const [x, y] of [[-1.24, 0.32], [-0.62, 1.2], [1.28, 0.1], [0.2, -1.3], [1.05, -0.92], [-0.12, 1.32]]) {
    const sc = part(0, [x * 0.6, y * 0.6, 9], [0.8, 1.02], [0, 0, 9], mv);
    add(sc, disc(0.06, 0.05, 24), M.blued, x, y, 0.1);
    const slot = add(sc, new THREE.BoxGeometry(0.09, 0.012, 0.01), M.brushed, x, y, 0.126);
    slot.rotation.z = x * 3;
  }
  const balance = new THREE.Group();
  balance.position.set(-0.56, -0.68, 0.05);
  part(0, [-4, -4, 4], [0.6, 0.95], [1, 1, 0], mv).add(balance);
  add(balance, new THREE.TorusGeometry(0.43, 0.032, 14, 72), M.gold);
  for (let i = 0; i < 2; i++) add(balance, new THREE.BoxGeometry(0.84, 0.045, 0.03), M.gold).rotation.z = (i * Math.PI) / 2;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.3;
    add(balance, disc(0.028, 0.08, 12), M.steel, Math.cos(a) * 0.47, Math.sin(a) * 0.47);
  }
  const spiral = [];
  for (let i = 0; i < 160; i++) {
    const a = i * 0.16, r = 0.05 + i * 0.0016;
    spiral.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0.04));
  }
  add(balance, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiral), 320, 0.006, 5), M.blued);
  add(balance, disc(0.05, 0.13, 24), M.ruby);

  /* dial, applied markers */
  const dial = part(0.07, [0, 7, 5], [1.12, 1.55], [-1.6, 0, 0]);
  const kigaliDay = new Date(Date.now() + 72e5).getUTCDate();
  const face = new THREE.MeshPhysicalMaterial({
    map: dialTexture(kigaliDay), metalness: 0.55, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.12,
  });
  add(dial, new THREE.CircleGeometry(1.55, 128), face, 0, 0, 0.012);
  add(dial, disc(1.55, 0.02, 128), M.brass);
  for (let i = 0; i < 12; i++) {
    if (i === 6) continue; // date window
    const a = (i / 12) * TAU;
    const long = i % 3 === 0;
    for (const off of i === 0 ? [-0.065, 0.065] : [0]) {
      const h = long ? 0.34 : 0.26, r = 1.38 - h / 2;
      const holder = new THREE.Group();
      holder.rotation.z = -a;
      dial.add(holder);
      add(holder, new RoundedBoxGeometry(i === 0 ? 0.085 : 0.095, h, 0.06, 2, 0.018), M.gold, off, r, 0.045);
      add(holder, new THREE.BoxGeometry(0.035, h - 0.08, 0.01), M.lume, off, r, 0.076);
    }
  }

  /* hands */
  const hands = part(0.16, [0, 0, 13], [1.3, 1.7]);
  const hand = (len, w, z, tail) => {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-w * 0.55, -tail); s.lineTo(-w, len * 0.72); s.lineTo(0, len); s.lineTo(w, len * 0.72); s.lineTo(w * 0.55, -tail);
    s.closePath();
    add(g, new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.01, bevelSegments: 2 }), M.hand);
    add(g, new THREE.BoxGeometry(w * 0.75, len * 0.48, 0.01), M.lume, 0, len * 0.45, 0.027);
    g.position.z = z;
    hands.add(g);
    return g;
  };
  const hour = hand(0.82, 0.062, 0, 0.16);
  const minute = hand(1.2, 0.05, 0.045, 0.18);
  const second = new THREE.Group();
  second.position.z = 0.09;
  hands.add(second);
  add(second, new THREE.BoxGeometry(0.018, 1.62, 0.012), M.hand, 0, 0.5, 0);
  add(second, new THREE.TorusGeometry(0.06, 0.013, 10, 32), M.hand, 0, -0.33, 0);
  add(hands, disc(0.075, 0.14, 40), M.hand, 0, 0, 0.05);

  /* bezel with a coin edge */
  const bezel = part(0.24, [0, 0, 14], [2.45, 2.95], [0.5, 0, 1]);
  add(bezel, lathe([[1.56, -0.02], [1.9, -0.02], [1.92, 0.05], [1.84, 0.13], [1.66, 0.17], [1.58, 0.12], [1.56, -0.02]]), M.gold);
  const coin = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.1, 6).rotateX(Math.PI / 2), M.gold, 150);
  for (let i = 0; i < 150; i++) {
    const a = (i / 150) * TAU;
    o.rotation.set(0, 0, 0);
    o.position.set(Math.cos(a) * 1.915, Math.sin(a) * 1.915, 0.02);
    o.updateMatrix();
    coin.setMatrixAt(i, o.matrix);
  }
  bezel.add(coin);

  /* domed sapphire */
  const crystal = part(0.34, [0, 2, 14], [2.65, 3.1], [-0.5, 0, 0]);
  const dome = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    dome.push([1.57 * t, 0.12 * (1 - t * t)]);
  }
  const glass = add(crystal, lathe(dome), new THREE.MeshPhysicalMaterial({
    color: 0xdff5ec, roughness: 0.02, transparent: true, opacity: 0.09, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide,
  }));
  glass.renderOrder = 5;
  const rim = add(crystal, new THREE.TorusGeometry(1.565, 0.022, 14, 128), new THREE.MeshPhysicalMaterial({
    color: 0xe6fff5, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1,
  }));
  rim.renderOrder = 6;

  return { root, parts, train, balance, hour, minute, second };
}

/* ---------- the film: one shot per scene ----------
   f: point of the watch to look at, at: where it sits on screen (-1..1), s: size, r: rotation */
const HERO = { f: [0, 0, 0], at: [0.315, 0.04], s: 0.9, r: [-0.16, -0.3, 0.08] };
const SHOTS = [
  { f: [-0.62, 0.5, 0], at: [0.36, 0.02], s: 2.7, r: [-0.34, -0.98, 0.3] },
  { f: [0, 0, 0], at: [0.3, 0], s: 1.55, r: [-0.62, -0.42, -0.35] },
  { f: [0.1, 0.12, 0.1], at: [-0.47, 0], s: 1.9, r: [-0.42, 0.62, 0.22] },
  { f: [0, 0, 0], at: [0.34, 0], s: 1.1, r: [0.2, -0.95, 0.05] },
  { f: [0, 0, 0], at: [0.33, 0], s: 1.12, r: [-0.12, -0.24, 0] },
];
const SKY = {
  dark: ['#17505f', '#5e3a12', '#0f5a3d', '#40535c', '#86602a'],
  light: ['#cde8f0', '#f8e3bd', '#cdeedd', '#dce6ea', '#fbe6b8'],
};

/* ---------- stage: maps page scroll to the film ---------- */
// Shared with main.js so captions and camera always agree.
export const filmPosition = (rect, vh) => clamp((-rect.top / (rect.height - vh) - 0.05) / 0.9) * 4;

export async function createStage(canvas) {
  await document.fonts.load('600 46px "Inter Tight Variable"').catch(() => {});
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.z = 13;
  const key = new THREE.DirectionalLight(0xfff3dd, 1.6);
  key.position.set(-3, 5, 7);
  scene.add(key);
  const watch = buildWatch();
  scene.add(watch.root);
  const specks = new Float32Array(900);
  for (let i = 0; i < 900; i += 3) {
    specks[i] = (Math.random() - 0.5) * 16; specks[i + 1] = (Math.random() - 0.5) * 9; specks[i + 2] = (Math.random() - 0.5) * 11;
  }
  const dust = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(specks, 3)),
    new THREE.PointsMaterial({ color: 0xe9c987, size: 0.035, transparent: true, opacity: 0, depthWrite: false }),
  );
  scene.add(dust);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('#top');
  const move = document.querySelector('#craft');
  const book = document.querySelector('#booking');
  const seat = document.querySelector('#seat');
  const pointer = { x: 0, y: 0 };
  let W = 0, H = 0, slot = null, first = true;
  const cur = { e: 0, u: 0, h: 0, m: 0 };

  const size = () => {
    W = innerWidth;
    H = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, W < 800 ? 1.5 : 1.75));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  };
  addEventListener('resize', size);
  size();
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  let mode = 'dark';
  const theme = () => {
    const light = document.documentElement.dataset.theme === 'light';
    mode = light ? 'light' : 'dark';
    renderer.toneMappingExposure = light ? 1.12 : 0.95;
    scene.environmentIntensity = light ? 1.15 : 0.95;
  };
  theme();

  const lerp3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  const blend = (a, b, t) => ({ f: lerp3(a.f, b.f, t), at: lerp3(a.at, b.at, t), s: mix(a.s, b.s, t), r: lerp3(a.r, b.r, t) });
  const isWide = () => W / H > 1.05;
  const fit = (shot, isHero) => {
    if (isWide()) return { ...shot, s: shot.s * clamp(W / H / 1.6, 0.72, 1.08) };
    const k = clamp((3.24 * W) / H / 3.2, 0.4, 0.75);
    return { ...shot, at: isHero ? [-0.36, 0.42] : [shot.at[0] * 0.2, 0.4], s: shot.s * k };
  };

  // e: 0 = opening screen, 1 = inside the film; u: position in the film, 0..4
  function target() {
    const vh = innerHeight;
    const br = book.getBoundingClientRect(), mr = move.getBoundingClientRect(), hr = hero.getBoundingClientRect();
    if (br.top < vh && br.bottom > 0) return { live: true };
    if (mr.bottom <= 0 || hr.top >= vh) return null;
    return { e: clamp((vh - mr.top) / vh), u: filmPosition(mr, vh) };
  }

  const near = (from, to) => from + ((((to - from) % TAU) + TAU * 1.5) % TAU) - Math.PI;
  let last = performance.now(), lastMask = '', lastSky = '', live = false;
  const look = new THREE.Vector3(), skyColor = new THREE.Color(), skyNext = new THREE.Color();
  const root = document.documentElement;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const to = document.hidden ? null : target();
    canvas.style.visibility = to ? 'visible' : 'hidden';
    if (!to) return;
    const still = reduced.matches;
    if (!!to.live !== live) { live = !!to.live; first = true; } // jump, never fly across sections
    const k = first || still ? 1 : 1 - Math.exp(-dt * 6.5);

    // Kigali is UTC+2 all year round
    const ms = Date.now() + 72e5;
    let mins = (ms / 6e4) % 1440;
    if (live && slot != null) mins = slot;
    const ha = -(mins / 720) * TAU, ma = -((mins % 60) / 60) * TAU;
    const hk = first || still ? 1 : 1 - Math.exp(-dt * 4);
    cur.h += (near(cur.h, ha) - cur.h) * hk;
    cur.m += (near(cur.m, ma) - cur.m) * hk;
    watch.hour.rotation.z = cur.h;
    watch.minute.rotation.z = cur.m;
    const sec = (ms / 1000) % 60;
    watch.second.rotation.z = -((still ? Math.floor(sec) : Math.floor(sec * 8) / 8) / 60) * TAU;

    first = false;
    if (live) { cur.e = 0; cur.u = 0; } else {
      cur.e += (to.e - cur.e) * k;
      cur.u += (to.u - cur.u) * k;
    }
    const enter = ease(cur.e);
    const halfH = 3.24, halfW = (halfH * W) / H;
    let shot, mask = 'none';
    if (live) {
      // the watch sits exactly on the #seat placeholder, and the bracelet fades at its edges
      const r = seat.getBoundingClientRect(), unit = 6.48 / H, px = (n) => `${Math.round(n)}px`;
      shot = {
        f: [0, 0, 0], r: [-0.1, 0.22, 0], s: Math.min((r.height * unit) / 5.1, (r.width * unit) / 4.5),
        at: [((r.left + r.width / 2 - W / 2) * unit) / halfW, ((H / 2 - r.top - r.height / 2) * unit) / halfH],
      };
      mask = `linear-gradient(transparent ${px(r.top)}, #000 ${px(r.top + r.height * 0.14)}, #000 ${px(r.bottom - r.height * 0.14)}, transparent ${px(r.bottom)})`;
    } else {
      const i = Math.min(3, Math.floor(cur.u)), t = cur.u - i;
      shot = blend(fit(HERO, true), blend(fit(SHOTS[i]), fit(SHOTS[i + 1]), mix(t, ease(ease(t)), 0.85)), enter);
      if (!isWide()) mask = `linear-gradient(#000 ${42 + enter * 6}%, transparent ${52 + enter * 12}%)`;
    }
    if (mask !== lastMask) { canvas.style.maskImage = canvas.style.webkitMaskImage = mask; lastMask = mask; }

    const calm = still ? 0 : 1 - enter * 0.55;
    watch.root.rotation.set(shot.r[0] + pointer.y * 0.12 * calm, shot.r[1] + pointer.x * 0.2 * calm, shot.r[2]);
    watch.root.scale.setScalar(shot.s);
    look.set(...shot.f).multiplyScalar(shot.s).applyEuler(watch.root.rotation);
    watch.root.position.set(shot.at[0] * halfW - look.x, shot.at[1] * halfH - look.y, -look.z);
    for (const p of watch.parts) {
      const away = (1 - ease(clamp((cur.u - p.span[0]) / (p.span[1] - p.span[0])))) * enter;
      p.g.visible = away < 0.985 || p.from.every((v) => !v);
      p.g.position.set(p.from[0] * away, p.from[1] * away, p.z + p.from[2] * away);
      p.g.rotation.set(p.spin[0] * away, p.spin[1] * away, p.spin[2] * away);
    }
    dust.visible = enter > 0.02 && !live;
    dust.material.opacity = enter * 0.75;
    dust.rotation.set(cur.u * 0.12, cur.u * 0.35 + (still ? 0 : now / 60000), 0);

    const i = Math.min(3, Math.floor(cur.u));
    const side = shot.at[0];
    const c = skyColor.set(SKY[mode][i]).lerp(skyNext.set(SKY[mode][i + 1]), cur.u - i);
    const css = live || enter < 0.02 ? '' : c.lerp(skyNext.set(mode === 'light' ? '#ffffff' : '#0f5a3d'), 1 - enter).getStyle();
    if (css !== lastSky) { root.style.setProperty('--sky', css); root.style.setProperty('--sky-x', css ? `${50 + side * 50}%` : ''); lastSky = css; }
    if (!still) {
      const t = now / 1000;
      for (const g of watch.train) g.g.rotation.z = t * g.speed;
      watch.balance.rotation.z = Math.sin(t * 9) * 1.5;
    }
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  canvas.classList.add('ready');
  return { theme, setSlot: (m) => { slot = m; } };
}
