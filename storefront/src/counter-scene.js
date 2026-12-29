import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createStage } from './stage.js';

const SUN = '#ffd21e';
const TOMATO = '#e2231a';
const GREEN = '#0b6b3a';
const PAPER = '#fffdf2';
const INK = '#1c1a10';
const CORAL = '#ff7a66';
const LAPIS = '#13286e';

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o });

function paint(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
/** Sets one word per line, each fitted to the label's width. */
function words(g, lines, x, y, width, max, color) {
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'top';
  for (const line of lines) {
    g.font = '100px "Bowlby One"';
    const size = Math.min(max, (width / g.measureText(line).width) * 100);
    g.font = `${size}px "Bowlby One"`;
    g.fillText(line, x, y);
    y += size * 1.02;
  }
}

/** Skill Weaver: a tall can, since a skill is something you open. */
function can() {
  const g = new THREE.Group();
  const label = paint(1536, 768, (c, w, h) => {
    c.fillStyle = PAPER;
    c.fillRect(0, 0, w, h);
    c.fillStyle = TOMATO;
    c.fillRect(0, 0, w, h * 0.52);
    c.fillStyle = SUN;
    c.fillRect(0, h * 0.52, w, 22);
    for (const x of [w * 0.25, w * 0.75]) {
      words(c, ['Skill', 'Weaver'], x, 90, 420, 140, PAPER);
      // A woven patch under the name.
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 3; j++) {
          c.fillStyle = (i + j) % 2 ? TOMATO : INK;
          c.fillRect(x - 156 + i * 52, 490 + j * 66, (i + j) % 2 ? 46 : 46, 58);
        }
    }
  });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 1.16, 64, 1, true), new THREE.MeshStandardMaterial({ map: label, roughness: 0.38 }));
  body.position.y = 0.62;
  body.rotation.y = -Math.PI / 2;
  const steel = mat('#d8dadd', { metalness: 0.9, roughness: 0.28 });
  g.add(body);
  for (const y of [0.03, 1.21]) {
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.05, 64), steel);
    rim.position.y = y;
    g.add(rim);
  }
  const tab = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.022, 10, 24), steel);
  tab.rotation.x = Math.PI / 2;
  tab.scale.set(1, 1.5, 1);
  tab.position.set(0, 1.25, 0.06);
  g.add(tab);
  return g;
}

/** DiscoverMake: a box with a part cut out of its window. */
function cutBox() {
  const g = new THREE.Group();
  const front = paint(640, 896, (c, w, h) => {
    c.fillStyle = '#1b3a6b';
    c.fillRect(0, 0, w, h);
    words(c, ['Discover', 'Make'], w / 2, 56, w - 90, 170, PAPER);
    c.strokeStyle = SUN;
    c.lineWidth = 12;
    c.fillStyle = '#dfe6ee';
    c.beginPath();
    c.roundRect(90, 420, w - 180, 330, 46);
    c.fill();
    c.stroke();
    c.fillStyle = '#1b3a6b';
    for (const [x, y, r] of [[160, 490, 24], [w - 160, 490, 24], [160, 680, 24], [w - 160, 680, 24], [w / 2, 585, 84]]) {
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
      c.stroke();
    }
  });
  const side = mat('#142c52');
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.36, 0.36), [side, side, side, side, new THREE.MeshStandardMaterial({ map: front, roughness: 0.55 }), side]);
  m.position.y = 0.68;
  g.add(m);
  return g;
}

