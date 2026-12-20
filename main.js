import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BRANDS_META, CARS_CATALOG, getBrandsList, getCarById } from './carsData.js';
import { getSharedPBRTextures } from './textures.js';
import { buildCar } from './carBuilder.js';

const PAINT_PALETTE = [
  '#1b499c', '#dc1414', '#065f46', '#f1f5f9', '#111827', '#475569',
  '#ea580c', '#eab308', '#6d28d9', '#0284c7', '#84cc16', '#991b1b',
  '#0f766e', '#b45309', '#38bdf8', '#94a3b8', '#4c1d95', '#be185d'
];

const CALIPER_PALETTE = ['#e11d48', '#f59e0b', '#06b6d4', '#84cc16', '#f8fafc', '#18181b'];
const LEATHER_PALETTE = ['#1f232b', '#8a4b25', '#7a1622', '#d6cbb8', '#1b2b4a', '#3f3832'];

const WHEEL_STYLES = [
  { id: 'forged5', label: 'Forged 5-Spoke' },
  { id: 'mesh', label: 'Y-Mesh Motorsport' },
  { id: 'centerlock', label: 'Centerlock GT3' },
  { id: 'dish', label: 'Deep Dish Chrome' },
  { id: 'turbofan', label: 'Aero Turbofan' },
  { id: 'offroad', label: 'Beadlock Offroad' }
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.engineNodes = null;
    this.hornNodes = null;
    this.muted = false;
    this.unlocked = false;
    this.noiseBuffer = null;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.65;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.ratio.value = 6;
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      // Shared white-noise buffer for turbo, air suspension, backfire
      const sr = this.ctx.sampleRate;
      this.noiseBuffer = this.ctx.createBuffer(1, sr * 1.5, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.unlocked = true;
    const banner = document.getElementById('audio-unlock-banner');
    if (banner) banner.classList.add('hidden');
    return true;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.65, this.ctx.currentTime, 0.04);
    }
  }

  startEngineSynth(car) {
    if (!this.unlock() || !this.ctx) return;
    this.stopEngineSynth();

    const now = this.ctx.currentTime;
    const engineGain = this.ctx.createGain();
    engineGain.gain.setValueAtTime(0.001, now);
    engineGain.gain.exponentialRampToValueAtTime(0.32, now + 0.35);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.Q.value = 2.4;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();

    const g1 = this.ctx.createGain();
    const g2 = this.ctx.createGain();
    const g3 = this.ctx.createGain();
    const gSub = this.ctx.createGain();

    const t = car.engineType;
    if (t === 'ev') {
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc3.type = 'sine';
      subOsc.type = 'sine';
      g1.gain.value = 0.25;
      g2.gain.value = 0.14;
      g3.gain.value = 0.08;
      gSub.gain.value = 0.1;
    } else if (t === 'rotary') {
      osc1.type = 'sawtooth';
      osc2.type = 'sawtooth';
      osc3.type = 'triangle';
      subOsc.type = 'sine';
      g1.gain.value = 0.34;
      g2.gain.value = 0.26;
      g3.gain.value = 0.2;
      gSub.gain.value = 0.18;
    } else if (t === 'v12' || t === 'v10' || t === 'v16' || t === 'w16') {
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc3.type = 'sawtooth';
      subOsc.type = 'triangle';
      g1.gain.value = 0.36;
      g2.gain.value = 0.28;
      g3.gain.value = 0.24;
      gSub.gain.value = 0.22;
    } else {
      osc1.type = 'sawtooth';
      osc2.type = 'square';
      osc3.type = 'triangle';
      subOsc.type = 'sine';
      g1.gain.value = 0.36;
      g2.gain.value = 0.14;
      g3.gain.value = 0.24;
      gSub.gain.value = 0.32;
    }

    osc1.connect(g1).connect(filter);
    osc2.connect(g2).connect(filter);
    osc3.connect(g3).connect(filter);
    subOsc.connect(gSub).connect(filter);

    // Subtle turbo spool whine
    const turboOsc = this.ctx.createOscillator();
    turboOsc.type = 'sine';
    const turboGain = this.ctx.createGain();
    turboGain.gain.value = 0;
    turboOsc.connect(turboGain).connect(this.masterGain);

    filter.connect(engineGain).connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    subOsc.start(now);
    turboOsc.start(now);

    this.engineNodes = {
      engineGain,
      filter,
      osc1,
      osc2,
      osc3,
      subOsc,
      turboOsc,
      turboGain,
      type: t,
      hasTurbo: car.turbo
    };
  }

  updateEngineSynth(rpm, redline, throttle, speed) {
    if (!this.engineNodes || !this.ctx) return;
    const now = this.ctx.currentTime;
    const norm = Math.max(0, Math.min(1.08, rpm / Math.max(redline, 5000)));
    const { filter, osc1, osc2, osc3, subOsc, turboOsc, turboGain, engineGain, type, hasTurbo } = this.engineNodes;

    if (type === 'ev') {
      const f = 90 + (speed * 2.4) + norm * 320;
      osc1.frequency.setTargetAtTime(f, now, 0.03);
      osc2.frequency.setTargetAtTime(f * 2.01, now, 0.03);
      osc3.frequency.setTargetAtTime(f * 3.0, now, 0.03);
      subOsc.frequency.setTargetAtTime(f * 0.5, now, 0.03);
      filter.frequency.setTargetAtTime(550 + norm * 1800, now, 0.04);
      engineGain.gain.setTargetAtTime(0.05 + throttle * 0.2 + norm * 0.14, now, 0.05);
      turboGain.gain.setTargetAtTime(0, now, 0.04);
      return;
    }

    let baseMult = 1.0;
    if (type === 'v12' || type === 'v16') baseMult = 1.48;
    else if (type === 'v10') baseMult = 1.32;
    else if (type === 'rotary') baseMult = 1.56;
    else if (type === 'flat6' || type === 'i6') baseMult = 1.12;
    else if (type === 'v8' || type === 'w12' || type === 'w16') baseMult = 0.88;
    else baseMult = 0.96;

    const f0 = Math.max(24, (rpm / 60) * 1.15 * baseMult);
    osc1.frequency.setTargetAtTime(f0, now, 0.025);
    osc2.frequency.setTargetAtTime(f0 * (type === 'v10' || type === 'v12' ? 1.5 : 2.0), now, 0.025);
    osc3.frequency.setTargetAtTime(f0 * (type === 'v8' ? 2.5 : 3.0), now, 0.025);
    subOsc.frequency.setTargetAtTime(f0 * 0.5, now, 0.025);

    const cutoff = 240 + norm * 2600 + throttle * 1100;
    filter.frequency.setTargetAtTime(cutoff, now, 0.03);
    engineGain.gain.setTargetAtTime(0.2 + throttle * 0.24 + norm * 0.12, now, 0.04);

    if (hasTurbo) {
      const spoolFreq = 1600 + norm * 3800;
      const spoolVol = Math.max(0, (norm - 0.3) * 0.06 * (0.3 + throttle * 0.9));
      turboOsc.frequency.setTargetAtTime(spoolFreq, now, 0.05);
      turboGain.gain.setTargetAtTime(spoolVol, now, 0.05);
    } else {
      turboGain.gain.setTargetAtTime(0, now, 0.05);
    }
  }

  stopEngineSynth() {
    if (!this.engineNodes || !this.ctx) return;
    const nodes = this.engineNodes;
    this.engineNodes = null;
    const now = this.ctx.currentTime;
    try {
      nodes.engineGain.gain.setTargetAtTime(0.0001, now, 0.08);
      nodes.turboGain.gain.setTargetAtTime(0.0001, now, 0.05);
      setTimeout(() => {
        try {
          nodes.osc1.stop();
          nodes.osc2.stop();
          nodes.osc3.stop();
          nodes.subOsc.stop();
          nodes.turboOsc.stop();
        } catch (_) {}
      }, 240);
    } catch (_) {}
  }

  playStarterCrank(isEv) {
    if (!this.unlock() || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (isEv) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.38);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.22, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.46);
      return;
    }

    // 3 rapid starter crank pulses
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.14;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(68, t);
      osc.frequency.linearRampToValueAtTime(94, t + 0.09);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.24, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  }

  playBackfire() {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(420, now);
    bp.Q.value = 1.1;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    noise.connect(bp).connect(g).connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 0.18);
  }

  playBlowOff() {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(3400, now);
    hp.frequency.exponentialRampToValueAtTime(1400, now + 0.28);
    hp.Q.value = 4.0;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    noise.connect(hp).connect(g).connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 0.32);
  }

  playAirSuspension() {
    if (!this.unlock() || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2200, now);
    bp.Q.value = 1.8;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

    noise.connect(bp).connect(g).connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 0.5);
  }

  playDoorClunk(opening) {
    if (!this.unlock() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(opening ? 140 : 105, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playTurnTick(on) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(on ? 880 : 660, now);
    g.gain.setValueAtTime(0.055, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  startHorn() {
    if (!this.unlock() || !this.ctx || this.hornNodes) return;
    const now = this.ctx.currentTime;
    const o1 = this.ctx.createOscillator();
    const o2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o1.type = 'sawtooth';
    o2.type = 'sawtooth';
    o1.frequency.value = 392;
    o2.frequency.value = 493.88;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1850;

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.03);

    o1.connect(filter);
    o2.connect(filter);
    filter.connect(g).connect(this.masterGain);
    o1.start(now);
    o2.start(now);
    this.hornNodes = { o1, o2, g };
  }

  stopHorn() {
    if (!this.hornNodes || !this.ctx) return;
    const { o1, o2, g } = this.hornNodes;
    this.hornNodes = null;
    const now = this.ctx.currentTime;
    g.gain.setTargetAtTime(0.0001, now, 0.03);
    setTimeout(() => {
      try {
        o1.stop();
        o2.stop();
      } catch (_) {}
    }, 100);
  }
}

const sound = new SoundEngine();

const state = {
  carId: 'bmw-m3-e46',
  paintColor: '#1b499c',
  paintFinish: 'gloss',
  caliperColor: '#f59e0b',
  interiorColor: '#1f232b',
  wheelStyle: 'mesh',
  rimFinish: 'silver',
  suspensionMm: 0,
  wheelScale: 1.0,
  camberDeg: 0,
  spoiler: 'lip',
  doorLeftOpen: false,
  doorRightOpen: false,
  hoodOpen: false,
  windowsDown: false,
  wipersOn: false,
  headlights: 1, // 0=DRL, 1=Low, 2=High
  signalLeft: false,
  signalRight: false,
  hazard: false,
  underglow: false,
  autoRotate: false,
  studioMode: 'studio', // studio, night, neon
  engineOn: false,
  gear: 'P',
  handbrake: true,
  steerDeg: 0,
  gasPressed: false,
  brakePressed: false,
  rpm: 0,
  speed: 0,
  boostBar: 0,
  flameTimer: 0,
  cameraMode: 'orbit', // orbit, cockpit, hood, wheel, rear
  cockpitSubView: 'driver', // driver, gauges, console
  cockpitLookYaw: 0,
  cockpitLookPitch: 0,
  inTransition: false,
  selectedBrand: 'BMW',
  catalogBodyFilter: 'all',
  catalogSearch: ''
};

let scene, camera, renderer, controls, turntableGroup;
let studioLights = {};
let activeCar = null;
let lastBlinkPhase = false;
let wiperPhase = 0;
let prevRpm = 0;

// Camera smooth lerp state
const camLerp = {
  active: false,
  targetPos: new THREE.Vector3(),
  targetLook: new THREE.Vector3(),
  onComplete: null
};

// Animation numeric state for smooth springs
const animState = {
  doorLeft: 0,
  doorRight: 0,
  hood: 0,
  windowDrop: 0,
  suspensionY: 0,
  steerRad: 0,
  shifterTilt: -0.25,
  handbrakePull: 0.45,
  brakePedal: 0,
  gasPedal: 0,
  wheelSpinX: 0
};

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let isPointerDragging = false;
let pointerDownPos = { x: 0, y: 0 };

function setLoadingProgress(percent, text) {
  const fill = document.getElementById('loading-bar-fill');
  const status = document.getElementById('loading-status');
  const pct = document.getElementById('loading-percent');
  if (fill) fill.style.width = `${percent}%`;
  if (status) status.textContent = text;
  if (pct) pct.textContent = `${Math.round(percent)}%`;
}

function hideLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  if (screen) {
    screen.classList.add('fade-out');
    setTimeout(() => screen.classList.add('hidden'), 500);
  }
}

function initThree() {
  const canvas = document.getElementById('garage-canvas');
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090c12);
  scene.fog = new THREE.FogExp2(0x090c12, 0.022);

  camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.05, 120);
  camera.position.set(4.5, 1.85, 4.9);

  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 2.3;
  controls.maxDistance = 11.5;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.target.set(0, 0.65, 0);

  // Studio IBL environment (PMREMGenerator + RoomEnvironment)
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
  scene.environmentIntensity = 0.95;
  roomEnv.dispose();
  pmrem.dispose();

  buildGarageHangar();
}

