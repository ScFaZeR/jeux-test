(() => {
  'use strict';

  // ==================== DONNÉES DU JEU ====================
  const TOOLS = [
    {
      id: 'hands',
      name: 'Mains Nues',
      icon: '🧤',
      price: 0,
      radius: 1.9,
      cooldown: 0.28,
      maxCut: 1,
      autoMow: false,
      holdCut: false,
      speedMult: 1.0,
      valueBonus: 1.0,
      desc: 'Récolte manuelle brin par brin.'
    },
    {
      id: 'shears',
      name: 'Cisailles Pro',
      icon: '✂️',
      price: 150,
      radius: 2.6,
      cooldown: 0.16,
      maxCut: 3,
      autoMow: false,
      holdCut: true,
      speedMult: 1.05,
      valueBonus: 1.0,
      desc: 'Lames doubles rapides. Coupe jusqu’à 3 touffes.'
    },
    {
      id: 'scythe',
      name: 'Faux d’Émeraude',
      icon: '🌙',
      price: 450,
      radius: 3.8,
      cooldown: 0.25,
      maxCut: 8,
      autoMow: false,
      holdCut: true,
      speedMult: 1.1,
      valueBonus: 1.0,
      desc: 'Large balayage en arc fauchant 8 touffes d’un coup.'
    },
    {
      id: 'trimmer',
      name: 'Débroussailleuse V8',
      icon: '⚙️',
      price: 900,
      radius: 4.3,
      cooldown: 0.09,
      maxCut: 6,
      autoMow: false,
      holdCut: true,
      speedMult: 1.2,
      valueBonus: 1.05,
      desc: 'Tête rotative haute fréquence en maintenant le clic.'
    },
    {
      id: 'tractor',
      name: 'Tracteur Tondeuse',
      icon: '🚜',
      price: 1500,
      radius: 4.8,
      cooldown: 0.07,
      maxCut: 14,
      autoMow: true,
      holdCut: true,
      speedMult: 2.05,
      valueBonus: 1.15,
      desc: 'Véhicule pilotable ! Tond automatiquement sur votre passage (Clic = Turbo).'
    },
    {
      id: 'harvester',
      name: 'Moissonneuse Céleste',
      icon: '🛸',
      price: 3200,
      radius: 6.8,
      cooldown: 0.06,
      maxCut: 24,
      autoMow: true,
      holdCut: true,
      speedMult: 2.45,
      valueBonus: 1.35,
      desc: 'Machine ultime : tonte auto géante, grande vitesse et +35 % de gains.'
    }
  ];

  const UPGRADES = [
    {
      id: 'blades',
      name: 'Lames Affûtées',
      icon: '💎',
      basePrice: 300,
      priceMult: 1.8,
      maxLevel: 3,
      desc: '+40 % de dollars gagnés par touffe d’herbe coupée.'
    },
    {
      id: 'boots',
      name: 'Bottes de Vent',
      icon: '💨',
      basePrice: 250,
      priceMult: 1.75,
      maxLevel: 3,
      desc: '+18 % de vitesse de déplacement et saut amélioré.'
    }
  ];

  // ==================== AUDIO PROCÉDURAL (WEB AUDIO) ====================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.engineGain = null;
      this.engineOsc = null;
      this.engineOsc2 = null;
      this.noiseBuffer = null;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Buffer de bruit blanc pour coupe d'herbe & vent
      const sr = this.ctx.sampleRate;
      this.noiseBuffer = this.ctx.createBuffer(1, sr * 0.5, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      // Oscillateurs moteur tracteur (silencieux par défaut)
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 210;

      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 46;

      this.engineOsc2 = this.ctx.createOscillator();
      this.engineOsc2.type = 'triangle';
      this.engineOsc2.frequency.value = 92;

      this.engineOsc.connect(filter);
      this.engineOsc2.connect(filter);
      filter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);

      this.engineOsc.start();
      this.engineOsc2.start();
    }

    setMuted(muted) {
      this.muted = muted;
      if (this.engineGain && this.ctx) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      }
    }

    updateEngine(active, speedRatio, boosting) {
      if (!this.ctx || !this.engineGain) return;
      const now = this.ctx.currentTime;
      if (this.muted || !active) {
        this.engineGain.gain.setTargetAtTime(0, now, 0.08);
        return;
      }
      const targetVol = 0.035 + speedRatio * 0.045 + (boosting ? 0.025 : 0);
      const baseFreq = 42 + speedRatio * 34 + (boosting ? 22 : 0);
      this.engineGain.gain.setTargetAtTime(targetVol, now, 0.07);
      this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.07);
      this.engineOsc2.frequency.setTargetAtTime(baseFreq * 2.01, now, 0.07);
    }

    playCut(count) {
      if (this.muted || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      // Froissement d'herbe
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1700 + Math.random() * 900, now);
      bp.Q.value = 1.6;

      const gain = this.ctx.createGain();
      const vol = Math.min(0.22, 0.09 + count * 0.015);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.12);

      // Petit pop satisfaisant
      const osc = this.ctx.createOscillator();
      const pGain = this.ctx.createGain();
      osc.type = 'sine';
      const pitch = 480 + Math.random() * 180 + Math.min(count, 8) * 28;
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.45, now + 0.065);
      pGain.gain.setValueAtTime(0.06, now);
      pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      osc.connect(pGain);
      pGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    }

    playBuy() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        g.gain.setValueAtTime(0.1, now + i * 0.055);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.18);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.19);
      });
    }

    playFanfare() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        const t = now + i * 0.09;
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.46);
      });
    }

    playJump() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.11);
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  }

  // ==================== TEXTURES PROCÉDURALES PBR ====================
  function makeCanvas(size = 128) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    return { c, ctx: c.getContext('2d') };
  }

  function hash2(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function createTextures(maxAniso) {
    const finishTex = (canvas, repeat = 1) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat, repeat);
      tex.anisotropy = Math.min(4, maxAniso);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    };

    const finishDataTex = (canvas) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = Math.min(4, maxAniso);
      return tex;
    };

    // 1. Grass Top + Bump
    const gTop = makeCanvas(128);
    const gBump = makeCanvas(128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const n = hash2(x, y);
        const r = Math.floor(62 + n * 34);
        const g = Math.floor(138 + n * 48);
        const b = Math.floor(50 + n * 24);
        gTop.ctx.fillStyle = `rgb(${r},${g},${b})`;
        gTop.ctx.fillRect(x, y, 2, 2);

        const bv = Math.floor(90 + n * 140);
        gBump.ctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        gBump.ctx.fillRect(x, y, 2, 2);
      }
    }
    // Petits trèfles / brins subtils sur la texture
    for (let i = 0; i < 120; i++) {
      const x = Math.random() * 124;
      const y = Math.random() * 124;
      gTop.ctx.fillStyle = i % 3 === 0 ? 'rgba(162, 224, 96, 0.35)' : 'rgba(34, 88, 28, 0.28)';
      gTop.ctx.fillRect(x, y, 3, 2);
    }

    // 2. Dirt + Bump
    const dirt = makeCanvas(128);
    const dirtBump = makeCanvas(128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const n = hash2(x + 17, y + 53);
        const r = Math.floor(98 + n * 38);
        const g = Math.floor(68 + n * 26);
        const b = Math.floor(44 + n * 18);
        dirt.ctx.fillStyle = `rgb(${r},${g},${b})`;
        dirt.ctx.fillRect(x, y, 2, 2);

        const bv = Math.floor(80 + n * 130);
        dirtBump.ctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        dirtBump.ctx.fillRect(x, y, 2, 2);
      }
    }
    for (let i = 0; i < 55; i++) {
      const x = Math.random() * 122;
      const y = Math.random() * 122;
      dirt.ctx.fillStyle = 'rgba(65, 45, 30, 0.55)';
      dirt.ctx.fillRect(x, y, 4, 3);
    }

    // 3. Grass Side (Terre avec bordure d'herbe organique en haut)
    const gSide = makeCanvas(128);
    gSide.ctx.drawImage(dirt.c, 0, 0);
    for (let x = 0; x < 128; x += 2) {
      const drop = 20 + Math.floor((Math.sin(x * 0.25) * 0.5 + 0.5) * 14 + hash2(x, 9) * 10);
      for (let y = 0; y < drop; y += 2) {
        const n = hash2(x + 3, y + 11);
        const r = Math.floor(62 + n * 32);
        const g = Math.floor(136 + n * 44);
        const b = Math.floor(48 + n * 22);
        gSide.ctx.fillStyle = `rgb(${r},${g},${b})`;
        gSide.ctx.fillRect(x, y, 2, 2);
      }
      // Ombre sous la bordure d'herbe
      gSide.ctx.fillStyle = 'rgba(28, 18, 10, 0.36)';
      gSide.ctx.fillRect(x, drop, 2, 3);
    }

    // 4. Stone + Bump
    const stone = makeCanvas(128);
    const stoneBump = makeCanvas(128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const n = hash2(x * 0.7, y * 0.7);
        const strata = Math.sin(y * 0.16 + x * 0.05) * 10;
        const v = Math.max(55, Math.min(165, Math.floor(96 + n * 34 + strata)));
        stone.ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
        stone.ctx.fillRect(x, y, 2, 2);

        const bv = Math.floor(80 + n * 150);
        stoneBump.ctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        stoneBump.ctx.fillRect(x, y, 2, 2);
      }
    }

    // 5. Wood Planks / Bark
    const wood = makeCanvas(128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const grain = Math.sin(x * 0.35 + hash2(x, y) * 1.4) * 12;
        const n = hash2(x, y * 0.3);
        const r = Math.floor(118 + grain + n * 18);
        const g = Math.floor(80 + grain * 0.7 + n * 14);
        const b = Math.floor(48 + grain * 0.4 + n * 10);
        wood.ctx.fillStyle = `rgb(${r},${g},${b})`;
        wood.ctx.fillRect(x, y, 2, 2);
      }
    }

    // 6. Leaves
    const leaves = makeCanvas(128);
    for (let y = 0; y < 128; y += 4) {
      for (let x = 0; x < 128; x += 4) {
        const n = hash2(x, y);
        const r = Math.floor(42 + n * 35);
        const g = Math.floor(118 + n * 58);
        const b = Math.floor(42 + n * 28);
        leaves.ctx.fillStyle = `rgb(${r},${g},${b})`;
        leaves.ctx.fillRect(x, y, 4, 4);
      }
    }

    // 7. Water
    const water = makeCanvas(128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const wave = Math.sin(x * 0.15 + y * 0.15) * 14;
        const n = hash2(x, y);
        const r = Math.floor(32 + n * 18 + wave * 0.4);
        const g = Math.floor(158 + n * 28 + wave);
        const b = Math.floor(214 + n * 28 + wave);
        water.ctx.fillStyle = `rgb(${r},${g},${b})`;
        water.ctx.fillRect(x, y, 2, 2);
      }
    }

    return {
      grassTop: finishTex(gTop.c),
      grassBump: finishDataTex(gBump.c),
      grassSide: finishTex(gSide.c),
      dirt: finishTex(dirt.c),
      dirtBump: finishDataTex(dirtBump.c),
      stone: finishTex(stone.c),
      stoneBump: finishDataTex(stoneBump.c),
      wood: finishTex(wood.c),
      leaves: finishTex(leaves.c),
      water: finishTex(water.c)
    };
  }

  // ==================== GÉOMÉTRIE TOUFFE D'HERBE 3D ====================
  function createGrassTuftGeometry() {
    // 3 brins courbés croisés en éventail (18 triangles) avec couleur de racine à pointe
    const positions = [];
    const normals = [];
    const colors = [];

    const addBlade = (angleY, lean, width, height, bend) => {
      const segs = 3;
      const cosA = Math.cos(angleY);
      const sinA = Math.sin(angleY);

      const getPt = (t, side) => {
        const w = width * (1 - t * 0.85) * side;
        const h = height * t;
        const forward = bend * t * t + lean * t;
        const lx = w;
        const lz = forward;
        return [
          lx * cosA - lz * sinA,
          h,
          lx * sinA + lz * cosA
        ];
      };

      const colBase = [0.16, 0.46, 0.14];
      const colTip = [0.64, 0.94, 0.34];

      for (let i = 0; i < segs; i++) {
        const t0 = i / segs;
        const t1 = (i + 1) / segs;

        const p0L = getPt(t0, -1);
        const p0R = getPt(t0, 1);
        const p1L = getPt(t1, -1);
        const p1R = getPt(t1, 1);

        const c0 = [
          colBase[0] + (colTip[0] - colBase[0]) * t0,
          colBase[1] + (colTip[1] - colBase[1]) * t0,
          colBase[2] + (colTip[2] - colBase[2]) * t0
        ];
        const c1 = [
          colBase[0] + (colTip[0] - colBase[0]) * t1,
          colBase[1] + (colTip[1] - colBase[1]) * t1,
          colBase[2] + (colTip[2] - colBase[2]) * t1
        ];

        const nx = -sinA * 0.4;
        const ny = 0.9;
        const nz = cosA * 0.4;

        // Tri 1
        positions.push(...p0L, ...p0R, ...p1R);
        colors.push(...c0, ...c0, ...c1);
        normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);

        // Tri 2
        positions.push(...p0L, ...p1R, ...p1L);
        colors.push(...c0, ...c1, ...c1);
        normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      }
    };

    addBlade(0.0, 0.08, 0.11, 0.68, 0.18);
    addBlade(2.1, 0.1, 0.10, 0.60, 0.22);
    addBlade(4.2, 0.07, 0.10, 0.64, 0.16);
    addBlade(1.05, -0.05, 0.08, 0.48, 0.14);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    return geo;
  }

  // ==================== ÉTAT DU JEU & RÉFÉRENCES DOM ====================
  const dom = {
    canvas: document.getElementById('game-canvas'),
    screenFx: document.getElementById('screen-fx'),
    hud: document.getElementById('hud'),
    moneyDisplay: document.getElementById('money-display'),
    moneyPopups: document.getElementById('money-popups'),
    activeToolIcon: document.getElementById('active-tool-icon'),
    activeToolName: document.getElementById('active-tool-name'),
    fpsBadge: document.getElementById('fps-badge'),
    btnMute: document.getElementById('btn-mute'),
    btnRadar: document.getElementById('btn-radar'),
    btnOpenShop: document.getElementById('btn-open-shop'),
    islandTitle: document.getElementById('island-title'),
    progressNumbers: document.getElementById('progress-numbers'),
    progressFill: document.getElementById('progress-fill'),
    islandHint: document.getElementById('island-hint'),
    minimapCanvas: document.getElementById('minimap-canvas'),
    minimapHeading: document.getElementById('minimap-heading'),
    crosshairRing: document.getElementById('crosshair-ring'),
    toastBanner: document.getElementById('toast-banner'),
    hotbar: document.getElementById('hotbar'),
    startMenu: document.getElementById('start-menu'),
    btnStartGame: document.getElementById('btn-start-game'),
    shopModal: document.getElementById('shop-modal'),
    shopMoney: document.getElementById('shop-money'),
    shopToolsList: document.getElementById('shop-tools-list'),
    shopUpgradesList: document.getElementById('shop-upgrades-list'),
    btnCloseShop: document.getElementById('btn-close-shop'),
    pauseModal: document.getElementById('pause-modal'),
    btnResume: document.getElementById('btn-resume'),
    btnPauseShop: document.getElementById('btn-pause-shop'),
    btnRestart: document.getElementById('btn-restart'),
    victoryModal: document.getElementById('victory-modal'),
    victoryTitle: document.getElementById('victory-title'),
    victoryDesc: document.getElementById('victory-desc'),
    victoryStats: document.getElementById('victory-stats'),
    btnTeleportIsland2: document.getElementById('btn-teleport-island2'),
    btnVictoryContinue: document.getElementById('btn-victory-continue')
  };

  const minimapCtx = dom.minimapCanvas.getContext('2d');
  const sound = new SoundEngine();

  const gameState = {
    started: false,
    paused: false,
    shopOpen: false,
    victoryOpen: false,
    startingMoney: 500,
    money: 500,
    totalEarned: 0,
    totalCutAllTime: 0,
    ownedTools: new Set(['hands']),
    activeToolIndex: 0,
    upgradeLevels: { blades: 0, boots: 0 },
    island1Completed: false,
    island2Completed: false,
    activeIslandView: 1,
    bridgeAnimProgress: 0,
    elapsedSeconds: 0,
    radarTimer: 0
  };

  // ==================== SCÈNE THREE.JS ====================
  const renderer = new THREE.WebGLRenderer({
    canvas: dom.canvas,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x98ccf0, 0.0062);

  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 600);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  const textures = createTextures(renderer.capabilities.getMaxAnisotropy());

  // ==================== CIEL DYNAMIQUE & ÉCLAIRAGE ====================
  const sunDir = new THREE.Vector3(0.56, 0.72, -0.41).normalize();

  const skyGeo = new THREE.SphereGeometry(420, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: sunDir },
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      varying vec3 vWorldDir;
      uniform vec3 uSunDir;
      uniform float uTime;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = d.y;

        vec3 zenith = vec3(0.14, 0.45, 0.85);
        vec3 horizon = vec3(0.68, 0.86, 0.98);
        vec3 abyss = vec3(0.16, 0.28, 0.44);

        vec3 skyCol = h >= 0.0
          ? mix(horizon, zenith, pow(clamp(h, 0.0, 1.0), 0.58))
          : mix(horizon, abyss, pow(clamp(-h, 0.0, 1.0), 0.45));

        // Halo solaire réaliste
        float sunAmt = max(dot(d, uSunDir), 0.0);
        skyCol += vec3(1.0, 0.88, 0.65) * pow(sunAmt, 10.0) * 0.28;
        skyCol += vec3(1.0, 0.97, 0.86) * smoothstep(0.997, 0.9994, sunAmt) * 1.4;

        // Voiles de nuages doux en altitude
        if (h > 0.03) {
          vec2 uv = d.xz / (h + 0.16) * 1.6 + vec2(uTime * 0.012, uTime * 0.006);
          float c = noise(uv * 2.0) * 0.6 + noise(uv * 4.5) * 0.4;
          float cloudMask = smoothstep(0.56, 0.82, c) * smoothstep(0.03, 0.25, h);
          skyCol = mix(skyCol, vec3(0.98, 0.99, 1.0), cloudMask * 0.55);
        }

        gl_FragColor = vec4(skyCol, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  const hemiLight = new THREE.HemisphereLight(0xaee2ff, 0x3b4d2b, 0.78);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4de, 1.45);
  sunLight.position.copy(sunDir).multiplyScalar(80);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 15;
  sunLight.shadow.camera.far = 180;
  sunLight.shadow.camera.left = -46;
  sunLight.shadow.camera.right = 46;
  sunLight.shadow.camera.top = 46;
  sunLight.shadow.camera.bottom = -46;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Nuages volumétriques 3D autour et sous les îles
  const cloudGeo = new THREE.BoxGeometry(1, 1, 1);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xf6fbff,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.84
  });
  const cloudCount = 110;
  const cloudInst = new THREE.InstancedMesh(cloudGeo, cloudMat, cloudCount);
  const cloudData = [];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < cloudCount; i++) {
    const isLower = i < 70;
    const cx = -50 + Math.random() * 165;
    const cz = -75 + Math.random() * 150;
    const cy = isLower ? (-17 - Math.random() * 16) : (28 + Math.random() * 24);
    const sx = 5 + Math.random() * 12;
    const sy = 1.6 + Math.random() * 2.4;
    const sz = 4 + Math.random() * 10;
    const speed = 0.35 + Math.random() * 0.55;
    cloudData.push({ cx, cy, cz, sx, sy, sz, speed });
    dummy.position.set(cx, cy, cz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    cloudInst.setMatrixAt(i, dummy.matrix);
  }
  scene.add(cloudInst);

  // Pollen / poussière lumineuse flottante
  const pollenCount = 320;
  const pollenPos = new Float32Array(pollenCount * 3);
  for (let i = 0; i < pollenCount; i++) {
    pollenPos[i * 3] = -20 + Math.random() * 95;
    pollenPos[i * 3 + 1] = 0.5 + Math.random() * 12;
    pollenPos[i * 3 + 2] = -25 + Math.random() * 50;
  }
  const pollenGeo = new THREE.BufferGeometry();
  pollenGeo.setAttribute('position', new THREE.BufferAttribute(pollenPos, 3));
  const pollenMat = new THREE.PointsMaterial({
    color: 0xfff3a8,
    size: 0.14,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const pollenPoints = new THREE.Points(pollenGeo, pollenMat);
  scene.add(pollenPoints);

  // ==================== GÉNÉRATION DES 2 ÎLES VOLANTES & PONT ====================
  const surfaceMap = new Map(); // "x,z" -> { x, z, topY, islandId, type, grassIndices, totalTufts, cutTufts, blockIdx }
  const solidSet = new Set();   // "x,y,z" -> true (murs, troncs, barrières)
  const topGrassCells = [];     // Blocs herbe de surface
  const dirtBlocks = [];
  const stoneBlocks = [];
  const woodBlocks = [];
  const leafBlocks = [];
  const goldLeafBlocks = [];
  const waterBlocks = [];
  const lanternPositions = [];
  const grassTufts = [];        // { x, y, z, scale, rotY, cellKey, islandId, cut, animCut }

  const keyXZ = (x, z) => `${x},${z}`;
  const keyXYZ = (x, y, z) => `${x},${y},${z}`;

  function buildIslandData(islandId, centerX, centerZ, baseRadius, isSecond) {
    const minX = Math.floor(centerX - baseRadius - 3);
    const maxX = Math.ceil(centerX + baseRadius + 3);
    const minZ = Math.floor(centerZ - baseRadius - 3);
    const maxZ = Math.ceil(centerZ + baseRadius + 3);

    // Positions d'arbres & mare
    const pondCX = centerX + (isSecond ? 4 : -4);
    const pondCZ = centerZ + (isSecond ? -4 : -4);
    const treeCenters = isSecond
      ? [
          { x: centerX - 7, z: centerZ + 5 },
          { x: centerX + 7, z: centerZ + 6 },
          { x: centerX - 5, z: centerZ - 8 },
          { x: centerX + 8, z: centerZ - 6 }
        ]
      : [
          { x: centerX - 6, z: centerZ + 5 },
          { x: centerX + 6, z: centerZ - 5 },
          { x: centerX + 5, z: centerZ + 6 }
        ];

    for (let x = minX; x <= maxX; x++) {
      for (let z = minZ; z <= maxZ; z++) {
        const dx = x - centerX;
        const dz = z - centerZ;
        const dist = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);
        const edgeJitter = Math.sin(angle * 5 + islandId) * 1.15 + Math.cos(angle * 3 - 0.8) * 0.85;
        const maxR = baseRadius + edgeJitter;
        if (dist > maxR) continue;

        const rNorm = dist / maxR;

        // Hauteur douce (marches max de 1 bloc pour conduite fluide)
        const hill = Math.sin(dx * 0.24 + islandId) * Math.cos(dz * 0.24) * 1.35 + (1 - rNorm) * 0.9;
        let topY = Math.max(0, Math.min(2, Math.round(hill)));

        // Zone plate près de l'arrivée du pont (est de l'île 1, ouest de l'île 2)
        if (!isSecond && x >= centerX + baseRadius - 3 && Math.abs(z - centerZ) <= 2) {
          topY = 0;
        }
        if (isSecond && x <= centerX - baseRadius + 3 && Math.abs(z - centerZ) <= 2) {
          topY = 0;
        }

        // Mare d'eau
        const isPond = Math.hypot(x - pondCX, z - pondCZ) <= 1.85;
        if (isPond) {
          topY = 0;
          waterBlocks.push({ x, y: 0, z });
          dirtBlocks.push({ x, y: -1, z });
          stoneBlocks.push({ x, y: -2, z });
          surfaceMap.set(keyXZ(x, z), {
            x, z, topY: 0, islandId, type: 'water',
            grassIndices: [], totalTufts: 0, cutTufts: 0, blockIdx: -1
          });
          continue;
        }

        // Bloc de surface en herbe
        const blockIdx = topGrassCells.length;
        topGrassCells.push({ x, y: topY, z, islandId });

        // Sous-sol de l'île volante (terre -> roche effilée dans le vide)
        const dirtDepth = 2;
        for (let d = 1; d <= dirtDepth; d++) {
          dirtBlocks.push({ x, y: topY - d, z });
        }

        const rockDepth = Math.max(
          1,
          Math.round((1 - Math.pow(rNorm, 1.35)) * (isSecond ? 11 : 9) + hash2(x, z) * 2.2)
        );
        for (let r = 1; r <= rockDepth; r++) {
          stoneBlocks.push({ x, y: topY - dirtDepth - r, z });
        }

        // Lianes tombantes occasionnelles sur les bords
        if (rNorm > 0.85 && hash2(x * 3, z * 3) > 0.72) {
          const vineLen = 1 + Math.floor(hash2(x, z * 5) * 3);
          for (let v = 1; v <= vineLen; v++) {
            leafBlocks.push({ x, y: topY - dirtDepth - rockDepth - v, z });
          }
        }

        const isTreeBase = treeCenters.some(tc => tc.x === x && tc.z === z);
        const cell = {
          x, z, topY, islandId,
          type: isTreeBase ? 'tree' : 'grass',
          grassIndices: [],
          totalTufts: 0,
          cutTufts: 0,
          blockIdx
        };
        surfaceMap.set(keyXZ(x, z), cell);

        // Ajout d'herbe récoltable uniquement sur les cases accessibles (hors troncs d'arbre)
        if (!isTreeBase) {
          const tuftsPerTile = 2;
          for (let t = 0; t < tuftsPerTile; t++) {
            const jx = (hash2(x * 13 + t, z * 7) - 0.5) * 0.68;
            const jz = (hash2(x * 5, z * 19 + t) - 0.5) * 0.68;
            const idx = grassTufts.length;
            grassTufts.push({
              x: x + jx,
              y: topY + 0.5,
              z: z + jz,
              scale: 0.88 + hash2(x + t, z - t) * 0.42,
              rotY: hash2(x * 2, z * 3 + t) * Math.PI * 2,
              cellKey: keyXZ(x, z),
              islandId,
              cut: false,
              animCut: 1.0
            });
            cell.grassIndices.push(idx);
            cell.totalTufts++;
          }
        }
      }
    }

    // Construction des arbres voxel avec lanternes
    treeCenters.forEach((tc, idx) => {
      const cell = surfaceMap.get(keyXZ(tc.x, tc.z));
      if (!cell) return;
      const baseY = cell.topY;
      const trunkH = 4 + (idx % 2);
      for (let h = 1; h <= trunkH; h++) {
        woodBlocks.push({ x: tc.x, y: baseY + h, z: tc.z });
        solidSet.add(keyXYZ(tc.x, baseY + h, tc.z));
      }
      const targetLeaves = isSecond && idx % 2 === 0 ? goldLeafBlocks : leafBlocks;
      for (let ly = trunkH - 1; ly <= trunkH + 2; ly++) {
        const rad = ly === trunkH + 2 ? 1 : 2;
        for (let lx = -rad; lx <= rad; lx++) {
          for (let lz = -rad; lz <= rad; lz++) {
            if (Math.abs(lx) === rad && Math.abs(lz) === rad && ly >= trunkH + 1) continue;
            if (lx === 0 && lz === 0 && ly <= trunkH) continue;
            targetLeaves.push({ x: tc.x + lx, y: baseY + ly, z: tc.z + lz });
          }
        }
      }
      lanternPositions.push({ x: tc.x + 1, y: baseY + trunkH - 1, z: tc.z });
    });
  }

  // Île n°1 centrée en (0, 0) | Île n°2 centrée en (48, 0)
  buildIslandData(1, 0, 0, 13.2, false);
  buildIslandData(2, 48, 0, 15.6, true);

  // ==================== INSTANCED MESHES DES BLOCS ====================
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);

  // Bloc d'herbe : 6 faces (côtés herbe+terre, dessus herbe riche, dessous terre)
  const grassSideMat = new THREE.MeshStandardMaterial({
    map: textures.grassSide,
    bumpMap: textures.dirtBump,
    bumpScale: 0.04,
    roughness: 0.88
  });
  const grassTopMat = new THREE.MeshStandardMaterial({
    map: textures.grassTop,
    bumpMap: textures.grassBump,
    bumpScale: 0.05,
    roughness: 0.86
  });
  const dirtMat = new THREE.MeshStandardMaterial({
    map: textures.dirt,
    bumpMap: textures.dirtBump,
    bumpScale: 0.05,
    roughness: 0.92
  });

  const grassBlockMaterials = [
    grassSideMat, grassSideMat,
    grassTopMat, dirtMat,
    grassSideMat, grassSideMat
  ];

  const grassBlockInst = new THREE.InstancedMesh(boxGeo, grassBlockMaterials, topGrassCells.length);
  grassBlockInst.receiveShadow = true;
  grassBlockInst.castShadow = true;

  const uncutColor = new THREE.Color(0xffffff);
  const uncutColorIsland2 = new THREE.Color(0xf6f0b2);
  const mowedColorA = new THREE.Color(0xb8f09c);
  const mowedColorB = new THREE.Color(0x9ee082);

  topGrassCells.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    grassBlockInst.setMatrixAt(i, dummy.matrix);
    grassBlockInst.setColorAt(i, b.islandId === 2 ? uncutColorIsland2 : uncutColor);
  });
  grassBlockInst.instanceMatrix.needsUpdate = true;
  if (grassBlockInst.instanceColor) grassBlockInst.instanceColor.needsUpdate = true;
  scene.add(grassBlockInst);

  function addStaticBlocks(blocks, material, castShadow = true, receiveShadow = true) {
    if (!blocks.length) return null;
    const inst = new THREE.InstancedMesh(boxGeo, material, blocks.length);
    inst.castShadow = castShadow;
    inst.receiveShadow = receiveShadow;
    blocks.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    scene.add(inst);
    return inst;
  }

  addStaticBlocks(dirtBlocks, dirtMat, true, true);
  addStaticBlocks(stoneBlocks, new THREE.MeshStandardMaterial({
    map: textures.stone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    roughness: 0.9
  }), true, true);
  addStaticBlocks(woodBlocks, new THREE.MeshStandardMaterial({
    map: textures.wood,
    roughness: 0.85
  }), true, true);
  addStaticBlocks(leafBlocks, new THREE.MeshStandardMaterial({
    map: textures.leaves,
    roughness: 0.78
  }), true, true);
  addStaticBlocks(goldLeafBlocks, new THREE.MeshStandardMaterial({
    map: textures.leaves,
    color: 0xffc864,
    roughness: 0.76
  }), true, true);

  const waterMat = new THREE.MeshStandardMaterial({
    map: textures.water,
    roughness: 0.14,
    metalness: 0.25,
    transparent: true,
    opacity: 0.86
  });
  addStaticBlocks(waterBlocks, waterMat, false, true);

  // Lanternes chaleureuses sur les arbres
  const lanternGeo = new THREE.BoxGeometry(0.32, 0.42, 0.32);
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd77a,
    emissive: 0xffaa33,
    emissiveIntensity: 1.6,
    roughness: 0.3
  });
  lanternPositions.forEach((lp, idx) => {
    const m = new THREE.Mesh(lanternGeo, lanternMat);
    m.position.set(lp.x, lp.y, lp.z);
    scene.add(m);
    if (idx % 2 === 0) {
      const pl = new THREE.PointLight(0xffb85c, 0.8, 9);
      pl.position.set(lp.x, lp.y - 0.2, lp.z);
      scene.add(pl);
    }
  });

  // ==================== PONT CÉLESTE VERS L'ÎLE N°2 ====================
  const bridgeGroup = new THREE.Group();
  const bridgePlankMat = new THREE.MeshStandardMaterial({
    map: textures.wood,
    color: 0xdfb98a,
    roughness: 0.78
  });
  const bridgeRailMat = new THREE.MeshStandardMaterial({
    color: 0x2ee58a,
    emissive: 0x168f54,
    emissiveIntensity: 0.45,
    roughness: 0.4
  });

  for (let bx = 13; bx <= 33; bx++) {
    let hasBridgeBlock = false;
    for (let bz = -1; bz <= 1; bz++) {
      if (!surfaceMap.has(keyXZ(bx, bz))) {
        const plank = new THREE.Mesh(boxGeo, bridgePlankMat);
        plank.position.set(bx, 0, bz);
        plank.castShadow = true;
        plank.receiveShadow = true;
        bridgeGroup.add(plank);
        hasBridgeBlock = true;
      }
    }
    if (hasBridgeBlock && bx % 3 === 0) {
      [-1.4, 1.4].forEach(rz => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.1, 0.22), bridgeRailMat);
        post.position.set(bx, 0.95, rz);
        bridgeGroup.add(post);
      });
    }
  }
  bridgeGroup.position.y = -12;
  bridgeGroup.visible = false;
  scene.add(bridgeGroup);

  function addBridgeToMapAndCollision() {
    for (let bx = 13; bx <= 33; bx++) {
      for (let bz = -1; bz <= 1; bz++) {
        if (!surfaceMap.has(keyXZ(bx, bz))) {
          surfaceMap.set(keyXZ(bx, bz), {
            x: bx, z: bz, topY: 0, islandId: 0, type: 'bridge',
            grassIndices: [], totalTufts: 0, cutTufts: 0, blockIdx: -1
          });
        }
      }
      if (bx >= 15 && bx <= 31) {
        solidSet.add(keyXYZ(bx, 1, -2));
        solidSet.add(keyXYZ(bx, 1, 2));
      }
    }
  }

  // ==================== HERBE 3D ANIMÉE AU VENT (INSTANCED SHADER) ====================
  const grassBladeGeo = createGrassTuftGeometry();
  const grassUniforms = {
    uTime: { value: 0 },
    uPlayerPos: { value: new THREE.Vector3() }
  };

  const grassMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.62,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  grassMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = grassUniforms.uTime;
    shader.uniforms.uPlayerPos = grassUniforms.uPlayerPos;

    shader.vertexShader = `
      uniform float uTime;
      uniform vec3 uPlayerPos;
    ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float hFactor = clamp(position.y / 0.68, 0.0, 1.0);
      float wind = sin(uTime * 2.4 + instWorld.x * 0.45 + instWorld.z * 0.35) * 0.14
                 + cos(uTime * 3.7 + instWorld.z * 0.8) * 0.05;
      transformed.x += wind * hFactor * hFactor;
      transformed.z += wind * 0.65 * hFactor * hFactor;

      // Inclinaison souple au passage du joueur / tracteur
      vec2 toGrass = instWorld.xz - uPlayerPos.xz;
      float pDist = length(toGrass);
      if (pDist < 2.2 && pDist > 0.01) {
        float push = (1.0 - pDist / 2.2) * 0.48 * hFactor;
        vec2 dir = toGrass / pDist;
        transformed.x += dir.x * push;
        transformed.z += dir.y * push;
        transformed.y -= push * 0.25;
      }
      `
    );
  };

  const grassInst = new THREE.InstancedMesh(grassBladeGeo, grassMat, grassTufts.length);
  grassInst.castShadow = true;
  grassInst.receiveShadow = true;

  const goldTint = new THREE.Color(1.08, 1.02, 0.68);
  const normalTint = new THREE.Color(1.0, 1.0, 1.0);

  grassTufts.forEach((g, i) => {
    dummy.position.set(g.x, g.y, g.z);
    dummy.rotation.set(0, g.rotY, 0);
    dummy.scale.set(g.scale, g.scale, g.scale);
    dummy.updateMatrix();
    grassInst.setMatrixAt(i, dummy.matrix);
    grassInst.setColorAt(i, g.islandId === 2 ? goldTint : normalTint);
  });
  grassInst.instanceMatrix.needsUpdate = true;
  if (grassInst.instanceColor) grassInst.instanceColor.needsUpdate = true;
  scene.add(grassInst);

  // ==================== PARTICULES DE COUPE & RADAR ====================
  const clipCount = 260;
  const clipGeo = new THREE.BoxGeometry(0.08, 0.22, 0.05);
  const clipMat = new THREE.MeshStandardMaterial({ color: 0x52eb67, roughness: 0.6 });
  const clipInst = new THREE.InstancedMesh(clipGeo, clipMat, clipCount);
  clipInst.frustumCulled = false;
  const clipPool = Array.from({ length: clipCount }, () => ({
    active: false, x: 0, y: -100, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, life: 0
  }));
  let clipCursor = 0;
  const clipColorNormal = new THREE.Color(0x4be668);
  const clipColorGold = new THREE.Color(0xf7dc5c);
  for (let i = 0; i < clipCount; i++) {
    dummy.position.set(0, -100, 0);
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    clipInst.setMatrixAt(i, dummy.matrix);
    clipInst.setColorAt(i, clipColorNormal);
  }
  if (clipInst.instanceColor) clipInst.instanceColor.needsUpdate = true;
  scene.add(clipInst);

  function spawnGrassBurst(x, y, z, isGold) {
    for (let k = 0; k < 4; k++) {
      const idx = clipCursor;
      const p = clipPool[idx];
      clipCursor = (clipCursor + 1) % clipCount;
      p.active = true;
      p.x = x + (Math.random() - 0.5) * 0.35;
      p.y = y + 0.25 + Math.random() * 0.25;
      p.z = z + (Math.random() - 0.5) * 0.35;
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.6 + Math.random() * 3.0;
      p.vx = Math.cos(ang) * spd;
      p.vy = 2.4 + Math.random() * 3.0;
      p.vz = Math.sin(ang) * spd;
      p.rx = Math.random() * 6;
      p.ry = Math.random() * 6;
      p.life = 0.55 + Math.random() * 0.3;
      clipInst.setColorAt(idx, isGold ? clipColorGold : clipColorNormal);
    }
    if (clipInst.instanceColor) clipInst.instanceColor.needsUpdate = true;
  }

  // Balises radar pour localiser les dernières herbes
  const radarBeacons = [];
  const beaconGeo = new THREE.CylinderGeometry(0.06, 0.22, 4.5, 8);
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xffd15c,
    transparent: true,
    opacity: 0.65
  });
  for (let i = 0; i < 12; i++) {
    const bm = new THREE.Mesh(beaconGeo, beaconMat);
    bm.visible = false;
    scene.add(bm);
    radarBeacons.push(bm);
  }

  // ==================== MODÈLES 3D VUE SUBJECTIVE (OUTILS & TRACTEUR) ====================
  const viewmodelRoot = new THREE.Group();
  camera.add(viewmodelRoot);

  const vmGroups = {};

  function buildViewmodels() {
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe2ad84, roughness: 0.75 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xd8e2ec, metalness: 0.85, roughness: 0.22 });
    const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x2a313a, metalness: 0.7, roughness: 0.38 });
    const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x22d67c, emissive: 0x0b5e36, emissiveIntensity: 0.35, metalness: 0.35, roughness: 0.28 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xffcf48, roughness: 0.35, metalness: 0.2 });
    const oakMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.8 });

    // 0: Mains Nues
    const hands = new THREE.Group();
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.56), skinMat);
    arm.position.set(0.36, -0.32, -0.52);
    arm.rotation.set(0.25, -0.18, 0.12);
    hands.add(arm);
    vmGroups.hands = hands;

    // 1: Cisailles
    const shears = new THREE.Group();
    const sHandle1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.36), emeraldMat);
    sHandle1.position.set(0.32, -0.28, -0.45);
    const bladeA = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.38), steelMat);
    bladeA.position.set(0.30, -0.26, -0.76);
    bladeA.rotation.y = 0.12;
    const bladeB = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.38), steelMat);
    bladeB.position.set(0.34, -0.26, -0.76);
    bladeB.rotation.y = -0.12;
    shears.add(sHandle1, bladeA, bladeB);
    shears.userData = { bladeA, bladeB };
    vmGroups.shears = shears;

    // 2: Faux d'Émeraude
    const scythe = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.15, 8), oakMat);
    pole.rotation.set(Math.PI / 2.3, 0, -0.25);
    pole.position.set(0.42, -0.32, -0.66);
    const scBlade = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.03, 0.11), emeraldMat);
    scBlade.position.set(0.22, -0.12, -1.12);
    scBlade.rotation.y = 0.35;
    scythe.add(pole, scBlade);
    vmGroups.scythe = scythe;

    // 3: Débroussailleuse V8
    const trimmer = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.1, 8), darkMetalMat);
    shaft.rotation.x = Math.PI / 2.35;
    shaft.position.set(0.32, -0.34, -0.72);
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.24), yellowMat);
    motor.position.set(0.32, -0.40, -0.28);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 12), emeraldMat);
    head.position.set(0.32, -0.58, -1.18);
    trimmer.add(shaft, motor, head);
    trimmer.userData = { head };
    vmGroups.trimmer = trimmer;

    // 4: Tracteur Tondeuse (Cockpit vue pilote !)
    const tractor = new THREE.Group();
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.42, 1.05), emeraldMat);
    hood.position.set(0, -0.76, -1.08);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 1.06), yellowMat);
    stripe.position.set(0, -0.755, -1.08);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.30, 0.06), darkMetalMat);
    grille.position.set(0, -0.76, -1.61);

    const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfff8b5 });
    const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.05), headLightMat);
    hlL.position.set(-0.32, -0.72, -1.62);
    const hlR = hlL.clone();
    hlR.position.x = 0.32;

    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, -0.52, -0.58);
    wheelGroup.rotation.x = -0.52;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.032, 8, 18), darkMetalMat);
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.03), steelMat);
    wheelGroup.add(rim, spoke);

    tractor.add(hood, stripe, grille, hlL, hlR, wheelGroup);
    tractor.userData = { wheelGroup };
    vmGroups.tractor = tractor;

    // 5: Moissonneuse Céleste
    const harvester = tractor.clone();
    const wideBar = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 0.28), yellowMat);
    wideBar.position.set(0, -0.96, -1.75);
    const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.05, 10), emeraldMat);
    reel.rotation.z = Math.PI / 2;
    reel.position.set(0, -0.82, -1.82);
    harvester.add(wideBar, reel);
    harvester.userData = {
      wheelGroup: harvester.children.find(c => c instanceof THREE.Group),
      reel
    };
    vmGroups.harvester = harvester;

    Object.values(vmGroups).forEach(g => {
      g.visible = false;
      viewmodelRoot.add(g);
    });
  }
  buildViewmodels();

  function updateViewmodelVisibility() {
    const activeTool = TOOLS[gameState.activeToolIndex];
    Object.entries(vmGroups).forEach(([id, grp]) => {
      grp.visible = id === activeTool.id && gameState.started;
    });
  }

  // ==================== JOUEUR & PHYSIQUE ====================
  const player = {
    x: -4,
    y: 2.2,
    z: 2,
    vx: 0,
    vy: 0,
    vz: 0,
    yaw: -Math.PI * 0.35, // Regarde vers le centre de l'île
    pitch: -0.14,
    onGround: false,
    eyeHeight: 1.65,
    swingAnim: 0,
    cutCooldown: 0,
    bobPhase: 0
  };

  const keys = {};
  let mouseDown = false;
  let pointerLocked = false;

  // ==================== CONTRÔLES CLAVIER & SOURIS ====================
  document.addEventListener('pointerlockchange', () => {
    pointerLocked = document.pointerLockElement === dom.canvas;
    if (!pointerLocked && gameState.started && !gameState.shopOpen && !gameState.victoryOpen) {
      gameState.paused = true;
      dom.pauseModal.classList.remove('hidden');
      sound.updateEngine(false, 0, false);
    }
  });

  function requestLock() {
    if (dom.canvas.requestPointerLock) {
      try {
        dom.canvas.requestPointerLock();
      } catch (_) {}
    }
  }

  document.addEventListener('mousemove', (e) => {
    if (!pointerLocked || !gameState.started || gameState.paused || gameState.shopOpen) return;
    const sens = 0.0021;
    player.yaw -= e.movementX * sens;
    player.pitch = Math.max(-1.42, Math.min(1.42, player.pitch - e.movementY * sens));
  });

  document.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    if (!gameState.started || gameState.paused || gameState.shopOpen || gameState.victoryOpen) return;
    sound.init();
    if (!pointerLocked) {
      requestLock();
    }
    mouseDown = true;
    tryHarvest(false);
  });

  document.addEventListener('mouseup', () => {
    mouseDown = false;
  });

  window.addEventListener('wheel', (e) => {
    if (!gameState.started || gameState.paused || gameState.shopOpen) return;
    const dir = e.deltaY > 0 ? 1 : -1;
    let idx = gameState.activeToolIndex;
    for (let step = 0; step < TOOLS.length; step++) {
      idx = (idx + dir + TOOLS.length) % TOOLS.length;
      if (gameState.ownedTools.has(TOOLS[idx].id)) {
        equipTool(idx);
        break;
      }
    }
  });

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    keys[code] = true;

    if (!gameState.started) return;

    if (code === 'KeyB' || code === 'Tab') {
      e.preventDefault();
      if (!gameState.victoryOpen) toggleShop();
    } else if (code === 'KeyM') {
      toggleMute();
    } else if (code === 'KeyR') {
      triggerRadar();
    } else if (code.startsWith('Digit')) {
      const slot = parseInt(code.replace('Digit', ''), 10) - 1;
      if (slot >= 0 && slot < TOOLS.length) {
        if (gameState.ownedTools.has(TOOLS[slot].id)) {
          equipTool(slot);
        } else {
          showToast(`🔒 ${TOOLS[slot].name} coûte ${formatMoney(TOOLS[slot].price)} (Boutique [B])`);
        }
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  // ==================== LOGIQUE DE TONTE & PROGRESSION ====================
  function formatMoney(n) {
    return `${Math.floor(n).toLocaleString('fr-FR')} $`;
  }

  let toastTimer = null;
  function showToast(msg) {
    dom.toastBanner.textContent = msg;
    dom.toastBanner.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toastBanner.classList.add('hidden'), 2800);
  }

  function spawnMoneyPopup(amount) {
    const el = document.createElement('div');
    el.className = 'money-popup';
    el.textContent = `+${formatMoney(amount)}`;
    dom.moneyPopups.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  function getIslandCounts(islandId) {
    let total = 0;
    let cut = 0;
    for (let i = 0; i < grassTufts.length; i++) {
      const g = grassTufts[i];
      if (g.islandId === islandId) {
        total++;
        if (g.cut) cut++;
      }
    }
    return { total, cut };
  }

  function updateProgressUI() {
    // Détecte sur quelle île se trouve le joueur (si île 1 terminée ou joueur sur île 2)
    let displayIsland = 1;
    if (gameState.island1Completed && (player.x > 24 || gameState.activeIslandView === 2)) {
      displayIsland = 2;
    } else if (gameState.island1Completed) {
      displayIsland = 2;
    }
    gameState.activeIslandView = displayIsland;

    const { total, cut } = getIslandCounts(displayIsland);
    const pct = total > 0 ? (cut / total) * 100 : 100;

    if (displayIsland === 1) {
      dom.islandTitle.textContent = '🌿 Île n°1 : Prairie Céleste';
      dom.islandHint.textContent = pct >= 100
        ? 'Île n°1 complétée ! Traversez le pont vers l’Île n°2 !'
        : `Encore ${total - cut} touffes à tondre pour débloquer l’Île n°2`;
    } else {
      dom.islandTitle.textContent = '🌾 Île n°2 : Plateau Doré';
      dom.islandHint.textContent = pct >= 100
        ? '🏆 Toutes les îles célestes sont tondues à 100 % !'
        : `Herbe dorée (12 $ / touffe) — Encore ${total - cut} touffes restantes`;
    }

    dom.progressNumbers.textContent = `${cut} / ${total} (${pct.toFixed(1)}%)`;
    dom.progressFill.style.width = `${pct.toFixed(2)}%`;

    // Déclenche automatiquement la lueur radar s'il reste <= 10 herbes
    if (total - cut > 0 && total - cut <= 10 && gameState.radarTimer <= 0) {
      gameState.radarTimer = 1.5;
    }
  }

  function updateMoneyUI() {
    dom.moneyDisplay.textContent = formatMoney(gameState.money);
    dom.shopMoney.textContent = formatMoney(gameState.money);
  }

  function renderHotbar() {
    dom.hotbar.innerHTML = '';
    TOOLS.forEach((tool, idx) => {
      const owned = gameState.ownedTools.has(tool.id);
      const active = idx === gameState.activeToolIndex;
      const slot = document.createElement('div');
      slot.className = `hotbar-slot ${owned ? 'owned' : 'locked'} ${active ? 'active' : ''}`;
      slot.innerHTML = `
        <span class="slot-key">${idx + 1}</span>
        <span class="slot-icon">${tool.icon}</span>
        <span class="slot-price">${owned ? (active ? 'Actif' : 'Prêt') : `${tool.price}$`}</span>
      `;
      slot.addEventListener('click', () => {
        if (owned) {
          equipTool(idx);
          requestLock();
        } else {
          toggleShop(true);
        }
      });
      dom.hotbar.appendChild(slot);
    });
  }

  function equipTool(idx) {
    gameState.activeToolIndex = idx;
    const t = TOOLS[idx];
    dom.activeToolIcon.textContent = t.icon;
    dom.activeToolName.textContent = t.name;
    player.eyeHeight = (t.id === 'tractor' || t.id === 'harvester') ? 2.05 : 1.65;
    updateViewmodelVisibility();
    renderHotbar();
  }

  function tryHarvest(isAuto) {
    if (player.cutCooldown > 0) return;
    const tool = TOOLS[gameState.activeToolIndex];
    if (isAuto && !tool.autoMow) return;

    // Position devant le joueur (ou sous le tracteur si véhicule)
    const forwardX = -Math.sin(player.yaw);
    const forwardZ = -Math.cos(player.yaw);
    const reachOffset = tool.autoMow ? 0.9 : 1.35;
    const hitX = player.x + forwardX * reachOffset;
    const hitZ = player.z + forwardZ * reachOffset;

    const rSq = tool.radius * tool.radius;
    const candidates = [];

    for (let i = 0; i < grassTufts.length; i++) {
      const g = grassTufts[i];
      if (g.cut) continue;
      if (Math.abs(g.y - player.y) > 2.8) continue;
      const dx = g.x - hitX;
      const dz = g.z - hitZ;
      const dSq = dx * dx + dz * dz;
      if (dSq <= rSq) {
        candidates.push({ index: i, dSq });
      }
    }

    if (!isAuto) {
      player.swingAnim = 1.0;
      player.cutCooldown = tool.cooldown;
    }

    if (candidates.length === 0) return;

    candidates.sort((a, b) => a.dSq - b.dSq);
    const toCut = candidates.slice(0, tool.maxCut);
    player.cutCooldown = tool.cooldown;

    const bladeMult = 1 + gameState.upgradeLevels.blades * 0.4;
    let earned = 0;
    let touchIsland1 = false;
    let touchIsland2 = false;

    for (let k = 0; k < toCut.length; k++) {
      const idx = toCut[k].index;
      const g = grassTufts[idx];
      g.cut = true;
      g.animCut = 0.99;

      const baseVal = g.islandId === 2 ? 12 : 5;
      earned += baseVal * tool.valueBonus * bladeMult;
      if (g.islandId === 1) touchIsland1 = true;
      else touchIsland2 = true;

      spawnGrassBurst(g.x, g.y, g.z, g.islandId === 2);

      // Met à jour la couleur du bloc si toute l'herbe du bloc est coupée (effet bandes de tonte !)
      const cell = surfaceMap.get(g.cellKey);
      if (cell) {
        cell.cutTufts++;
        if (cell.cutTufts >= cell.totalTufts && cell.blockIdx >= 0) {
          const stripe = ((cell.x + cell.z) & 1) === 0;
          grassBlockInst.setColorAt(cell.blockIdx, stripe ? mowedColorA : mowedColorB);
          if (grassBlockInst.instanceColor) grassBlockInst.instanceColor.needsUpdate = true;
        }
      }
    }

    earned = Math.round(earned);
    gameState.money += earned;
    gameState.totalEarned += earned;
    gameState.totalCutAllTime += toCut.length;

    updateMoneyUI();
    spawnMoneyPopup(earned);
    sound.playCut(toCut.length);

    dom.crosshairRing.classList.add('active');
    dom.screenFx.classList.add('cut-flash');
    setTimeout(() => {
      dom.crosshairRing.classList.remove('active');
      dom.screenFx.classList.remove('cut-flash');
    }, 95);

    updateProgressUI();

    if (touchIsland1 && !gameState.island1Completed) {
      const c1 = getIslandCounts(1);
      if (c1.cut >= c1.total) {
        unlockIsland2();
      }
    }
    if (touchIsland2 && !gameState.island2Completed) {
      const c2 = getIslandCounts(2);
      if (c2.cut >= c2.total) {
        completeAllIslands();
      }
    }
  }

  function unlockIsland2() {
    gameState.island1Completed = true;
    gameState.money += 500;
    gameState.totalEarned += 500;
    updateMoneyUI();
    sound.playFanfare();
    sound.updateEngine(false, 0, false);

    bridgeGroup.visible = true;
    gameState.bridgeAnimProgress = 0.01;
    addBridgeToMapAndCollision();

    gameState.victoryOpen = true;
    if (document.pointerLockElement) document.exitPointerLock();

    dom.victoryTitle.textContent = 'ÎLE N°1 COMPLÉTÉE À 100 % !';
    dom.victoryDesc.textContent =
      'Bravo ! Toute l’herbe de la Prairie Céleste est coupée. Le Pont Céleste vers l’Île n°2 (Plateau Doré) est apparu (+500 $ de prime) !';
    dom.victoryStats.innerHTML = `
      <div class="v-stat">Temps écoulé<strong>${Math.floor(gameState.elapsedSeconds)} s</strong></div>
      <div class="v-stat">Capital actuel<strong>${formatMoney(gameState.money)}</strong></div>
    `;
    dom.btnTeleportIsland2.classList.remove('hidden');
    dom.victoryModal.classList.remove('hidden');
    updateProgressUI();
  }

  function completeAllIslands() {
    gameState.island2Completed = true;
    gameState.money += 2000;
    updateMoneyUI();
    sound.playFanfare();
    sound.updateEngine(false, 0, false);

    gameState.victoryOpen = true;
    if (document.pointerLockElement) document.exitPointerLock();

    dom.victoryTitle.textContent = '🏆 MAÎTRE DES ÎLES CÉLESTES !';
    dom.victoryDesc.textContent =
      'Incroyable ! Vous avez tondu 100 % de l’Île n°1 ET de l’Île n°2 ! Vous régnez sur les prairies célestes.';
    dom.victoryStats.innerHTML = `
      <div class="v-stat">Total herbes tondues<strong>${gameState.totalCutAllTime}</strong></div>
      <div class="v-stat">Richesse totale<strong>${formatMoney(gameState.totalEarned)}</strong></div>
    `;
    dom.btnTeleportIsland2.classList.add('hidden');
    dom.victoryModal.classList.remove('hidden');
  }

  function triggerRadar() {
    gameState.radarTimer = 6.0;
    showToast('✨ Radar activé : les herbes restantes brillent sur la carte et dans le ciel !');
  }

  // ==================== BOUTIQUE ====================
  function renderShop() {
    updateMoneyUI();
    dom.shopToolsList.innerHTML = '';
    TOOLS.forEach((tool, idx) => {
      const owned = gameState.ownedTools.has(tool.id);
      const equipped = idx === gameState.activeToolIndex;
      const canBuy = gameState.money >= tool.price;

      let btnClass = 'disabled';
      let btnText = formatMoney(tool.price);
      if (equipped) {
        btnClass = 'equipped';
        btnText = 'Équipé ✓';
      } else if (owned) {
        btnClass = 'equip';
        btnText = 'Équiper';
      } else if (canBuy) {
        btnClass = 'buyable';
        btnText = `Acheter (${formatMoney(tool.price)})`;
      }

      const row = document.createElement('div');
      row.className = `shop-item ${equipped ? 'equipped' : ''}`;
      row.innerHTML = `
        <div class="shop-item-icon">${tool.icon}</div>
        <div class="shop-item-info">
          <div class="shop-item-title">${tool.name}</div>
          <div class="shop-item-desc">${tool.desc}</div>
          <div class="shop-item-stats">Rayon ${tool.radius}m • ${tool.autoMow ? 'Tonte AUTO' : `Max ${tool.maxCut}/coup`} • Vitesse x${tool.speedMult}</div>
        </div>
        <button class="shop-buy-btn ${btnClass}">${btnText}</button>
      `;

      row.querySelector('button').addEventListener('click', () => {
        if (equipped) return;
        if (owned) {
          equipTool(idx);
          renderShop();
          return;
        }
        if (gameState.money >= tool.price) {
          gameState.money -= tool.price;
          gameState.ownedTools.add(tool.id);
          equipTool(idx);
          sound.playBuy();
          renderShop();
          showToast(`✅ ${tool.name} acheté et équipé !`);
        }
      });

      dom.shopToolsList.appendChild(row);
    });

    dom.shopUpgradesList.innerHTML = '';
    UPGRADES.forEach((up) => {
      const lvl = gameState.upgradeLevels[up.id];
      const maxed = lvl >= up.maxLevel;
      const price = Math.round(up.basePrice * Math.pow(up.priceMult, lvl));
      const canBuy = !maxed && gameState.money >= price;

      const row = document.createElement('div');
      row.className = 'shop-item';
      row.innerHTML = `
        <div class="shop-item-icon">${up.icon}</div>
        <div class="shop-item-info">
          <div class="shop-item-title">${up.name} (Niv. ${lvl}/${up.maxLevel})</div>
          <div class="shop-item-desc">${up.desc}</div>
        </div>
        <button class="shop-buy-btn ${maxed ? 'equipped' : (canBuy ? 'buyable' : 'disabled')}">
          ${maxed ? 'MAX ✓' : formatMoney(price)}
        </button>
      `;

      row.querySelector('button').addEventListener('click', () => {
        if (maxed || gameState.money < price) return;
        gameState.money -= price;
        gameState.upgradeLevels[up.id]++;
        sound.playBuy();
        renderShop();
      });

      dom.shopUpgradesList.appendChild(row);
    });
  }

  function toggleShop(forceOpen = null) {
    const next = forceOpen !== null ? forceOpen : !gameState.shopOpen;
    gameState.shopOpen = next;
    if (next) {
      gameState.paused = false;
      dom.pauseModal.classList.add('hidden');
      if (document.pointerLockElement) document.exitPointerLock();
      sound.updateEngine(false, 0, false);
      renderShop();
      dom.shopModal.classList.remove('hidden');
    } else {
      dom.shopModal.classList.add('hidden');
      requestLock();
    }
  }

  // ==================== MINI-MAP DYNAMIQUE ORIENTÉE (N / S / O / E) ====================
  function drawMinimap(time) {
    const ctx = minimapCtx;
    const size = dom.minimapCanvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 4;
    const scale = 3.55; // pixels par bloc

    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();

    // Fond vide céleste
    const bgGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius);
    bgGrad.addColorStop(0, '#13283d');
    bgGrad.addColorStop(1, '#091420');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    const cosY = Math.cos(player.yaw);
    const sinY = Math.sin(player.yaw);

    // Transformation monde -> minimap orientée vers le regard du joueur (haut = devant)
    const toMini = (wx, wz) => {
      const dx = wx - player.x;
      const dz = wz - player.z;
      const rx = dx * cosY - dz * sinY;
      const ry = dx * sinY + dz * cosY;
      return [cx + rx * scale, cy + ry * scale];
    };

    // Blocs de terrain visibles
    surfaceMap.forEach((cell) => {
      const [mx, my] = toMini(cell.x, cell.z);
      if (mx < -8 || mx > size + 8 || my < -8 || my > size + 8) return;

      if (cell.type === 'water') {
        ctx.fillStyle = '#38bdf8';
      } else if (cell.type === 'bridge') {
        ctx.fillStyle = '#e6b87d';
      } else if (cell.type === 'tree') {
        ctx.fillStyle = '#1f5e36';
      } else if (cell.cutTufts >= cell.totalTufts) {
        ctx.fillStyle = cell.islandId === 2 ? '#78844c' : '#4b6b45';
      } else {
        ctx.fillStyle = cell.islandId === 2 ? '#d9c54c' : '#26c96e';
      }
      ctx.fillRect(mx - scale * 0.52, my - scale * 0.52, scale * 1.04, scale * 1.04);
    });

    // Mise en évidence des herbes restantes si <= 20 ou radar actif
    const activeCount = getIslandCounts(gameState.activeIslandView);
    const rem = activeCount.total - activeCount.cut;
    if (rem > 0 && (rem <= 20 || gameState.radarTimer > 0)) {
      const pulse = 2.4 + Math.sin(time * 8) * 0.9;
      ctx.fillStyle = '#ffe066';
      for (let i = 0; i < grassTufts.length; i++) {
        const g = grassTufts[i];
        if (g.cut || g.islandId !== gameState.activeIslandView) continue;
        const [mx, my] = toMini(g.x, g.z);
        ctx.beginPath();
        ctx.arc(mx, my, pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Cône de vision vers le haut
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 42, -Math.PI / 2 - 0.52, -Math.PI / 2 + 0.52);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.13)';
    ctx.fill();

    // Flèche joueur fixe au centre pointant toujours vers le haut (direction regardée)
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(cx + 6, cy + 6);
    ctx.lineTo(cx, cy + 3);
    ctx.lineTo(cx - 6, cy + 6);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#091420';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();

    // Anneau extérieur & graduations
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Points cardinaux N, S, O, E qui tournent automatiquement selon la vue du joueur !
    const cardinals = [
      { label: 'N', dx: 0, dz: -1, color: '#ff5d6c', bg: 'rgba(255, 93, 108, 0.22)' },
      { label: 'E', dx: 1, dz: 0, color: '#ffd15c', bg: 'rgba(12, 20, 30, 0.86)' },
      { label: 'S', dx: 0, dz: 1, color: '#9eb3c8', bg: 'rgba(12, 20, 30, 0.86)' },
      { label: 'O', dx: -1, dz: 0, color: '#4cc9f0', bg: 'rgba(12, 20, 30, 0.86)' }
    ];

    const ringR = radius - 13;
    ctx.font = '800 12px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    cardinals.forEach((c) => {
      const rx = c.dx * cosY - c.dz * sinY;
      const ry = c.dx * sinY + c.dz * cosY;
      const lx = cx + rx * ringR;
      const ly = cy + ry * ringR;

      ctx.beginPath();
      ctx.arc(lx, ly, 10.5, 0, Math.PI * 2);
      ctx.fillStyle = c.bg;
      ctx.fill();
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = c.color;
      ctx.fillText(c.label, lx, ly + 0.5);
    });

    // Cap en degrés sous la mini-map
    let deg = Math.round(((-player.yaw * 180) / Math.PI) % 360);
    if (deg < 0) deg += 360;
    const dirs = ['NORD', 'N-E', 'EST', 'S-E', 'SUD', 'S-O', 'OUEST', 'N-O'];
    const dirName = dirs[Math.round(deg / 45) % 8];
    dom.minimapHeading.textContent = `${dirName} ${deg}°`;
  }

  // ==================== MOUVEMENT & COLLISIONS ====================
  function getGroundHeightAt(wx, wz) {
    const gx = Math.round(wx);
    const gz = Math.round(wz);
    const cell = surfaceMap.get(keyXZ(gx, gz));
    if (!cell) return null;
    return cell.topY + 0.5;
  }

  function isBlockedAt(wx, wy, wz) {
    const gx = Math.round(wx);
    const gz = Math.round(wz);
    const gy = Math.floor(wy + 0.6);
    if (solidSet.has(keyXYZ(gx, gy, gz)) || solidSet.has(keyXYZ(gx, gy + 1, gz))) {
      return true;
    }
    // Bloque si marche trop haute (> 1.15 bloc)
    const groundY = getGroundHeightAt(wx, wz);
    if (groundY !== null && groundY - wy > 1.15) {
      return true;
    }
    return false;
  }

  function updatePlayer(dt) {
    const tool = TOOLS[gameState.activeToolIndex];
    const bootMult = 1 + gameState.upgradeLevels.boots * 0.18;
    const boosting = tool.autoMow && mouseDown;
    const speed = 6.2 * tool.speedMult * bootMult * (boosting ? 1.38 : 1.0);

    // Direction ZQSD + WASD + Flèches
    let moveF = 0;
    let moveR = 0;
    if (keys['KeyW'] || keys['KeyZ'] || keys['ArrowUp']) moveF += 1;
    if (keys['KeyS'] || keys['ArrowDown']) moveF -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) moveR += 1;
    if (keys['KeyA'] || keys['KeyQ'] || keys['ArrowLeft']) moveR -= 1;

    const fX = -Math.sin(player.yaw);
    const fZ = -Math.cos(player.yaw);
    const rX = Math.cos(player.yaw);
    const rZ = -Math.sin(player.yaw);

    let wishX = fX * moveF + rX * moveR;
    let wishZ = fZ * moveF + rZ * moveR;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 0.001) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    const accel = player.onGround ? 14.0 : 5.0;
    player.vx += (wishX * speed - player.vx) * Math.min(1, accel * dt);
    player.vz += (wishZ * speed - player.vz) * Math.min(1, accel * dt);

    // Saut
    if (keys['Space'] && player.onGround) {
      player.vy = 7.4 + gameState.upgradeLevels.boots * 0.45;
      player.onGround = false;
      sound.playJump();
    }

    // Gravité
    player.vy -= 21.0 * dt;

    // Déplacement X avec auto-step
    const nextX = player.x + player.vx * dt;
    if (!isBlockedAt(nextX, player.y, player.z)) {
      player.x = nextX;
    } else {
      player.vx = 0;
    }

    // Déplacement Z avec auto-step
    const nextZ = player.z + player.vz * dt;
    if (!isBlockedAt(player.x, player.y, nextZ)) {
      player.z = nextZ;
    } else {
      player.vz = 0;
    }

    // Déplacement vertical & atterrissage / montée douce 1 bloc
    player.y += player.vy * dt;
    const groundY = getGroundHeightAt(player.x, player.z);
    if (groundY !== null && player.y <= groundY && player.y >= groundY - 1.35 && player.vy <= 0.5) {
      player.y = groundY;
      player.vy = 0;
      player.onGround = true;
    } else if (groundY !== null && player.y < groundY && groundY - player.y <= 1.15) {
      // Auto-step fluide sur marche de 1 bloc
      player.y = THREE.MathUtils.lerp(player.y, groundY, Math.min(1, dt * 18));
      player.vy = Math.max(0, player.vy);
      player.onGround = true;
    } else {
      player.onGround = false;
    }

    // Sécurité si le joueur tombe dans le vide autour de l'île volante
    if (player.y < -14) {
      const targetX = gameState.island1Completed && player.x > 24 ? 42 : -4;
      player.x = targetX;
      player.y = 3.5;
      player.z = 2;
      player.vx = 0;
      player.vy = 0;
      player.vz = 0;
      showToast('☁️ Porté par le vent céleste vers la prairie !');
    }

    // Cooldown & tonte continue / auto-tonte tracteur
    if (player.cutCooldown > 0) player.cutCooldown = Math.max(0, player.cutCooldown - dt);
    if (tool.autoMow) {
      tryHarvest(true);
    } else if (mouseDown && tool.holdCut) {
      tryHarvest(false);
    }

    // Audio moteur tracteur
    const horizSpd = Math.hypot(player.vx, player.vz);
    sound.updateEngine(tool.autoMow && gameState.started && !gameState.paused && !gameState.shopOpen, Math.min(1, horizSpd / 12), boosting);

    // Mise à jour caméra + head-bob
    if (player.onGround && horizSpd > 0.4) {
      player.bobPhase += dt * (tool.autoMow ? 16 : 9.5);
    }
    const bobOffset = Math.sin(player.bobPhase) * (tool.autoMow ? 0.025 : 0.045) * Math.min(1, horizSpd / 5);

    camera.position.set(player.x, player.y + player.eyeHeight + bobOffset, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

    // Animation des outils / volant du tracteur
    if (player.swingAnim > 0) {
      player.swingAnim = Math.max(0, player.swingAnim - dt * 5.2);
    }
    const s = Math.sin(player.swingAnim * Math.PI);
    const activeVm = vmGroups[tool.id];
    if (activeVm) {
      if (tool.id === 'hands') {
        activeVm.position.set(0, -s * 0.08, -s * 0.25);
        activeVm.rotation.set(-s * 0.45, 0, 0);
      } else if (tool.id === 'shears') {
        activeVm.position.set(0, 0, -s * 0.14);
        activeVm.userData.bladeA.rotation.y = 0.12 - s * 0.22;
        activeVm.userData.bladeB.rotation.y = -0.12 + s * 0.22;
      } else if (tool.id === 'scythe') {
        activeVm.position.set(-s * 0.35, 0, -s * 0.15);
        activeVm.rotation.set(0, s * 1.15, s * 0.35);
      } else if (tool.id === 'trimmer') {
        activeVm.userData.head.rotation.y += dt * (mouseDown ? 28 : 5);
        activeVm.position.set(0, Math.sin(player.bobPhase * 1.4) * 0.012, mouseDown ? -0.08 : 0);
      } else if (tool.id === 'tractor' || tool.id === 'harvester') {
        const steerTarget = -moveR * 0.42;
        const wg = activeVm.userData.wheelGroup;
        if (wg) wg.rotation.z = THREE.MathUtils.lerp(wg.rotation.z, steerTarget, dt * 10);
        if (activeVm.userData.reel) activeVm.userData.reel.rotation.x += dt * 14;
        activeVm.position.y = Math.sin(performance.now() * 0.05) * 0.004;
      }
    }

    // Fait suivre la shadow camera autour du joueur pour des ombres ultra nettes partout
    const snapX = Math.round(player.x);
    const snapZ = Math.round(player.z);
    sunLight.target.position.set(snapX, 0, snapZ);
    sunLight.position.set(snapX + sunDir.x * 75, sunDir.y * 75, snapZ + sunDir.z * 75);
  }

  // ==================== ÉVÉNEMENTS UI MENU & MODALES ====================
  document.querySelectorAll('.capital-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.capital-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      gameState.startingMoney = parseInt(btn.dataset.money, 10);
    });
  });

  function startNewGame() {
    sound.init();
    gameState.started = true;
    gameState.paused = false;
    gameState.shopOpen = false;
    gameState.victoryOpen = false;
    gameState.money = gameState.startingMoney;
    gameState.totalEarned = gameState.startingMoney;
    gameState.totalCutAllTime = 0;
    gameState.ownedTools = new Set(['hands']);
    gameState.activeToolIndex = 0;
    gameState.upgradeLevels = { blades: 0, boots: 0 };
    gameState.island1Completed = false;
    gameState.island2Completed = false;
    gameState.activeIslandView = 1;
    gameState.elapsedSeconds = 0;
    bridgeGroup.visible = false;
    bridgeGroup.position.y = -12;
    for (let bx = 13; bx <= 33; bx++) {
      for (let bz = -1; bz <= 1; bz++) {
        const cell = surfaceMap.get(keyXZ(bx, bz));
        if (cell && cell.type === 'bridge') {
          surfaceMap.delete(keyXZ(bx, bz));
        }
      }
      solidSet.delete(keyXYZ(bx, 1, -2));
      solidSet.delete(keyXYZ(bx, 1, 2));
    }

    // Réinitialise l'herbe si relancé depuis le menu
    grassTufts.forEach((g, i) => {
      g.cut = false;
      g.animCut = 1.0;
      dummy.position.set(g.x, g.y, g.z);
      dummy.rotation.set(0, g.rotY, 0);
      dummy.scale.set(g.scale, g.scale, g.scale);
      dummy.updateMatrix();
      grassInst.setMatrixAt(i, dummy.matrix);
    });
    grassInst.instanceMatrix.needsUpdate = true;

    topGrassCells.forEach((b, i) => {
      grassBlockInst.setColorAt(i, b.islandId === 2 ? uncutColorIsland2 : uncutColor);
    });
    if (grassBlockInst.instanceColor) grassBlockInst.instanceColor.needsUpdate = true;

    surfaceMap.forEach((cell) => {
      cell.cutTufts = 0;
    });

    player.x = -4;
    player.y = 2.5;
    player.z = 2;
    player.vx = 0;
    player.vy = 0;
    player.vz = 0;
    player.yaw = -Math.PI * 0.35;
    player.pitch = -0.12;

    dom.startMenu.classList.add('hidden');
    dom.pauseModal.classList.add('hidden');
    dom.victoryModal.classList.add('hidden');
    dom.hud.classList.remove('hidden');

    equipTool(0);
    updateMoneyUI();
    updateProgressUI();
    requestLock();

    if (gameState.startingMoney >= 1500) {
      showToast('🚜 Vous avez 1 500 $ ! Appuyez sur [B] pour acheter le Tracteur Tondeuse !');
    } else if (gameState.startingMoney >= 500) {
      showToast('🌿 Appuyez sur [B] pour acheter des Cisailles ou la Faux d’Émeraude !');
    } else {
      showToast('🧤 Mode Survie (0 $) : récoltez de l’herbe à mains nues pour débuter !');
    }
  }

  dom.btnStartGame.addEventListener('click', startNewGame);
  dom.btnOpenShop.addEventListener('click', () => toggleShop(true));
  dom.btnCloseShop.addEventListener('click', () => toggleShop(false));
  dom.btnRadar.addEventListener('click', triggerRadar);

  function toggleMute() {
    sound.setMuted(!sound.muted);
    dom.btnMute.textContent = sound.muted ? '🔇 Muet' : '🔊 Son';
  }
  dom.btnMute.addEventListener('click', toggleMute);

  dom.btnResume.addEventListener('click', () => {
    gameState.paused = false;
    dom.pauseModal.classList.add('hidden');
    requestLock();
  });

  dom.btnPauseShop.addEventListener('click', () => toggleShop(true));

  dom.btnRestart.addEventListener('click', () => {
    gameState.started = false;
    gameState.paused = false;
    sound.updateEngine(false, 0, false);
    dom.pauseModal.classList.add('hidden');
    dom.hud.classList.add('hidden');
    dom.startMenu.classList.remove('hidden');
    updateViewmodelVisibility();
  });

  dom.btnTeleportIsland2.addEventListener('click', () => {
    gameState.victoryOpen = false;
    dom.victoryModal.classList.add('hidden');
    player.x = 36;
    player.y = 2.5;
    player.z = 0;
    player.yaw = -Math.PI / 2;
    gameState.activeIslandView = 2;
    updateProgressUI();
    requestLock();
    showToast('🌾 Bienvenue sur l’Île n°2 : Plateau Doré !');
  });

  dom.btnVictoryContinue.addEventListener('click', () => {
    gameState.victoryOpen = false;
    dom.victoryModal.classList.add('hidden');
    requestLock();
  });

  // ==================== REDIMENSIONNEMENT ====================
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ==================== BOUCLE PRINCIPALE 60 FPS ====================
  let lastTime = performance.now();
  let fpsFrames = 0;
  let fpsAccum = 0;

  function animate(now) {
    requestAnimationFrame(animate);

    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const tSec = now * 0.001;

    // Compteur FPS
    fpsFrames++;
    fpsAccum += dt;
    if (fpsAccum >= 0.4) {
      const fps = Math.round(fpsFrames / fpsAccum);
      dom.fpsBadge.textContent = `${fps} FPS`;
      fpsFrames = 0;
      fpsAccum = 0;
    }

    // Shaders temps réel (vent sur l'herbe + ciel + reflets d'eau)
    skyMat.uniforms.uTime.value = tSec;
    grassUniforms.uTime.value = tSec;
    grassUniforms.uPlayerPos.value.set(player.x, player.y, player.z);
    textures.water.offset.x = (tSec * 0.04) % 1;
    textures.water.offset.y = (tSec * 0.025) % 1;

    // Dérive douce des nuages
    for (let i = 0; i < cloudCount; i++) {
      const c = cloudData[i];
      c.cx += c.speed * dt;
      if (c.cx > 115) c.cx = -55;
      dummy.position.set(c.cx, c.cy, c.cz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(c.sx, c.sy, c.sz);
      dummy.updateMatrix();
      cloudInst.setMatrixAt(i, dummy.matrix);
    }
    cloudInst.instanceMatrix.needsUpdate = true;

    // Animation de rétrécissement des touffes fraîchement coupées
    let grassDirty = false;
    for (let i = 0; i < grassTufts.length; i++) {
      const g = grassTufts[i];
      if (g.cut && g.animCut > 0) {
        g.animCut = Math.max(0, g.animCut - dt * 11.0);
        const s = g.scale * g.animCut;
        dummy.position.set(g.x, g.y, g.z);
        dummy.rotation.set(0, g.rotY, 0);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        grassInst.setMatrixAt(i, dummy.matrix);
        grassDirty = true;
      }
    }
    if (grassDirty) grassInst.instanceMatrix.needsUpdate = true;

    // Particules de brins d'herbe volants
    let clipDirty = false;
    for (let i = 0; i < clipCount; i++) {
      const p = clipPool[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        dummy.position.set(0, -100, 0);
        dummy.scale.set(0, 0, 0);
      } else {
        p.vy -= 14 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.rx += 9 * dt;
        p.ry += 7 * dt;
        const sc = Math.min(1, p.life * 2.5);
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rx, p.ry, 0);
        dummy.scale.set(sc, sc, sc);
      }
      dummy.updateMatrix();
      clipInst.setMatrixAt(i, dummy.matrix);
      clipDirty = true;
    }
    if (clipDirty) clipInst.instanceMatrix.needsUpdate = true;

    // Élévation du pont céleste quand débloqué
    if (gameState.island1Completed && gameState.bridgeAnimProgress < 1) {
      gameState.bridgeAnimProgress = Math.min(1, gameState.bridgeAnimProgress + dt * 0.9);
      const ease = 1 - Math.pow(1 - gameState.bridgeAnimProgress, 3);
      bridgeGroup.position.y = -12 * (1 - ease);
    }

    // Balises radar
    if (gameState.radarTimer > 0) {
      gameState.radarTimer -= dt;
      let bIdx = 0;
      for (let i = 0; i < grassTufts.length && bIdx < radarBeacons.length; i++) {
        const g = grassTufts[i];
        if (!g.cut && g.islandId === gameState.activeIslandView) {
          const bm = radarBeacons[bIdx++];
          bm.visible = true;
          bm.position.set(g.x, g.y + 2.3 + Math.sin(tSec * 4 + bIdx) * 0.25, g.z);
        }
      }
      for (; bIdx < radarBeacons.length; bIdx++) radarBeacons[bIdx].visible = false;
    } else {
      for (let bIdx = 0; bIdx < radarBeacons.length; bIdx++) radarBeacons[bIdx].visible = false;
    }

    // Caméra orbitale de démonstration sur le menu principal
    if (!gameState.started) {
      const orbitAng = tSec * 0.16;
      camera.position.set(Math.cos(orbitAng) * 23, 11.5, Math.sin(orbitAng) * 23);
      camera.lookAt(0, 1.5, 0);
    } else if (!gameState.paused && !gameState.shopOpen && !gameState.victoryOpen) {
      gameState.elapsedSeconds += dt;
      updatePlayer(dt);
      drawMinimap(tSec);
    } else if (gameState.started) {
      drawMinimap(tSec);
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