/** The Renaissance: a small pallet of case packs. */
function pallet() {
  const g = new THREE.Group();
  const wood = mat('#b98547', { roughness: 0.9 });
  for (const x of [-0.42, 0, 0.42]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.74), wood);
    b.position.set(x, 0.045, 0);
    g.add(b);
  }
  for (const z of [-0.29, -0.1, 0.1, 0.29]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.035, 0.14), wood);
    b.position.set(0, 0.107, z);
    g.add(b);
  }
  const face = paint(512, 340, (c, w, h) => {
    c.fillStyle = '#cfa36b';
    c.fillRect(0, 0, w, h);
    c.fillStyle = LAPIS;
    c.fillRect(0, 96, w, 150);
    words(c, ['The', 'Renaissance'], w / 2, 108, w - 60, 62, '#f3c75a');
  });
  const board = mat('#cfa36b', { roughness: 0.85 });
  const front = new THREE.MeshStandardMaterial({ map: face, roughness: 0.8 });
  const box = new THREE.BoxGeometry(0.485, 0.33, 0.68);
  for (let l = 0; l < 3; l++)
    for (const x of [-0.247, 0.247]) {
      const m = new THREE.Mesh(box, [board, board, board, board, front, board]);
      m.position.set(x + (l === 1 ? 0.012 : 0), 0.292 + l * 0.334, 0);
      g.add(m);
    }
  return g;
}

/** KindlyDesk: a roll of coral cloth with a paper band. */
function roll() {
  const g = new THREE.Group();
  const cloth = mat(CORAL, { roughness: 0.48 });
  const layers = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.98, 64), cloth);
  layers.position.y = 0.5;
  const end = paint(256, 256, (c) => {
    c.fillStyle = CORAL;
    c.fillRect(0, 0, 256, 256);
    c.strokeStyle = '#c4503d';
    c.lineWidth = 5;
    c.beginPath();
    for (let a = 0; a < 44; a += 0.1) c.lineTo(128 + Math.cos(a) * a * 2.8, 128 + Math.sin(a) * a * 2.8);
    c.stroke();
  });
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.395, 64), new THREE.MeshStandardMaterial({ map: end, roughness: 0.6 }));
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.993;
  const band = paint(1536, 300, (c, w, h) => {
    c.fillStyle = '#070d1b';
    c.fillRect(0, 0, w, h);
    for (const x of [w * 0.25, w * 0.75]) words(c, ['Kindly', 'Desk'], x, 34, 400, 116, '#2ee6a6');
  });
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.413, 0.413, 0.5, 64, 1, true), new THREE.MeshStandardMaterial({ map: band, roughness: 0.6 }));
  sleeve.position.y = 0.47;
  sleeve.rotation.y = -Math.PI / 2;
  // The loose end of the cloth.
  const tail = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.98, 0.03, 3, 0.012), cloth);
  tail.position.set(0.5, 0.5, 0.2);
  tail.rotation.y = 0.75;
  g.add(layers, top, sleeve, tail);
  return g;
}

const makers = { skills: [can, -2.55], make: [cutBox, -1.4], floor: [pallet, -0.18], kindly: [roll, 0.98] };

const CAT_X = 2.3;