function buildGarageHangar() {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const pbr = getSharedPBRTextures(maxAniso);

  // Wet Reflective Concrete Garage Floor
  const floorGeo = new THREE.CircleGeometry(36, 72);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x9aa3b4,
    map: pbr.concrete.colorMap,
    bumpMap: pbr.concrete.bumpMap,
    bumpScale: 0.015,
    roughnessMap: pbr.concrete.roughnessMap,
    roughness: 0.85,
    metalness: 0.14,
    envMapIntensity: 1.5
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.receiveShadow = true;
  scene.add(floor);

  // Rotating Turntable Podium
  turntableGroup = new THREE.Group();
  scene.add(turntableGroup);

  const podiumGeo = new THREE.CylinderGeometry(3.25, 3.45, 0.06, 72);
  const podiumMat = new THREE.MeshStandardMaterial({
    color: 0x121620,
    map: pbr.carbon.colorMap,
    roughnessMap: pbr.carbon.roughnessMap,
    roughness: 0.35,
    metalness: 0.35
  });
  const podium = new THREE.Mesh(podiumGeo, podiumMat);
  podium.position.y = 0.03;
  podium.receiveShadow = true;
  turntableGroup.add(podium);

  const trimRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.26, 0.028, 12, 96),
    new THREE.MeshStandardMaterial({
      color: 0xd0d8e4,
      metalness: 0.9,
      roughness: 0.2
    })
  );
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.y = 0.055;
  turntableGroup.add(trimRing);

  const ledRingMat = new THREE.MeshBasicMaterial({ color: 0x00d2ff });
  const ledRing = new THREE.Mesh(new THREE.TorusGeometry(3.38, 0.014, 8, 96), ledRingMat);
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.y = 0.022;
  turntableGroup.add(ledRing);

  // Hangar Walls, Pillars & Glowing Overhead Softboxes
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x10141d,
    roughness: 0.72,
    metalness: 0.35
  });

  const domeWall = new THREE.Mesh(
    new THREE.CylinderGeometry(24, 24, 11, 48, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x0c1018, side: THREE.BackSide, roughness: 0.8, metalness: 0.25 })
  );
  domeWall.position.y = 5.4;
  scene.add(domeWall);

  // Industrial Steel Pillars around perimeter
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9.5, 0.65), wallMat);
    pillar.position.set(Math.cos(a) * 16.5, 4.75, Math.sin(a) * 16.5);
    pillar.lookAt(0, 4.75, 0);
    scene.add(pillar);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 5.2, 0.08),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x00d2ff : 0xff2a3c })
    );
    strip.position.set(Math.cos(a) * 16.05, 3.2, Math.sin(a) * 16.05);
    strip.lookAt(0, 3.2, 0);
    scene.add(strip);
  }

  // Suspended Overhead Studio Softboxes
  const softboxMat = new THREE.MeshBasicMaterial({ color: 0xf4f8ff });
  const softboxPositions = [
    { x: -2.4, z: 1.6, rotZ: 0.14 },
    { x: 2.4, z: 1.6, rotZ: -0.14 },
    { x: -2.4, z: -1.8, rotZ: 0.14 },
    { x: 2.4, z: -1.8, rotZ: -0.14 }
  ];
  const softboxMeshes = [];
  for (const sb of softboxPositions) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 3.1), wallMat);
    frame.position.set(sb.x, 4.85, sb.z);
    frame.rotation.z = sb.rotZ;
    scene.add(frame);

    const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.9), softboxMat);
    diffuser.rotation.x = Math.PI / 2;
    diffuser.position.y = -0.065;
    frame.add(diffuser);
    softboxMeshes.push(diffuser);
  }

  // Studio Lights
  const hemi = new THREE.HemisphereLight(0xdce8ff, 0x161b26, 0.65);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(5.5, 9.2, 6.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 25;
  keyLight.shadow.camera.left = -4.8;
  keyLight.shadow.camera.right = 4.8;
  keyLight.shadow.camera.top = 4.8;
  keyLight.shadow.camera.bottom = -4.8;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x9bc4ff, 1.15);
  fillLight.position.set(-6.5, 5.5, -5.0);
  scene.add(fillLight);

  const rimCyan = new THREE.PointLight(0x00d2ff, 14, 18, 1.5);
  rimCyan.position.set(-5.0, 2.2, 4.0);
  scene.add(rimCyan);

  const rimRed = new THREE.PointLight(0xff2a3c, 12, 18, 1.5);
  rimRed.position.set(5.0, 2.2, -4.5);
  scene.add(rimRed);

  studioLights = { hemi, keyLight, fillLight, rimCyan, rimRed, softboxMat, ledRingMat };
}

