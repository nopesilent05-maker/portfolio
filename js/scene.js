/* =========================================================================
   scene.js — the Abstract Digital Universe (Three.js)
   Builds the environment (core, stars, shards, connection lines, portals),
   owns the camera rig and exposes a small API used by navigation.js:
     playIntro / skipIntro / focus / enter / park / exitToHub / setRoomScroll
   ========================================================================= */
import * as THREE from './vendor/three.js';

const gsap = window.gsap;

/* ------------------------------------------------------------ palette */
const C = {
  deep: new THREE.Color('#090B10'),
  charcoal: new THREE.Color('#171C27'),
  blue: new THREE.Color('#315C9B'),
  ice: new THREE.Color('#A7C8E8'),
  white: new THREE.Color('#EEF1F5'),
};

/* ------------------------------------------------------------ GLSL helpers */
const NOISE = /* glsl */ `
float hash3(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise3(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash3(i+vec3(0,0,0)),hash3(i+vec3(1,0,0)),f.x),
                 mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),
                 mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm3(vec3 p){ float a = 0.5, s = 0.0; for(int i=0;i<4;i++){ s += a*noise3(p); p = p*2.03 + 7.1; a *= 0.5; } return s; }
`;

const OUT = /* glsl */ `
#include <colorspace_fragment>
`;

/* ------------------------------------------------------------ layouts
   Asymmetric composition. Landscape for wide screens, a vertical
   constellation for portrait phones. */
const LAYOUTS = {
  // Hero landing page: teks di kiri, semesta di kanan.
  wide: {
    camera: { pos: [0, 1.1, 18.5], target: [0, 0.2, 0], fov: 45 },
    welcome: { pos: [6, 4, 62], target: [5.5, 0.5, 0], fov: 50 },
    core: [7, 0.4, -4],
    scale: 0.95,
    portals: {
      design: [0.6, 2.4, 0.4],
      dev: [12.2, 2.6, -1.2],
      about: [14.2, -1.8, 0.8],
      uiux: [-0.4, -2.4, 1.6],
      contact: [7.2, -3.0, 2.6],
    },
  },
  // Ponsel: teks di atas, semesta di bagian bawah layar.
  tall: {
    camera: { pos: [0, -4.9, 10.5], target: [0, -4.9, 0], fov: 50 },
    welcome: { pos: [0, -3, 48], target: [0, -4.9, 0], fov: 55 },
    core: [0, -5.4, -8],
    scale: 0.7,
    portals: {
      design: [-2.5, -3.5, 0],
      uiux: [0, -2.7, -1.5],
      dev: [2.5, -3.5, 0],
      about: [-1.45, -7.1, 0.6],
      contact: [1.45, -7.1, 0.6],
    },
  },
};

const PORTAL_TINT = {
  design: '#A7C8E8',
  uiux: '#8FB3E0',
  dev: '#6F98D4',
  about: '#C9DBF0',
  contact: '#A7C8E8',
};

/* ------------------------------------------------------------ utilities */
function glowTexture() {
  const s = 128; const cv = document.createElement('canvas'); cv.width = cv.height = s;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.08)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function glowSprite(tex, color, scale, opacity) {
  const m = new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
  const s = new THREE.Sprite(m); s.scale.setScalar(scale); return s;
}

const lineMat = (color, opacity) => new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });

function edges(geo, color, opacity) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineMat(color, opacity));
}

function hitArea(radius) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 12, 12),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }),
  );
  return m;
}

const damp = (a, b, lambda, dt) => THREE.MathUtils.lerp(a, b, 1 - Math.exp(-lambda * dt));

/* =========================================================================
   Portal visuals — each sector has its own form.
   ========================================================================= */