function makeCat() {
  const g = new THREE.Group();
  const stripes = paint(512, 512, (c) => {
    c.fillStyle = '#e88a2c';
    c.fillRect(0, 0, 512, 512);
    c.strokeStyle = '#b85c12';
    c.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      c.lineWidth = 15 + (i % 3) * 5;
      c.beginPath();
      for (let y = 40; y <= 330; y += 10) c.lineTo(i * 57 + 24 + Math.sin(y * 0.03 + i) * 9, y);
      c.stroke();
    }
  });
  const fur = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.95 });
  const plain = mat('#e88a2c', { roughness: 0.95 });
  const dark = mat('#b85c12', { roughness: 0.95 });
  const cream = mat('#fbe7c6', { roughness: 0.95 });
  const ball = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const b = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), m);
    b.position.set(x, y, z);
    b.scale.set(sx, sy, sz);
    return b;
  };
  // Sitting up: haunches, chest, front legs and paws.
  g.add(ball(0.5, fur, 0, 0.42, -0.08, 0.98, 0.92, 1.02), ball(0.36, fur, 0, 0.82, 0.08, 0.98, 1.2, 0.92), ball(0.24, cream, 0, 0.8, 0.27, 0.86, 1.25, 0.7));
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.46, 8, 20), plain);
    leg.position.set(s * 0.15, 0.32, 0.36);
    g.add(leg, ball(0.12, cream, s * 0.15, 0.08, 0.43, 1, 0.66, 1.25), ball(0.17, plain, s * 0.38, 0.12, 0.26, 0.9, 0.7, 1.4));
  }
  const head = new THREE.Group();
  head.position.set(0, 1.42, 0.16);
  head.add(ball(0.37, plain, 0, 0, 0, 1.1, 0.93, 0.95));
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.3, 4), plain);
    ear.position.set(s * 0.245, 0.34, 0);
    ear.rotation.set(0.05, Math.PI / 4, 0);
    ear.scale.set(1, 1, 0.8);
    const tilt = new THREE.Group();
    tilt.rotation.z = -s * 0.2;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.19, 4), mat('#f3a9a0'));
    inner.position.set(s * 0.245, 0.325, 0.062);
    inner.rotation.y = Math.PI / 4;
    tilt.add(ear, inner);
    head.add(tilt);
    head.add(ball(0.115, cream, s * 0.075, -0.105, 0.31, 1, 0.8, 0.75));
    for (let i = 0; i < 3; i++) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.36, 5), mat('#fff8e6'));
      w.position.set(s * 0.3, -0.09 + (i - 1) * 0.045, 0.35);
      w.rotation.set(0, s * 0.35, Math.PI / 2 + s * (i - 1) * 0.16);
      head.add(w);
    }
  }
  // Forehead stripes.
  for (const x of [-0.1, 0, 0.1]) {
    const st = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.11, 4, 10), dark);
    st.position.set(x, 0.225, 0.268 - Math.abs(x) * 0.12);
    st.rotation.x = -0.72;
    head.add(st);
  }
  head.add(ball(0.04, mat('#d9655c'), 0, -0.045, 0.388, 1.2, 0.8, 0.7));
  const eyes = [-1, 1].map((s) => {
    const eye = new THREE.Group();
    eye.position.set(s * 0.155, 0.055, 0.29);
    eye.rotation.y = s * 0.36;
    eye.add(ball(0.085, mat('#c9e265', { roughness: 0.15 }), 0, 0, 0, 1, 1, 0.55));
    const pupil = ball(0.05, mat('#14140e', { roughness: 0.1 }), 0, 0, 0.032, 0.72, 1.25, 0.5);
    eye.add(pupil, ball(0.013, new THREE.MeshBasicMaterial({ color: '#fff' }), 0.022, 0.032, 0.056));
    head.add(eye);
    return { eye, pupil, x: s };
  });
  const curve = new THREE.CatmullRomCurve3([[0.3, 0.12, -0.35], [0.66, 0.1, -0.1], [0.68, 0.1, 0.3], [0.45, 0.1, 0.56], [0.2, 0.13, 0.62]].map((p) => new THREE.Vector3(...p)));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.085, 16), plain), ball(0.088, dark, 0.2, 0.13, 0.62));
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 12, 48), mat(TOMATO));
  collar.rotation.x = Math.PI / 2 + 0.14;
  collar.position.set(0, 1.13, 0.11);
  g.add(collar, ball(0.06, mat('#e9b949', { metalness: 0.9, roughness: 0.25 }), 0, 1.05, 0.385), head);
  return { g, head, eyes };
}