function applyStudioLightingMode(mode) {
  state.studioMode = mode;
  const label = document.getElementById('studio-mode-label');
  const { hemi, keyLight, fillLight, rimCyan, rimRed, softboxMat, ledRingMat } = studioLights;

  if (mode === 'studio') {
    if (label) label.textContent = 'Студия';
    renderer.toneMappingExposure = 1.15;
    scene.environmentIntensity = 0.95;
    hemi.intensity = 0.65;
    keyLight.intensity = 2.4;
    fillLight.intensity = 1.15;
    rimCyan.intensity = 10;
    rimRed.intensity = 8;
    softboxMat.color.setHex(0xf4f8ff);
    ledRingMat.color.setHex(0x00d2ff);
    scene.background.setHex(0x090c12);
  } else if (mode === 'night') {
    if (label) label.textContent = 'Ночь';
    renderer.toneMappingExposure = 0.95;
    scene.environmentIntensity = 0.35;
    hemi.intensity = 0.16;
    keyLight.intensity = 0.55;
    fillLight.intensity = 0.25;
    rimCyan.intensity = 6;
    rimRed.intensity = 5;
    softboxMat.color.setHex(0x2a3548);
    ledRingMat.color.setHex(0x1d4ed8);
    scene.background.setHex(0x04060a);
  } else {
    if (label) label.textContent = 'Неон';
    renderer.toneMappingExposure = 1.1;
    scene.environmentIntensity = 0.55;
    hemi.intensity = 0.25;
    keyLight.intensity = 0.9;
    fillLight.intensity = 0.7;
    rimCyan.intensity = 42;
    rimRed.intensity = 38;
    softboxMat.color.setHex(0x4be3ff);
    ledRingMat.color.setHex(0xff2a3c);
    scene.background.setHex(0x070511);
  }
}

function loadCarIntoGarage(carId, resetVisuals = true) {
  const carData = getCarById(carId);
  state.carId = carData.id;
  state.selectedBrand = carData.brand;

  // Exit cockpit smoothly if switching cars from inside
  if (state.cameraMode === 'cockpit') {
    setCameraMode('orbit', true);
  }

  if (activeCar) {
    turntableGroup.remove(activeCar.root);
    activeCar.dispose();
    activeCar = null;
  }

  // Stop engine when swapping car
  if (state.engineOn) {
    state.engineOn = false;
    sound.stopEngineSynth();
  }
  state.rpm = 0;
  state.speed = 0;
  state.gear = 'P';
  state.handbrake = true;

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  activeCar = buildCar(carData, maxAniso);
  activeCar.root.position.y = 0.06;
  turntableGroup.add(activeCar.root);

  if (resetVisuals) {
    state.paintColor = carData.defaultColor;
    state.caliperColor = carData.caliperColor;
    state.wheelStyle = carData.wheelStyle;
    state.spoiler = carData.spoiler;
    state.suspensionMm = 0;
    state.wheelScale = 1.0;
    state.camberDeg = 0;
    state.doorLeftOpen = false;
    state.doorRightOpen = false;
    state.hoodOpen = false;
    state.windowsDown = false;
    state.steerDeg = 0;
  }

  // Apply current customizations
  activeCar.materials.bodyPaintMat.color.set(state.paintColor);
  activeCar.setPaintFinish(state.paintFinish);
  activeCar.materials.caliperMat.color.set(state.caliperColor);
  activeCar.materials.leatherMat.color.set(state.interiorColor);
  activeCar.setWheelStyle(state.wheelStyle);
  activeCar.setRimFinish(state.rimFinish);
  activeCar.setSpoilerStyle(state.spoiler);

  syncAllUIWithState(carData);
  updateLightsVisuals();
  updateUnderglowVisual();
}

function syncAllUIWithState(carData) {
  document.getElementById('hud-brand-badge').textContent = carData.brand;
  document.getElementById('hud-car-name').textContent = carData.model;
  document.getElementById('hud-car-meta').textContent = `${carData.year} • ${carData.bodyLabel.toUpperCase()}`;
  document.getElementById('stat-hp').textContent = `${carData.hp} Л.С.`;
  document.getElementById('stat-accel').textContent = `${carData.zeroTo100.toFixed(1)} С`;
  document.getElementById('stat-speed').textContent = `${carData.topSpeed} КМ/Ч`;
  document.getElementById('stat-drive').textContent = carData.drivetrain;
  document.getElementById('stat-engine').textContent = carData.engineLabel;

  document.getElementById('paint-custom-input').value = state.paintColor;
  document.getElementById('suspension-slider').value = state.suspensionMm;
  document.getElementById('suspension-value').textContent = `${state.suspensionMm} мм`;
  document.getElementById('wheel-size-slider').value = Math.round(state.wheelScale * 100);
  document.getElementById('wheel-size-value').textContent = `${Math.round(state.wheelScale * 100)}%`;
  document.getElementById('camber-slider').value = state.camberDeg;
  document.getElementById('camber-value').textContent = `${state.camberDeg.toFixed(1)}°`;
  document.getElementById('steer-slider').value = state.steerDeg;

  // Active chips & buttons
  document.querySelectorAll('#paint-finish-group .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.finish === state.paintFinish);
  });
  document.querySelectorAll('#wheel-style-grid .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.wheel === state.wheelStyle);
  });
  document.querySelectorAll('#rim-finish-group .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.rim === state.rimFinish);
  });
  document.querySelectorAll('#spoiler-style-grid .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.spoiler === state.spoiler);
  });
  document.querySelectorAll('.swatch-btn').forEach((sw) => {
    if (sw.dataset.type === 'paint') sw.classList.toggle('active', sw.dataset.color.toLowerCase() === state.paintColor.toLowerCase());
    if (sw.dataset.type === 'caliper') sw.classList.toggle('active', sw.dataset.color.toLowerCase() === state.caliperColor.toLowerCase());
    if (sw.dataset.type === 'interior') sw.classList.toggle('active', sw.dataset.color.toLowerCase() === state.interiorColor.toLowerCase());
  });

  document.getElementById('btn-door-left').classList.toggle('active', state.doorLeftOpen);
  document.getElementById('btn-door-right').classList.toggle('active', state.doorRightOpen);
  document.getElementById('btn-hood').classList.toggle('active', state.hoodOpen);
  document.getElementById('btn-windows').classList.toggle('active', state.windowsDown);
  document.getElementById('btn-wipers').classList.toggle('active', state.wipersOn);
  document.getElementById('btn-underglow').classList.toggle('active', state.underglow);

  document.getElementById('btn-lights-off').classList.toggle('active', state.headlights === 0);
  document.getElementById('btn-lights-low').classList.toggle('active', state.headlights === 1);
  document.getElementById('btn-lights-high').classList.toggle('active', state.headlights === 2);

  document.getElementById('btn-signal-left').classList.toggle('active', state.signalLeft);
  document.getElementById('btn-signal-right').classList.toggle('active', state.signalRight);
  document.getElementById('btn-signal-hazard').classList.toggle('active', state.hazard);

  const startBtn = document.getElementById('btn-engine-start');
  startBtn.classList.toggle('running', state.engineOn);
  const badge = document.getElementById('tele-status-badge');
  badge.textContent = state.engineOn ? 'ДВИГАТЕЛЬ ЗАПУЩЕН' : 'ДВИГАТЕЛЬ ВЫКЛ';
  badge.classList.toggle('on', state.engineOn);
  badge.classList.toggle('off', !state.engineOn);

  document.querySelectorAll('.gear-btn').forEach((g) => {
    g.classList.toggle('active', g.dataset.gear === state.gear);
  });
  document.getElementById('tele-gear-num').textContent = state.gear;
  document.getElementById('btn-handbrake').classList.toggle('active', state.handbrake);
}