function makeDesignPortal(ctx) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.028, 10, 120), new THREE.MeshBasicMaterial({ color: C.ice }));
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.006, 6, 120), new THREE.MeshBasicMaterial({ color: C.ice, transparent: true, opacity: 0.4 }));
  const discMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: ctx.time, uHover: { value: 0 }, uA: { value: C.deep.clone() }, uB: { value: C.blue.clone() }, uC: { value: C.ice.clone() } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float uTime; uniform float uHover; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; varying vec2 vUv; ${NOISE}
      void main(){
        vec2 p = vUv*2.0-1.0; float r = length(p); if(r>1.0) discard;
        float a = atan(p.y,p.x); float t = uTime*0.22;
        float tw = a + r*(3.2+uHover*1.5) - uTime*(0.35+uHover*0.5);
        float s = fbm3(vec3(cos(tw)*r*2.4, sin(tw)*r*2.4, t));
        vec3 col = mix(uA, uB, smoothstep(0.25,0.7,s));
        col = mix(col, uC, smoothstep(0.58,0.86,s)*(0.7+uHover*0.3));
        float edge = smoothstep(1.0,0.9,r);
        gl_FragColor = vec4(col, edge*(0.82+uHover*0.18));
        ${OUT}
      }`,
  });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.27, 72), discMat);
  g.add(disc, ring, ring2);
  const orbiters = new THREE.Group();
  const om = new THREE.MeshStandardMaterial({ color: C.ice, metalness: 0.3, roughness: 0.3, flatShading: true });
  [new THREE.TetrahedronGeometry(0.13), new THREE.BoxGeometry(0.15, 0.15, 0.15), new THREE.IcosahedronGeometry(0.12), new THREE.OctahedronGeometry(0.12)].forEach((geo, i) => {
    const m = new THREE.Mesh(geo, om); const a = (i / 4) * Math.PI * 2;
    m.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0.2); orbiters.add(m);
  });
  g.add(orbiters);
  return {
    group: g, radius: 1.6,
    update(t, dt, h) {
      discMat.uniforms.uHover.value = h;
      ring2.rotation.z = t * 0.2;
      orbiters.rotation.z = t * (0.25 + h * 0.9);
      orbiters.children.forEach((m, i) => { m.rotation.x = t * (0.6 + i * 0.2); m.rotation.y = t * 0.7; });
      ring.scale.setScalar(1 + h * 0.04);
    },
  };
}

function makeUiuxPortal(ctx) {
  const g = new THREE.Group();
  const panels = [];
  const shape = new THREE.Shape();
  const w = 2.3, hgt = 1.6, r = 0.12, x = -w / 2, y = -hgt / 2;
  shape.moveTo(x + r, y); shape.lineTo(x + w - r, y); shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + hgt - r); shape.quadraticCurveTo(x + w, y + hgt, x + w - r, y + hgt);
  shape.lineTo(x + r, y + hgt); shape.quadraticCurveTo(x, y + hgt, x, y + hgt - r);
  shape.lineTo(x, y + r); shape.quadraticCurveTo(x, y, x + r, y);
  const sg = new THREE.ShapeGeometry(shape, 6);
  const outline = new THREE.BufferGeometry().setFromPoints(shape.getPoints(10));
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Group();
    const fill = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: C.charcoal, transparent: true, opacity: 0.55 - i * 0.12, depthWrite: false, side: THREE.DoubleSide }));
    const line = new THREE.LineLoop(outline, lineMat(C.ice, 0.75 - i * 0.2));
    p.add(fill, line); panels.push(p); g.add(p);
  }
  // procedural interface on the front layer
  const uiMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: ctx.time, uHover: { value: 0 }, uLine: { value: C.ice.clone() }, uFill: { value: C.blue.clone() } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float uTime; uniform float uHover; uniform vec3 uLine; uniform vec3 uFill; varying vec2 vUv;
      float box(vec2 uv, vec2 a, vec2 b){ vec2 s = step(a,uv)*step(uv,b); return s.x*s.y; }
      float frame(vec2 uv, vec2 a, vec2 b, float t){ return box(uv,a,b) - box(uv,a+t,b-t); }
      void main(){
        vec2 uv = vUv; float f = 0.0; float l = 0.0;
        f += box(uv, vec2(.06,.83), vec2(.94,.92))*.55;
        f += box(uv, vec2(.06,.08), vec2(.24,.77))*.30;
        l += frame(uv, vec2(.29,.47), vec2(.60,.77), .006);
        l += frame(uv, vec2(.64,.47), vec2(.94,.77), .006);
        l += frame(uv, vec2(.29,.08), vec2(.94,.41), .006);
        float pr = .35 + .25*(sin(uTime*.9)*.5+.5) + uHover*.2;
        f += box(uv, vec2(.33,.22), vec2(.33+.57*pr,.26))*.95;
        f += box(uv, vec2(.33,.31), vec2(.62,.33))*.5;
        f += box(uv, vec2(.33,.60), vec2(.50,.63))*.6;
        f += box(uv, vec2(.68,.60), vec2(.84,.63))*.6;
        float cursor = box(uv, vec2(.70+.08*sin(uTime*.7),.12), vec2(.715+.08*sin(uTime*.7),.17));
        vec3 col = mix(uFill, uLine, clamp(f+l+cursor,0.,1.));
        gl_FragColor = vec4(col, clamp(f*.9+l*.9+cursor,0.,1.)*(.85+uHover*.15));
        ${OUT}
      }`,
  });
  const ui = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.6), uiMat);
  ui.position.z = 0.01; panels[0].add(ui);
  return {
    group: g, radius: 1.7,
    update(t, dt, h) {
      uiMat.uniforms.uHover.value = h;
      panels.forEach((p, i) => {
        p.position.z = -i * (0.28 + h * 0.55);
        p.position.x = i * (0.12 + h * 0.18);
        p.position.y = -i * (0.1 + h * 0.12);
      });
      g.rotation.y = Math.sin(t * 0.5) * 0.25 - 0.25 - h * 0.25;
      g.rotation.x = Math.sin(t * 0.4) * 0.08;
    },
  };
}

