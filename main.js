(() => {
  'use strict';

  // ==================== BIBLIOTHÈQUE DE LOGOS & ICÔNES SVG ====================
  const ICONS = {
    hands: `<svg viewBox="0 0 24 24" fill="none" stroke="#f2c49b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.4L3.5 16a2 2 0 0 1 2.8-2.8L8 15"/></svg>`,
    shears: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="3" stroke="#2ee58a"/><circle cx="18" cy="18" r="3" stroke="#2ee58a"/><path d="M8.1 15.8L19 4M15.9 15.8L5 4" stroke="#d8e2ec"/></svg>`,
    scythe: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21L17 5" stroke="#c89460"/><path d="M17 5C12 3.5 6 5.5 3.5 10.5c3.5-1.6 7.5-1.4 10.5.5" stroke="#2ee58a" fill="rgba(46,229,138,0.2)"/></svg>`,
    trimmer: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="15" r="5" stroke="#2ee58a"/><circle cx="15" cy="15" r="1.5" fill="#ffd15c"/><path d="M4 4l7.5 7.5M15 8v2M15 20v2M8 15h2M20 15h2" stroke="#ffd15c"/></svg>`,
    tractor: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14V9h7l2 3h5a2 2 0 0 1 2 2v2H4z" fill="rgba(46,229,138,0.22)" stroke="#2ee58a"/><path d="M7 9V5h4v4" stroke="#ffd15c"/><circle cx="7.5" cy="17.5" r="3.2" fill="#18222e" stroke="#d8e2ec"/><circle cx="17.5" cy="18" r="2.4" fill="#18222e" stroke="#d8e2ec"/></svg>`,
    harvester: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="12" width="20" height="4" rx="1.5" fill="rgba(255,209,92,0.25)" stroke="#ffd15c"/><path d="M6 12l2-5h8l2 5" stroke="#2ee58a" fill="rgba(46,229,138,0.2)"/><circle cx="8" cy="18.5" r="2.2" stroke="#d8e2ec"/><circle cx="16" cy="18.5" r="2.2" stroke="#d8e2ec"/></svg>`,
    tent: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19L12 5l9 14H3z" fill="rgba(46,229,138,0.22)" stroke="#2ee58a"/><path d="M12 5v14M9.5 19L12 13l2.5 6" stroke="#ffd15c"/></svg>`,
    backpack: `<svg viewBox="0 0 24 24" fill="none" stroke="#4cc9f0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9z" fill="rgba(76,201,240,0.2)"/><path d="M9 6V4a3 3 0 0 1 6 0v2"/><rect x="8" y="12" width="8" height="5" rx="1"/></svg>`,
    blades: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,3 20,9 12,21 4,9" fill="rgba(76,201,240,0.22)" stroke="#4cc9f0"/><path d="M4 9h16M12 3v18" stroke="#8be4ff"/></svg>`,
    boots: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h9M2 16h13M6 8h11" stroke="#4cc9f0"/><path d="M15 6l4 6-4 6" stroke="#2ee58a"/></svg>`,
    grass: `<svg viewBox="0 0 24 24" fill="none" stroke="#2ee58a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V6M12 20c-3-4-6-6-8-6M12 20c3-4 6-7 8-7"/></svg>`,
    wheat: `<svg viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V5"/><path d="M12 9c-2.5 0-4-1.5-4-3.5C10 5.5 12 7 12 9zM12 9c2.5 0 4-1.5 4-3.5C14 5.5 12 7 12 9zM12 14c-2.5 0-4-1.5-4-3.5C10 10.5 12 12 12 14zM12 14c2.5 0 4-1.5 4-3.5C14 10.5 12 12 12 14z"/></svg>`,
    rice: `<svg viewBox="0 0 24 24" fill="none" stroke="#a6f07a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20c0-6 2-11 7-14M12 20c0-5 2-9 6-11"/><circle cx="16" cy="7" r="1.5" fill="#f7f4dc" stroke="none"/><circle cx="18" cy="10" r="1.5" fill="#f7f4dc" stroke="none"/><circle cx="14" cy="11" r="1.5" fill="#f7f4dc" stroke="none"/></svg>`,
    lavender: `<svg viewBox="0 0 24 24" fill="none" stroke="#b983ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9" stroke="#6cc28a"/><ellipse cx="12" cy="6" rx="2.5" ry="2" fill="rgba(185,131,255,0.45)"/><ellipse cx="10" cy="10" rx="2" ry="1.6" fill="rgba(185,131,255,0.45)"/><ellipse cx="14" cy="10" rx="2" ry="1.6" fill="rgba(185,131,255,0.45)"/></svg>`,
    bamboo: `<svg viewBox="0 0 24 24" fill="none" stroke="#3be88b" stroke-width="2.2" stroke-linecap="round"><path d="M9 20V4M15 20V7M7 10h4M7 15h4M13 13h4"/><path d="M15 7l4-2M9 6L5 4" stroke="#8ff7a6"/></svg>`,
    sunflower: `<svg viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2"><circle cx="12" cy="10" r="3.5" fill="#6b421c" stroke="#ffd15c"/><path d="M12 20v-6.5" stroke="#38b863"/><path d="M12 3v2M12 15v2M5 10h2M17 10h2M7 5l1.5 1.5M15.5 13.5L17 15M17 5l-1.5 1.5M8.5 13.5L7 15"/></svg>`,
    merchant: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" fill="rgba(255,209,92,0.22)"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>`,
    coin: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" fill="rgba(255,209,92,0.2)"/><path d="M14.5 9a2.5 2.5 0 0 0-2.5-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-1a2.5 2.5 0 0 1-2.5-2"/></svg>`,
    soundOn: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>`,
    soundOff: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    radar: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l5-5"/></svg>`,
    sun: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="rgba(255,209,92,0.3)"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`,
    moon: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#9ec5ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="rgba(158,197,255,0.25)"/></svg>`,
    gamepad: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#4cc9f0" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="5"/><path d="M6 12h4M8 10v4"/></svg>`,
    lock: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    check: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#2ee58a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    wind: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#4cc9f0" stroke-width="2" stroke-linecap="round"><path d="M4 12h11a3 3 0 1 0-3-3M2 16h15a3 3 0 1 1-3 3M6 8h6"/></svg>`
  };

  // ==================== CONFIGURATION DES 6 ÎLES & PONTS ====================
  const ISLANDS = [
    {
      id: 1, name: 'Prairie Céleste', cropName: 'herbe', cropLabel: 'Herbe Émeraude',
      cx: 0, cz: 0, radius: 12.2, value: 5, bonus: 400,
      groundTint: 0xffffff, leafColor: 0x45a344, clipColor: 0x4be668, icon: 'grass',
      spawnOffset: [-4, 2]
    },
    {
      id: 2, name: 'Champs de Blé', cropName: 'blé', cropLabel: 'Blé Doré',
      cx: 42, cz: 0, radius: 12.8, value: 12, bonus: 750,
      groundTint: 0xd8ba62, leafColor: 0xf7b955, clipColor: 0xf7dc5c, icon: 'wheat',
      spawnOffset: [-9, 0]
    },
    {
      id: 3, name: 'Rizières Suspendues', cropName: 'riz', cropLabel: 'Riz Nacré',
      cx: 42, cz: 44, radius: 13.4, value: 25, bonus: 1300,
      groundTint: 0x99d682, leafColor: 0xffa8c2, clipColor: 0xd4f28a, icon: 'rice',
      spawnOffset: [0, -9]
    },
    {
      id: 4, name: 'Vallée de Lavande', cropName: 'lavande', cropLabel: 'Lavande Royale',
      cx: -2, cz: 44, radius: 13.8, value: 48, bonus: 2200,
      groundTint: 0x8ea880, leafColor: 0xb084f5, clipColor: 0xb87aff, icon: 'lavender',
      spawnOffset: [9, 0]
    },
    {
      id: 5, name: 'Bambouseraie Céleste', cropName: 'bambou', cropLabel: 'Pousses de Bambou',
      cx: -48, cz: 44, radius: 14.2, value: 90, bonus: 3800,
      groundTint: 0x80bd66, leafColor: 0x26ba6d, clipColor: 0x5be888, icon: 'bamboo',
      spawnOffset: [9, 0]
    },
    {
      id: 6, name: 'Jardins Solaires', cropName: 'tournesol', cropLabel: 'Tournesols Solaires',
      cx: -48, cz: -2, radius: 14.8, value: 160, bonus: 6500,
      groundTint: 0xc2a85b, leafColor: 0xff9f40, clipColor: 0xffd54a, icon: 'sunflower',
      spawnOffset: [0, 9]
    }
  ];

  const BRIDGES = [
    { fromId: 1, toId: 2, axis: 'x', fixed: 0, start: 11, end: 31 },
    { fromId: 2, toId: 3, axis: 'z', fixed: 42, start: 12, end: 32 },
    { fromId: 3, toId: 4, axis: 'x', fixed: 44, start: 11, end: 30 },
    { fromId: 4, toId: 5, axis: 'x', fixed: 44, start: -35, end: -15 },
    { fromId: 5, toId: 6, axis: 'z', fixed: -48, start: 12, end: 31 }
  ];

  const BACKPACK_CAPACITIES = [25, 50, 100, 200, 400, 750, 1500];
  const BACKPACK_PRICES = [120, 350, 800, 1800, 3800, 7500];

  // ==================== OUTILS & AMÉLIORATIONS ====================
  const TOOLS = [
    {
      id: 'hands', name: 'Mains Nues', price: 0, radius: 2.0, cooldown: 0.25,
      maxCut: 1, autoMow: false, holdCut: false, speedMult: 1.0, valueBonus: 1.0,
      desc: 'Récolte manuelle brin par brin.'
    },
    {
      id: 'shears', name: 'Cisailles Pro', price: 150, radius: 2.7, cooldown: 0.15,
      maxCut: 3, autoMow: false, holdCut: true, speedMult: 1.05, valueBonus: 1.05,
      desc: 'Lames doubles rapides. Récolte jusqu’à 3 plants.'
    },
    {
      id: 'scythe', name: 'Faux d’Émeraude', price: 450, radius: 3.9, cooldown: 0.24,
      maxCut: 8, autoMow: false, holdCut: true, speedMult: 1.12, valueBonus: 1.1,
      desc: 'Large balayage en arc fauchant 8 plants d’un coup.'
    },
    {
      id: 'trimmer', name: 'Débroussailleuse V8', price: 900, radius: 4.4, cooldown: 0.09,
      maxCut: 6, autoMow: false, holdCut: true, speedMult: 1.22, valueBonus: 1.15,
      desc: 'Tête rotative haute fréquence en maintenant le clic.'
    },
    {
      id: 'tractor', name: 'Tracteur Tondeuse', price: 1500, radius: 5.0, cooldown: 0.07,
      maxCut: 14, autoMow: true, holdCut: true, speedMult: 2.05, valueBonus: 1.25,
      desc: 'Véhicule pilotable ! Récolte auto sur votre passage (Clic = Turbo).'
    },
    {
      id: 'harvester', name: 'Moissonneuse Céleste', price: 3200, radius: 7.0, cooldown: 0.06,
      maxCut: 24, autoMow: true, holdCut: true, speedMult: 2.5, valueBonus: 1.45,
      desc: 'Machine ultime : récolte auto géante, grande vitesse et +45 % de valeur.'
    },
    {
      id: 'tent', name: 'Petite Tente', price: 350, radius: 0, cooldown: 0.25,
      maxCut: 0, autoMow: false, holdCut: false, isPlaceable: true, speedMult: 1.0, valueBonus: 1.0,
      desc: 'Prenez-la en main, posez-la avec prévisualisation et dormez la nuit.'
    }
  ];

  const UPGRADES = [
    {
      id: 'backpack', name: 'Sac à Dos Renforcé', maxLevel: 6,
      desc: 'Augmente le nombre maximal de récoltes transportables avant de vendre.'
    },
    {
      id: 'blades', name: 'Lames Affûtées', basePrice: 280, priceMult: 1.85, maxLevel: 5,
      desc: '+35 % de valeur de revente sur toutes vos récoltes.'
    },
    {
      id: 'boots', name: 'Bottes de Vent', basePrice: 240, priceMult: 1.75, maxLevel: 4,
      desc: '+16 % de vitesse de déplacement et saut amélioré.'
    }
  ];

  // ==================== AUDIO PROCÉDURAL & MUSIQUE INSPIRÉE DE VIVALDI ====================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.musicVolume = 0.65;
      this.engineGain = null;
      this.engineOsc = null;
      this.engineOsc2 = null;
      this.noiseBuffer = null;

      this.musicMaster = null;
      this.musicFilter = null;
      this.nextNoteTime = 0;
      this.currentStep = 0;

      this.stepDur = 60 / 116 / 4;
      this.melodyMap = new Map([
        [0, [66, 0.28]], [2, [69, 0.26]], [4, [69, 0.26]], [6, [69, 0.24]],
        [8, [67, 0.16]], [9, [66, 0.16]], [10, [74, 0.55]],
        [16, [74, 0.16]], [17, [73, 0.16]], [18, [69, 0.26]], [20, [69, 0.26]],
        [22, [69, 0.24]], [24, [67, 0.16]], [25, [66, 0.16]], [26, [74, 0.55]],
        [32, [74, 0.18]], [33, [73, 0.18]], [34, [71, 0.25]], [36, [69, 0.25]],
        [38, [71, 0.25]], [40, [73, 0.25]], [42, [74, 0.25]], [44, [71, 0.25]], [46, [69, 0.32]],
        [48, [66, 0.25]], [50, [69, 0.25]], [52, [74, 0.32]], [54, [69, 0.25]],
        [56, [66, 0.26]], [58, [64, 0.26]], [60, [62, 0.48]],
        [64, [71, 0.24]], [66, [74, 0.24]], [68, [78, 0.28]], [70, [74, 0.24]],
        [72, [67, 0.24]], [74, [71, 0.24]], [76, [74, 0.28]], [78, [71, 0.24]],
        [80, [69, 0.24]], [82, [73, 0.24]], [84, [76, 0.28]], [86, [73, 0.24]],
        [88, [66, 0.24]], [90, [69, 0.24]], [92, [74, 0.36]], [94, [69, 0.24]],
        [96, [67, 0.24]], [98, [71, 0.24]], [100, [74, 0.24]], [102, [79, 0.32]],
        [104, [78, 0.24]], [106, [76, 0.24]], [108, [74, 0.24]], [110, [73, 0.28]],
        [112, [74, 0.28]], [114, [69, 0.24]], [116, [66, 0.24]], [118, [62, 0.26]],
        [120, [64, 0.24]], [122, [67, 0.24]], [124, [66, 0.24]], [126, [64, 0.26]]
      ]);

      this.chordMap = new Map([
        [0, [50, [62, 66, 69]]], [16, [50, [62, 66, 69]]], [24, [45, [61, 64, 69]]],
        [32, [43, [59, 62, 67]]], [40, [45, [61, 64, 69]]], [48, [50, [62, 66, 69]]],
        [56, [45, [61, 64, 69]]], [64, [47, [59, 62, 66]]], [72, [43, [59, 62, 67]]],
        [80, [45, [61, 64, 69]]], [88, [50, [62, 66, 69]]], [96, [43, [59, 62, 67]]],
        [104, [45, [61, 64, 69]]], [112, [50, [62, 66, 69]]], [120, [45, [61, 64, 69]]]
      ]);

      this.bassMap = new Map([
        [0, 50], [4, 57], [8, 50], [12, 57], [16, 50], [20, 57], [24, 45], [28, 52],
        [32, 43], [36, 50], [40, 45], [44, 52], [48, 50], [52, 54], [56, 45], [60, 50],
        [64, 47], [68, 54], [72, 43], [76, 50], [80, 45], [84, 52], [88, 50], [92, 57],
        [96, 43], [100, 50], [104, 45], [108, 52], [112, 50], [116, 54], [120, 45], [124, 52]
      ]);
    }

    midiToFreq(m) {
      return 440 * Math.pow(2, (m - 69) / 12);
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      const sr = this.ctx.sampleRate;
      this.noiseBuffer = this.ctx.createBuffer(1, sr * 0.5, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

      this.musicMaster = this.ctx.createGain();
      this.musicMaster.gain.value = 0;

      this.musicFilter = this.ctx.createBiquadFilter();
      this.musicFilter.type = 'lowpass';
      this.musicFilter.frequency.value = 3000;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3;

      const delay = this.ctx.createDelay(0.5);
      delay.delayTime.value = 0.24;
      const delayFb = this.ctx.createGain();
      delayFb.gain.value = 0.22;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1500;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.22;

      this.musicFilter.connect(this.musicMaster);
      this.musicFilter.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(delayFb);
      delayFb.connect(delay);
      delayFilter.connect(delayWet);
      delayWet.connect(this.musicMaster);

      this.musicMaster.connect(comp);
      comp.connect(this.ctx.destination);
      this.nextNoteTime = this.ctx.currentTime + 0.08;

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

    scheduleMusicStep(step, t) {
      const mel = this.melodyMap.get(step);
      if (mel) {
        const [midi, dur] = mel;
        const freq = this.midiToFreq(midi);
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const g2 = this.ctx.createGain();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, t);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, t);
        g2.gain.value = 0.25;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0008, t + dur + 0.14);
        osc1.connect(g);
        osc2.connect(g2);
        g2.connect(g);
        g.connect(this.musicFilter);
        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + dur + 0.16);
        osc2.stop(t + dur + 0.16);
      }

      const ch = this.chordMap.get(step);
      if (ch) {
        const [, notes] = ch;
        notes.forEach((m) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(this.midiToFreq(m), t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.022, t + 0.14);
          g.gain.exponentialRampToValueAtTime(0.0006, t + this.stepDur * 7.8);
          osc.connect(g);
          g.connect(this.musicFilter);
          osc.start(t);
          osc.stop(t + this.stepDur * 8.0);
        });
      }

      const bass = this.bassMap.get(step);
      if (bass) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(this.midiToFreq(bass), t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.10, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(g);
        g.connect(this.musicFilter);
        osc.start(t);
        osc.stop(t + 0.30);
      }
    }

    updateMusic(dayFactor, duckFactor) {
      if (!this.ctx || !this.musicMaster) return;
      const now = this.ctx.currentTime;
      const targetVol = this.muted ? 0 : this.musicVolume * 0.65 * duckFactor;
      this.musicMaster.gain.setTargetAtTime(targetVol, now, 0.12);
      this.musicFilter.frequency.setTargetAtTime(1950 + dayFactor * 1250, now, 0.2);

      if (this.muted || this.musicVolume <= 0.01) {
        this.nextNoteTime = now + 0.05;
        return;
      }
      if (this.nextNoteTime < now - 0.3) this.nextNoteTime = now + 0.04;
      while (this.nextNoteTime < now + 0.14) {
        this.scheduleMusicStep(this.currentStep, this.nextNoteTime);
        this.nextNoteTime += this.stepDur;
        this.currentStep = (this.currentStep + 1) % 128;
      }
    }

    setMuted(muted) {
      this.muted = muted;
      if (this.ctx) {
        if (this.engineGain) this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
        if (this.musicMaster) this.musicMaster.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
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
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1700 + Math.random() * 900, now);
      bp.Q.value = 1.6;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(Math.min(0.22, 0.09 + count * 0.015), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.12);

      const osc = this.ctx.createOscillator();
      const pGain = this.ctx.createGain();
      osc.type = 'sine';
      const pitch = 460 + Math.random() * 170 + Math.min(count, 8) * 26;
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.4, now + 0.065);
      pGain.gain.setValueAtTime(0.055, now);
      pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      osc.connect(pGain);
      pGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    }

    playSell() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [587.33, 739.99, 880.0, 1174.66];
      notes.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        const t = now + i * 0.048;
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.11, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.23);
      });
    }

    playFullBag() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(165, now + 0.14);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    playBuy() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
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
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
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

    playPlace() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(85, now + 0.14);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    }

    playSleep() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [392.0, 493.88, 587.33].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        const t = now + idx * 0.14;
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.09, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.56);
      });
    }
  }

  // ==================== TEXTURES PROCÉDURALES HAUTE DÉFINITION ====================
  function makeCanvas(size = 256) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    return { c, ctx: c.getContext('2d') };
  }

  function hash2(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function addAoBorder(ctx, size) {
    const g = ctx.createLinearGradient(0, 0, size, 0);
    g.addColorStop(0, 'rgba(0,0,0,0.16)');
    g.addColorStop(0.08, 'rgba(0,0,0,0)');
    g.addColorStop(0.92, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.16)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);

    const g2 = ctx.createLinearGradient(0, 0, 0, size);
    g2.addColorStop(0, 'rgba(255,255,255,0.08)');
    g2.addColorStop(0.1, 'rgba(0,0,0,0)');
    g2.addColorStop(0.9, 'rgba(0,0,0,0)');
    g2.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, size, size);
  }

  function createTextures(maxAniso) {
    const finishTex = (canvas, repeat = 1) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat, repeat);
      tex.anisotropy = Math.min(8, maxAniso);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    };

    const finishDataTex = (canvas) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = Math.min(8, maxAniso);
      return tex;
    };

    const S = 256;

    // 1. Grass Top HD (256x256)
    const gTop = makeCanvas(S);
    const gBump = makeCanvas(S);
    for (let y = 0; y < S; y += 2) {
      for (let x = 0; x < S; x += 2) {
        const n = hash2(x, y);
        const macro = Math.sin(x * 0.06) * Math.cos(y * 0.06) * 10;
        const r = Math.floor(58 + n * 34 + macro * 0.5);
        const g = Math.floor(136 + n * 48 + macro);
        const b = Math.floor(48 + n * 24 + macro * 0.3);
        gTop.ctx.fillStyle = `rgb(${r},${g},${b})`;
        gTop.ctx.fillRect(x, y, 2, 2);

        const bv = Math.floor(90 + n * 145);
        gBump.ctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        gBump.ctx.fillRect(x, y, 2, 2);
      }
    }
    for (let i = 0; i < 360; i++) {
      const x = Math.random() * (S - 4);
      const y = Math.random() * (S - 4);
      gTop.ctx.fillStyle = i % 3 === 0 ? 'rgba(170, 232, 102, 0.36)' : 'rgba(28, 82, 24, 0.28)';
      gTop.ctx.fillRect(x, y, 4, 2);
    }
    addAoBorder(gTop.ctx, S);

    // 2. Dirt HD (256x256)
    const dirt = makeCanvas(S);
    const dirtBump = makeCanvas(S);
    for (let y = 0; y < S; y += 2) {
      for (let x = 0; x < S; x += 2) {
        const n = hash2(x + 17, y + 53);
        const r = Math.floor(96 + n * 40);
        const g = Math.floor(66 + n * 28);
        const b = Math.floor(42 + n * 18);
        dirt.ctx.fillStyle = `rgb(${r},${g},${b})`;
        dirt.ctx.fillRect(x, y, 2, 2);

        const bv = Math.floor(75 + n * 150);
        dirtBump.ctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        dirtBump.ctx.fillRect(x, y, 2, 2);
      }
    }
    for (let i = 0; i < 160; i++) {
      const x = Math.random() * (S - 6);
      const y = Math.random() * (S - 6);
      dirt.ctx.fillStyle = i % 4 === 0 ? 'rgba(148, 128, 108, 0.45)' : 'rgba(58, 38, 24, 0.55)';
      dirt.ctx.fillRect(x, y, 5, 3);
    }
    addAoBorder(dirt.ctx, S);

    // 3. Grass Side HD (256x256)
    const gSide = makeCanvas(S);
    gSide.ctx.drawImage(dirt.c, 0, 0);
    for (let x = 0; x < S; x += 2) {
      const drop = 38 + Math.floor((Math.sin(x * 0.14) * 0.5 + 0.5) * 26 + hash2(x, 9) * 18);
      for (let y = 0; y < drop; y += 2) {
        const n = hash2(x + 3, y + 11);
        const r = Math.floor(58 + n * 32);
        const g = Math.floor(134 + n * 46);
        const b = Math.floor(46 + n * 22);
        gSide.ctx.fillStyle = `rgb(${r},${g},${b})`;
        gSide.ctx.fillRect(x, y, 2, 2);
      }
      gSide.ctx.fillStyle = 'rgba(22, 14, 8, 0.42)';
      gSide.ctx.fillRect(x, drop, 2, 5);
    }
    addAoBorder(gSide.ctx, S);

    // 4. Stone HD
    const stone = makeCanvas(S);
    const stoneBump = makeCanvas(S);
    for (let y = 0; y < S; y += 2) {
      for (let x = 0; x < S; x += 2) {
        const n = hash2(x * 0.55, y * 0.55);
        const strata = Math.sin(y * 0.11 + x * 0.04) * 12;
        const v = Math.max(50, Math.min(172, Math.floor(96 + n * 36 + strata)));
        stone.ctx.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
        stone.ctx.fillRect(x, y, 2, 2);

        const bv = Math.floor(70 + n * 165);
        stoneBump.ctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        stoneBump.ctx.fillRect(x, y, 2, 2);
      }
    }
    addAoBorder(stone.ctx, S);

    // 5. Wood Planks / Bark HD
    const wood = makeCanvas(S);
    for (let y = 0; y < S; y += 2) {
      for (let x = 0; x < S; x += 2) {
        const grain = Math.sin(x * 0.22 + hash2(x, y) * 1.4) * 14;
        const n = hash2(x, y * 0.25);
        const r = Math.floor(118 + grain + n * 18);
        const g = Math.floor(80 + grain * 0.7 + n * 14);
        const b = Math.floor(48 + grain * 0.4 + n * 10);
        wood.ctx.fillStyle = `rgb(${r},${g},${b})`;
        wood.ctx.fillRect(x, y, 2, 2);
      }
    }
    addAoBorder(wood.ctx, S);

    // 6. Leaves HD (base neutre teintée par île)
    const leaves = makeCanvas(S);
    for (let y = 0; y < S; y += 4) {
      for (let x = 0; x < S; x += 4) {
        const n = hash2(x, y);
        const v = Math.floor(155 + n * 95);
        leaves.ctx.fillStyle = `rgb(${v},${v},${v})`;
        leaves.ctx.fillRect(x, y, 4, 4);
      }
    }
    addAoBorder(leaves.ctx, S);

    // 7. Water HD
    const water = makeCanvas(S);
    for (let y = 0; y < S; y += 2) {
      for (let x = 0; x < S; x += 2) {
        const wave = Math.sin(x * 0.1 + y * 0.1) * 16;
        const n = hash2(x, y);
        const r = Math.floor(30 + n * 20 + wave * 0.4);
        const g = Math.floor(164 + n * 30 + wave);
        const b = Math.floor(222 + n * 28 + wave);
        water.ctx.fillStyle = `rgb(${r},${g},${b})`;
        water.ctx.fillRect(x, y, 2, 2);
      }
    }

    // 8. Atlas 2x2 (512x512)
    const gAtlas = makeCanvas(S * 2);
    gAtlas.ctx.drawImage(gTop.c, 0, 0);
    gAtlas.ctx.drawImage(gSide.c, S, 0);
    gAtlas.ctx.drawImage(dirt.c, 0, S);
    gAtlas.ctx.drawImage(dirt.c, S, S);

    const gAtlasBump = makeCanvas(S * 2);
    gAtlasBump.ctx.drawImage(gBump.c, 0, 0);
    gAtlasBump.ctx.drawImage(dirtBump.c, S, 0);
    gAtlasBump.ctx.drawImage(dirtBump.c, 0, S);
    gAtlasBump.ctx.drawImage(dirtBump.c, S, S);

    // 9. Halo lumineux pour lanternes & marchands
    const glow = makeCanvas(128);
    const rad = glow.ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    rad.addColorStop(0, 'rgba(255, 240, 175, 0.95)');
    rad.addColorStop(0.35, 'rgba(255, 196, 92, 0.45)');
    rad.addColorStop(1, 'rgba(255, 160, 48, 0.0)');
    glow.ctx.fillStyle = rad;
    glow.ctx.fillRect(0, 0, 128, 128);
    const glowTex = new THREE.CanvasTexture(glow.c);

    return {
      grassAtlas: finishTex(gAtlas.c),
      grassAtlasBump: finishDataTex(gAtlasBump.c),
      dirt: finishTex(dirt.c),
      dirtBump: finishDataTex(dirtBump.c),
      stone: finishTex(stone.c),
      stoneBump: finishDataTex(stoneBump.c),
      wood: finishTex(wood.c),
      leaves: finishTex(leaves.c),
      water: finishTex(water.c),
      glow: glowTex
    };
  }

  // ==================== GÉOMÉTRIES 3D DES 6 CULTURES DISTINCTES ====================
  function pushQuadTriHelper(positions, normals, colors) {
    const pushTri = (p1, p2, p3, c1, c2, c3, n) => {
      positions.push(...p1, ...p2, ...p3);
      colors.push(...c1, ...c2, ...c3);
      normals.push(...n, ...n, ...n);
    };
    const makeRot = (ox, oz, angleY) => {
      const ca = Math.cos(angleY);
      const sa = Math.sin(angleY);
      return (lx, ly, lz) => [ox + lx * ca - lz * sa, ly, oz + lx * sa + lz * ca];
    };
    return { pushTri, makeRot };
  }

  function buildGeoFromBuffers(positions, normals, colors) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    return geo;
  }

  // 1. Herbe Émeraude (Île 1)
  function createGrassTuftGeometry() {
    const positions = [], normals = [], colors = [];
    const addBlade = (angleY, lean, width, height, bend) => {
      const segs = 3;
      const cosA = Math.cos(angleY), sinA = Math.sin(angleY);
      const getPt = (t, side) => {
        const w = width * (1 - t * 0.85) * side;
        const h = height * t;
        const f = bend * t * t + lean * t;
        return [w * cosA - f * sinA, h, w * sinA + f * cosA];
      };
      const colBase = [0.16, 0.46, 0.14], colTip = [0.64, 0.94, 0.34];
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs, t1 = (i + 1) / segs;
        const p0L = getPt(t0, -1), p0R = getPt(t0, 1), p1L = getPt(t1, -1), p1R = getPt(t1, 1);
        const c0 = colBase.map((v, k) => v + (colTip[k] - v) * t0);
        const c1 = colBase.map((v, k) => v + (colTip[k] - v) * t1);
        const nx = -sinA * 0.4, ny = 0.9, nz = cosA * 0.4;
        positions.push(...p0L, ...p0R, ...p1R, ...p0L, ...p1R, ...p1L);
        colors.push(...c0, ...c0, ...c1, ...c0, ...c1, ...c1);
        normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
      }
    };
    addBlade(0.0, 0.08, 0.11, 0.70, 0.18);
    addBlade(2.1, 0.10, 0.10, 0.62, 0.22);
    addBlade(4.2, 0.07, 0.10, 0.66, 0.16);
    addBlade(1.05, -0.05, 0.08, 0.50, 0.14);
    return buildGeoFromBuffers(positions, normals, colors);
  }

  // 2. Blé Doré (Île 2)
  function createWheatStalkGeometry() {
    const positions = [], normals = [], colors = [];
    const { pushTri, makeRot } = pushQuadTriHelper(positions, normals, colors);
    const addStalk = (ox, oz, angleY, height, lean) => {
      const rot = makeRot(ox, oz, angleY);
      const n = [-Math.sin(angleY) * 0.35, 0.9, Math.cos(angleY) * 0.35];
      const cRoot = [0.54, 0.45, 0.15], cStem = [0.88, 0.72, 0.23], cEar = [1.0, 0.87, 0.34], cTip = [1.0, 0.95, 0.58];
      const earStart = height * 0.66;
      const ws = 0.028;
      pushTri(rot(-ws, 0, 0), rot(ws, 0, 0), rot(ws * 0.8, earStart, lean * 0.5), cRoot, cRoot, cStem, n);
      pushTri(rot(-ws, 0, 0), rot(ws * 0.8, earStart, lean * 0.5), rot(-ws * 0.8, earStart, lean * 0.5), cRoot, cStem, cStem, n);
      pushTri(rot(0, 0, -ws), rot(0, 0, ws), rot(0, earStart, lean * 0.5 + ws * 0.8), cRoot, cRoot, cStem, n);
      pushTri(rot(0, 0, -ws), rot(0, earStart, lean * 0.5 + ws * 0.8), rot(0, earStart, lean * 0.5 - ws * 0.8), cRoot, cStem, cStem, n);
      const we = 0.072, midY = (earStart + height) * 0.52, midZ = lean * 0.78;
      const eTop = rot(0, height, lean);
      pushTri(rot(-we * 0.55, earStart, lean * 0.5), rot(we * 0.55, earStart, lean * 0.5), rot(we, midY, midZ), cStem, cStem, cEar, n);
      pushTri(rot(-we * 0.55, earStart, lean * 0.5), rot(we, midY, midZ), rot(-we, midY, midZ), cStem, cEar, cEar, n);
      pushTri(rot(-we, midY, midZ), rot(we, midY, midZ), eTop, cEar, cEar, cTip, n);
      pushTri(rot(0, earStart, lean * 0.5 - we * 0.55), rot(0, earStart, lean * 0.5 + we * 0.55), rot(0, midY, midZ + we), cStem, cStem, cEar, n);
      pushTri(rot(0, earStart, lean * 0.5 - we * 0.55), rot(0, midY, midZ + we), rot(0, midY, midZ - we), cStem, cEar, cEar, n);
      pushTri(rot(0, midY, midZ - we), rot(0, midY, midZ + we), eTop, cEar, cEar, cTip, n);
    };
    addStalk(-0.10, -0.06, 0.2, 1.14, 0.14);
    addStalk(0.11, -0.04, 1.7, 1.05, 0.12);
    addStalk(-0.04, 0.11, 3.4, 1.18, 0.15);
    addStalk(0.08, 0.09, 4.9, 0.98, 0.11);
    return buildGeoFromBuffers(positions, normals, colors);
  }

  // 3. Riz Nacré (Île 3) : tiges vert-tendre arquées avec panicules blanc-nacré tombantes
  function createRiceStalkGeometry() {
    const positions = [], normals = [], colors = [];
    const { pushTri, makeRot } = pushQuadTriHelper(positions, normals, colors);
    const addRice = (ox, oz, angleY, height) => {
      const rot = makeRot(ox, oz, angleY);
      const n = [-Math.sin(angleY) * 0.3, 0.92, Math.cos(angleY) * 0.3];
      const cRoot = [0.18, 0.52, 0.18], cLeaf = [0.48, 0.84, 0.32], cGrain = [0.96, 0.95, 0.82];
      // Tige arquée
      const midH = height * 0.65;
      pushTri(rot(-0.045, 0, 0), rot(0.045, 0, 0), rot(0.03, midH, 0.12), cRoot, cRoot, cLeaf, n);
      pushTri(rot(-0.045, 0, 0), rot(0.03, midH, 0.12), rot(-0.03, midH, 0.12), cRoot, cLeaf, cLeaf, n);
      // Panicule nacrée arquée vers l'avant
      pushTri(rot(-0.04, midH, 0.12), rot(0.04, midH, 0.12), rot(0.055, height * 0.95, 0.28), cLeaf, cLeaf, cGrain, n);
      pushTri(rot(-0.04, midH, 0.12), rot(0.055, height * 0.95, 0.28), rot(-0.055, height * 0.95, 0.28), cLeaf, cGrain, cGrain, n);
      pushTri(rot(-0.055, height * 0.95, 0.28), rot(0.055, height * 0.95, 0.28), rot(0, height * 0.72, 0.42), cGrain, cGrain, cGrain, n);
    };
    addRice(-0.10, -0.05, 0.3, 0.95);
    addRice(0.10, -0.07, 1.9, 0.88);
    addRice(0.04, 0.11, 3.6, 0.98);
    addRice(-0.09, 0.08, 5.1, 0.84);
    return buildGeoFromBuffers(positions, normals, colors);
  }

  // 4. Lavande Royale (Île 4) : tiges sauge et grappes florales violettes
  function createLavenderGeometry() {
    const positions = [], normals = [], colors = [];
    const { pushTri, makeRot } = pushQuadTriHelper(positions, normals, colors);
    const addSpike = (ox, oz, angleY, height) => {
      const rot = makeRot(ox, oz, angleY);
      const n = [-Math.sin(angleY) * 0.3, 0.92, Math.cos(angleY) * 0.3];
      const cBase = [0.28, 0.48, 0.32], cStem = [0.42, 0.62, 0.44], cPurp = [0.64, 0.36, 0.94], cTop = [0.84, 0.66, 1.0];
      const fStart = height * 0.52;
      pushTri(rot(-0.025, 0, 0), rot(0.025, 0, 0), rot(0.02, fStart, 0.05), cBase, cBase, cStem, n);
      pushTri(rot(-0.025, 0, 0), rot(0.02, fStart, 0.05), rot(-0.02, fStart, 0.05), cBase, cStem, cStem, n);
      const wf = 0.085, midY = (fStart + height) * 0.52;
      pushTri(rot(-wf * 0.5, fStart, 0.05), rot(wf * 0.5, fStart, 0.05), rot(wf, midY, 0.08), cStem, cStem, cPurp, n);
      pushTri(rot(-wf * 0.5, fStart, 0.05), rot(wf, midY, 0.08), rot(-wf, midY, 0.08), cStem, cPurp, cPurp, n);
      pushTri(rot(-wf, midY, 0.08), rot(wf, midY, 0.08), rot(0, height, 0.10), cPurp, cPurp, cTop, n);
      pushTri(rot(0, fStart, 0.05 - wf * 0.5), rot(0, fStart, 0.05 + wf * 0.5), rot(0, midY, 0.08 + wf), cStem, cStem, cPurp, n);
      pushTri(rot(0, fStart, 0.05 - wf * 0.5), rot(0, midY, 0.08 + wf), rot(0, midY, 0.08 - wf), cStem, cPurp, cPurp, n);
      pushTri(rot(0, midY, 0.08 - wf), rot(0, midY, 0.08 + wf), rot(0, height, 0.10), cPurp, cPurp, cTop, n);
    };
    addSpike(-0.11, -0.06, 0.4, 0.92);
    addSpike(0.11, -0.05, 1.8, 0.86);
    addSpike(-0.02, 0.11, 3.2, 0.98);
    addSpike(0.08, 0.09, 4.8, 0.82);
    return buildGeoFromBuffers(positions, normals, colors);
  }

  // 5. Pousses de Bambou (Île 5) : tiges jade hautes + feuilles pointues latérales
  function createBambooGeometry() {
    const positions = [], normals = [], colors = [];
    const { pushTri, makeRot } = pushQuadTriHelper(positions, normals, colors);
    const addCane = (ox, oz, angleY, height) => {
      const rot = makeRot(ox, oz, angleY);
      const n = [0, 0.8, 0.6];
      const cDark = [0.14, 0.48, 0.24], cJade = [0.34, 0.78, 0.36], cLeaf = [0.58, 0.94, 0.42];
      const w = 0.052;
      // Tige croisée
      pushTri(rot(-w, 0, 0), rot(w, 0, 0), rot(w * 0.7, height, 0.04), cDark, cDark, cJade, n);
      pushTri(rot(-w, 0, 0), rot(w * 0.7, height, 0.04), rot(-w * 0.7, height, 0.04), cDark, cJade, cJade, n);
      pushTri(rot(0, 0, -w), rot(0, 0, w), rot(0, height, 0.04 + w * 0.7), cDark, cDark, cJade, n);
      pushTri(rot(0, 0, -w), rot(0, height, 0.04 + w * 0.7), rot(0, height, 0.04 - w * 0.7), cDark, cJade, cJade, n);
      // Feuilles latérales
      pushTri(rot(0, height * 0.68, 0.02), rot(0.24, height * 0.78, 0.08), rot(0.18, height * 0.66, 0.05), cJade, cLeaf, cJade, n);
      pushTri(rot(0, height * 0.85, 0.03), rot(-0.22, height * 0.96, -0.05), rot(-0.16, height * 0.84, -0.02), cJade, cLeaf, cJade, n);
    };
    addCane(-0.10, -0.07, 0.5, 1.32);
    addCane(0.11, 0.04, 2.4, 1.18);
    addCane(-0.04, 0.11, 4.1, 1.26);
    return buildGeoFromBuffers(positions, normals, colors);
  }

  // 6. Tournesols Solaires (Île 6) : tige robuste + cœur brun + couronne de pétales or
  function createSunflowerGeometry() {
    const positions = [], normals = [], colors = [];
    const { pushTri, makeRot } = pushQuadTriHelper(positions, normals, colors);
    const addFlower = (ox, oz, angleY, height) => {
      const rot = makeRot(ox, oz, angleY);
      const n = [-Math.sin(angleY) * 0.4, 0.85, Math.cos(angleY) * 0.4];
      const cStem = [0.20, 0.55, 0.22], cSeed = [0.34, 0.20, 0.08], cPetal = [1.0, 0.82, 0.14], cTip = [1.0, 0.94, 0.42];
      const ws = 0.042;
      pushTri(rot(-ws, 0, 0), rot(ws, 0, 0), rot(ws * 0.8, height * 0.88, 0.06), cStem, cStem, cStem, n);
      pushTri(rot(-ws, 0, 0), rot(ws * 0.8, height * 0.88, 0.06), rot(-ws * 0.8, height * 0.88, 0.06), cStem, cStem, cStem, n);

      const hy = height * 0.90;
      const hz = 0.08;
      // Couronne de 6 pétales dorés + disque central
      const rIn = 0.11, rOut = 0.24;
      for (let p = 0; p < 6; p++) {
        const a0 = (p / 6) * Math.PI * 2;
        const a1 = ((p + 0.55) / 6) * Math.PI * 2;
        const am = (a0 + a1) * 0.5;
        const pL = rot(Math.cos(a0) * rIn, hy + Math.sin(a0) * rIn, hz);
        const pR = rot(Math.cos(a1) * rIn, hy + Math.sin(a1) * rIn, hz);
        const pTip = rot(Math.cos(am) * rOut, hy + Math.sin(am) * rOut, hz + 0.03);
        pushTri(pL, pR, pTip, cPetal, cPetal, cTip, n);
        // Cœur brun
        const pC = rot(0, hy, hz + 0.02);
        pushTri(pC, pL, pR, cSeed, cSeed, cSeed, n);
      }
    };
    addFlower(-0.08, -0.05, 0.2, 1.18);
    addFlower(0.11, 0.08, 2.3, 1.04);
    return buildGeoFromBuffers(positions, normals, colors);
  }

  // ==================== ÉTAT DU JEU & RÉFÉRENCES DOM ====================
  const dom = {
    canvas: document.getElementById('game-canvas'),
    screenFx: document.getElementById('screen-fx'),
    hud: document.getElementById('hud'),
    moneyDisplay: document.getElementById('money-display'),
    moneyPopups: document.getElementById('money-popups'),
    backpackPill: document.getElementById('backpack-pill'),
    backpackDisplay: document.getElementById('backpack-display'),
    backpackValue: document.getElementById('backpack-value'),
    backpackFill: document.getElementById('backpack-fill'),
    activeToolIcon: document.getElementById('active-tool-icon'),
    activeToolName: document.getElementById('active-tool-name'),
    fpsBadge: document.getElementById('fps-badge'),
    timeBadge: document.getElementById('time-badge'),
    gamepadBadge: document.getElementById('gamepad-badge'),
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
    interactPrompt: document.getElementById('interact-prompt'),
    toastBanner: document.getElementById('toast-banner'),
    sleepOverlay: document.getElementById('sleep-overlay'),
    sleepText: document.getElementById('sleep-text'),
    hotbar: document.getElementById('hotbar'),
    startMenu: document.getElementById('start-menu'),
    btnStartGame: document.getElementById('btn-start-game'),
    shopModal: document.getElementById('shop-modal'),
    shopMoney: document.getElementById('shop-money'),
    shopToolsList: document.getElementById('shop-tools-list'),
    shopUpgradesList: document.getElementById('shop-upgrades-list'),
    btnCloseShop: document.getElementById('btn-close-shop'),
    pauseModal: document.getElementById('pause-modal'),
    mouseSensSlider: document.getElementById('mouse-sens-slider'),
    mouseSensValue: document.getElementById('mouse-sens-value'),
    padSensSlider: document.getElementById('pad-sens-slider'),
    padSensValue: document.getElementById('pad-sens-value'),
    musicVolSlider: document.getElementById('music-vol-slider'),
    musicVolValue: document.getElementById('music-vol-value'),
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
    backpackCount: 0,
    backpackValue: 0,
    ownedTools: new Set(['hands']),
    activeToolIndex: 0,
    lastHarvestToolIndex: 0,
    upgradeLevels: { backpack: 0, blades: 0, boots: 0 },
    unlockedIslands: new Set([1]),
    completedIslands: new Set(),
    activeIslandView: 1,
    pendingTeleportIslandId: 2,
    elapsedSeconds: 0,
    radarTimer: 0,
    dayTime: 0.31,
    sleeping: false,
    mouseSensitivity: 1.0,
    padSensitivity: 1.2,
    gamepadMode: false
  };

  try {
    const savedMouse = parseFloat(localStorage.getItem('skymeadow_mouse_sens'));
    if (!Number.isNaN(savedMouse) && savedMouse >= 0.2 && savedMouse <= 3.0) gameState.mouseSensitivity = savedMouse;
    const savedPad = parseFloat(localStorage.getItem('skymeadow_pad_sens'));
    if (!Number.isNaN(savedPad) && savedPad >= 0.3 && savedPad <= 3.0) gameState.padSensitivity = savedPad;
    const savedMusic = parseFloat(localStorage.getItem('skymeadow_music_vol'));
    if (!Number.isNaN(savedMusic) && savedMusic >= 0 && savedMusic <= 1) sound.musicVolume = savedMusic;
  } catch (_) {}

  dom.mouseSensSlider.value = gameState.mouseSensitivity.toFixed(1);
  dom.mouseSensValue.textContent = `${gameState.mouseSensitivity.toFixed(1)}x`;
  dom.padSensSlider.value = gameState.padSensitivity.toFixed(1);
  dom.padSensValue.textContent = `${gameState.padSensitivity.toFixed(1)}x`;
  dom.musicVolSlider.value = String(Math.round(sound.musicVolume * 100));
  dom.musicVolValue.textContent = `${Math.round(sound.musicVolume * 100)}%`;

  dom.mouseSensSlider.addEventListener('input', () => {
    gameState.mouseSensitivity = parseFloat(dom.mouseSensSlider.value);
    dom.mouseSensValue.textContent = `${gameState.mouseSensitivity.toFixed(1)}x`;
    try { localStorage.setItem('skymeadow_mouse_sens', String(gameState.mouseSensitivity)); } catch (_) {}
  });
  dom.padSensSlider.addEventListener('input', () => {
    gameState.padSensitivity = parseFloat(dom.padSensSlider.value);
    dom.padSensValue.textContent = `${gameState.padSensitivity.toFixed(1)}x`;
    try { localStorage.setItem('skymeadow_pad_sens', String(gameState.padSensitivity)); } catch (_) {}
  });
  dom.musicVolSlider.addEventListener('input', () => {
    const pct = parseInt(dom.musicVolSlider.value, 10);
    sound.musicVolume = pct / 100;
    dom.musicVolValue.textContent = `${pct}%`;
    try { localStorage.setItem('skymeadow_music_vol', String(sound.musicVolume)); } catch (_) {}
  });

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
  renderer.toneMappingExposure = 1.1;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x98ccf0, 0.0044);

  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 680);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  const textures = createTextures(renderer.capabilities.getMaxAnisotropy());

  // ==================== CIEL DYNAMIQUE (CYCLE JOUR-NUIT) & ÉCLAIRAGE ====================
  const DAY_CYCLE_SECONDS = 150;
  const sunDir = new THREE.Vector3(0.56, 0.72, -0.41).normalize();
  const activeLightDir = new THREE.Vector3().copy(sunDir);

  const skyGeo = new THREE.SphereGeometry(520, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: sunDir },
      uTime: { value: 0 },
      uDayFactor: { value: 1.0 },
      uTwilight: { value: 0.0 }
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
      uniform float uDayFactor;
      uniform float uTwilight;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = d.y;

        vec3 dayZenith = vec3(0.12, 0.44, 0.86);
        vec3 dayHorizon = vec3(0.69, 0.87, 0.99);
        vec3 dayAbyss = vec3(0.15, 0.27, 0.43);

        vec3 nightZenith = vec3(0.02, 0.04, 0.11);
        vec3 nightHorizon = vec3(0.06, 0.10, 0.20);
        vec3 nightAbyss = vec3(0.02, 0.04, 0.09);

        vec3 zenith = mix(nightZenith, dayZenith, uDayFactor);
        vec3 horizon = mix(nightHorizon, dayHorizon, uDayFactor);
        vec3 abyss = mix(nightAbyss, dayAbyss, uDayFactor);

        horizon = mix(horizon, vec3(0.96, 0.50, 0.30), uTwilight * 0.65);
        zenith = mix(zenith, vec3(0.24, 0.20, 0.45), uTwilight * 0.42);

        vec3 skyCol = h >= 0.0
          ? mix(horizon, zenith, pow(clamp(h, 0.0, 1.0), 0.58))
          : mix(horizon, abyss, pow(clamp(-h, 0.0, 1.0), 0.45));

        float nightMask = clamp(1.0 - uDayFactor * 1.35, 0.0, 1.0);
        if (nightMask > 0.02 && h > 0.02) {
          vec2 starUv = floor(vec2(atan(d.z, d.x) * 44.0, asin(clamp(d.y, -1.0, 1.0)) * 44.0));
          float s = hash(starUv);
          if (s > 0.984) {
            float twinkle = 0.6 + 0.4 * sin(uTime * 3.2 + s * 100.0);
            skyCol += vec3(0.88, 0.94, 1.0) * nightMask * twinkle * smoothstep(0.02, 0.25, h) * 0.9;
          }
        }

        float sunAmt = max(dot(d, uSunDir), 0.0);
        float sunVis = smoothstep(-0.1, 0.15, uSunDir.y);
        skyCol += vec3(1.0, 0.78, 0.48) * pow(sunAmt, 8.0) * (0.28 + uTwilight * 0.45) * sunVis;
        skyCol += vec3(1.0, 0.97, 0.86) * smoothstep(0.997, 0.9994, sunAmt) * 1.5 * sunVis;

        vec3 moonDir = -uSunDir;
        float moonAmt = max(dot(d, moonDir), 0.0);
        float moonVis = smoothstep(-0.08, 0.16, moonDir.y);
        skyCol += vec3(0.55, 0.72, 1.0) * pow(moonAmt, 16.0) * 0.18 * moonVis;
        skyCol += vec3(0.92, 0.96, 1.0) * smoothstep(0.9982, 0.9992, moonAmt) * 1.15 * moonVis;

        if (h > 0.03) {
          vec2 uv = d.xz / (h + 0.16) * 1.6 + vec2(uTime * 0.012, uTime * 0.006);
          float c = noise(uv * 2.0) * 0.6 + noise(uv * 4.5) * 0.4;
          float cloudMask = smoothstep(0.56, 0.82, c) * smoothstep(0.03, 0.25, h);
          vec3 cloudTint = mix(vec3(0.16, 0.22, 0.34), vec3(0.98, 0.99, 1.0), uDayFactor);
          cloudTint = mix(cloudTint, vec3(1.0, 0.72, 0.56), uTwilight * 0.55);
          skyCol = mix(skyCol, cloudTint, cloudMask * 0.55);
        }

        gl_FragColor = vec4(skyCol, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  const hemiLight = new THREE.HemisphereLight(0xaee2ff, 0x3b4d2b, 0.82);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4de, 1.48);
  sunLight.position.copy(sunDir).multiplyScalar(80);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 15;
  sunLight.shadow.camera.far = 175;
  sunLight.shadow.camera.left = -36;
  sunLight.shadow.camera.right = 36;
  sunLight.shadow.camera.top = 36;
  sunLight.shadow.camera.bottom = -36;
  sunLight.shadow.bias = -0.00045;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Nuages volumétriques étendus sous et au-dessus de l'archipel
  const cloudGeo = new THREE.BoxGeometry(1, 1, 1);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xf6fbff,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.85
  });
  const cloudCount = 170;
  const cloudInst = new THREE.InstancedMesh(cloudGeo, cloudMat, cloudCount);
  const cloudData = [];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < cloudCount; i++) {
    const isLower = i < 110;
    const cx = -95 + Math.random() * 190;
    const cz = -60 + Math.random() * 150;
    const cy = isLower ? (-17 - Math.random() * 18) : (28 + Math.random() * 26);
    const sx = 6 + Math.random() * 14;
    const sy = 1.6 + Math.random() * 2.5;
    const sz = 5 + Math.random() * 12;
    const speed = 0.35 + Math.random() * 0.55;
    cloudData.push({ cx, cy, cz, sx, sy, sz, speed });
    dummy.position.set(cx, cy, cz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    cloudInst.setMatrixAt(i, dummy.matrix);
  }
  scene.add(cloudInst);

  // Pollen lumineux ambiant
  const pollenCount = 460;
  const pollenPos = new Float32Array(pollenCount * 3);
  for (let i = 0; i < pollenCount; i++) {
    pollenPos[i * 3] = -65 + Math.random() * 130;
    pollenPos[i * 3 + 1] = 0.6 + Math.random() * 11;
    pollenPos[i * 3 + 2] = -25 + Math.random() * 90;
  }
  const pollenGeo = new THREE.BufferGeometry();
  pollenGeo.setAttribute('position', new THREE.BufferAttribute(pollenPos, 3));
  const pollenMat = new THREE.PointsMaterial({
    color: 0xfff3a8, size: 0.14, transparent: true, opacity: 0.72, depthWrite: false
  });
  scene.add(new THREE.Points(pollenGeo, pollenMat));

  // ==================== GÉNÉRATION DE L'ARCHIPEL (6 ÎLES VOLANTES) ====================
  const surfaceMap = new Map();
  const solidSet = new Set();
  const topGrassCells = [];
  const dirtBlocks = [];
  const stoneBlocks = [];
  const woodBlocks = [];
  const leafBlocks = [];
  const waterBlocks = [];
  const crystalBlocks = [];
  const lanternPositions = [];
  const lilyPadPositions = [];
  const grassTufts = [];

  const keyXZ = (x, z) => `${x},${z}`;
  const keyXYZ = (x, y, z) => `${x},${y},${z}`;

  function isBridgeLandingZone(islandId, x, z) {
    for (let i = 0; i < BRIDGES.length; i++) {
      const b = BRIDGES[i];
      if (b.fromId !== islandId && b.toId !== islandId) continue;
      if (b.axis === 'x') {
        if (Math.abs(z - b.fixed) <= 2 && x >= b.start - 3 && x <= b.end + 3) return true;
      } else {
        if (Math.abs(x - b.fixed) <= 2 && z >= b.start - 3 && z <= b.end + 3) return true;
      }
    }
    return false;
  }

  function buildIslandData(cfg) {
    const { id: islandId, cx: centerX, cz: centerZ, radius: baseRadius, leafColor } = cfg;
    const minX = Math.floor(centerX - baseRadius - 3);
    const maxX = Math.ceil(centerX + baseRadius + 3);
    const minZ = Math.floor(centerZ - baseRadius - 3);
    const maxZ = Math.ceil(centerZ + baseRadius + 3);

    const pondCX = centerX - 5;
    const pondCZ = centerZ - 5;
    const treeCenters = [
      { x: centerX - 6, z: centerZ + 6 },
      { x: centerX + 6, z: centerZ - 6 },
      { x: centerX + 6, z: centerZ + 6 }
    ];

    for (let x = minX; x <= maxX; x++) {
      for (let z = minZ; z <= maxZ; z++) {
        const dx = x - centerX;
        const dz = z - centerZ;
        const dist = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);
        const edgeJitter = Math.sin(angle * 5 + islandId) * 1.1 + Math.cos(angle * 3 - 0.8) * 0.8;
        const maxR = baseRadius + edgeJitter;
        if (dist > maxR) continue;

        const rNorm = dist / maxR;
        const hill = Math.sin(dx * 0.24 + islandId) * Math.cos(dz * 0.24) * 1.35 + (1 - rNorm) * 0.9;
        let topY = Math.max(0, Math.min(2, Math.round(hill)));

        // Place centrale plate pour le Marchand + zones plates aux entrées/sorties de ponts
        const inMarketPlaza = Math.hypot(dx, dz) <= 2.3;
        if (inMarketPlaza || isBridgeLandingZone(islandId, x, z)) {
          topY = 0;
        }

        // Mare d'eau (+ nénuphars sur la surface)
        const isPond = Math.hypot(x - pondCX, z - pondCZ) <= 1.85;
        if (isPond) {
          topY = 0;
          waterBlocks.push({ x, y: 0, z });
          dirtBlocks.push({ x, y: -1, z });
          stoneBlocks.push({ x, y: -2, z });
          if (hash2(x * 7, z * 11) > 0.6) {
            lilyPadPositions.push({ x: x + (hash2(x, z) - 0.5) * 0.35, y: 0.52, z: z + (hash2(z, x) - 0.5) * 0.35, rot: hash2(x, z) * Math.PI * 2 });
          }
          surfaceMap.set(keyXZ(x, z), {
            x, z, topY: 0, islandId, type: 'water',
            grassIndices: [], totalTufts: 0, cutTufts: 0, everCutTufts: 0, blockIdx: -1
          });
          continue;
        }

        const blockIdx = topGrassCells.length;
        topGrassCells.push({ x, y: topY, z, islandId });

        const dirtDepth = 2;
        for (let d = 1; d <= dirtDepth; d++) {
          dirtBlocks.push({ x, y: topY - d, z });
        }

        const rockDepth = Math.max(1, Math.round((1 - Math.pow(rNorm, 1.35)) * 10 + hash2(x, z) * 2.2));
        for (let r = 1; r <= rockDepth; r++) {
          stoneBlocks.push({ x, y: topY - dirtDepth - r, z });
        }

        // Cristaux célestes & lianes sous l'île
        if (rNorm < 0.35 && rockDepth >= 8 && hash2(x * 11, z * 13) > 0.85) {
          crystalBlocks.push({ x, y: topY - dirtDepth - rockDepth - 1, z, islandId });
        } else if (rNorm > 0.84 && hash2(x * 3, z * 3) > 0.72) {
          const vineLen = 1 + Math.floor(hash2(x, z * 5) * 3);
          for (let v = 1; v <= vineLen; v++) {
            leafBlocks.push({ x, y: topY - dirtDepth - rockDepth - v, z, color: leafColor });
          }
        }

        const isTreeBase = treeCenters.some(tc => tc.x === x && tc.z === z);
        const isStallProp = (x === centerX && z === centerZ - 1);
        const cell = {
          x, z, topY, islandId,
          type: isTreeBase ? 'tree' : (inMarketPlaza ? 'plaza' : 'grass'),
          grassIndices: [],
          totalTufts: 0,
          cutTufts: 0,
          everCutTufts: 0,
          blockIdx
        };
        surfaceMap.set(keyXZ(x, z), cell);

        // Pas de culture sous les troncs ni sur la place du Marchand
        if (!isTreeBase && !inMarketPlaza && !isStallProp) {
          const tuftsPerTile = 2;
          for (let t = 0; t < tuftsPerTile; t++) {
            const jx = (hash2(x * 13 + t, z * 7) - 0.5) * 0.66;
            const jz = (hash2(x * 5, z * 19 + t) - 0.5) * 0.66;
            grassTufts.push({
              x: x + jx,
              y: topY + 0.5,
              z: z + jz,
              scale: 0.88 + hash2(x + t, z - t) * 0.40,
              rotY: hash2(x * 2, z * 3 + t) * Math.PI * 2,
              cellKey: keyXZ(x, z),
              islandId,
              instIdx: 0,
              cut: false,
              everCut: false,
              regrowTimer: 0,
              animCut: 1.0
            });
            cell.grassIndices.push(grassTufts.length - 1);
            cell.totalTufts++;
          }
        }
      }
    }

    // Arbres du biome avec lanternes
    treeCenters.forEach((tc, idx) => {
      const cell = surfaceMap.get(keyXZ(tc.x, tc.z));
      if (!cell) return;
      const baseY = cell.topY;
      const trunkH = 4 + (idx % 2);
      for (let h = 1; h <= trunkH; h++) {
        woodBlocks.push({ x: tc.x, y: baseY + h, z: tc.z });
        solidSet.add(keyXYZ(tc.x, baseY + h, tc.z));
      }
      for (let ly = trunkH - 1; ly <= trunkH + 2; ly++) {
        const rad = ly === trunkH + 2 ? 1 : 2;
        for (let lx = -rad; lx <= rad; lx++) {
          for (let lz = -rad; lz <= rad; lz++) {
            if (Math.abs(lx) === rad && Math.abs(lz) === rad && ly >= trunkH + 1) continue;
            if (lx === 0 && lz === 0 && ly <= trunkH) continue;
            leafBlocks.push({ x: tc.x + lx, y: baseY + ly, z: tc.z + lz, color: leafColor });
          }
        }
      }
      lanternPositions.push({ x: tc.x + 1, y: baseY + trunkH - 1, z: tc.z });
    });
  }

  ISLANDS.forEach(buildIslandData);

  // ==================== INSTANCED MESHES DES BLOCS ====================
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);

  const grassBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  grassBoxGeo.clearGroups();
  {
    const uv = grassBoxGeo.attributes.uv;
    for (let vIdx = 0; vIdx < 24; vIdx++) {
      const face = Math.floor(vIdx / 4);
      const u = uv.getX(vIdx), v = uv.getY(vIdx);
      if (face === 2) uv.setXY(vIdx, 0.01 + u * 0.48, 0.51 + v * 0.48);
      else if (face === 3) uv.setXY(vIdx, 0.01 + u * 0.48, 0.01 + v * 0.48);
      else uv.setXY(vIdx, 0.51 + u * 0.48, 0.51 + v * 0.48);
    }
    uv.needsUpdate = true;
  }

  const grassBlockMat = new THREE.MeshStandardMaterial({
    map: textures.grassAtlas, bumpMap: textures.grassAtlasBump, bumpScale: 0.055, roughness: 0.85
  });
  const dirtMat = new THREE.MeshStandardMaterial({
    map: textures.dirt, bumpMap: textures.dirtBump, bumpScale: 0.055, roughness: 0.92
  });

  const grassBlockInst = new THREE.InstancedMesh(grassBoxGeo, grassBlockMat, topGrassCells.length);
  grassBlockInst.receiveShadow = true;
  grassBlockInst.castShadow = true;
  grassBlockInst.frustumCulled = false;

  const mowedDirtBlockInst = new THREE.InstancedMesh(boxGeo, dirtMat, topGrassCells.length);
  mowedDirtBlockInst.receiveShadow = true;
  mowedDirtBlockInst.castShadow = true;
  mowedDirtBlockInst.frustumCulled = false;

  const islandTintColors = {};
  ISLANDS.forEach(isl => { islandTintColors[isl.id] = new THREE.Color(isl.groundTint); });

  topGrassCells.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    grassBlockInst.setMatrixAt(i, dummy.matrix);
    grassBlockInst.setColorAt(i, islandTintColors[b.islandId]);

    dummy.position.set(0, -100, 0);
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    mowedDirtBlockInst.setMatrixAt(i, dummy.matrix);
  });
  grassBlockInst.instanceMatrix.needsUpdate = true;
  if (grassBlockInst.instanceColor) grassBlockInst.instanceColor.needsUpdate = true;
  mowedDirtBlockInst.instanceMatrix.needsUpdate = true;
  scene.add(grassBlockInst);
  scene.add(mowedDirtBlockInst);

  function setCellSoilState(cell, isDirt) {
    if (!cell || cell.blockIdx < 0) return;
    if (isDirt) {
      dummy.position.set(0, -100, 0);
      dummy.scale.set(0, 0, 0);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      grassBlockInst.setMatrixAt(cell.blockIdx, dummy.matrix);

      dummy.position.set(cell.x, cell.topY, cell.z);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mowedDirtBlockInst.setMatrixAt(cell.blockIdx, dummy.matrix);
    } else {
      dummy.position.set(cell.x, cell.topY, cell.z);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      grassBlockInst.setMatrixAt(cell.blockIdx, dummy.matrix);

      dummy.position.set(0, -100, 0);
      dummy.scale.set(0, 0, 0);
      dummy.updateMatrix();
      mowedDirtBlockInst.setMatrixAt(cell.blockIdx, dummy.matrix);
    }
    grassBlockInst.instanceMatrix.needsUpdate = true;
    mowedDirtBlockInst.instanceMatrix.needsUpdate = true;
  }

  function addStaticBlocks(blocks, material, castShadow = true, receiveShadow = true, colorFn = null) {
    if (!blocks.length) return null;
    const inst = new THREE.InstancedMesh(boxGeo, material, blocks.length);
    inst.castShadow = castShadow;
    inst.receiveShadow = receiveShadow;
    const tmpCol = new THREE.Color();
    blocks.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      if (colorFn) {
        tmpCol.setHex(colorFn(b));
        inst.setColorAt(i, tmpCol);
      }
    });
    inst.instanceMatrix.needsUpdate = true;
    if (colorFn && inst.instanceColor) inst.instanceColor.needsUpdate = true;
    scene.add(inst);
    return inst;
  }

  addStaticBlocks(dirtBlocks, dirtMat, true, true);
  addStaticBlocks(stoneBlocks, new THREE.MeshStandardMaterial({
    map: textures.stone, bumpMap: textures.stoneBump, bumpScale: 0.09, roughness: 0.88
  }), true, true);
  addStaticBlocks(woodBlocks, new THREE.MeshStandardMaterial({
    map: textures.wood, roughness: 0.84
  }), true, true);
  addStaticBlocks(leafBlocks, new THREE.MeshStandardMaterial({
    map: textures.leaves, roughness: 0.76
  }), true, true, (b) => b.color);

  const waterMat = new THREE.MeshStandardMaterial({
    map: textures.water, roughness: 0.08, metalness: 0.34, transparent: true, opacity: 0.86
  });
  addStaticBlocks(waterBlocks, waterMat, false, true);

  // Nénuphars sur les mares
  if (lilyPadPositions.length) {
    const lilyGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.04, 10);
    const lilyMat = new THREE.MeshStandardMaterial({ color: 0x35ab49, roughness: 0.7 });
    const lilyInst = new THREE.InstancedMesh(lilyGeo, lilyMat, lilyPadPositions.length);
    lilyPadPositions.forEach((lp, i) => {
      dummy.position.set(lp.x, lp.y, lp.z);
      dummy.rotation.set(0, lp.rot, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      lilyInst.setMatrixAt(i, dummy.matrix);
    });
    lilyInst.instanceMatrix.needsUpdate = true;
    scene.add(lilyInst);
  }

  // Cristaux célestes brillants sous les îles
  if (crystalBlocks.length) {
    const crysGeo = new THREE.OctahedronGeometry(0.45, 0);
    const crysMat = new THREE.MeshStandardMaterial({
      color: 0x7ef2ff, emissive: 0x22b8cf, emissiveIntensity: 0.7, roughness: 0.15, metalness: 0.2
    });
    const crysInst = new THREE.InstancedMesh(crysGeo, crysMat, crystalBlocks.length);
    crystalBlocks.forEach((c, i) => {
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(0.1, i, 0.1);
      dummy.scale.set(0.85, 1.5, 0.85);
      dummy.updateMatrix();
      crysInst.setMatrixAt(i, dummy.matrix);
    });
    crysInst.instanceMatrix.needsUpdate = true;
    scene.add(crysInst);
  }

  // Lanternes sur les arbres + halo doux
  const glowHalos = [];
  const lanternGeo = new THREE.BoxGeometry(0.32, 0.42, 0.32);
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd77a, emissive: 0xffaa33, emissiveIntensity: 1.6, roughness: 0.3
  });
  const haloMat = new THREE.SpriteMaterial({
    map: textures.glow, color: 0xffc966, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55
  });

  function addGlowHalo(x, y, z, scale = 1.8) {
    const sp = new THREE.Sprite(haloMat);
    sp.position.set(x, y, z);
    sp.scale.set(scale, scale, 1);
    scene.add(sp);
    glowHalos.push(sp);
  }

  lanternPositions.forEach((lp) => {
    const m = new THREE.Mesh(lanternGeo, lanternMat);
    m.position.set(lp.x, lp.y, lp.z);
    scene.add(m);
    addGlowHalo(lp.x, lp.y, lp.z, 1.9);
  });

  // ==================== MARCHANDS PNJ AU CENTRE DE CHAQUE ÎLE ====================
  const merchants = [];

  function buildMerchantNPC(isl) {
    const g = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6b48c, roughness: 0.72 });
    const vestMat = new THREE.MeshStandardMaterial({ color: 0x1e8f58, roughness: 0.75 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf4ecd6, roughness: 0.8 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x3b4859, roughness: 0.85 });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0xe8c468, roughness: 0.8 });
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xd94e5c, roughness: 0.6 });
    const woodStallMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.84 });

    // Comptoir d'étal juste derrière le marchand (z = -1 relatif)
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 0.7), woodStallMat);
    counter.position.set(0, 0.45, -0.95);
    counter.castShadow = true;
    counter.receiveShadow = true;
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 0.12), woodStallMat);
    postL.position.set(-0.62, 1.1, -0.95);
    const postR = postL.clone();
    postR.position.x = 0.62;
    const awning = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 1.05), new THREE.MeshStandardMaterial({ color: 0xffd15c, roughness: 0.7 }));
    awning.position.set(0, 2.15, -0.75);
    awning.rotation.x = 0.18;
    const stallLantern = new THREE.Mesh(lanternGeo, lanternMat);
    stallLantern.position.set(0.62, 1.85, -0.35);

    // Personnage Marchand (corps articulé simple)
    const bodyGroup = new THREE.Group();
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.68, 0.24), pantsMat);
    legs.position.y = 0.34;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.68, 0.28), vestMat);
    torso.position.y = 1.02;
    const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.30), shirtMat);
    shirt.position.y = 1.02;
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.60, 0.18), shirtMat);
    armL.position.set(-0.33, 1.02, 0);
    const armR = armL.clone();
    armR.position.x = 0.33;

    const headGroup = new THREE.Group();
    headGroup.position.y = 1.58;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), skinMat);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x151e29 });
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.04), eyeMat);
    eyeL.position.set(-0.09, 0.02, 0.21);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.09;
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.72), hatMat);
    brim.position.y = 0.22;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.20, 0.46), hatMat);
    crown.position.y = 0.35;
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.48), bandMat);
    ribbon.position.y = 0.27;
    headGroup.add(head, eyeL, eyeR, brim, crown, ribbon);

    bodyGroup.add(legs, torso, shirt, armL, armR, headGroup);
    bodyGroup.traverse(c => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });

    // Anneau doré au sol pour zone de vente
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.3, 2.5, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd15c, side: THREE.DoubleSide, transparent: true, opacity: 0.52, depthWrite: false })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;

    g.add(counter, postL, postR, awning, stallLantern, bodyGroup, ring);
    g.position.set(isl.cx, 0.5, isl.cz);
    scene.add(g);

    solidSet.add(keyXYZ(isl.cx, 1, isl.cz - 1));
    addGlowHalo(isl.cx + 0.62, 2.35, isl.cz - 0.35, 1.45);

    merchants.push({
      islandId: isl.id,
      x: isl.cx,
      y: 0.5,
      z: isl.cz,
      bodyGroup,
      headGroup,
      ring
    });
  }

  ISLANDS.forEach(buildMerchantNPC);

  // ==================== 5 PONTS CÉLESTES PROGRESSIFS ====================
  const bridgePlankMat = new THREE.MeshStandardMaterial({ map: textures.wood, color: 0xdfb98a, roughness: 0.78 });
  const bridgeRailMat = new THREE.MeshStandardMaterial({ color: 0x2ee58a, emissive: 0x168f54, emissiveIntensity: 0.45, roughness: 0.4 });
  const bridgeEntries = [];

  BRIDGES.forEach((b) => {
    const grp = new THREE.Group();
    const minC = Math.min(b.start, b.end);
    const maxC = Math.max(b.start, b.end);
    const coords = [];

    for (let c = minC; c <= maxC; c++) {
      let hasPlank = false;
      for (let off = -1; off <= 1; off++) {
        const bx = b.axis === 'x' ? c : b.fixed + off;
        const bz = b.axis === 'x' ? b.fixed + off : c;
        if (!surfaceMap.has(keyXZ(bx, bz))) {
          const plank = new THREE.Mesh(boxGeo, bridgePlankMat);
          plank.position.set(bx, 0, bz);
          plank.castShadow = true;
          plank.receiveShadow = true;
          grp.add(plank);
          coords.push({ bx, bz });
          hasPlank = true;
        }
      }
      if (hasPlank && c % 3 === 0) {
        [-1.4, 1.4].forEach(rz => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.1, 0.22), bridgeRailMat);
          const px = b.axis === 'x' ? c : b.fixed + rz;
          const pz = b.axis === 'x' ? b.fixed + rz : c;
          post.position.set(px, 0.95, pz);
          grp.add(post);
        });
      }
    }
    grp.position.y = -12;
    grp.visible = false;
    scene.add(grp);
    bridgeEntries.push({ cfg: b, group: grp, coords, unlocked: false, anim: 0 });
  });

  function activateBridge(entry) {
    if (entry.unlocked) return;
    entry.unlocked = true;
    entry.anim = 0.01;
    entry.group.visible = true;
    entry.coords.forEach(({ bx, bz }) => {
      if (!surfaceMap.has(keyXZ(bx, bz))) {
        surfaceMap.set(keyXZ(bx, bz), {
          x: bx, z: bz, topY: 0, islandId: 0, type: 'bridge',
          grassIndices: [], totalTufts: 0, cutTufts: 0, everCutTufts: 0, blockIdx: -1
        });
      }
    });
    const minC = Math.min(entry.cfg.start, entry.cfg.end) + 2;
    const maxC = Math.max(entry.cfg.start, entry.cfg.end) - 2;
    for (let c = minC; c <= maxC; c++) {
      if (entry.cfg.axis === 'x') {
        solidSet.add(keyXYZ(c, 1, entry.cfg.fixed - 2));
        solidSet.add(keyXYZ(c, 1, entry.cfg.fixed + 2));
      } else {
        solidSet.add(keyXYZ(entry.cfg.fixed - 2, 1, c));
        solidSet.add(keyXYZ(entry.cfg.fixed + 2, 1, c));
      }
    }
  }

  function resetAllBridges() {
    bridgeEntries.forEach((entry) => {
      entry.unlocked = false;
      entry.anim = 0;
      entry.group.visible = false;
      entry.group.position.y = -12;
      entry.coords.forEach(({ bx, bz }) => {
        const cell = surfaceMap.get(keyXZ(bx, bz));
        if (cell && cell.type === 'bridge') surfaceMap.delete(keyXZ(bx, bz));
      });
      const minC = Math.min(entry.cfg.start, entry.cfg.end);
      const maxC = Math.max(entry.cfg.start, entry.cfg.end);
      for (let c = minC; c <= maxC; c++) {
        if (entry.cfg.axis === 'x') {
          solidSet.delete(keyXYZ(c, 1, entry.cfg.fixed - 2));
          solidSet.delete(keyXYZ(c, 1, entry.cfg.fixed + 2));
        } else {
          solidSet.delete(keyXYZ(entry.cfg.fixed - 2, 1, c));
          solidSet.delete(keyXYZ(entry.cfg.fixed + 2, 1, c));
        }
      }
    });
  }

  // ==================== 6 CULTURES 3D INSTANCIÉES ANIMÉES AU VENT ====================
  const grassUniforms = {
    uTime: { value: 0 },
    uPlayerPos: { value: new THREE.Vector3() }
  };

  function createFoliageMaterial(maxHeight) {
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.60, metalness: 0.04, side: THREE.DoubleSide
    });
    mat.onBeforeCompile = (shader) => {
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
        float hFactor = clamp(position.y / ${maxHeight.toFixed(2)}, 0.0, 1.0);
        float wind = sin(uTime * 2.4 + instWorld.x * 0.45 + instWorld.z * 0.35) * 0.14
                   + cos(uTime * 3.7 + instWorld.z * 0.8) * 0.05;
        transformed.x += wind * hFactor * hFactor;
        transformed.z += wind * 0.65 * hFactor * hFactor;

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
    return mat;
  }

  const cropConfigs = [
    null,
    { geo: createGrassTuftGeometry(), mat: createFoliageMaterial(0.70) },
    { geo: createWheatStalkGeometry(), mat: createFoliageMaterial(1.18) },
    { geo: createRiceStalkGeometry(), mat: createFoliageMaterial(0.98) },
    { geo: createLavenderGeometry(), mat: createFoliageMaterial(0.98) },
    { geo: createBambooGeometry(), mat: createFoliageMaterial(1.32) },
    { geo: createSunflowerGeometry(), mat: createFoliageMaterial(1.18) }
  ];

  const cropBuckets = [[], [], [], [], [], [], []];
  grassTufts.forEach((g) => {
    g.instIdx = cropBuckets[g.islandId].length;
    cropBuckets[g.islandId].push(g);
  });

  const cropMeshes = [null];
  for (let id = 1; id <= 6; id++) {
    const inst = new THREE.InstancedMesh(cropConfigs[id].geo, cropConfigs[id].mat, cropBuckets[id].length);
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    cropBuckets[id].forEach((g) => {
      dummy.position.set(g.x, g.y, g.z);
      dummy.rotation.set(0, g.rotY, 0);
      dummy.scale.set(g.scale, g.scale, g.scale);
      dummy.updateMatrix();
      inst.setMatrixAt(g.instIdx, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    scene.add(inst);
    cropMeshes.push(inst);
  }

  // ==================== PARTICULES DE COUPE & RADAR ====================
  const clipCount = 260;
  const clipGeo = new THREE.BoxGeometry(0.08, 0.22, 0.05);
  const clipMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
  const clipInst = new THREE.InstancedMesh(clipGeo, clipMat, clipCount);
  clipInst.frustumCulled = false;
  const clipPool = Array.from({ length: clipCount }, () => ({
    active: false, x: 0, y: -100, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, life: 0
  }));
  let clipCursor = 0;
  const clipIslandCols = {};
  ISLANDS.forEach(isl => { clipIslandCols[isl.id] = new THREE.Color(isl.clipColor); });

  for (let i = 0; i < clipCount; i++) {
    dummy.position.set(0, -100, 0);
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    clipInst.setMatrixAt(i, dummy.matrix);
    clipInst.setColorAt(i, clipIslandCols[1]);
  }
  if (clipInst.instanceColor) clipInst.instanceColor.needsUpdate = true;
  scene.add(clipInst);

  function spawnGrassBurst(x, y, z, islandId) {
    const col = clipIslandCols[islandId] || clipIslandCols[1];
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
      clipInst.setColorAt(idx, col);
    }
    if (clipInst.instanceColor) clipInst.instanceColor.needsUpdate = true;
  }

  const radarBeacons = [];
  const beaconGeo = new THREE.CylinderGeometry(0.06, 0.22, 4.5, 8);
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffd15c, transparent: true, opacity: 0.65 });
  for (let i = 0; i < 12; i++) {
    const bm = new THREE.Mesh(beaconGeo, beaconMat);
    bm.visible = false;
    scene.add(bm);
    radarBeacons.push(bm);
  }

  // ==================== MODÈLES 3D VUE SUBJECTIVE ====================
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

    const hands = new THREE.Group();
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.56), skinMat);
    arm.position.set(0.36, -0.32, -0.52);
    arm.rotation.set(0.25, -0.18, 0.12);
    hands.add(arm);
    vmGroups.hands = hands;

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

    const scythe = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.15, 8), oakMat);
    pole.rotation.set(Math.PI / 2.3, 0, -0.25);
    pole.position.set(0.42, -0.32, -0.66);
    const scBlade = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.03, 0.11), emeraldMat);
    scBlade.position.set(0.22, -0.12, -1.12);
    scBlade.rotation.y = 0.35;
    scythe.add(pole, scBlade);
    vmGroups.scythe = scythe;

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

    const tractor = new THREE.Group();
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.42, 1.05), emeraldMat);
    hood.position.set(0, -0.76, -1.08);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 1.06), yellowMat);
    stripe.position.set(0, -0.755, -1.08);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.30, 0.06), darkMetalMat);
    grille.position.set(0, -0.76, -1.61);
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xfff8b5 });
    const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.05), hlMat);
    hlL.position.set(-0.32, -0.72, -1.62);
    const hlR = hlL.clone();
    hlR.position.x = 0.32;
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, -0.52, -0.58);
    wheelGroup.rotation.x = -0.52;
    wheelGroup.add(
      new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.032, 8, 18), darkMetalMat),
      new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.03), steelMat)
    );
    tractor.add(hood, stripe, grille, hlL, hlR, wheelGroup);
    tractor.userData = { wheelGroup };
    vmGroups.tractor = tractor;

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

    const tentHand = new THREE.Group();
    const tentRoll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.56, 10),
      new THREE.MeshStandardMaterial({ color: 0x269e63, roughness: 0.85 })
    );
    tentRoll.rotation.set(Math.PI / 2.2, 0.15, 0.3);
    tentRoll.position.set(0.36, -0.32, -0.58);
    const strapA = new THREE.Mesh(new THREE.CylinderGeometry(0.116, 0.116, 0.05, 10), oakMat);
    strapA.rotation.copy(tentRoll.rotation);
    strapA.position.set(0.34, -0.30, -0.48);
    const strapB = strapA.clone();
    strapB.position.set(0.38, -0.34, -0.68);
    tentHand.add(tentRoll, strapA, strapB);
    vmGroups.tent = tentHand;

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

  // ==================== PETITE TENTE 3D, PRÉVISUALISATION & SOMMEIL ====================
  function buildTentMesh(isGhost = false) {
    const group = new THREE.Group();
    const ghostMats = [];
    const makeMat = (color, emissive = 0x000000, emissiveIntensity = 0) => {
      if (isGhost) {
        const m = new THREE.MeshBasicMaterial({ color: 0x2ee58a, transparent: true, opacity: 0.48, depthWrite: false });
        ghostMats.push(m);
        return m;
      }
      return new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity, roughness: 0.82 });
    };

    const canvasMat = makeMat(0x289961);
    const trimMat = makeMat(0xebd8b0);
    const woodPoleMat = makeMat(0x7c5333);
    const bedMat = makeMat(0xd99b52);
    const lanternGlowMat = makeMat(0xffe184, 0xffaa33, 1.5);

    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 1.92), trimMat);
    floor.position.set(0, 0.04, 0);
    const sleepingBag = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.14, 1.45), bedMat);
    sleepingBag.position.set(0, 0.12, -0.05);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.34), trimMat);
    pillow.position.set(0, 0.20, -0.58);

    const slopeGeo = new THREE.BoxGeometry(1.22, 0.06, 2.0);
    const leftSlope = new THREE.Mesh(slopeGeo, canvasMat);
    leftSlope.position.set(-0.44, 0.64, 0);
    leftSlope.rotation.z = 0.86;
    const rightSlope = new THREE.Mesh(slopeGeo, canvasMat);
    rightSlope.position.set(0.44, 0.64, 0);
    rightSlope.rotation.z = -0.86;

    const backWall = new THREE.Mesh(new THREE.ConeGeometry(0.86, 1.15, 4), canvasMat);
    backWall.rotation.y = Math.PI / 4;
    backWall.scale.set(1.2, 1.0, 0.08);
    backWall.position.set(0, 0.58, -0.94);

    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.06, 8), woodPoleMat);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.set(0, 1.14, 0);
    const frontPost = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.16, 8), woodPoleMat);
    frontPost.position.set(0, 0.58, 0.96);

    const miniLantern = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.14), lanternGlowMat);
    miniLantern.position.set(0, 0.98, 0.86);

    group.add(floor, sleepingBag, pillow, leftSlope, rightSlope, backWall, ridge, frontPost, miniLantern);

    if (isGhost) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x2ee58a, side: THREE.DoubleSide, transparent: true, opacity: 0.78, depthWrite: false
      });
      ghostMats.push(ringMat);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.08, 28), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.03;
      group.add(ring);
    } else {
      group.traverse((child) => {
        if (child.isMesh) { child.castShadow = true; child.receiveShadow = true; }
      });
    }
    group.userData = { ghostMats };
    return group;
  }

  const placedTentGroup = buildTentMesh(false);
  placedTentGroup.visible = false;
  scene.add(placedTentGroup);

  const tentLight = new THREE.PointLight(0xffb85c, 0, 10);
  scene.add(tentLight);

  const tentPreviewGroup = buildTentMesh(true);
  tentPreviewGroup.visible = false;
  scene.add(tentPreviewGroup);

  const tentState = {
    placed: false, x: 0, y: 0, z: 0, rotY: 0,
    previewValid: false, previewX: 0, previewY: 0, previewZ: 0
  };

  function isSleepTime() {
    return gameState.dayTime >= 0.71 || gameState.dayTime < 0.22;
  }

  function updateTentPreview() {
    const activeTool = TOOLS[gameState.activeToolIndex];
    const holdingTent =
      gameState.started && !gameState.paused && !gameState.shopOpen &&
      !gameState.victoryOpen && !gameState.sleeping && activeTool && activeTool.id === 'tent';

    if (!holdingTent) {
      tentPreviewGroup.visible = false;
      tentState.previewValid = false;
      return;
    }

    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    let hitCell = null, hitX = player.x, hitZ = player.z;

    for (let dist = 1.4; dist <= 6.2; dist += 0.22) {
      const px = camera.position.x + dir.x * dist;
      const py = camera.position.y + dir.y * dist;
      const pz = camera.position.z + dir.z * dist;
      const cell = surfaceMap.get(keyXZ(Math.round(px), Math.round(pz)));
      if (cell && py <= cell.topY + 0.65 && py >= cell.topY - 0.8) {
        hitCell = cell;
        hitX = px;
        hitZ = pz;
        break;
      }
    }

    if (!hitCell) {
      const fx = player.x - Math.sin(player.yaw) * 3.0;
      const fz = player.z - Math.cos(player.yaw) * 3.0;
      const fallbackCell = surfaceMap.get(keyXZ(Math.round(fx), Math.round(fz)));
      if (fallbackCell) {
        hitCell = fallbackCell;
        hitX = fx;
        hitZ = fz;
      }
    }

    if (!hitCell) {
      tentPreviewGroup.visible = false;
      tentState.previewValid = false;
      return;
    }

    const gx = Math.round(hitX), gz = Math.round(hitZ);
    const tooCloseToMerchant = merchants.some(m => Math.hypot(hitX - m.x, hitZ - m.z) < 2.6);
    const valid =
      (hitCell.type === 'grass' || hitCell.type === 'plaza') &&
      !tooCloseToMerchant &&
      !solidSet.has(keyXYZ(gx, hitCell.topY + 1, gz)) &&
      Math.hypot(hitX - player.x, hitZ - player.z) >= 1.25;

    tentState.previewValid = valid;
    tentState.previewX = hitX;
    tentState.previewY = hitCell.topY + 0.5;
    tentState.previewZ = hitZ;

    tentPreviewGroup.visible = true;
    tentPreviewGroup.position.set(hitX, tentState.previewY, hitZ);
    tentPreviewGroup.rotation.y = player.yaw;

    const previewColor = valid ? 0x2ee58a : 0xff5d6c;
    tentPreviewGroup.userData.ghostMats.forEach((m) => m.color.setHex(previewColor));
  }

  function placeTent() {
    if (!tentState.previewValid) {
      showToast('Impossible de poser la tente ici : visez un terrain libre.', 'tent');
      return;
    }
    tentState.placed = true;
    tentState.x = tentState.previewX;
    tentState.y = tentState.previewY;
    tentState.z = tentState.previewZ;
    tentState.rotY = player.yaw;

    placedTentGroup.position.set(tentState.x, tentState.y, tentState.z);
    placedTentGroup.rotation.y = tentState.rotY;
    placedTentGroup.visible = true;
    tentLight.position.set(tentState.x, tentState.y + 0.95, tentState.z);

    tentPreviewGroup.visible = false;
    sound.playPlace();
    equipTool(gameState.lastHarvestToolIndex || 0);
    showToast('Petite Tente posée ! Approchez-vous le soir/la nuit et appuyez sur [E] pour dormir.', 'tent');
  }

  function isNearPlacedTent() {
    if (!tentState.placed) return false;
    return Math.hypot(player.x - tentState.x, player.z - tentState.z) <= 3.3 && Math.abs(player.y - tentState.y) <= 2.2;
  }

  function packTent() {
    if (!isNearPlacedTent()) return;
    tentState.placed = false;
    placedTentGroup.visible = false;
    tentLight.intensity = 0;
    sound.playPlace();
    const tentIdx = TOOLS.findIndex(t => t.id === 'tent');
    if (tentIdx >= 0 && gameState.ownedTools.has('tent')) equipTool(tentIdx);
    showToast('Petite Tente rangée dans votre main.', 'tent');
  }

  function sleepInTent() {
    if (gameState.sleeping || !isNearPlacedTent()) return;
    if (!isSleepTime()) {
      showToast('Vous ne pouvez dormir que le soir ou la nuit !', 'sun');
      return;
    }
    gameState.sleeping = true;
    sound.playSleep();
    sound.updateEngine(false, 0, false);
    dom.sleepText.textContent = 'Vous dormez paisiblement sous la tente... Le soleil se lève.';
    dom.sleepOverlay.classList.remove('hidden');
    requestAnimationFrame(() => dom.sleepOverlay.classList.add('active'));

    setTimeout(() => {
      gameState.dayTime = 0.26;
      for (let i = 0; i < grassTufts.length; i++) {
        const g = grassTufts[i];
        if (g.cut && g.regrowTimer > 0) g.regrowTimer = Math.max(0.5, g.regrowTimer - 12);
      }
      dom.sleepOverlay.classList.remove('active');
      setTimeout(() => {
        dom.sleepOverlay.classList.add('hidden');
        gameState.sleeping = false;
        showToast('Bonjour ! La nuit est passée, place à une belle journée.', 'sun');
      }, 450);
    }, 1050);
  }

  // ==================== JOUEUR & PHYSIQUE ====================
  const player = {
    x: -4, y: 2.2, z: 2, vx: 0, vy: 0, vz: 0,
    yaw: -Math.PI * 0.35, pitch: -0.14,
    onGround: false, eyeHeight: 1.65,
    swingAnim: 0, cutCooldown: 0, bobPhase: 0,
    fullBagToastCooldown: 0
  };

  const keys = {};
  let mouseDown = false;
  let pointerLocked = false;

  const padInput = { connected: false, moveF: 0, moveR: 0, mow: false, jump: false, prevButtons: [] };

  function togglePauseMenu(forceState = null) {
    if (!gameState.started || gameState.shopOpen || gameState.victoryOpen) return;
    const next = forceState !== null ? forceState : !gameState.paused;
    gameState.paused = next;
    if (next) {
      if (document.pointerLockElement) document.exitPointerLock();
      dom.pauseModal.classList.remove('hidden');
      sound.updateEngine(false, 0, false);
    } else {
      dom.pauseModal.classList.add('hidden');
      if (!gameState.gamepadMode) requestLock();
    }
  }

  document.addEventListener('pointerlockchange', () => {
    pointerLocked = document.pointerLockElement === dom.canvas;
    if (!pointerLocked && gameState.started && !gameState.shopOpen && !gameState.victoryOpen && !gameState.paused) {
      togglePauseMenu(true);
    }
  });

  function requestLock() {
    if (dom.canvas.requestPointerLock) {
      try { dom.canvas.requestPointerLock(); } catch (_) {}
    }
  }

  document.addEventListener('mousemove', (e) => {
    if (!pointerLocked || !gameState.started || gameState.paused || gameState.shopOpen) return;
    gameState.gamepadMode = false;
    const sens = 0.0021 * gameState.mouseSensitivity;
    player.yaw -= e.movementX * sens;
    player.pitch = Math.max(-1.42, Math.min(1.42, player.pitch - e.movementY * sens));
  });

  document.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    if (!gameState.started || gameState.paused || gameState.shopOpen || gameState.victoryOpen || gameState.sleeping) return;
    gameState.gamepadMode = false;
    sound.init();
    if (!pointerLocked) requestLock();

    const activeTool = TOOLS[gameState.activeToolIndex];
    if (activeTool.isPlaceable) {
      placeTent();
      return;
    }
    const nearM = getNearestMerchant();
    if (nearM && gameState.backpackCount > 0 && activeTool.id === 'hands') {
      sellToMerchant();
      return;
    }
    mouseDown = true;
    tryHarvest(false);
  });

  document.addEventListener('mouseup', () => { mouseDown = false; });

  window.addEventListener('wheel', (e) => {
    if (!gameState.started || gameState.paused || gameState.shopOpen) return;
    cycleOwnedTool(e.deltaY > 0 ? 1 : -1);
  });

  function cycleOwnedTool(dir) {
    let idx = gameState.activeToolIndex;
    for (let step = 0; step < TOOLS.length; step++) {
      idx = (idx + dir + TOOLS.length) % TOOLS.length;
      if (gameState.ownedTools.has(TOOLS[idx].id)) {
        equipTool(idx);
        break;
      }
    }
  }

  window.addEventListener('gamepadconnected', () => {
    dom.gamepadBadge.classList.remove('hidden');
    if (gameState.started) showToast('Manette connectée !', 'gamepad');
  });

  window.addEventListener('gamepaddisconnected', () => {
    dom.gamepadBadge.classList.add('hidden');
    padInput.connected = false;
    padInput.moveF = 0; padInput.moveR = 0; padInput.mow = false; padInput.jump = false;
  });

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    keys[code] = true;
    if (!gameState.started) return;

    if (code === 'Escape') {
      if (gameState.shopOpen) toggleShop(false);
      else if (!pointerLocked && !gameState.victoryOpen) togglePauseMenu();
    } else if (code === 'KeyB' || code === 'Tab') {
      e.preventDefault();
      if (!gameState.victoryOpen) toggleShop();
    } else if (code === 'KeyM') {
      toggleMute();
    } else if (code === 'KeyR') {
      triggerRadar();
    } else if (code === 'KeyE') {
      if (getNearestMerchant()) sellToMerchant();
      else if (isNearPlacedTent()) sleepInTent();
    } else if (code === 'KeyF') {
      if (isNearPlacedTent()) packTent();
    } else if (code.startsWith('Digit')) {
      const slot = parseInt(code.replace('Digit', ''), 10) - 1;
      if (slot >= 0 && slot < TOOLS.length) {
        if (gameState.ownedTools.has(TOOLS[slot].id)) equipTool(slot);
        else showToast(`${TOOLS[slot].name} coûte ${formatMoney(TOOLS[slot].price)} (Boutique [B])`, 'lock');
      }
    }
  });

  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  // ==================== SAC À DOS, MARCHAND & PROGRESSION ====================
  function formatMoney(n) {
    return `${Math.floor(n).toLocaleString('fr-FR')} $`;
  }

  function getBackpackCapacity() {
    return BACKPACK_CAPACITIES[gameState.upgradeLevels.backpack] || 25;
  }

  let toastTimer = null;
  function showToast(msg, iconKey = null) {
    if (iconKey && ICONS[iconKey]) dom.toastBanner.innerHTML = `${ICONS[iconKey]}<span>${msg}</span>`;
    else dom.toastBanner.textContent = msg;
    dom.toastBanner.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toastBanner.classList.add('hidden'), 2900);
  }

  function spawnMoneyPopup(amount) {
    const el = document.createElement('div');
    el.className = 'money-popup';
    el.textContent = `+${formatMoney(amount)}`;
    dom.moneyPopups.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  function updateBackpackUI() {
    const cap = getBackpackCapacity();
    const pct = Math.min(100, (gameState.backpackCount / cap) * 100);
    dom.backpackDisplay.textContent = `${gameState.backpackCount} / ${cap}`;
    dom.backpackValue.textContent = `+${formatMoney(gameState.backpackValue)}`;
    dom.backpackFill.style.width = `${pct.toFixed(1)}%`;
    dom.backpackPill.classList.toggle('full', gameState.backpackCount >= cap);
  }

  function getNearestMerchant() {
    for (let i = 0; i < merchants.length; i++) {
      const m = merchants[i];
      if (!gameState.unlockedIslands.has(m.islandId)) continue;
      if (Math.hypot(player.x - m.x, player.z - m.z) <= 3.7 && Math.abs(player.y - m.y) <= 2.4) {
        return m;
      }
    }
    return null;
  }

  function sellToMerchant() {
    const m = getNearestMerchant();
    if (!m) return;
    if (gameState.backpackCount <= 0) {
      showToast('Votre sac à dos est vide ! Récoltez des plants puis revenez vendre.', 'merchant');
      return;
    }
    const soldCount = gameState.backpackCount;
    const earned = Math.round(gameState.backpackValue);
    gameState.backpackCount = 0;
    gameState.backpackValue = 0;
    gameState.money += earned;
    gameState.totalEarned += earned;

    updateMoneyUI();
    updateBackpackUI();
    spawnMoneyPopup(earned);
    sound.playSell();
    showToast(`Vendu ${soldCount} récoltes pour +${formatMoney(earned)} !`, 'coin');
  }

  function getIslandCounts(islandId) {
    let total = 0, cut = 0;
    const bucket = cropBuckets[islandId];
    if (!bucket) return { total: 0, cut: 0 };
    for (let i = 0; i < bucket.length; i++) {
      total++;
      if (bucket[i].everCut) cut++;
    }
    return { total, cut };
  }

  function detectCurrentIslandId() {
    const cell = surfaceMap.get(keyXZ(Math.round(player.x), Math.round(player.z)));
    if (cell && cell.islandId >= 1) return cell.islandId;
    let bestId = 1, bestDist = Infinity;
    ISLANDS.forEach((isl) => {
      if (!gameState.unlockedIslands.has(isl.id)) return;
      const d = Math.hypot(player.x - isl.cx, player.z - isl.cz);
      if (d < bestDist) { bestDist = d; bestId = isl.id; }
    });
    return bestId;
  }

  function updateProgressUI() {
    const currentId = detectCurrentIslandId();
    // Si l'île courante est finie à 100% et la suivante est débloquée, affiche la suivante ou garde la courante
    let displayId = currentId;
    if (gameState.completedIslands.has(currentId) && currentId < ISLANDS.length && gameState.unlockedIslands.has(currentId + 1)) {
      displayId = currentId + 1;
    }
    gameState.activeIslandView = displayId;

    const isl = ISLANDS[displayId - 1];
    const { total, cut } = getIslandCounts(displayId);
    const pct = total > 0 ? (cut / total) * 100 : 100;

    dom.islandTitle.innerHTML = `${ICONS[isl.icon]}<span>Île n°${isl.id} : ${isl.name}</span>`;
    if (displayId < ISLANDS.length) {
      dom.islandHint.textContent = pct >= 100
        ? `Île n°${displayId} terminée ! Traversez le pont vers l’Île n°${displayId + 1} !`
        : `${isl.cropLabel} (${isl.value} $ / unité) — Encore ${total - cut} à récolter pour l’Île n°${displayId + 1}`;
    } else {
      dom.islandHint.textContent = pct >= 100
        ? `Toutes les îles de l’archipel céleste ont été récoltées à 100 % !`
        : `${isl.cropLabel} (${isl.value} $ / unité) — Encore ${total - cut} à récolter`;
    }

    dom.progressNumbers.textContent = `${cut} / ${total} (${pct.toFixed(1)}%)`;
    dom.progressFill.style.width = `${pct.toFixed(2)}%`;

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
        <span class="slot-icon">${ICONS[tool.id]}</span>
        <span class="slot-price">${owned ? (active ? 'Actif' : 'Prêt') : `${tool.price}$`}</span>
      `;
      slot.addEventListener('click', () => {
        if (owned) { equipTool(idx); requestLock(); }
        else toggleShop(true);
      });
      dom.hotbar.appendChild(slot);
    });
  }

  function equipTool(idx) {
    gameState.activeToolIndex = idx;
    const t = TOOLS[idx];
    if (!t.isPlaceable) gameState.lastHarvestToolIndex = idx;
    dom.activeToolIcon.innerHTML = ICONS[t.id];
    dom.activeToolName.textContent = t.name;
    player.eyeHeight = (t.id === 'tractor' || t.id === 'harvester') ? 2.05 : 1.65;
    updateViewmodelVisibility();
    updateTentPreview();
    renderHotbar();
  }

  function tryHarvest(isAuto) {
    if (player.cutCooldown > 0) return;
    const tool = TOOLS[gameState.activeToolIndex];
    if (tool.isPlaceable) return;
    if (isAuto && !tool.autoMow) return;

    const cap = getBackpackCapacity();
    const spaceLeft = cap - gameState.backpackCount;
    if (spaceLeft <= 0) {
      if (!isAuto) {
        player.swingAnim = 0.5;
        player.cutCooldown = tool.cooldown;
      }
      if (player.fullBagToastCooldown <= 0) {
        sound.playFullBag();
        showToast(`Sac à dos plein (${cap}/${cap}) ! Ramenez vos récoltes au marchand au centre.`, 'backpack');
        player.fullBagToastCooldown = 2.8;
      }
      return;
    }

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
      const dx = g.x - hitX, dz = g.z - hitZ;
      const dSq = dx * dx + dz * dz;
      if (dSq <= rSq) candidates.push({ index: i, dSq });
    }

    if (!isAuto) {
      player.swingAnim = 1.0;
      player.cutCooldown = tool.cooldown;
    }
    if (candidates.length === 0) return;

    candidates.sort((a, b) => a.dSq - b.dSq);
    const toCut = candidates.slice(0, Math.min(tool.maxCut, spaceLeft));
    player.cutCooldown = tool.cooldown;

    const bladeMult = 1 + gameState.upgradeLevels.blades * 0.35;
    let bagValueAdded = 0;
    const touchedIslands = new Set();

    for (let k = 0; k < toCut.length; k++) {
      const g = grassTufts[toCut[k].index];
      const firstTime = !g.everCut;
      g.cut = true;
      g.everCut = true;
      g.animCut = 0.99;
      g.regrowTimer = 26 + Math.random() * 18;

      const isl = ISLANDS[g.islandId - 1];
      bagValueAdded += isl.value * tool.valueBonus * bladeMult;
      touchedIslands.add(g.islandId);

      spawnGrassBurst(g.x, g.y, g.z, g.islandId);

      const cell = surfaceMap.get(g.cellKey);
      if (cell) {
        cell.cutTufts = Math.min(cell.totalTufts, cell.cutTufts + 1);
        if (firstTime) cell.everCutTufts = Math.min(cell.totalTufts, cell.everCutTufts + 1);
        if (cell.cutTufts >= cell.totalTufts) setCellSoilState(cell, true);
      }
    }

    gameState.backpackCount += toCut.length;
    gameState.backpackValue += Math.round(bagValueAdded);
    gameState.totalCutAllTime += toCut.length;

    updateBackpackUI();
    sound.playCut(toCut.length);

    if (gameState.backpackCount >= cap) {
      showToast(`Sac à dos rempli (${cap}/${cap}) ! Vendez au marchand au centre de l'île.`, 'backpack');
      player.fullBagToastCooldown = 3.0;
    }

    dom.crosshairRing.classList.add('active');
    dom.screenFx.classList.add('cut-flash');
    setTimeout(() => {
      dom.crosshairRing.classList.remove('active');
      dom.screenFx.classList.remove('cut-flash');
    }, 95);

    updateProgressUI();

    touchedIslands.forEach((islId) => {
      if (!gameState.completedIslands.has(islId)) {
        const c = getIslandCounts(islId);
        if (c.cut >= c.total) completeIsland(islId);
      }
    });
  }

  function completeIsland(islId) {
    const isl = ISLANDS[islId - 1];
    gameState.completedIslands.add(islId);
    gameState.money += isl.bonus;
    gameState.totalEarned += isl.bonus;
    updateMoneyUI();
    sound.playFanfare();
    sound.updateEngine(false, 0, false);

    gameState.victoryOpen = true;
    if (document.pointerLockElement) document.exitPointerLock();

    if (islId < ISLANDS.length) {
      const nextIsl = ISLANDS[islId];
      gameState.unlockedIslands.add(nextIsl.id);
      gameState.pendingTeleportIslandId = nextIsl.id;
      const bridge = bridgeEntries.find(b => b.cfg.fromId === islId);
      if (bridge) activateBridge(bridge);

      dom.victoryTitle.textContent = `ÎLE N°${islId} COMPLÉTÉE À 100 % !`;
      dom.victoryDesc.textContent =
        `Bravo ! Vous avez récolté tout (${isl.cropLabel}) de ${isl.name}. Le pont vers l’Île n°${nextIsl.id} (${nextIsl.name} — ${nextIsl.cropLabel}) vient d’apparaître (+${formatMoney(isl.bonus)} de prime) !`;
      dom.btnTeleportIsland2.textContent = `Aller sur l'Île n°${nextIsl.id} (${nextIsl.name})`;
      dom.btnTeleportIsland2.classList.remove('hidden');
    } else {
      dom.victoryTitle.textContent = 'MAÎTRE DE L’ARCHIPEL CÉLESTE !';
      dom.victoryDesc.textContent =
        `Incroyable ! Toutes les 6 îles volantes ont été récoltées à 100 % (+${formatMoney(isl.bonus)} de prime finale) !`;
      dom.btnTeleportIsland2.classList.add('hidden');
    }

    dom.victoryStats.innerHTML = `
      <div class="v-stat">Total récoltes<strong>${gameState.totalCutAllTime}</strong></div>
      <div class="v-stat">Richesse totale<strong>${formatMoney(gameState.totalEarned)}</strong></div>
    `;
    dom.victoryModal.classList.remove('hidden');
    updateProgressUI();
  }

  function triggerRadar() {
    gameState.radarTimer = 6.0;
    const isl = ISLANDS[gameState.activeIslandView - 1];
    showToast(`Radar activé : les derniers plants (${isl.cropName}) brillent sur la carte et dans le ciel !`, 'radar');
  }

  // ==================== BOUTIQUE ====================
  function getUpgradePrice(up, lvl) {
    if (up.id === 'backpack') return BACKPACK_PRICES[lvl] || 99999;
    return Math.round(up.basePrice * Math.pow(up.priceMult, lvl));
  }

  function renderShop() {
    updateMoneyUI();
    dom.shopToolsList.innerHTML = '';
    TOOLS.forEach((tool, idx) => {
      const owned = gameState.ownedTools.has(tool.id);
      const equipped = idx === gameState.activeToolIndex;
      const canBuy = gameState.money >= tool.price;

      let btnClass = 'disabled', btnText = formatMoney(tool.price);
      if (equipped) { btnClass = 'equipped'; btnText = 'Équipé'; }
      else if (owned) { btnClass = 'equip'; btnText = 'Équiper'; }
      else if (canBuy) { btnClass = 'buyable'; btnText = `Acheter (${formatMoney(tool.price)})`; }

      const row = document.createElement('div');
      row.className = `shop-item ${equipped ? 'equipped' : ''}`;
      row.innerHTML = `
        <div class="shop-item-icon">${ICONS[tool.id]}</div>
        <div class="shop-item-info">
          <div class="shop-item-title">${tool.name}</div>
          <div class="shop-item-desc">${tool.desc}</div>
          <div class="shop-item-stats">${tool.isPlaceable ? 'Campement • Pose avec prévisualisation • Passer la nuit' : `Rayon ${tool.radius}m • ${tool.autoMow ? 'Récolte AUTO' : `Max ${tool.maxCut}/coup`} • Vitesse x${tool.speedMult}`}</div>
        </div>
        <button class="shop-buy-btn ${btnClass}">${btnText}</button>
      `;

      row.querySelector('button').addEventListener('click', () => {
        if (equipped) return;
        if (owned) { equipTool(idx); renderShop(); return; }
        if (gameState.money >= tool.price) {
          gameState.money -= tool.price;
          gameState.ownedTools.add(tool.id);
          equipTool(idx);
          sound.playBuy();
          renderShop();
          showToast(`${tool.name} acheté et équipé !`, 'check');
        }
      });
      dom.shopToolsList.appendChild(row);
    });

    dom.shopUpgradesList.innerHTML = '';
    UPGRADES.forEach((up) => {
      const lvl = gameState.upgradeLevels[up.id];
      const maxed = lvl >= up.maxLevel;
      const price = getUpgradePrice(up, lvl);
      const canBuy = !maxed && gameState.money >= price;

      const extraStat = up.id === 'backpack'
        ? `<div class="shop-item-stats">Capacité actuelle : ${BACKPACK_CAPACITIES[lvl]}${!maxed ? ` -> ${BACKPACK_CAPACITIES[lvl + 1]}` : ' (MAX)'}</div>`
        : '';

      const row = document.createElement('div');
      row.className = 'shop-item';
      row.innerHTML = `
        <div class="shop-item-icon">${ICONS[up.id]}</div>
        <div class="shop-item-info">
          <div class="shop-item-title">${up.name} (Niv. ${lvl}/${up.maxLevel})</div>
          <div class="shop-item-desc">${up.desc}</div>
          ${extraStat}
        </div>
        <button class="shop-buy-btn ${maxed ? 'equipped' : (canBuy ? 'buyable' : 'disabled')}">
          ${maxed ? 'MAX' : formatMoney(price)}
        </button>
      `;

      row.querySelector('button').addEventListener('click', () => {
        if (maxed || gameState.money < price) return;
        gameState.money -= price;
        gameState.upgradeLevels[up.id]++;
        sound.playBuy();
        updateBackpackUI();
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
      if (!gameState.gamepadMode) requestLock();
    }
  }

  // ==================== MINI-MAP DYNAMIQUE ORIENTÉE (N / S / O / E) ====================
  function drawMinimap(time) {
    const ctx = minimapCtx;
    const size = dom.minimapCanvas.width;
    const cx = size / 2, cy = size / 2;
    const radius = size / 2 - 4;
    const scale = 3.25;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();

    const bgGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius);
    bgGrad.addColorStop(0, '#13283d');
    bgGrad.addColorStop(1, '#091420');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    const cosY = Math.cos(player.yaw);
    const sinY = Math.sin(player.yaw);
    const toMini = (wx, wz) => {
      const dx = wx - player.x, dz = wz - player.z;
      return [cx + (dx * cosY - dz * sinY) * scale, cy + (dx * sinY + dz * cosY) * scale];
    };

    surfaceMap.forEach((cell) => {
      if (cell.islandId >= 1 && !gameState.unlockedIslands.has(cell.islandId)) return;
      const [mx, my] = toMini(cell.x, cell.z);
      if (mx < -8 || mx > size + 8 || my < -8 || my > size + 8) return;

      if (cell.type === 'water') ctx.fillStyle = '#38bdf8';
      else if (cell.type === 'bridge') ctx.fillStyle = '#e6b87d';
      else if (cell.type === 'tree') ctx.fillStyle = '#1f5e36';
      else if (cell.type === 'plaza') ctx.fillStyle = '#b99d73';
      else if (cell.cutTufts >= cell.totalTufts) ctx.fillStyle = '#7a5536';
      else if (cell.everCutTufts >= cell.totalTufts) ctx.fillStyle = '#47945c';
      else {
        const mapCols = ['', '#26c96e', '#f0c43d', '#9ef069', '#b57aff', '#2ee58a', '#ffd13b'];
        ctx.fillStyle = mapCols[cell.islandId] || '#26c96e';
      }
      ctx.fillRect(mx - scale * 0.52, my - scale * 0.52, scale * 1.04, scale * 1.04);
    });

    // Radar des plants non coupés restants
    const activeCount = getIslandCounts(gameState.activeIslandView);
    const rem = activeCount.total - activeCount.cut;
    if (rem > 0 && (rem <= 20 || gameState.radarTimer > 0)) {
      const pulse = 2.4 + Math.sin(time * 8) * 0.9;
      ctx.fillStyle = '#ffe066';
      const bucket = cropBuckets[gameState.activeIslandView];
      for (let i = 0; i < bucket.length; i++) {
        const g = bucket[i];
        if (g.everCut) continue;
        const [mx, my] = toMini(g.x, g.z);
        ctx.beginPath();
        ctx.arc(mx, my, pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Marqueurs Marchands (losange or/cyan au centre de chaque île débloquée)
    merchants.forEach((m) => {
      if (!gameState.unlockedIslands.has(m.islandId)) return;
      const [mx, my] = toMini(m.x, m.z);
      ctx.beginPath();
      ctx.moveTo(mx, my - 5.5);
      ctx.lineTo(mx + 5.5, my);
      ctx.lineTo(mx, my + 5.5);
      ctx.lineTo(mx - 5.5, my);
      ctx.closePath();
      ctx.fillStyle = gameState.backpackCount >= getBackpackCapacity() ? '#ff5d6c' : '#4cc9f0';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // Marqueur Tente posée
    if (tentState.placed) {
      const [tx, ty] = toMini(tentState.x, tentState.z);
      ctx.beginPath();
      ctx.moveTo(tx, ty - 5);
      ctx.lineTo(tx + 5, ty + 4);
      ctx.lineTo(tx - 5, ty + 4);
      ctx.closePath();
      ctx.fillStyle = '#ffd15c';
      ctx.fill();
      ctx.strokeStyle = '#091420';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 42, -Math.PI / 2 - 0.52, -Math.PI / 2 + 0.52);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.13)';
    ctx.fill();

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

    ctx.beginPath();
    ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();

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
      const lx = cx + rx * ringR, ly = cy + ry * ringR;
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

    let deg = Math.round(((-player.yaw * 180) / Math.PI) % 360);
    if (deg < 0) deg += 360;
    const dirs = ['NORD', 'N-E', 'EST', 'S-E', 'SUD', 'S-O', 'OUEST', 'N-O'];
    dom.minimapHeading.textContent = `${dirs[Math.round(deg / 45) % 8]} ${deg}°`;
  }

  // ==================== MOUVEMENT & COLLISIONS ====================
  function getGroundHeightAt(wx, wz) {
    const cell = surfaceMap.get(keyXZ(Math.round(wx), Math.round(wz)));
    return cell ? cell.topY + 0.5 : null;
  }

  function isBlockedAt(wx, wy, wz) {
    const gx = Math.round(wx), gz = Math.round(wz);
    const gy = Math.floor(wy + 0.6);
    if (solidSet.has(keyXYZ(gx, gy, gz)) || solidSet.has(keyXYZ(gx, gy + 1, gz))) return true;
    const groundY = getGroundHeightAt(wx, wz);
    if (groundY !== null && groundY - wy > 1.15) return true;
    return false;
  }

  function updatePlayer(dt) {
    if (player.fullBagToastCooldown > 0) player.fullBagToastCooldown = Math.max(0, player.fullBagToastCooldown - dt);

    const tool = TOOLS[gameState.activeToolIndex];
    const bootMult = 1 + gameState.upgradeLevels.boots * 0.16;
    const actionActive = mouseDown || padInput.mow;
    const boosting = tool.autoMow && actionActive;
    const speed = 6.2 * tool.speedMult * bootMult * (boosting ? 1.38 : 1.0);

    let moveF = padInput.moveF, moveR = padInput.moveR;
    if (keys['KeyW'] || keys['KeyZ'] || keys['ArrowUp']) moveF += 1;
    if (keys['KeyS'] || keys['ArrowDown']) moveF -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) moveR += 1;
    if (keys['KeyA'] || keys['KeyQ'] || keys['ArrowLeft']) moveR -= 1;

    const fX = -Math.sin(player.yaw), fZ = -Math.cos(player.yaw);
    const rX = Math.cos(player.yaw), rZ = -Math.sin(player.yaw);
    let wishX = fX * moveF + rX * moveR;
    let wishZ = fZ * moveF + rZ * moveR;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 1.0) { wishX /= wishLen; wishZ /= wishLen; }

    const accel = player.onGround ? 14.0 : 5.0;
    player.vx += (wishX * speed - player.vx) * Math.min(1, accel * dt);
    player.vz += (wishZ * speed - player.vz) * Math.min(1, accel * dt);

    if ((keys['Space'] || padInput.jump) && player.onGround) {
      player.vy = 7.4 + gameState.upgradeLevels.boots * 0.42;
      player.onGround = false;
      sound.playJump();
    }

    player.vy -= 21.0 * dt;

    const nextX = player.x + player.vx * dt;
    if (!isBlockedAt(nextX, player.y, player.z)) player.x = nextX;
    else player.vx = 0;

    const nextZ = player.z + player.vz * dt;
    if (!isBlockedAt(player.x, player.y, nextZ)) player.z = nextZ;
    else player.vz = 0;

    player.y += player.vy * dt;
    const groundY = getGroundHeightAt(player.x, player.z);
    if (groundY !== null && player.y <= groundY && player.y >= groundY - 1.35 && player.vy <= 0.5) {
      player.y = groundY;
      player.vy = 0;
      player.onGround = true;
    } else if (groundY !== null && player.y < groundY && groundY - player.y <= 1.15) {
      player.y = THREE.MathUtils.lerp(player.y, groundY, Math.min(1, dt * 18));
      player.vy = Math.max(0, player.vy);
      player.onGround = true;
    } else {
      player.onGround = false;
    }

    // Sécurité vide céleste : ramène sur l'île actuelle la plus proche
    if (player.y < -14) {
      const curIsl = ISLANDS[detectCurrentIslandId() - 1] || ISLANDS[0];
      player.x = curIsl.cx + curIsl.spawnOffset[0];
      player.y = 3.5;
      player.z = curIsl.cz + curIsl.spawnOffset[1];
      player.vx = 0; player.vy = 0; player.vz = 0;
      showToast('Porté par les vents célestes vers votre île !', 'wind');
    }

    if (player.cutCooldown > 0) player.cutCooldown = Math.max(0, player.cutCooldown - dt);
    if (tool.autoMow) tryHarvest(true);
    else if (actionActive && tool.holdCut) tryHarvest(false);

    const horizSpd = Math.hypot(player.vx, player.vz);
    sound.updateEngine(tool.autoMow && gameState.started && !gameState.paused && !gameState.shopOpen, Math.min(1, horizSpd / 12), boosting);

    if (player.onGround && horizSpd > 0.4) player.bobPhase += dt * (tool.autoMow ? 16 : 9.5);
    const bobOffset = Math.sin(player.bobPhase) * (tool.autoMow ? 0.025 : 0.045) * Math.min(1, horizSpd / 5);

    camera.position.set(player.x, player.y + player.eyeHeight + bobOffset, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

    if (player.swingAnim > 0) player.swingAnim = Math.max(0, player.swingAnim - dt * 5.2);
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
        activeVm.userData.head.rotation.y += dt * (actionActive ? 28 : 5);
        activeVm.position.set(0, Math.sin(player.bobPhase * 1.4) * 0.012, actionActive ? -0.08 : 0);
      } else if (tool.id === 'tractor' || tool.id === 'harvester') {
        const wg = activeVm.userData.wheelGroup;
        if (wg) wg.rotation.z = THREE.MathUtils.lerp(wg.rotation.z, -moveR * 0.42, dt * 10);
        if (activeVm.userData.reel) activeVm.userData.reel.rotation.x += dt * 14;
        activeVm.position.y = Math.sin(performance.now() * 0.05) * 0.004;
      } else if (tool.id === 'tent') {
        activeVm.position.set(0, Math.sin(player.bobPhase) * 0.015, 0);
      }
    }

    const snapX = Math.round(player.x), snapZ = Math.round(player.z);
    sunLight.target.position.set(snapX, 0, snapZ);
    sunLight.position.set(snapX + activeLightDir.x * 75, activeLightDir.y * 75, snapZ + activeLightDir.z * 75);

    // Met à jour la barre si le joueur traverse vers une autre île
    const stoodId = detectCurrentIslandId();
    if (stoodId !== gameState.activeIslandView && gameState.unlockedIslands.has(stoodId)) {
      updateProgressUI();
    }

    // Prompts contextuels : Marchand -> Tente -> Pose de tente
    const nearMerchant = getNearestMerchant();
    if (nearMerchant) {
      dom.interactPrompt.classList.remove('hidden');
      if (gameState.backpackCount > 0) {
        dom.interactPrompt.innerHTML = `${ICONS.coin}<span>[E] / [X] Tout vendre au marchand (+${formatMoney(gameState.backpackValue)})</span>`;
      } else {
        dom.interactPrompt.innerHTML = `${ICONS.merchant}<span>Marchand • Ramenez vos récoltes pour les vendre ici</span>`;
      }
    } else if (isNearPlacedTent()) {
      dom.interactPrompt.classList.remove('hidden');
      if (isSleepTime()) {
        dom.interactPrompt.innerHTML = `${ICONS.moon}<span>[E] Dormir pour passer la nuit • [F] Ranger</span>`;
      } else {
        dom.interactPrompt.innerHTML = `${ICONS.sun}<span>Petite Tente • Dormir la nuit • [F] Ranger</span>`;
      }
    } else if (tool.id === 'tent') {
      dom.interactPrompt.classList.remove('hidden');
      dom.interactPrompt.innerHTML = tentState.previewValid
        ? `${ICONS.check}<span>Clic gauche / RT : Poser la tente ici</span>`
        : `${ICONS.lock}<span>Visez un terrain libre de l'île pour poser</span>`;
    } else {
      dom.interactPrompt.classList.add('hidden');
    }
  }

  // ==================== ÉVÉNEMENTS UI MENU & MODALES ====================
  document.querySelectorAll('.capital-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.init();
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
    gameState.backpackCount = 0;
    gameState.backpackValue = 0;
    gameState.ownedTools = new Set(['hands']);
    gameState.activeToolIndex = 0;
    gameState.lastHarvestToolIndex = 0;
    gameState.upgradeLevels = { backpack: 0, blades: 0, boots: 0 };
    gameState.unlockedIslands = new Set([1]);
    gameState.completedIslands = new Set();
    gameState.activeIslandView = 1;
    gameState.elapsedSeconds = 0;
    gameState.dayTime = 0.31;
    gameState.sleeping = false;

    tentState.placed = false;
    placedTentGroup.visible = false;
    tentPreviewGroup.visible = false;
    tentLight.intensity = 0;
    dom.interactPrompt.classList.add('hidden');

    resetAllBridges();

    grassTufts.forEach((g) => {
      g.cut = false;
      g.everCut = false;
      g.regrowTimer = 0;
      g.animCut = 1.0;
      dummy.position.set(g.x, g.y, g.z);
      dummy.rotation.set(0, g.rotY, 0);
      dummy.scale.set(g.scale, g.scale, g.scale);
      dummy.updateMatrix();
      cropMeshes[g.islandId].setMatrixAt(g.instIdx, dummy.matrix);
    });
    for (let id = 1; id <= 6; id++) cropMeshes[id].instanceMatrix.needsUpdate = true;

    surfaceMap.forEach((cell) => {
      cell.cutTufts = 0;
      cell.everCutTufts = 0;
      if (cell.blockIdx >= 0) setCellSoilState(cell, false);
    });

    player.x = -4; player.y = 2.5; player.z = 2;
    player.vx = 0; player.vy = 0; player.vz = 0;
    player.yaw = -Math.PI * 0.35; player.pitch = -0.12;

    dom.startMenu.classList.add('hidden');
    dom.pauseModal.classList.add('hidden');
    dom.victoryModal.classList.add('hidden');
    dom.hud.classList.remove('hidden');

    equipTool(0);
    updateMoneyUI();
    updateBackpackUI();
    updateProgressUI();
    updateMuteButtonUI();
    if (!gameState.gamepadMode) requestLock();

    if (gameState.startingMoney >= 1500) {
      showToast('1 500 $ en poche ! Achetez le Tracteur [B], récoltez et vendez au marchand central !', 'tractor');
    } else {
      showToast('Récoltez l’herbe dans votre sac à dos puis vendez-la au marchand central [E] !', 'backpack');
    }
  }

  dom.btnStartGame.addEventListener('click', startNewGame);
  dom.btnOpenShop.addEventListener('click', () => toggleShop(true));
  dom.btnCloseShop.addEventListener('click', () => toggleShop(false));
  dom.btnRadar.addEventListener('click', triggerRadar);

  function updateMuteButtonUI() {
    dom.btnMute.innerHTML = sound.muted ? `${ICONS.soundOff}<span>Muet</span>` : `${ICONS.soundOn}<span>Son</span>`;
  }
  updateMuteButtonUI();

  function toggleMute() {
    sound.setMuted(!sound.muted);
    updateMuteButtonUI();
  }
  dom.btnMute.addEventListener('click', toggleMute);
  dom.btnResume.addEventListener('click', () => togglePauseMenu(false));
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
    const targetIsl = ISLANDS[gameState.pendingTeleportIslandId - 1];
    if (targetIsl) {
      player.x = targetIsl.cx + targetIsl.spawnOffset[0];
      player.y = 2.5;
      player.z = targetIsl.cz + targetIsl.spawnOffset[1];
      player.yaw = Math.atan2(-(targetIsl.cx - player.x), -(targetIsl.cz - player.z));
      gameState.activeIslandView = targetIsl.id;
      updateProgressUI();
      showToast(`Bienvenue sur l’Île n°${targetIsl.id} : ${targetIsl.name} !`, targetIsl.icon);
    }
    if (!gameState.gamepadMode) requestLock();
  });

  dom.btnVictoryContinue.addEventListener('click', () => {
    gameState.victoryOpen = false;
    dom.victoryModal.classList.add('hidden');
    if (!gameState.gamepadMode) requestLock();
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ==================== SUPPORT MANETTE ====================
  function applyDeadzone(v, dz = 0.16) {
    if (Math.abs(v) < dz) return 0;
    return ((Math.abs(v) - dz) / (1 - dz)) * Math.sign(v);
  }

  function pollGamepad(dt) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) { pad = pads[i]; break; }
    }
    if (!pad) {
      if (padInput.connected) { padInput.connected = false; dom.gamepadBadge.classList.add('hidden'); }
      padInput.moveF = 0; padInput.moveR = 0; padInput.mow = false; padInput.jump = false;
      return;
    }
    if (!padInput.connected) { padInput.connected = true; dom.gamepadBadge.classList.remove('hidden'); }

    const isBtnDown = (i) => { const b = pad.buttons[i]; return Boolean(b && (b.pressed || b.value > 0.35)); };
    const justPressed = (i) => isBtnDown(i) && !padInput.prevButtons[i];

    const lx = applyDeadzone(pad.axes[0] || 0);
    const ly = applyDeadzone(pad.axes[1] || 0);
    const rx = applyDeadzone(pad.axes[2] || 0);
    const ry = applyDeadzone(pad.axes[3] || 0);

    if (Math.abs(lx) > 0.1 || Math.abs(ly) > 0.1 || Math.abs(rx) > 0.1 || Math.abs(ry) > 0.1 ||
      isBtnDown(0) || isBtnDown(7) || isBtnDown(2) || isBtnDown(9)) {
      gameState.gamepadMode = true;
    }

    if (!gameState.started) {
      const capBtns = Array.from(document.querySelectorAll('.capital-option'));
      const curIdx = capBtns.findIndex(b => b.classList.contains('selected'));
      if (justPressed(14)) capBtns[(curIdx - 1 + capBtns.length) % capBtns.length].click();
      else if (justPressed(15)) capBtns[(curIdx + 1) % capBtns.length].click();
      else if (justPressed(0) || justPressed(9)) { gameState.gamepadMode = true; startNewGame(); }
    } else if (gameState.victoryOpen) {
      if (justPressed(0) && !dom.btnTeleportIsland2.classList.contains('hidden')) dom.btnTeleportIsland2.click();
      else if (justPressed(1) || justPressed(0)) dom.btnVictoryContinue.click();
    } else if (gameState.shopOpen) {
      if (justPressed(3) || justPressed(1) || justPressed(9)) toggleShop(false);
    } else if (gameState.paused) {
      if (justPressed(9) || justPressed(1) || justPressed(0)) togglePauseMenu(false);
    } else {
      if (justPressed(9)) togglePauseMenu(true);
      else if (justPressed(3)) toggleShop(true);
      else if (justPressed(4)) cycleOwnedTool(-1);
      else if (justPressed(5)) cycleOwnedTool(1);
      else if (justPressed(12)) triggerRadar();
      else if (justPressed(13)) toggleMute();

      padInput.moveR = lx;
      padInput.moveF = -ly;
      padInput.jump = isBtnDown(0);
      const activeTool = TOOLS[gameState.activeToolIndex];
      padInput.mow = !activeTool.isPlaceable && (isBtnDown(7) || isBtnDown(2));

      if (justPressed(2) && getNearestMerchant()) {
        sound.init();
        sellToMerchant();
      } else if (justPressed(2) && isNearPlacedTent()) {
        sound.init();
        sleepInTent();
      } else if (justPressed(7) || justPressed(2)) {
        sound.init();
        if (activeTool.isPlaceable) placeTent();
        else tryHarvest(false);
      }

      const lookSpeed = 2.4 * gameState.padSensitivity;
      player.yaw -= rx * Math.abs(rx) * lookSpeed * dt;
      player.pitch = Math.max(-1.42, Math.min(1.42, player.pitch - ry * Math.abs(ry) * lookSpeed * 0.8 * dt));
    }

    for (let i = 0; i < pad.buttons.length; i++) padInput.prevButtons[i] = isBtnDown(i);
  }

  // ==================== CYCLE JOUR-NUIT AUTOMATIQUE ====================
  const fogDayCol = new THREE.Color(0x98ccf0);
  const fogTwilightCol = new THREE.Color(0xd99174);
  const fogNightCol = new THREE.Color(0x0d1729);
  const cloudDayCol = new THREE.Color(0xf6fbff);
  const cloudTwilightCol = new THREE.Color(0xffc79e);
  const cloudNightCol = new THREE.Color(0x3a4a68);
  const sunDayCol = new THREE.Color(0xfff4de);
  const sunTwilightCol = new THREE.Color(0xff9b54);
  const moonCol = new THREE.Color(0x7aa4ff);
  const hemiSkyDay = new THREE.Color(0xaee2ff);
  const hemiSkyNight = new THREE.Color(0x1f3054);
  const hemiGroundDay = new THREE.Color(0x3b4d2b);
  const hemiGroundNight = new THREE.Color(0x101824);

  function updateDayNightCycle(dt) {
    if (gameState.started && !gameState.paused && !gameState.shopOpen && !gameState.victoryOpen && !gameState.sleeping) {
      gameState.dayTime = (gameState.dayTime + dt / DAY_CYCLE_SECONDS) % 1.0;
    }

    const theta = (gameState.dayTime - 0.25) * Math.PI * 2;
    sunDir.set(Math.cos(theta), Math.sin(theta), -0.32).normalize();
    const sunElev = sunDir.y;
    const dayFactor = THREE.MathUtils.smoothstep(sunElev, -0.14, 0.24);
    const twilight = Math.exp(-Math.pow((sunElev - 0.02) / 0.16, 2));

    skyMat.uniforms.uDayFactor.value = dayFactor;
    skyMat.uniforms.uTwilight.value = twilight;

    if (sunElev >= -0.05) {
      activeLightDir.copy(sunDir);
      sunLight.color.copy(sunDayCol).lerp(sunTwilightCol, twilight * 0.72);
      sunLight.intensity = 0.35 + dayFactor * 1.15;
    } else {
      activeLightDir.copy(sunDir).negate();
      sunLight.color.copy(moonCol);
      sunLight.intensity = 0.32;
    }
    if (activeLightDir.y < 0.18) { activeLightDir.y = 0.18; activeLightDir.normalize(); }

    hemiLight.color.copy(hemiSkyNight).lerp(hemiSkyDay, dayFactor);
    hemiLight.groundColor.copy(hemiGroundNight).lerp(hemiGroundDay, dayFactor);
    hemiLight.intensity = 0.38 + dayFactor * 0.44;

    scene.fog.color.copy(fogNightCol).lerp(fogDayCol, dayFactor).lerp(fogTwilightCol, twilight * 0.52);
    cloudMat.color.copy(cloudNightCol).lerp(cloudDayCol, dayFactor).lerp(cloudTwilightCol, twilight * 0.55);

    const nightGlow = 1.0 - dayFactor;
    haloMat.opacity = 0.32 + nightGlow * 0.62;
    tentLight.intensity = tentState.placed ? (0.45 + nightGlow * 1.85) : 0;

    const totalMins = Math.floor(gameState.dayTime * 24 * 60) % 1440;
    const hh = String(Math.floor(totalMins / 60)).padStart(2, '0');
    const mm = String(totalMins % 60).padStart(2, '0');
    const sleepingWindow = isSleepTime();
    const phase = sleepingWindow ? 'Nuit' : (twilight > 0.38 ? 'Crépuscule' : 'Jour');
    dom.timeBadge.innerHTML = `${sleepingWindow ? ICONS.moon : ICONS.sun}<span>${hh}:${mm} • ${phase}</span>`;

    let duck = 1.0;
    if (!gameState.started) duck = 0.45;
    else if (gameState.sleeping) duck = 0.15;
    else if (gameState.paused || gameState.shopOpen) duck = 0.42;
    sound.updateMusic(dayFactor, duck);
  }

  // ==================== BOUCLE PRINCIPALE 60 FPS ====================
  let lastTime = performance.now();
  let fpsFrames = 0;
  let fpsAccum = 0;

  function animate(now) {
    requestAnimationFrame(animate);

    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const tSec = now * 0.001;

    pollGamepad(dt);
    updateDayNightCycle(dt);

    fpsFrames++;
    fpsAccum += dt;
    if (fpsAccum >= 0.4) {
      dom.fpsBadge.textContent = `${Math.round(fpsFrames / fpsAccum)} FPS`;
      fpsFrames = 0;
      fpsAccum = 0;
    }

    skyMat.uniforms.uTime.value = tSec;
    grassUniforms.uTime.value = tSec;
    grassUniforms.uPlayerPos.value.set(player.x, player.y, player.z);
    textures.water.offset.x = (tSec * 0.04) % 1;
    textures.water.offset.y = (tSec * 0.025) % 1;

    for (let i = 0; i < cloudCount; i++) {
      const c = cloudData[i];
      c.cx += c.speed * dt;
      if (c.cx > 110) c.cx = -95;
      dummy.position.set(c.cx, c.cy, c.cz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(c.sx, c.sy, c.sz);
      dummy.updateMatrix();
      cloudInst.setMatrixAt(i, dummy.matrix);
    }
    cloudInst.instanceMatrix.needsUpdate = true;

    // Animation marchands PNJ (respiration + orientation vers le joueur)
    for (let i = 0; i < merchants.length; i++) {
      const m = merchants[i];
      m.bodyGroup.position.y = Math.sin(tSec * 2.4 + i) * 0.04;
      const dist = Math.hypot(player.x - m.x, player.z - m.z);
      if (dist < 8.5) {
        const targetAng = Math.atan2(player.x - m.x, player.z - m.z);
        m.bodyGroup.rotation.y = THREE.MathUtils.lerp(m.bodyGroup.rotation.y, targetAng, dt * 6);
      }
      m.ring.material.opacity = 0.35 + Math.sin(tSec * 3 + i) * 0.18;
    }

    // Réduction / repousse des 6 cultures sans affecter la barre de progression
    const dirtyFlags = [false, false, false, false, false, false, false];
    for (let i = 0; i < grassTufts.length; i++) {
      const g = grassTufts[i];
      if (g.cut) {
        if (g.animCut > 0) {
          g.animCut = Math.max(0, g.animCut - dt * 11.0);
          const s = g.scale * g.animCut;
          dummy.position.set(g.x, g.y, g.z);
          dummy.rotation.set(0, g.rotY, 0);
          dummy.scale.set(s, s, s);
          dummy.updateMatrix();
          cropMeshes[g.islandId].setMatrixAt(g.instIdx, dummy.matrix);
          dirtyFlags[g.islandId] = true;
        } else if (gameState.started && !gameState.paused && !gameState.shopOpen && g.regrowTimer > 0) {
          const nearPlayer = Math.hypot(g.x - player.x, g.z - player.z) < 1.6;
          if (!nearPlayer) {
            g.regrowTimer -= dt;
            if (g.regrowTimer <= 0) {
              g.cut = false;
              g.animCut = 0.05;
              const cell = surfaceMap.get(g.cellKey);
              if (cell) {
                cell.cutTufts = Math.max(0, cell.cutTufts - 1);
                if (cell.cutTufts < cell.totalTufts) setCellSoilState(cell, false);
              }
            }
          }
        }
      } else if (g.animCut < 1.0) {
        g.animCut = Math.min(1.0, g.animCut + dt * 2.4);
        const s = g.scale * g.animCut;
        dummy.position.set(g.x, g.y, g.z);
        dummy.rotation.set(0, g.rotY, 0);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        cropMeshes[g.islandId].setMatrixAt(g.instIdx, dummy.matrix);
        dirtyFlags[g.islandId] = true;
      }
    }
    for (let id = 1; id <= 6; id++) {
      if (dirtyFlags[id]) cropMeshes[id].instanceMatrix.needsUpdate = true;
    }

    // Particules de récolte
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
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        p.rx += 9 * dt; p.ry += 7 * dt;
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

    // Élévation animée des ponts débloqués
    bridgeEntries.forEach((entry) => {
      if (entry.unlocked && entry.anim < 1) {
        entry.anim = Math.min(1, entry.anim + dt * 0.9);
        const ease = 1 - Math.pow(1 - entry.anim, 3);
        entry.group.position.y = -12 * (1 - ease);
      }
    });

    // Balises radar
    if (gameState.radarTimer > 0) {
      gameState.radarTimer -= dt;
      let bIdx = 0;
      const bucket = cropBuckets[gameState.activeIslandView];
      for (let i = 0; i < bucket.length && bIdx < radarBeacons.length; i++) {
        const g = bucket[i];
        if (!g.everCut) {
          const bm = radarBeacons[bIdx++];
          bm.visible = true;
          bm.position.set(g.x, g.y + 2.3 + Math.sin(tSec * 4 + bIdx) * 0.25, g.z);
        }
      }
      for (; bIdx < radarBeacons.length; bIdx++) radarBeacons[bIdx].visible = false;
    } else {
      for (let bIdx = 0; bIdx < radarBeacons.length; bIdx++) radarBeacons[bIdx].visible = false;
    }

    if (!gameState.started) {
      const orbitAng = tSec * 0.16;
      camera.position.set(Math.cos(orbitAng) * 23, 11.5, Math.sin(orbitAng) * 23);
      camera.lookAt(0, 1.5, 0);
    } else if (!gameState.paused && !gameState.shopOpen && !gameState.victoryOpen && !gameState.sleeping) {
      gameState.elapsedSeconds += dt;
      updatePlayer(dt);
      updateTentPreview();
      drawMinimap(tSec);
    } else if (gameState.started) {
      updateTentPreview();
      drawMinimap(tSec);
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