function updateLightsVisuals() {
  if (!activeCar) return;
  const { drlMat, reverseLightMat } = activeCar.materials;
  const { headlightBeams } = activeCar.lights;

  const beamIntensity = state.headlights === 2 ? 12 : state.headlights === 1 ? 5.5 : 0;
  const beamAngle = state.headlights === 2 ? Math.PI * 0.28 : Math.PI * 0.22;
  drlMat.emissiveIntensity = state.headlights === 2 ? 4.2 : state.headlights === 1 ? 3.0 : 1.9;

  for (const spot of headlightBeams) {
    spot.intensity = beamIntensity;
    spot.angle = beamAngle;
  }

  reverseLightMat.emissiveIntensity = state.engineOn && state.gear === 'R' ? 3.5 : 0;
}

function updateUnderglowVisual() {
  if (!activeCar) return;
  activeCar.materials.underglowMat.opacity = state.underglow ? 0.55 : 0.0;
}

function setCameraMode(mode, instant = false) {
  if (!activeCar) return;
  const prevMode = state.cameraMode;
  state.cameraMode = mode;

  document.querySelectorAll('.cam-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.cam === mode);
  });

  const enterLabel = document.getElementById('enter-car-label');
  const cockpitBar = document.getElementById('cockpit-overlay-bar');
  if (enterLabel) {
    enterLabel.textContent = mode === 'cockpit' ? 'Выйти из салона' : 'Открыть дверь и сесть внутрь';
  }
  if (cockpitBar) {
    cockpitBar.classList.toggle('hidden', mode !== 'cockpit');
  }

  const carPos = activeCar.root.position;
  const carRotY = turntableGroup.rotation.y;
  const toWorld = (localVec) => {
    return localVec.clone().add(carPos).applyAxisAngle(new THREE.Vector3(0, 1, 0), carRotY);
  };

  if (mode === 'cockpit') {
    state.autoRotate = false;
    document.getElementById('btn-auto-rotate').classList.remove('active');
    controls.enabled = false;
    state.cockpitSubView = 'driver';
    state.cockpitLookYaw = 0;
    state.cockpitLookPitch = 0;
    updateCockpitViewButtons();

    if (instant) {
      camera.position.copy(toWorld(activeCar.cockpitSeatAnchor));
      camera.lookAt(toWorld(activeCar.cockpitLookTarget));
      return;
    }

    // 1. Open driver door -> 2. Glide into seat -> 3. Close driver door!
    state.inTransition = true;
    toggleDoor('left', true);

    setTimeout(() => {
      if (state.cameraMode !== 'cockpit' || !activeCar) return;
      camLerp.active = true;
      camLerp.targetPos.copy(toWorld(activeCar.cockpitSeatAnchor));
      camLerp.targetLook.copy(toWorld(activeCar.cockpitLookTarget));
      camLerp.onComplete = () => {
        state.inTransition = false;
        toggleDoor('left', false);
      };
    }, 360);
    return;
  }

  // Exiting cockpit? Open door -> step out -> close door!
  if (prevMode === 'cockpit' && !instant) {
    state.inTransition = true;
    toggleDoor('left', true);

    setTimeout(() => {
      if (!activeCar) return;
      const extPos = getExteriorPresetPosition(mode, activeCar.car);
      camLerp.active = true;
      camLerp.targetPos.copy(extPos.pos);
      camLerp.targetLook.copy(extPos.look);
      camLerp.onComplete = () => {
        state.inTransition = false;
        controls.enabled = true;
        controls.target.copy(extPos.look);
        toggleDoor('left', false);
      };
    }, 280);
    return;
  }

  controls.enabled = true;
  const preset = getExteriorPresetPosition(mode, activeCar.car);
  if (instant) {
    camera.position.copy(preset.pos);
    controls.target.copy(preset.look);
    controls.update();
  } else {
    camLerp.active = true;
    camLerp.targetPos.copy(preset.pos);
    camLerp.targetLook.copy(preset.look);
    camLerp.onComplete = () => {
      controls.target.copy(preset.look);
    };
  }
}

function getExteriorPresetPosition(mode, carData) {
  const L = carData.length;
  const W = carData.width;
  const H = carData.height;
  if (mode === 'hood') {
    return {
      pos: new THREE.Vector3(1.5, H + 0.9, L * 0.72),
      look: new THREE.Vector3(0, H * 0.55, L * 0.25)
    };
  }
  if (mode === 'wheel') {
    return {
      pos: new THREE.Vector3(W * 0.5 + 1.55, 0.58, L * 0.3),
      look: new THREE.Vector3(W * 0.42, 0.38, L * 0.24)
    };
  }
  if (mode === 'rear') {
    return {
      pos: new THREE.Vector3(-1.85, 0.95, -L * 0.85),
      look: new THREE.Vector3(0, 0.45, -L * 0.35)
    };
  }
  return {
    pos: new THREE.Vector3(L * 0.92, H * 1.32, L * 0.98),
    look: new THREE.Vector3(0, H * 0.45, 0)
  };
}

function updateCockpitViewButtons() {
  document.getElementById('btn-cockpit-driver').classList.toggle('active', state.cockpitSubView === 'driver');
  document.getElementById('btn-cockpit-gauges').classList.toggle('active', state.cockpitSubView === 'gauges');
  document.getElementById('btn-cockpit-console').classList.toggle('active', state.cockpitSubView === 'console');
}

function toggleDoor(which, forceValue) {
  if (which === 'left') {
    const next = forceValue !== undefined ? forceValue : !state.doorLeftOpen;
    if (next !== state.doorLeftOpen) {
      state.doorLeftOpen = next;
      sound.playDoorClunk(next);
    }
    document.getElementById('btn-door-left').classList.toggle('active', state.doorLeftOpen);
  } else {
    const next = forceValue !== undefined ? forceValue : !state.doorRightOpen;
    if (next !== state.doorRightOpen) {
      state.doorRightOpen = next;
      sound.playDoorClunk(next);
    }
    document.getElementById('btn-door-right').classList.toggle('active', state.doorRightOpen);
  }
}

function toggleHood(forceValue) {
  state.hoodOpen = forceValue !== undefined ? forceValue : !state.hoodOpen;
  sound.playDoorClunk(state.hoodOpen);
  document.getElementById('btn-hood').classList.toggle('active', state.hoodOpen);
}

function toggleEngine() {
  if (!activeCar) return;
  sound.unlock();
  if (!state.engineOn) {
    sound.playStarterCrank(activeCar.car.engineType === 'ev');
    state.engineOn = true;
    const isEv = activeCar.car.engineType === 'ev';
    state.rpm = isEv ? 0 : 1850;
    sound.startEngineSynth(activeCar.car);
  } else {
    state.engineOn = false;
    state.speed = 0;
    sound.stopEngineSynth();
  }
  updateLightsVisuals();
  syncAllUIWithState(activeCar.car);
}

function setGear(gear) {
  state.gear = gear;
  if (gear !== 'P' && state.handbrake) {
    // Allow user to release handbrake or keep it engaged intentionally
  }
  updateLightsVisuals();
  if (activeCar) syncAllUIWithState(activeCar.car);
}