function makeDevPortal() {
  const g = new THREE.Group();
  const size = 1.7;
  const box = edges(new THREE.BoxGeometry(size, size, size), C.ice, 0.85);
  const inner = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.55, 0)), lineMat(C.ice, 0.7));
  const pts = [];
  const n = 4;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    pts.push((i / (n - 1) - 0.5) * size, (j / (n - 1) - 0.5) * size, (k / (n - 1) - 0.5) * size);
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const lattice = new THREE.Points(pg, new THREE.PointsMaterial({ color: C.ice, size: 0.07, transparent: true, opacity: 0.9, depthWrite: false }));
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(size * 1.05, size * 1.05), new THREE.MeshBasicMaterial({ color: C.blue, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
  scan.rotation.x = -Math.PI / 2;
  const core = new THREE.Group(); core.add(box, lattice, scan);
  g.add(core, inner);
  return {
    group: g, radius: 1.6,
    update(t, dt, h) {
      core.rotation.y = t * (0.18 + h * 0.5); core.rotation.x = 0.5 + Math.sin(t * 0.3) * 0.1;
      inner.rotation.y = -t * (0.5 + h); inner.rotation.z = t * 0.3;
      core.scale.setScalar(1 + h * 0.18);
      scan.position.y = Math.sin(t * 1.2) * size * 0.5;
    },
  };
}

function makeAboutPortal(ctx) {
  const g = new THREE.Group();
  const orbMat = new THREE.ShaderMaterial({
    uniforms: { uTime: ctx.time, uHover: { value: 0 }, uDeep: { value: C.charcoal.clone() }, uBlue: { value: C.blue.clone() }, uIce: { value: C.ice.clone() } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){ vP = position; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform float uTime; uniform float uHover; uniform vec3 uDeep; uniform vec3 uBlue; uniform vec3 uIce; varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){
        float fr = pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0), 2.2);
        float lat = 1.0 - smoothstep(0.0, 0.035, abs(fract(vP.y*3.2 + uTime*0.08)-0.5));
        vec3 col = mix(uDeep, uBlue, 0.35 + 0.25*vP.y);
        col += uIce*fr*(1.0+uHover*0.8) + uIce*lat*0.18;
        gl_FragColor = vec4(col,1.0);
        ${OUT}
      }`,
  });
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.95, 48, 32), orbMat);
  const rA = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.008, 6, 128), new THREE.MeshBasicMaterial({ color: C.ice, transparent: true, opacity: 0.7 }));
  const rB = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.005, 6, 128), new THREE.MeshBasicMaterial({ color: C.ice, transparent: true, opacity: 0.4 }));
  rA.rotation.x = 1.25; rB.rotation.x = 1.9; rB.rotation.y = 0.5;
  const moonPivot = new THREE.Group();
  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: C.white }));
  moon.position.x = 1.45; moonPivot.add(moon); moonPivot.rotation.x = 1.25;
  g.add(orb, rA, rB, moonPivot);
  return {
    group: g, radius: 1.6,
    update(t, dt, h) {
      orbMat.uniforms.uHover.value = h;
      moonPivot.rotation.z = t * (0.6 + h);
      rA.rotation.z = t * 0.1; rB.rotation.z = -t * (0.08 + h * 0.4);
      orb.rotation.y = t * 0.15;
    },
  };
}

function makeContactPortal() {
  const g = new THREE.Group();
  const geo = new THREE.OctahedronGeometry(0.75, 0);
  const solid = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: C.charcoal, metalness: 0.7, roughness: 0.28, flatShading: true }));
  const wire = edges(geo, C.ice, 0.95);
  const beacon = new THREE.Group(); beacon.add(solid, wire);
  const pulses = [];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.0, 96), new THREE.MeshBasicMaterial({ color: C.ice, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    pulses.push(m); g.add(m);
  }
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: C.ice.clone() } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform vec3 uColor; varying vec2 vUv; void main(){ float a = (1.0-abs(vUv.x-0.5)*2.0); a = pow(a,3.0)*smoothstep(1.0,0.3,vUv.y)*smoothstep(0.0,0.3,vUv.y); gl_FragColor = vec4(uColor, a*0.35); ${OUT} }`,
  });
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 5), beamMat);
  g.add(beacon, beam);
  return {
    group: g, radius: 1.5,
    update(t, dt, h) {
      beacon.rotation.y = t * (0.4 + h); beacon.rotation.x = Math.sin(t * 0.5) * 0.2;
      const speed = 0.35 + h * 0.4;
      pulses.forEach((m, i) => {
        const p = (t * speed + i / 3) % 1;
        m.scale.setScalar(0.8 + p * 1.6);
        m.material.opacity = (1 - p) * (0.55 + h * 0.3);
      });
    },
  };
}

const FACTORY = { design: makeDesignPortal, uiux: makeUiuxPortal, dev: makeDevPortal, about: makeAboutPortal, contact: makeContactPortal };

/* =========================================================================
   createUniverse
   ========================================================================= */