function shop() {
  const g = new THREE.Group();
  const add = (geo, m, x, y, z) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    g.add(mesh);
    return mesh;
  };
  // Counter.
  add(new RoundedBoxGeometry(7.6, 0.14, 1.9, 3, 0.04), mat('#fff4d0', { roughness: 0.3 }), 0, -0.07, 0.1);
  add(new THREE.BoxGeometry(7.3, 1.7, 1.6), mat(GREEN), 0, -0.99, 0.1);
  for (let i = 0; i < 12; i++) add(new THREE.BoxGeometry(0.5, 1.2, 0.04), mat(i % 2 ? '#0f7d45' : '#0c7441'), -3.33 + i * 0.605, -0.95, 0.91);
  // Back wall and stock. The stock is plain on purpose: only real products carry a name.
  add(new THREE.PlaneGeometry(14, 8), mat('#f7bd14', { roughness: 0.95 }), 0, 1.6, -2.1);
  const colours = [TOMATO, PAPER, GREEN, '#2f6fd0', '#f08a24', PAPER, '#e65f8e'];
  for (let r = 0; r < 3; r++) {
    const y = 0.12 + r * 1.02;
    add(new THREE.BoxGeometry(8.6, 0.09, 0.8), mat('#8a5427', { roughness: 0.8 }), 0, y, -1.65);
    let x = -4.1;
    for (let i = 0; x < 4.1; i++) {
      const kind = (i * 3 + r * 2 + ((i * i) % 5)) % 4;
      const colour = mat(colours[(i * 5 + r * 3 + (i >> 1)) % colours.length], { roughness: 0.5 });
      const h = [0.52, 0.62, 0.7, 0.42][kind];
      const w = [0.32, 0.4, 0.26, 0.44][kind];
      const yy = y + 0.045 + h / 2;
      if (kind === 0) add(new THREE.CylinderGeometry(w / 2, w / 2, h, 28), colour, x + w / 2, yy, -1.6);
      else if (kind === 2) {
        add(new THREE.CylinderGeometry(w / 2, w / 2, h * 0.68, 24), colour, x + w / 2, yy - h * 0.16, -1.6);
        add(new THREE.CylinderGeometry(0.045, w / 2, h * 0.2, 24), colour, x + w / 2, yy + h * 0.28, -1.6);
        add(new THREE.CylinderGeometry(0.055, 0.055, h * 0.12, 16), mat(INK), x + w / 2, yy + h * 0.44, -1.6);
      } else add(new RoundedBoxGeometry(w, h, 0.34, 2, 0.015), colour, x + w / 2, yy, -1.6);
      x += w + 0.055 + (i % 4 === 3 ? 0.1 : 0);
    }
  }
  // Awning: scalloped stripes.
  const stripe = 0.56;
  for (let i = 0; i < 16; i++) {
    const m = mat(i % 2 ? PAPER : TOMATO, { roughness: 0.75, side: THREE.DoubleSide });
    const x = -4.2 + i * stripe;
    const slope = add(new THREE.PlaneGeometry(stripe, 1.35), m, x, 3.42, 0.62);
    slope.rotation.x = -0.95;
    const s = new THREE.Shape();
    s.moveTo(-stripe / 2, 0);
    s.lineTo(stripe / 2, 0);
    s.lineTo(stripe / 2, -0.14);
    s.absarc(0, -0.14, stripe / 2, 0, -Math.PI, true);
    add(new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false, curveSegments: 20 }), m, x, 3.03, 1.17);
  }
  return g;
}