function cycleGear() {
  const order = ['P', 'R', 'N', 'D'];
  const idx = (order.indexOf(state.gear) + 1) % order.length;
  setGear(order[idx]);
}

function triggerInteractiveAction(action) {
  if (!activeCar) return;
  switch (action) {
    case 'toggle-door-left':
      toggleDoor('left');
      break;
    case 'toggle-door-right':
      toggleDoor('right');
      break;
    case 'toggle-hood':
      toggleHood();
      break;
    case 'toggle-engine':
      toggleEngine();
      break;
    case 'cycle-gear':
      cycleGear();
      break;
    case 'toggle-handbrake':
      state.handbrake = !state.handbrake;
      document.getElementById('btn-handbrake').classList.toggle('active', state.handbrake);
      sound.playDoorClunk(false);
      break;
    case 'toggle-lights':
      state.headlights = (state.headlights + 1) % 3;
      updateLightsVisuals();
      syncAllUIWithState(activeCar.car);
      break;
    case 'toggle-wipers':
      state.wipersOn = !state.wipersOn;
      document.getElementById('btn-wipers').classList.toggle('active', state.wipersOn);
      break;
    case 'toggle-windows':
      state.windowsDown = !state.windowsDown;
      document.getElementById('btn-windows').classList.toggle('active', state.windowsDown);
      break;
    case 'honk-horn':
      sound.startHorn();
      setTimeout(() => sound.stopHorn(), 240);
      break;
    case 'cycle-screen':
      state.cockpitSubView = state.cockpitSubView === 'console' ? 'driver' : 'console';
      updateCockpitViewButtons();
      break;
  }
}

function buildSwatchesAndOptions() {
  const paintBox = document.getElementById('paint-swatches');
  PAINT_PALETTE.forEach((hex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.style.backgroundColor = hex;
    btn.dataset.type = 'paint';
    btn.dataset.color = hex;
    btn.title = hex;
    btn.addEventListener('click', () => {
      state.paintColor = hex;
      if (activeCar) {
        activeCar.materials.bodyPaintMat.color.set(hex);
        syncAllUIWithState(activeCar.car);
      }
    });
    paintBox.appendChild(btn);
  });

  const calBox = document.getElementById('caliper-swatches');
  CALIPER_PALETTE.forEach((hex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.style.backgroundColor = hex;
    btn.dataset.type = 'caliper';
    btn.dataset.color = hex;
    btn.addEventListener('click', () => {
      state.caliperColor = hex;
      if (activeCar) {
        activeCar.materials.caliperMat.color.set(hex);
        syncAllUIWithState(activeCar.car);
      }
    });
    calBox.appendChild(btn);
  });

  const intBox = document.getElementById('interior-swatches');
  LEATHER_PALETTE.forEach((hex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.style.backgroundColor = hex;
    btn.dataset.type = 'interior';
    btn.dataset.color = hex;
    btn.addEventListener('click', () => {
      state.interiorColor = hex;
      if (activeCar) {
        activeCar.materials.leatherMat.color.set(hex);
        syncAllUIWithState(activeCar.car);
      }
    });
    intBox.appendChild(btn);
  });

  const wheelGrid = document.getElementById('wheel-style-grid');
  WHEEL_STYLES.forEach((ws) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'seg-btn';
    btn.dataset.wheel = ws.id;
    btn.textContent = ws.label;
    btn.addEventListener('click', () => {
      state.wheelStyle = ws.id;
      if (activeCar) {
        activeCar.setWheelStyle(ws.id);
        syncAllUIWithState(activeCar.car);
      }
    });
    wheelGrid.appendChild(btn);
  });
}

function renderCatalog() {
  const brandList = document.getElementById('catalog-brands');
  const modelGrid = document.getElementById('catalog-models');
  const counter = document.getElementById('catalog-counter');

  const query = state.catalogSearch.trim().toLowerCase();
  const bodyFilter = state.catalogBodyFilter;

  const brands = getBrandsList();
  brandList.innerHTML = '';
  brands.forEach((b) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'brand-item' + (!query && state.selectedBrand === b.name ? ' active' : '');
    item.innerHTML = `
      <span class="brand-logo-box">${b.short}</span>
      <span class="brand-meta">
        <strong>${b.name}</strong>
        <small>${b.country} • ${b.count} мод.</small>
      </span>
    `;
    item.addEventListener('click', () => {
      state.selectedBrand = b.name;
      state.catalogSearch = '';
      document.getElementById('catalog-search').value = '';
      renderCatalog();
    });
    brandList.appendChild(item);
  });

  const filtered = CARS_CATALOG.filter((car) => {
    const matchesBody = bodyFilter === 'all' || car.bodyType === bodyFilter;
    if (!matchesBody) return false;
    if (query) {
      return (
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.engineLabel.toLowerCase().includes(query)
      );
    }
    return car.brand === state.selectedBrand;
  });

  counter.textContent = `Показано: ${filtered.length} моделей`;
  modelGrid.innerHTML = '';

  const frag = document.createDocumentFragment();
  filtered.forEach((car) => {
    const card = document.createElement('article');
    card.className = 'car-card' + (car.id === state.carId ? ' active' : '');
    card.innerHTML = `
      <div class="car-card-top">
        <span class="car-card-body-tag">${car.bodyLabel}</span>
        <span class="car-card-color-dot" style="background:${car.defaultColor}"></span>
      </div>
      <div class="car-card-title">
        <strong>${car.brand}</strong>
        <h3>${car.model}</h3>
      </div>
      <div class="car-card-specs">
        <span>Мощность<b>${car.hp} л.с.</b></span>
        <span>0–100<b>${car.zeroTo100.toFixed(1)} с</b></span>
        <span>Макс.<b>${car.topSpeed} км/ч</b></span>
        <span>Привод<b>${car.drivetrain}</b></span>
      </div>
      <div class="car-card-footer">
        <span class="car-card-year">${car.year} • ${car.engineLabel}</span>
        <button type="button" class="car-select-btn">${car.id === state.carId ? 'В гараже' : 'Выбрать'}</button>
      </div>
    `;
    card.querySelector('.car-select-btn').addEventListener('click', () => {
      loadCarIntoGarage(car.id, true);
      document.getElementById('catalog-modal').classList.add('hidden');
      setCameraMode('orbit', false);
    });
    frag.appendChild(card);
  });
  modelGrid.appendChild(frag);
}