export function createUniverse(canvas, opts) {
  const { quality = 'high', onProgress = () => {}, labels = {} } = opts;
  let reducedMotion = !!opts.reducedMotion;
  const low = quality === 'low';

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !low, alpha: true, powerPreference: 'high-performance' });
  let maxDpr = low ? 1.25 : 1.75;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(C.deep, 0.022);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 400);
  const ctx = { time: { value: 0 } };
  onProgress(0.35, 'Membangun semesta 3D');

  /* ---------- lights */
  scene.add(new THREE.AmbientLight(C.ice, 0.25));
  const key = new THREE.DirectionalLight(C.ice, 1.4); key.position.set(6, 9, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(C.blue, 2.2); rim.position.set(-8, -3, -6); scene.add(rim);

  const world = new THREE.Group(); scene.add(world);
  const glowTex = glowTexture();

  /* ---------- stars */
  const STAR_COUNT = low ? 1100 : 2600;
  const starGeo = new THREE.BufferGeometry();
  {
    const pos = new Float32Array(STAR_COUNT * 3); const size = new Float32Array(STAR_COUNT); const seed = new Float32Array(STAR_COUNT);
    for (let i = 0; i < STAR_COUNT; i++) {
      const near = i < STAR_COUNT * 0.22;
      const r = near ? 6 + Math.random() * 24 : 32 + Math.random() * 90;
      const th = Math.random() * Math.PI * 2; const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * (near ? 0.6 : 1);
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      size[i] = near ? 0.6 + Math.random() * 1.2 : 0.8 + Math.random() * 2.2;
      seed[i] = Math.random();
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    starGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  }
  const starMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: ctx.time, uPR: { value: renderer.getPixelRatio() }, uA: { value: C.ice.clone() }, uB: { value: C.white.clone() } },
    vertexShader: `attribute float aSize; attribute float aSeed; uniform float uTime; uniform float uPR; uniform vec3 uA; uniform vec3 uB;
      varying float vAlpha; varying vec3 vColor;
      void main(){
        vec4 mv = modelViewMatrix*vec4(position,1.0);
        gl_Position = projectionMatrix*mv;
        float tw = 0.55 + 0.45*sin(uTime*(0.5+aSeed*1.8) + aSeed*50.0);
        gl_PointSize = clamp(aSize*uPR*(38.0/-mv.z), 1.0, 9.0*uPR);
        vAlpha = tw*smoothstep(150.0, 12.0, -mv.z)*smoothstep(0.5, 3.0, -mv.z);
        vColor = mix(uA, uB, aSeed);
      }`,
    fragmentShader: `varying float vAlpha; varying vec3 vColor;
      void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(vColor, a*a*vAlpha); ${OUT} }`,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* ---------- the core (origin of ideas) */
  const coreGroup = new THREE.Group(); world.add(coreGroup);
  const coreMat = new THREE.ShaderMaterial({
    uniforms: { uTime: ctx.time, uPulse: { value: 0 }, uDeep: { value: C.deep.clone() }, uBlue: { value: C.blue.clone() }, uIce: { value: C.ice.clone() } },
    vertexShader: `uniform float uTime; uniform float uPulse; varying vec3 vN; varying vec3 vV; varying float vNoise; ${NOISE}
      void main(){
        vec3 p = position; vec3 d = normalize(p);
        float n = noise3(d*2.1 + vec3(uTime*0.16));
        float n2 = noise3(d*5.0 - vec3(uTime*0.22));
        p += normal*((n*0.26 + n2*0.08)*(1.0+uPulse*0.7));
        vNoise = n;
        vec4 mv = modelViewMatrix*vec4(p,1.0); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal);
        gl_Position = projectionMatrix*mv;
      }`,
    fragmentShader: `uniform float uPulse; uniform vec3 uDeep; uniform vec3 uBlue; uniform vec3 uIce; varying vec3 vN; varying vec3 vV; varying float vNoise;
      void main(){
        float fr = pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0), 2.4);
        vec3 col = mix(uDeep, uBlue, smoothstep(0.3,0.9,vNoise)*0.55);
        float band = 1.0 - smoothstep(0.0, 0.05, abs(fract(vNoise*7.0)-0.5));
        col += uIce*band*0.22 + uIce*fr*(0.95+uPulse*0.5);
        gl_FragColor = vec4(col,1.0);
        ${OUT}
      }`,
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, low ? 8 : 16), coreMat);
  const coreWire = edges(new THREE.IcosahedronGeometry(2.55, 1), C.ice, 0.22);
  const halo1 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.008, 6, 160), new THREE.MeshBasicMaterial({ color: C.ice, transparent: true, opacity: 0.35 }));
  const halo2 = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.005, 6, 160), new THREE.MeshBasicMaterial({ color: C.ice, transparent: true, opacity: 0.18 }));
  halo1.rotation.set(1.2, 0.2, 0); halo2.rotation.set(1.45, -0.4, 0.3);
  const coreGlow = glowSprite(glowTex, C.blue, 13, 0.55);
  coreGroup.add(coreGlow, core, coreWire, halo1, halo2);

  /* ---------- floating shards */
  const SHARDS = low ? 22 : 64;
  const shardGeo = new THREE.OctahedronGeometry(0.2, 0);
  const shardMat = new THREE.MeshStandardMaterial({ color: '#1d2433', metalness: 0.65, roughness: 0.3, flatShading: true });
  const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARDS);
  const shardData = [];
  for (let i = 0; i < SHARDS; i++) {
    const r = 5 + Math.random() * 14; const a = Math.random() * Math.PI * 2;
    shardData.push({
      base: new THREE.Vector3(Math.cos(a) * r, (Math.random() - 0.5) * 12, Math.sin(a) * r - 2),
      rot: new THREE.Euler(Math.random() * 6, Math.random() * 6, 0),
      spin: 0.1 + Math.random() * 0.5, amp: 0.2 + Math.random() * 0.6, phase: Math.random() * 6,
      scale: 0.4 + Math.random() * 1.6,
    });
  }
  world.add(shards);
  const _m = new THREE.Matrix4(); const _q = new THREE.Quaternion(); const _s = new THREE.Vector3(); const _p = new THREE.Vector3(); const _e = new THREE.Euler();

  /* ---------- portals */
  const portals = {};
  const order = ['design', 'uiux', 'dev', 'about', 'contact'];
  order.forEach((id, i) => {
    const visual = FACTORY[id](ctx);
    const root = new THREE.Group(); root.name = id;
    const float = new THREE.Group(); root.add(float);
    float.add(visual.group);
    const glow = glowSprite(glowTex, new THREE.Color(PORTAL_TINT[id]), 6.2, 0.22);
    glow.position.z = -0.6; float.add(glow);
    const hit = hitArea(visual.radius + 0.35); hit.userData.portal = id; float.add(hit);
    root.scale.setScalar(0.0001);
    world.add(root);
    portals[id] = { id, i, root, float, visual, glow, hit, hover: 0, hoverTarget: 0, appear: 0 };
  });

  /* ---------- connection lines (core → portals), data pulses travel outward */
  const linkMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: ctx.time, uReveal: { value: 0 }, uColor: { value: C.ice.clone() } },
    vertexShader: `attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; uniform float uReveal; uniform vec3 uColor; varying float vT;
      void main(){
        if(vT > uReveal) discard;
        float pulse = smoothstep(0.08, 0.0, abs(fract(vT*1.5 - uTime*0.22) - 0.5));
        float a = 0.10 + pulse*0.55;
        a *= smoothstep(0.0,0.08,vT);
        gl_FragColor = vec4(uColor, a);
        ${OUT}
      }`,
  });
  const links = new THREE.Group(); world.add(links);
  function buildLinks() {
    links.children.forEach((l) => l.geometry.dispose());
    links.clear();
    const from = coreGroup.position;
    order.forEach((id) => {
      const to = portals[id].root.position;
      const mid = from.clone().lerp(to, 0.5); mid.y += 1.8; mid.z += 1.5;
      const curve = new THREE.QuadraticBezierCurve3(from.clone(), mid, to.clone());
      const pts = curve.getPoints(80);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      geo.setAttribute('aT', new THREE.Float32BufferAttribute(pts.map((_, k) => k / (pts.length - 1)), 1));
      links.add(new THREE.Line(geo, linkMat));
    });
  }

  /* ---------- layout */
  let layoutKey = null; let layout = LAYOUTS.wide;
  function applyLayout(animate) {
    const key = window.innerWidth <= 900 ? 'tall' : 'wide';
    if (key === layoutKey) return false;
    layoutKey = key; layout = LAYOUTS[key];
    coreGroup.position.fromArray(layout.core);
    order.forEach((id) => {
      const target = new THREE.Vector3().fromArray(layout.portals[id]);
      if (animate && gsap) gsap.to(portals[id].root.position, { x: target.x, y: target.y, z: target.z, duration: 0.8, ease: 'power3.inOut', onUpdate: buildLinks });
      else portals[id].root.position.copy(target);
    });
    buildLinks();
    return true;
  }
  applyLayout(false);

  /* ---------- camera rig */
  const rig = {
    pos: new THREE.Vector3().fromArray(layout.welcome.pos),
    target: new THREE.Vector3().fromArray(layout.welcome.target),
    fov: layout.welcome.fov,
  };
  const state = {
    mode: 'welcome',     // welcome | intro | hub | travel | room
    room: null,
    focus: null,
    yaw: 0, yawVel: 0, pitch: 0,
    pointer: new THREE.Vector2(0, 0), pointerSmooth: new THREE.Vector2(0, 0),
    roomScroll: 0, roomScrollSmooth: 0,
    covered: false,
    pulse: 0,
  };

  /* Desktop: kamera dihitung otomatis supaya SEMUA objek muat utuh di sisi
     kanan layar (teks hero di kiri), berapa pun ukuran layarnya. */
  const VIEW = { center: 0.69, half: 0.29, fill: 0.70, lift: 0.9 };
  function hubRig() {
    const c = layout.camera;
    if (layoutKey !== 'wide') return { pos: new THREE.Vector3().fromArray(c.pos), target: new THREE.Vector3().fromArray(c.target), fov: c.fov };
    const sc = layout.scale || 1;
    const pts = order.map((id) => [layout.portals[id], 2.1 * sc]).concat([[layout.core, 3.6]]);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    pts.forEach(([p, r]) => { x0 = Math.min(x0, p[0] - r); x1 = Math.max(x1, p[0] + r); y0 = Math.min(y0, p[1] - r); y1 = Math.max(y1, p[1] + r); });
    const cx = (x0 + x1) / 2; const cy = (y0 + y1) / 2;
    const hx = (x1 - x0) / 2; const hy = (y1 - y0) / 2;
    const fov = c.fov; const t = Math.tan(THREE.MathUtils.degToRad(fov / 2));
    const aspect = (canvas.clientWidth || window.innerWidth) / (canvas.clientHeight || window.innerHeight);
    const d = Math.max(hy / (VIEW.fill * t), hx / (VIEW.half * 2 * t * aspect)) * 1.08 + 3;
    return { pos: new THREE.Vector3(cx, cy - VIEW.lift + 0.6, d), target: new THREE.Vector3(cx, cy - VIEW.lift, 0), fov };
  }
  function applyViewOffset(w, h) {
    if (layoutKey === 'wide') camera.setViewOffset(w, h, -(VIEW.center - 0.5) * w, 0, w, h);
    else camera.clearViewOffset();
  }

  function portalWorld(id) {
    const v = new THREE.Vector3();
    if (id === 'work') return v.copy(coreGroup.position).applyMatrix4(world.matrixWorld);
    portals[id].root.getWorldPosition(v); return v;
  }

  /* where the camera rests while a room is open: the sector's object sits to
     the right of the room's hero text (wide) or above it (tall). */
  function roomRig(id) {
    const p = portalWorld(id);
    const tall = layoutKey === 'tall';
    const dist = id === 'work' ? 11 : id === 'uiux' ? 7.6 : 6.6;
    const pos = p.clone().add(new THREE.Vector3(tall ? 0 : -1.2, tall ? -1.6 : 0.3, dist));
    const target = p.clone().add(new THREE.Vector3(tall ? 0 : -3.0, tall ? -2.4 : 0, 0));
    return { pos, target, fov: tall ? 52 : 40 };
  }

  function tweenRig(to, duration, ease = 'expo.inOut') {
    return new Promise((resolve) => {
      if (!gsap || reducedMotion || duration === 0) {
        rig.pos.copy(to.pos); rig.target.copy(to.target); rig.fov = to.fov; resolve(); return;
      }
      gsap.killTweensOf([rig.pos, rig.target, rig]);
      gsap.to(rig.pos, { x: to.pos.x, y: to.pos.y, z: to.pos.z, duration, ease });
      gsap.to(rig.target, { x: to.target.x, y: to.target.y, z: to.target.z, duration, ease });
      gsap.to(rig, { fov: to.fov, duration, ease, onComplete: resolve });
    });
  }

  /* ---------- picking */
  const raycaster = new THREE.Raycaster();
  const hits = order.map((id) => portals[id].hit);
  let hovered = null;
  let listeners = { hover: [], select: [] };
  const emit = (type, v) => listeners[type].forEach((fn) => fn(v));

  function pick(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const res = raycaster.intersectObjects(hits, false);
    return res.length ? res[0].object.userData.portal : null;
  }

  function setHovered(id) {
    if (id === hovered) return;
    hovered = id;
    order.forEach((k) => { portals[k].hoverTarget = k === id || k === state.focus ? 1 : 0; });
    emit('hover', id);
  }

  let drag = null;
  function onPointerDown(e) {
    if (e.target !== canvas || state.mode !== 'hub') return;
    drag = { x: e.clientX, y: e.clientY, moved: 0, last: e.clientX, t: performance.now(), mouse: e.pointerType === 'mouse' };
    if (drag.mouse) canvas.setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e) {
    const cr = canvas.getBoundingClientRect();
    state.pointer.set(((e.clientX - cr.left) / cr.width) * 2 - 1, -((e.clientY - cr.top) / cr.height) * 2 + 1);
    if (state.mode !== 'hub') return;
    if (drag && !drag.mouse) { drag.moved += Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y); return; }
    if (drag) {
      const dx = e.clientX - drag.last; drag.last = e.clientX;
      drag.moved += Math.abs(dx) + Math.abs(e.clientY - drag.y) * 0.01;
      state.yawVel = dx * 0.0035;
      state.yaw += dx * 0.0035;
      document.body.classList.toggle('is-dragging', drag.moved > 6);
    }
    if (e.pointerType === 'mouse' && e.target === canvas) setHovered(pick(e.clientX, e.clientY));
    else if (e.target !== canvas && !drag) setHovered(state.focus);
  }
  function onPointerUp(e) {
    if (!drag) return;
    const wasClick = drag.moved < 6;
    drag = null; document.body.classList.remove('is-dragging');
    if (wasClick && state.mode === 'hub' && e.target === canvas) {
      const id = pick(e.clientX, e.clientY);
      if (id) emit('select', id);
    }
  }
  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', () => { drag = null; document.body.classList.remove('is-dragging'); });

  /* ---------- resize */
  function resize() {
    const w = canvas.clientWidth || window.innerWidth; const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const changed = applyLayout(true);
    applyViewOffset(w, h);
    camera.updateProjectionMatrix();
    starMat.uniforms.uPR.value = renderer.getPixelRatio();
    if (!changed && state.mode === 'hub') { const to = hubRig(); rig.pos.copy(to.pos); rig.target.copy(to.target); }
    if (changed) {
      if (state.mode === 'hub') tweenRig(hubRig(), 0.8, 'power3.inOut');
      else if (state.mode === 'welcome') { const wl = layout.welcome; tweenRig({ pos: new THREE.Vector3().fromArray(wl.pos), target: new THREE.Vector3().fromArray(wl.target), fov: wl.fov }, 0.8, 'power3.inOut'); }
      else if (state.mode === 'room' && state.room) setTimeout(() => tweenRig(roomRig(state.room), 0.8, 'power3.inOut'), 850);
    }
  }
  window.addEventListener('resize', resize);
  resize();

  /* ---------- labels (HTML buttons tracked to 3D positions) */
  const _v = new THREE.Vector3();
  function updateLabels() {
    if (state.mode !== 'hub' && state.mode !== 'intro') return;
    const w = canvas.clientWidth; const h = canvas.clientHeight;
    order.forEach((id) => {
      const el = labels[id]; if (!el) return;
      const p = portals[id];
      p.root.getWorldPosition(_v);
      _v.y -= (p.visual.radius + 0.55) * p.root.scale.x;
      _v.project(camera);
      const x = (_v.x * 0.5 + 0.5) * w; const y = (-_v.y * 0.5 + 0.5) * h;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, 0)`;
      el.style.opacity = _v.z > 1 ? 0 : Math.min(1, p.appear * 1.2);
    });
  }

  /* ---------- adaptive quality */
  let frameSamples = []; let adapted = false;
  function adapt(dt) {
    if (adapted || state.mode !== 'hub') return;
    frameSamples.push(dt);
    if (frameSamples.length < 120) return;
    adapted = true;
    const avg = frameSamples.reduce((a, b) => a + b, 0) / frameSamples.length;
    if (avg > 1 / 40) {
      maxDpr = 1; renderer.setPixelRatio(1); resize();
      starGeo.setDrawRange(0, Math.floor(STAR_COUNT * 0.55));
      shards.count = Math.floor(SHARDS * 0.5);
      document.documentElement.dataset.quality = 'reduced';
    }
  }

  /* ---------- loop */
  const clock = new THREE.Clock();
  let t = 0; let running = true;
  function frame() {
    const rawDt = Math.min(clock.getDelta(), 0.1);
    adapt(rawDt);
    if (state.covered) return; // a room's opaque content covers the canvas
    const speed = reducedMotion ? 0.18 : 1;
    const dt = rawDt * speed;
    t += dt; ctx.time.value = t;

    // drag inertia & pointer smoothing
    if (!drag) { state.yawVel *= Math.pow(0.04, rawDt); state.yaw += state.yawVel; }
    if (state.mode === 'hub' && !drag && !reducedMotion) state.yaw = damp(state.yaw, Math.round(state.yaw / (Math.PI * 2)) * Math.PI * 2 + Math.sin(t * 0.08) * 0.06, 0.25, rawDt);
    state.pointerSmooth.x = damp(state.pointerSmooth.x, reducedMotion ? 0 : state.pointer.x, 3, rawDt);
    state.pointerSmooth.y = damp(state.pointerSmooth.y, reducedMotion ? 0 : state.pointer.y, 3, rawDt);
    world.rotation.y = state.yaw * (layoutKey === 'tall' ? 0.35 : 1);

    // core
    state.pulse = damp(state.pulse, hovered ? 1 : 0, 4, rawDt);
    coreMat.uniforms.uPulse.value = state.pulse;
    core.rotation.y = t * 0.08; core.rotation.x = t * 0.05;
    coreWire.rotation.y = -t * 0.05 + state.pointerSmooth.x * 0.3; coreWire.rotation.x = state.pointerSmooth.y * 0.2;
    halo1.rotation.z = t * 0.06; halo2.rotation.z = -t * 0.04;

    // shards
    for (let i = 0; i < shards.count; i++) {
      const d = shardData[i];
      _p.copy(d.base); _p.y += Math.sin(t * 0.4 + d.phase) * d.amp;
      _q.setFromEuler(_e.set(d.rot.x + t * d.spin, d.rot.y + t * d.spin * 0.7, 0));
      _s.setScalar(d.scale);
      _m.compose(_p, _q, _s); shards.setMatrixAt(i, _m);
    }
    shards.instanceMatrix.needsUpdate = true;
    stars.rotation.y = t * 0.004;

    // portals
    order.forEach((id) => {
      const p = portals[id];
      p.hover = damp(p.hover, p.hoverTarget, 6, rawDt);
      p.float.position.y = Math.sin(t * 0.6 + p.i * 1.3) * 0.18;
      const isRoom = state.mode === 'room' && state.room === id;
      const roomSpin = isRoom ? state.roomScrollSmooth * Math.PI * 0.8 : 0;
      p.float.rotation.y = roomSpin;
      const sc = p.appear * (layout.scale || 1) * (1 + p.hover * 0.14 + (isRoom ? 0.25 : 0));
      p.root.scale.setScalar(Math.max(0.0001, sc));
      p.glow.material.opacity = 0.16 + p.hover * 0.22;
      // face the camera loosely (the world rotates under drag)
      p.root.quaternion.copy(world.quaternion).invert();
      p.visual.update(t, dt, p.hover);
    });

    // camera
    state.roomScrollSmooth = damp(state.roomScrollSmooth, state.roomScroll, 4, rawDt);
    const par = 1;
    camera.position.copy(rig.pos);
    camera.position.x += state.pointerSmooth.x * 0.9 * par;
    camera.position.y += state.pointerSmooth.y * 0.55 * par;
    camera.position.z += state.roomScrollSmooth * 7; camera.position.y -= state.roomScrollSmooth * 2;
    camera.lookAt(rig.target);
    if (Math.abs(camera.fov - rig.fov) > 0.01) { camera.fov = rig.fov; camera.updateProjectionMatrix(); }

    renderer.render(scene, camera);
    updateLabels();
    opts.onFrame?.(state);
  }

  function start() { if (!running) { running = true; clock.getDelta(); } renderer.setAnimationLoop(frame); }
  function stop() { running = false; renderer.setAnimationLoop(null); }
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  /* ---------- warm up shaders so the first frame doesn't hitch */
  onProgress(0.7, 'Menyiapkan efek visual');
  const ready = (renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve(renderer.compile(scene, camera)))
    .catch(() => {})
    .then(() => { onProgress(0.95, 'Hampir selesai'); start(); });

  /* ---------- appear animation helpers */
  function revealPortals(stagger = 0.14, delay = 0) {
    if (!gsap || reducedMotion) { order.forEach((id) => { portals[id].appear = 1; }); linkMat.uniforms.uReveal.value = 1; return; }
    order.forEach((id, i) => gsap.to(portals[id], { appear: 1, duration: 1.1, delay: delay + i * stagger, ease: 'back.out(1.6)' }));
    gsap.to(linkMat.uniforms.uReveal, { value: 1, duration: 1.6, delay: delay + 0.3, ease: 'power2.inOut' });
  }

  /* =======================================================================
     Public API
     ======================================================================= */
  return {
    ready,
    order,
    get mode() { return state.mode; },
    on(type, fn) { listeners[type].push(fn); },

    setReducedMotion(v) { reducedMotion = v; },

    /** Cinematic flight from the welcome view into the hub. */
    playIntro() {
      state.mode = 'intro';
      return new Promise((resolve) => {
        if (!gsap || reducedMotion) { this.skipIntro(); resolve(); return; }
        const to = hubRig();
        const tl = gsap.timeline({ onComplete: () => { state.mode = 'hub'; resolve(); } });
        tl.to(rig.pos, { x: -2, y: 3.5, z: 40, duration: 0.9, ease: 'power2.in' }, 0);
        tl.to(rig.target, { x: 0, y: 0, z: 0, duration: 1.2, ease: 'power2.inOut' }, 0);
        tl.to(rig, { fov: 60, duration: 0.9, ease: 'power2.in' }, 0);
        tl.to(rig.pos, { x: to.pos.x, y: to.pos.y, z: to.pos.z, duration: 2.0, ease: 'expo.out' }, 0.9);
        tl.to(rig.target, { x: to.target.x, y: to.target.y, z: to.target.z, duration: 2.0, ease: 'expo.out' }, 0.9);
        tl.to(rig, { fov: to.fov, duration: 2.0, ease: 'expo.out' }, 0.9);
        tl.add(() => revealPortals(0.12, 0), 1.05);
        this._intro = tl;
      });
    },

    skipIntro() {
      this._intro?.progress(1).kill();
      const to = hubRig();
      rig.pos.copy(to.pos); rig.target.copy(to.target); rig.fov = to.fov;
      order.forEach((id) => { gsap?.killTweensOf(portals[id]); portals[id].appear = 1; });
      linkMat.uniforms.uReveal.value = 1;
      state.mode = 'hub';
    },

    /** Hub: gently frame one portal (wheel / arrow keys / map) or null. */
    focus(id) {
      state.focus = id;
      order.forEach((k) => { portals[k].hoverTarget = k === id || k === hovered ? 1 : 0; });
      if (state.mode !== 'hub') return;
      const base = hubRig();
      if (id) {
        const p = portalWorld(id);
        base.target.lerp(p, 0.72);
        base.pos.x += p.x * 0.42; base.pos.y += p.y * 0.3; base.pos.z -= 4;
        base.fov -= 3;
      }
      tweenRig(base, 1.3, 'power3.inOut');
    },

    /** Fly into a portal (hub → room). Resolves when the camera is inside. */
    async enter(id) {
      state.mode = 'travel'; state.room = id; setHovered(null);
      const p = portalWorld(id);
      const dir = camera.position.clone().sub(p).normalize();
      if (!reducedMotion && gsap) {
        if (portals[id]) portals[id].hoverTarget = 1;
        await tweenRig({ pos: p.clone().add(dir.multiplyScalar(id === 'work' ? 3.5 : 2.4)), target: p.clone(), fov: 34 }, 1.25, 'expo.inOut');
      }
      this.park(id);
    },

    /** Place the camera at a room's vantage point instantly. */
    park(id) {
      state.mode = 'room'; state.room = id; state.roomScroll = 0; state.roomScrollSmooth = 0;
      order.forEach((k) => { portals[k].appear = 1; portals[k].hoverTarget = k === id ? 1 : 0; });
      linkMat.uniforms.uReveal.value = 1;
      const to = roomRig(id);
      rig.pos.copy(to.pos).add(new THREE.Vector3(0, 0, reducedMotion ? 0 : 1.8)); rig.target.copy(to.target); rig.fov = to.fov;
      tweenRig(to, 1.4, 'power3.out');
    },

    /** Room → hub. */
    exitToHub() {
      state.mode = 'hub'; state.room = null; state.covered = false; state.roomScroll = 0;
      order.forEach((k) => { portals[k].hoverTarget = k === state.focus ? 1 : 0; });
      const base = hubRig();
      return tweenRig(base, 1.3, 'expo.inOut');
    },

    setRoomScroll(progress, coveredFlag) {
      state.roomScroll = progress;
      if (coveredFlag !== state.covered) { state.covered = coveredFlag; if (!coveredFlag) clock.getDelta(); }
    },

    /** Screen position of a portal — used as the origin of the warp transition. */
    screenPosition(id) {
      const v = portalWorld(id).project(camera);
      return { x: (v.x * 0.5 + 0.5) * canvas.clientWidth, y: (-v.y * 0.5 + 0.5) * canvas.clientHeight };
    },

    hover(id) { setHovered(id); },
  };
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) || !!c.getContext('webgl');
  } catch { return false; }
}