/** A shop counter. The chosen product hops up and turns, and the cat looks at it. */
export function mountCounter(el, { first, still, onPick }) {
  let chosen = first;
  let time = 0;
  let sincePick = still ? 9 : 0;
  let blinkAt = 2.4;
  const items = {};
  let cat;
  let cam;
  const ray = new THREE.Raycaster();
  const stage = createStage(el, {
    fov: 27,
    env: 0.34,
    exposure: 0.82,
    maxYaw: 0.42,
    frame(camera, aspect) {
      // Wide screens see the whole counter; phones step back until it fits.
      const d = 9.25 * Math.max(1, 1.54 / aspect);
      camera.position.set(0, 1.95, d);
      camera.lookAt(0, 1.04, 0);
      cam = camera;
    },
    build({ scene, pivot }) {
      const model = new THREE.Group();
      pivot.add(model);
      model.add(shop());
      for (const [id, [make, x]] of Object.entries(makers)) {
        const g = make();
        g.position.set(x, 0, 0.28);
        g.userData.id = id;
        model.add(g);
        items[id] = { g, x, up: 0, spin: 0 };
      }
      cat = makeCat();
      cat.g.position.set(CAT_X, 0, 0.1);
      cat.g.rotation.y = -0.34;
      cat.g.scale.setScalar(1.12);
      model.add(cat.g);
      model.traverse((o) => {
        if (o.isMesh) o.castShadow = o.receiveShadow = true;
      });

      const key = new THREE.DirectionalLight('#fff1d2', 3.1);
      key.position.set(-3.5, 4.6, 7.5);
      key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.radius = 5;
      key.shadow.normalBias = 0.025;
      Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -4, far: 20 });
      const fill = new THREE.DirectionalLight('#ffd9a0', 0.9);
      fill.position.set(5, 3, 5);
      scene.add(key, fill);

      return (dt) => {
        time += dt;
        sincePick += dt;
        let moving = false;
        const ease = 1 - Math.exp(-dt * 7);
        for (const [id, it] of Object.entries(items)) {
          const want = id === chosen ? 1 : 0;
          const go = (key2, target) => {
            it[key2] = still ? target : it[key2] + (target - it[key2]) * ease;
            if (Math.abs(target - it[key2]) > 0.002) moving = true;
            else it[key2] = target;
          };
          go('up', want);
          const turnFor = id === chosen && !still ? Math.min(1, sincePick / 1.5) : 1;
          const e = 1 - (1 - turnFor) ** 3;
          if (turnFor < 1) moving = true;
          it.g.position.y = it.up * 0.2 + Math.sin(turnFor * Math.PI) * 0.22 * want;
          it.g.position.z = 0.28 + it.up * 0.34;
          it.g.rotation.y = (id === 'floor' ? -0.32 : it.x * -0.07) + e * Math.PI * 2 * want;
        }
        // The cat watches the chosen product, a beat late, as cats do.
        const it = items[chosen];
        const dx = it.x - CAT_X;
        const yaw = THREE.MathUtils.clamp(Math.atan2(dx, 3.4) + 0.05, -0.85, 0.5);
        const late = still ? 1 : 1 - Math.exp(-dt * (sincePick > 0.25 ? 5 : 0));
        const head = cat.head.rotation;
        head.y += (yaw - head.y) * late;
        const tilt = sincePick < 1.4 ? 0.16 : 0;
        head.z += (tilt - head.z) * late;
        if (Math.abs(yaw - head.y) > 0.002 || Math.abs(tilt - head.z) > 0.002) moving = true;
        for (const e2 of cat.eyes) e2.pupil.position.x = yaw * 0.022;
        if (!still && time > blinkAt + 0.2) blinkAt = time + 2.2 + Math.abs(Math.sin(time * 7)) * 3;
        const b = time - blinkAt;
        const lid = still || b < 0 || b > 0.2 ? 1 : Math.abs(b - 0.1) / 0.1;
        for (const e2 of cat.eyes) e2.eye.scale.y = Math.max(0.08, lid);
        // Keep a slow idle only long enough for the pick to read, then rest until the next one.
        return moving || (!still && sincePick < 9);
      };
    },
  });
  if (!stage) return null;

  let down = null;
  el.addEventListener('pointerdown', (e) => (down = [e.clientX, e.clientY]));
  el.addEventListener('click', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam);
    const hit = ray.intersectObjects(Object.values(items).map((i) => i.g), true)[0];
    let o = hit?.object;
    while (o && !o.userData.id) o = o.parent;
    if (o) onPick(o.userData.id);
  });
  return {
    choose(id) {
      if (id === chosen) return;
      chosen = id;
      sincePick = still ? 9 : 0;
      stage.nudge();
    },
  };
}