function bindUIEvents() {
  // First user gesture unlocks Web Audio safely
  const unlockOnce = () => sound.unlock();
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  // Dock collapse & tabs
  document.getElementById('btn-toggle-left-dock').addEventListener('click', () => {
    document.getElementById('left-dock').classList.toggle('collapsed');
  });

  document.querySelectorAll('.dock-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.dock-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('tab-' + tab.dataset.tab);
      if (panel) panel.classList.add('active');
      document.getElementById('left-dock').classList.remove('collapsed');
    });
  });

  // Camera switcher
  document.getElementById('btn-cam-orbit').addEventListener('click', () => setCameraMode('orbit'));
  document.getElementById('btn-cam-hood').addEventListener('click', () => {
    if (!state.hoodOpen) toggleHood(true);
    setCameraMode('hood');
  });
  document.getElementById('btn-cam-wheel').addEventListener('click', () => setCameraMode('wheel'));
  document.getElementById('btn-cam-rear').addEventListener('click', () => setCameraMode('rear'));
  document.getElementById('btn-enter-car').addEventListener('click', () => {
    setCameraMode(state.cameraMode === 'cockpit' ? 'orbit' : 'cockpit');
  });
  document.getElementById('btn-exit-car').addEventListener('click', () => setCameraMode('orbit'));

  // Cockpit subviews
  document.getElementById('btn-cockpit-driver').addEventListener('click', () => {
    state.cockpitSubView = 'driver';
    state.cockpitLookYaw = 0;
    state.cockpitLookPitch = 0;
    updateCockpitViewButtons();
  });
  document.getElementById('btn-cockpit-gauges').addEventListener('click', () => {
    state.cockpitSubView = 'gauges';
    updateCockpitViewButtons();
  });
  document.getElementById('btn-cockpit-console').addEventListener('click', () => {
    state.cockpitSubView = 'console';
    updateCockpitViewButtons();
  });

  // Utilities
  document.getElementById('btn-auto-rotate').addEventListener('click', (e) => {
    if (state.cameraMode === 'cockpit') return;
    state.autoRotate = !state.autoRotate;
    e.currentTarget.classList.toggle('active', state.autoRotate);
  });

  document.getElementById('btn-studio-lights').addEventListener('click', () => {
    const order = ['studio', 'night', 'neon'];
    const next = order[(order.indexOf(state.studioMode) + 1) % order.length];
    applyStudioLightingMode(next);
  });

  document.getElementById('btn-sound-toggle').addEventListener('click', (e) => {
    sound.unlock();
    const next = !sound.muted;
    sound.setMuted(next);
    e.currentTarget.classList.toggle('active', !next);
  });

  const enterFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(() => {});
        }
      } else {
        await document.exitFullscreen();
      }
    } catch (_) {}
  };

  document.getElementById('btn-fullscreen').addEventListener('click', enterFullscreen);
  document.getElementById('btn-rotate-fullscreen').addEventListener('click', async () => {
    await enterFullscreen();
    document.getElementById('rotate-overlay').classList.add('hidden');
  });
  document.getElementById('btn-rotate-dismiss').addEventListener('click', () => {
    sessionStorage.setItem('apexRotateDismissed', '1');
    document.getElementById('rotate-overlay').classList.add('hidden');
  });

  // Paint & finish
  document.querySelectorAll('#paint-finish-group .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paintFinish = btn.dataset.finish;
      if (activeCar) {
        activeCar.setPaintFinish(state.paintFinish);
        syncAllUIWithState(activeCar.car);
      }
    });
  });

  document.getElementById('paint-custom-input').addEventListener('input', (e) => {
    state.paintColor = e.target.value;
    if (activeCar) {
      activeCar.materials.bodyPaintMat.color.set(state.paintColor);
    }
  });

  // Rim finish & suspension
  document.querySelectorAll('#rim-finish-group .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rimFinish = btn.dataset.rim;
      if (activeCar) {
        activeCar.setRimFinish(state.rimFinish);
        syncAllUIWithState(activeCar.car);
      }
    });
  });

  const setSuspension = (mm) => {
    state.suspensionMm = mm;
    document.getElementById('suspension-slider').value = mm;
    document.getElementById('suspension-value').textContent = `${mm} мм`;
    document.getElementById('btn-stance-slam').classList.toggle('active', mm <= -40);
    document.getElementById('btn-stance-sport').classList.toggle('active', mm === -20);
    document.getElementById('btn-stance-stock').classList.toggle('active', mm === 0);
    sound.playAirSuspension();
  };

  document.getElementById('suspension-slider').addEventListener('input', (e) => {
    state.suspensionMm = Number(e.target.value);
    document.getElementById('suspension-value').textContent = `${state.suspensionMm} мм`;
  });
  document.getElementById('suspension-slider').addEventListener('change', () => sound.playAirSuspension());
  document.getElementById('btn-stance-slam').addEventListener('click', () => setSuspension(-48));
  document.getElementById('btn-stance-sport').addEventListener('click', () => setSuspension(-20));
  document.getElementById('btn-stance-stock').addEventListener('click', () => setSuspension(0));

  document.getElementById('wheel-size-slider').addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    state.wheelScale = pct / 100;
    document.getElementById('wheel-size-value').textContent = `${pct}%`;
  });

  document.getElementById('camber-slider').addEventListener('input', (e) => {
    state.camberDeg = Number(e.target.value);
    document.getElementById('camber-value').textContent = `${state.camberDeg.toFixed(1)}°`;
  });

  // Aero & doors
  document.querySelectorAll('#spoiler-style-grid .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.spoiler = btn.dataset.spoiler;
      if (activeCar) {
        activeCar.setSpoilerStyle(state.spoiler);
        syncAllUIWithState(activeCar.car);
      }
    });
  });

  document.getElementById('btn-door-left').addEventListener('click', () => toggleDoor('left'));
  document.getElementById('btn-door-right').addEventListener('click', () => toggleDoor('right'));
  document.getElementById('btn-hood').addEventListener('click', () => toggleHood());
  document.getElementById('btn-windows').addEventListener('click', () => triggerInteractiveAction('toggle-windows'));
  document.getElementById('btn-wipers').addEventListener('click', () => triggerInteractiveAction('toggle-wipers'));

  // Lighting & horn
  document.getElementById('btn-lights-off').addEventListener('click', () => {
    state.headlights = 0;
    updateLightsVisuals();
    if (activeCar) syncAllUIWithState(activeCar.car);
  });
  document.getElementById('btn-lights-low').addEventListener('click', () => {
    state.headlights = 1;
    updateLightsVisuals();
    if (activeCar) syncAllUIWithState(activeCar.car);
  });
  document.getElementById('btn-lights-high').addEventListener('click', () => {
    state.headlights = 2;
    updateLightsVisuals();
    if (activeCar) syncAllUIWithState(activeCar.car);
  });

  document.getElementById('btn-signal-left').addEventListener('click', () => {
    state.signalLeft = !state.signalLeft;
    if (state.signalLeft) state.signalRight = false;
    if (activeCar) syncAllUIWithState(activeCar.car);
  });
  document.getElementById('btn-signal-right').addEventListener('click', () => {
    state.signalRight = !state.signalRight;
    if (state.signalRight) state.signalLeft = false;
    if (activeCar) syncAllUIWithState(activeCar.car);
  });
  document.getElementById('btn-signal-hazard').addEventListener('click', () => {
    state.hazard = !state.hazard;
    if (activeCar) syncAllUIWithState(activeCar.car);
  });

  document.getElementById('btn-underglow').addEventListener('click', () => {
    state.underglow = !state.underglow;
    updateUnderglowVisual();
    if (activeCar) syncAllUIWithState(activeCar.car);
  });

  const hornBtn = document.getElementById('btn-horn');
  hornBtn.addEventListener('pointerdown', () => sound.startHorn());
  hornBtn.addEventListener('pointerup', () => sound.stopHorn());
  hornBtn.addEventListener('pointerleave', () => sound.stopHorn());

  // Engine, Gears, Steering, Pedals
  document.getElementById('btn-engine-start').addEventListener('click', toggleEngine);
  document.querySelectorAll('.gear-btn').forEach((btn) => {
    btn.addEventListener('click', () => setGear(btn.dataset.gear));
  });
  document.getElementById('btn-handbrake').addEventListener('click', () => triggerInteractiveAction('toggle-handbrake'));

  document.getElementById('steer-slider').addEventListener('input', (e) => {
    state.steerDeg = Number(e.target.value);
  });
  document.getElementById('btn-steer-center').addEventListener('click', () => {
    state.steerDeg = 0;
    document.getElementById('steer-slider').value = 0;
  });

  const gasBtn = document.getElementById('btn-pedal-gas');
  const brakeBtn = document.getElementById('btn-pedal-brake');

  const bindHoldPedal = (el, key) => {
    const down = (e) => {
      e.preventDefault();
      sound.unlock();
      state[key] = true;
      el.classList.add('pressed');
    };
    const up = () => {
      state[key] = false;
      el.classList.remove('pressed');
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  };
  bindHoldPedal(gasBtn, 'gasPressed');
  bindHoldPedal(brakeBtn, 'brakePressed');

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'KeyW' || e.code === 'ArrowUp') {
      state.gasPressed = true;
      gasBtn.classList.add('pressed');
    } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
      state.brakePressed = true;
      brakeBtn.classList.add('pressed');
    } else if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
      state.steerDeg = Math.min(35, state.steerDeg + 5);
      document.getElementById('steer-slider').value = state.steerDeg;
    } else if (e.code === 'KeyD' || e.code === 'ArrowRight') {
      state.steerDeg = Math.max(-35, state.steerDeg - 5);
      document.getElementById('steer-slider').value = state.steerDeg;
    } else if (e.code === 'KeyH') {
      sound.startHorn();
    } else if (e.code === 'KeyE') {
      toggleEngine();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'KeyW' || e.code === 'ArrowUp') {
      state.gasPressed = false;
      gasBtn.classList.remove('pressed');
    } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
      state.brakePressed = false;
      brakeBtn.classList.remove('pressed');
    } else if (e.code === 'KeyH') {
      sound.stopHorn();
    }
  });

  // Catalog Modal
  document.getElementById('btn-open-catalog').addEventListener('click', () => {
    renderCatalog();
    document.getElementById('catalog-modal').classList.remove('hidden');
  });
  document.getElementById('btn-close-catalog').addEventListener('click', () => {
    document.getElementById('catalog-modal').classList.add('hidden');
  });
  document.getElementById('catalog-search').addEventListener('input', (e) => {
    state.catalogSearch = e.target.value;
    renderCatalog();
  });
  document.querySelectorAll('#catalog-filters .filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#catalog-filters .filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.catalogBodyFilter = chip.dataset.body;
      renderCatalog();
    });
  });
  document.getElementById('btn-random-car').addEventListener('click', () => {
    const pick = CARS_CATALOG[Math.floor(Math.random() * CARS_CATALOG.length)];
    loadCarIntoGarage(pick.id, true);
    document.getElementById('catalog-modal').classList.add('hidden');
  });

  // Canvas Raycasting & Cockpit Free Look
  const canvas = document.getElementById('garage-canvas');
  const tooltip = document.getElementById('raycast-tooltip');

  canvas.addEventListener('pointerdown', (e) => {
    isPointerDragging = false;
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    if (e.buttons === 1) {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 5) isPointerDragging = true;

      if (state.cameraMode === 'cockpit' && !state.inTransition && state.cockpitSubView === 'driver') {
        state.cockpitLookYaw = Math.max(-1.45, Math.min(1.45, state.cockpitLookYaw - dx * 0.0045));
        state.cockpitLookPitch = Math.max(-0.55, Math.min(0.42, state.cockpitLookPitch - dy * 0.0045));
        pointerDownPos = { x: e.clientX, y: e.clientY };
      }
    }

    if (activeCar && !isPointerDragging) {
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(activeCar.interactiveMeshes, false);
      if (hits.length > 0 && hits[0].object.userData.label) {
        tooltip.textContent = hits[0].object.userData.label;
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
        tooltip.classList.remove('hidden');
        canvas.style.cursor = 'pointer';
      } else {
        tooltip.classList.add('hidden');
        canvas.style.cursor = 'grab';
      }
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (isPointerDragging || !activeCar) return;
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(activeCar.interactiveMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.interactiveAction) {
      triggerInteractiveAction(hits[0].object.userData.interactiveAction);
    }
  });

  // Resize & Portrait Check
  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);

    const isPortraitMobile = h > w && w <= 900;
    const dismissed = sessionStorage.getItem('apexRotateDismissed') === '1';
    document.getElementById('rotate-overlay').classList.toggle('hidden', !isPortraitMobile || dismissed);
  };
  window.addEventListener('resize', handleResize);
  handleResize();
}

function updateSimulation(dt, elapsed) {
  if (!activeCar) return;
  const carData = activeCar.car;
  const isEv = carData.engineType === 'ev';
  const idleRpm = isEv ? 0 : 850;
  const redline = carData.redline;

  // Engine RPM & Speed Simulation
  if (state.engineOn) {
    let targetRpm = idleRpm;
    if (state.gasPressed) {
      if (state.gear === 'P' || state.gear === 'N' || state.handbrake) {
        targetRpm = state.handbrake && (state.gear === 'D' || state.gear === 'R') ? redline * 0.52 : redline * 0.96;
      } else {
        targetRpm = redline * 0.94;
      }
    } else if ((state.gear === 'D' || state.gear === 'R') && !state.handbrake && state.speed > 5) {
      targetRpm = Math.max(idleRpm, (state.speed / carData.topSpeed) * redline * 0.85);
    }

    const rpmRate = state.gasPressed ? 7.2 : 3.4;
    state.rpm += (targetRpm - state.rpm) * Math.min(1, dt * rpmRate);

    // Subtle redline bounce + exhaust backfire flames
    if (state.gasPressed && state.rpm > redline * 0.89 && !isEv) {
      state.rpm -= Math.sin(elapsed * 42) * 180;
    }

    // Backfire pop on throttle lift from high RPM
    if (!state.gasPressed && prevRpm > redline * 0.72 && state.rpm < prevRpm - 120 && !isEv) {
      if (state.flameTimer <= 0 && Math.random() < 0.35) {
        state.flameTimer = 0.22;
        sound.playBackfire();
        if (carData.turbo) sound.playBlowOff();
      }
    }
    prevRpm = state.rpm;

    // Speed on dyno/turntable in D or R
    if ((state.gear === 'D' || state.gear === 'R') && !state.handbrake) {
      if (state.gasPressed) {
        const accelRate = (carData.hp / 350) * 58;
        const maxGearSpeed = state.gear === 'R' ? 65 : carData.topSpeed;
        state.speed = Math.min(maxGearSpeed, state.speed + accelRate * dt);
      } else if (state.brakePressed) {
        state.speed = Math.max(0, state.speed - 140 * dt);
      } else {
        state.speed = Math.max(0, state.speed - 22 * dt);
      }
    } else {
      state.speed = Math.max(0, state.speed - (state.brakePressed ? 140 : 40) * dt);
    }

    state.boostBar = carData.turbo
      ? Math.max(-0.4, Math.min(1.9, ((state.rpm / redline) * (state.gasPressed ? 2.1 : 0.4)) - 0.35))
      : 0;

    sound.updateEngineSynth(state.rpm, redline, state.gasPressed ? 1 : 0, state.speed);
  } else {
    state.rpm = Math.max(0, state.rpm - 4500 * dt);
    state.speed = Math.max(0, state.speed - 95 * dt);
    state.boostBar = 0;
  }

  // Update Exhaust Flames
  if (state.flameTimer > 0) state.flameTimer -= dt;
  const activeFlame = state.engineOn && !isEv && (state.flameTimer > 0 || (state.gasPressed && state.rpm > redline * 0.88));
  for (const flame of activeCar.exhaustFlames) {
    flame.visible = activeFlame;
    if (activeFlame) {
      const flicker = 0.75 + Math.random() * 0.65;
      flame.scale.set(flicker, 0.8 + Math.random() * 0.9, flicker);
      flame.material.opacity = 0.65 + Math.random() * 0.3;
    }
  }

  // Update HUD Telemetry
  document.getElementById('tele-rpm-num').textContent = Math.round(state.rpm);
  document.getElementById('tele-speed-num').textContent = Math.round(state.speed);
  document.getElementById('tele-boost-num').textContent = `BOOST ${state.boostBar.toFixed(1)} BAR`;
  const rpmPct = Math.min(100, (state.rpm / Math.max(redline, 1)) * 100);
  const rpmFill = document.getElementById('tele-rpm-fill');
  rpmFill.style.width = `${rpmPct}%`;
  rpmFill.classList.toggle('redline', rpmPct > 86);

  // Update 3D Pivots smoothly
  const p = activeCar.pivots;
  const smooth = Math.min(1, dt * 8.5);

  animState.doorLeft += ((state.doorLeftOpen ? 1.12 : 0) - animState.doorLeft) * smooth;
  animState.doorRight += ((state.doorRightOpen ? 1.12 : 0) - animState.doorRight) * smooth;
  p.doorLeft.pivot.rotation.y = -animState.doorLeft;
  p.doorRight.pivot.rotation.y = animState.doorRight;

  animState.hood += ((state.hoodOpen ? 0.82 : 0) - animState.hood) * smooth;
  p.hoodPivot.rotation.x = -animState.hood;

  animState.windowDrop += ((state.windowsDown ? 1 : 0) - animState.windowDrop) * smooth;
  p.doorLeft.winMesh.position.y = p.doorLeft.baseWinY - animState.windowDrop * p.doorLeft.winDropDist;
  p.doorRight.winMesh.position.y = p.doorRight.baseWinY - animState.windowDrop * p.doorRight.winDropDist;

  // Air Suspension Height
  const targetSuspY = state.suspensionMm * 0.001;
  animState.suspensionY += (targetSuspY - animState.suspensionY) * smooth;
  p.bodyChassisGroup.position.y = animState.suspensionY;

  // Steering & Camber & Wheel Spin
  const targetSteerRad = THREE.MathUtils.degToRad(state.steerDeg);
  animState.steerRad += (targetSteerRad - animState.steerRad) * smooth;
  p.steeringWheelPivot.rotation.z = -animState.steerRad * 5.2;

  const wheelDir = state.gear === 'R' ? -1 : 1;
  const angularVel = (state.speed / 3.6) / Math.max(carData.wheelRadius, 0.25);
  animState.wheelSpinX += angularVel * wheelDir * dt;

  const camberRad = THREE.MathUtils.degToRad(state.camberDeg);
  for (const w of p.wheelAssemblies) {
    w.steerPivot.scale.setScalar(state.wheelScale);
    w.steerPivot.rotation.y = w.isFront ? animState.steerRad : 0;
    w.steerPivot.rotation.z = w.side * camberRad;
    w.spinGroup.rotation.x = animState.wheelSpinX;
  }

  // Wipers
  if (state.wipersOn) {
    wiperPhase += dt * 4.2;
    const sweep = (Math.sin(wiperPhase) * 0.5 + 0.5) * 1.18;
    for (const wp of p.wiperPivots) {
      wp.rotation.z = sweep;
    }
  } else {
    for (const wp of p.wiperPivots) {
      wp.rotation.z += (0 - wp.rotation.z) * smooth;
    }
  }

  // 3D Cockpit Shifter, Handbrake, Pedals
  const gearTiltMap = { P: -0.26, R: -0.09, N: 0.08, D: 0.25 };
  animState.shifterTilt += ((gearTiltMap[state.gear] || 0) - animState.shifterTilt) * smooth;
  p.shifterPivot.rotation.x = animState.shifterTilt;

  animState.handbrakePull += ((state.handbrake ? -0.45 : 0) - animState.handbrakePull) * smooth;
  p.handbrakePivot.rotation.x = animState.handbrakePull;

  animState.brakePedal += ((state.brakePressed ? 0.36 : 0) - animState.brakePedal) * Math.min(1, dt * 15);
  animState.gasPedal += ((state.gasPressed ? 0.42 : 0) - animState.gasPedal) * Math.min(1, dt * 15);
  p.brakePedalPivot.rotation.x = animState.brakePedal;
  p.gasPedalPivot.rotation.x = animState.gasPedal;

  // 3D Analog Speedometer & Tachometer Needles (clockwise from +0.75*PI to -0.75*PI in Z)
  const gInfo = activeCar.gauges;
  const speedFrac = Math.min(1, state.speed / gInfo.speedoMax);
  const rpmFrac = Math.min(1, (state.rpm / 1000) / gInfo.tachoMaxK);
  const startZ = Math.PI * 0.75;
  const sweepZ = -Math.PI * 1.5;
  p.speedoNeedlePivot.rotation.z = startZ + speedFrac * sweepZ;
  p.tachoNeedlePivot.rotation.z = startZ + rpmFrac * sweepZ;

  // Brake Lights, Turn Signals, Start Button Glow
  activeCar.materials.tailEmissiveMat.emissiveIntensity = state.brakePressed ? 4.4 : state.headlights > 0 ? 1.6 : 0.7;
  activeCar.materials.engineButtonMat.emissive.setHex(state.engineOn ? 0x1ee880 : 0xff1e30);
  activeCar.materials.engineButtonMat.color.setHex(state.engineOn ? 0x149954 : 0xcc1122);

  const blinkOn = Math.floor(elapsed * 2.4) % 2 === 0;
  const anyBlink = state.hazard || state.signalLeft || state.signalRight;
  if (anyBlink && blinkOn !== lastBlinkPhase) {
    sound.playTurnTick(blinkOn);
  }
  lastBlinkPhase = blinkOn;

  activeCar.materials.turnLeftMat.emissiveIntensity = (state.signalLeft || state.hazard) && blinkOn ? 3.8 : 0;
  activeCar.materials.turnRightMat.emissiveIntensity = (state.signalRight || state.hazard) && blinkOn ? 3.8 : 0;

  // Update Infotainment 3D Canvas Texture
  activeCar.infotainment.update({
    carName: `${carData.brand} ${carData.model}`,
    engineOn: state.engineOn,
    gear: state.gear,
    rpm: state.rpm,
    redline: carData.redline,
    speed: state.speed,
    headlights: state.headlights,
    hazard: state.hazard,
    suspensionMm: state.suspensionMm
  });

  // Turntable 360 rotation
  if (state.autoRotate && state.cameraMode !== 'cockpit') {
    turntableGroup.rotation.y += dt * 0.25;
  }

  // Camera Transitions & Cockpit Look
  if (camLerp.active) {
    const k = Math.min(1, dt * 6.0);
    camera.position.lerp(camLerp.targetPos, k);
    controls.target.lerp(camLerp.targetLook, k);
    camera.lookAt(controls.target);

    if (camera.position.distanceTo(camLerp.targetPos) < 0.025) {
      camera.position.copy(camLerp.targetPos);
      controls.target.copy(camLerp.targetLook);
      camLerp.active = false;
      if (camLerp.onComplete) {
        const cb = camLerp.onComplete;
        camLerp.onComplete = null;
        cb();
      }
    }
  } else if (state.cameraMode === 'cockpit' && !state.inTransition) {
    const carPos = activeCar.root.position;
    const rotY = turntableGroup.rotation.y;
    const toWorld = (v) => v.clone().add(carPos).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);

    let desiredPos = toWorld(activeCar.cockpitSeatAnchor);
    let desiredLook;

    if (state.cockpitSubView === 'gauges') {
      desiredPos = toWorld(activeCar.cockpitSeatAnchor.clone().add(new THREE.Vector3(0, -0.06, 0.24)));
      desiredLook = toWorld(activeCar.gaugeLookTarget);
    } else if (state.cockpitSubView === 'console') {
      desiredPos = toWorld(activeCar.cockpitSeatAnchor.clone().add(new THREE.Vector3(-0.08, -0.05, 0.16)));
      desiredLook = toWorld(activeCar.consoleLookTarget);
    } else {
      const baseLook = activeCar.cockpitLookTarget.clone().sub(activeCar.cockpitSeatAnchor).normalize();
      baseLook.applyAxisAngle(new THREE.Vector3(1, 0, 0), state.cockpitLookPitch);
      baseLook.applyAxisAngle(new THREE.Vector3(0, 1, 0), state.cockpitLookYaw);
      desiredLook = toWorld(activeCar.cockpitSeatAnchor.clone().add(baseLook));
    }

    camera.position.lerp(desiredPos, Math.min(1, dt * 8));
    controls.target.lerp(desiredLook, Math.min(1, dt * 8));
    camera.lookAt(controls.target);
  } else if (controls.enabled) {
    controls.update();
  }
}

async function bootstrap() {
  try {
    setLoadingProgress(18, 'Инициализация WebGL2 и PBR-студии...');
    initThree();

    setLoadingProgress(45, 'Генерация 1024×1024 PBR-текстур...');
    getSharedPBRTextures(Math.min(8, renderer.capabilities.getMaxAnisotropy()));

    setLoadingProgress(72, 'Построение UI-каталога (300 автомобилей)...');
    buildSwatchesAndOptions();
    bindUIEvents();

    setLoadingProgress(90, 'Сборка первого автомобиля в гараже...');
    loadCarIntoGarage('bmw-m3-e46', true);
    setCameraMode('orbit', true);

    setLoadingProgress(100, 'Готово к запуску!');
    setTimeout(hideLoadingScreen, 260);

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      updateSimulation(dt, elapsed);
      renderer.render(scene, camera);
    }
    animate();
  } catch (err) {
    if (window.__showGarageError) {
      window.__showGarageError('[Bootstrap Error]\n' + (err && err.stack ? err.stack : String(err)));
    }
    hideLoadingScreen();
  }
}

bootstrap();
