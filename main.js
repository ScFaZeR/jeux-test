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
    blades: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,3 20,9 12,21 4,9" fill="rgba(76,201,240,0.22)" stroke="#4cc9f0"/><path d="M4 9h16M12 3v18" stroke="#8be4ff"/></svg>`,
    boots: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h9M2 16h13M6 8h11" stroke="#4cc9f0"/><path d="M15 6l4 6-4 6" stroke="#2ee58a"/></svg>`,
    grass: `<svg viewBox="0 0 24 24" fill="none" stroke="#2ee58a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V6M12 20c-3-4-6-6-8-6M12 20c3-4 6-7 8-7"/></svg>`,
    wheat: `<svg viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V5"/><path d="M12 9c-2.5 0-4-1.5-4-3.5C10 5.5 12 7 12 9zM12 9c2.5 0 4-1.5 4-3.5C14 5.5 12 7 12 9zM12 14c-2.5 0-4-1.5-4-3.5C10 10.5 12 12 12 14zM12 14c2.5 0 4-1.5 4-3.5C14 10.5 12 12 12 14z"/></svg>`,
    soundOn: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>`,
    soundOff: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    radar: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l5-5"/></svg>`,
    tent: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19L12 5l9 14H3z" fill="rgba(46,229,138,0.22)" stroke="#2ee58a"/><path d="M12 5v14M9.5 19L12 13l2.5 6" stroke="#ffd15c"/></svg>`,
    sun: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="rgba(255,209,92,0.3)"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`,
    moon: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#9ec5ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="rgba(158,197,255,0.25)"/></svg>`,
    gamepad: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#4cc9f0" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="5"/><path d="M6 12h4M8 10v4"/></svg>`,
    lock: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#ffd15c" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    check: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#2ee58a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    wind: `<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="#4cc9f0" stroke-width="2" stroke-linecap="round"><path d="M4 12h11a3 3 0 1 0-3-3M2 16h15a3 3 0 1 1-3 3M6 8h6"/></svg>`
  };

  // ==================== DONNÉES DU JEU ====================
  const TOOLS = [
    {
      id: 'hands',
      name: 'Mains Nues',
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
      price: 3200,
      radius: 6.8,
      cooldown: 0.06,
      maxCut: 24,
      autoMow: true,
      holdCut: true,
      speedMult: 2.45,
      valueBonus: 1.35,
      desc: 'Machine ultime : tonte auto géante, grande vitesse et +35 % de gains.'
    },
    {
      id: 'tent',
      name: 'Petite Tente',
      price: 350,
      radius: 0,
      cooldown: 0.25,
      maxCut: 0,
      autoMow: false,
      holdCut: false,
      isPlaceable: true,
      speedMult: 1.0,
      valueBonus: 1.0,
      desc: 'Prenez-la en main, posez-la avec prévisualisation et dormez pour passer la nuit.'
    }
  ];

  const UPGRADES = [
    {
      id: 'blades',
      name: 'Lames Affûtées',
      basePrice: 300,
      priceMult: 1.8,
      maxLevel: 3,
      desc: '+40 % de dollars gagnés par gerbe ou touffe récoltée.'
    },
    {
      id: 'boots',
      name: 'Bottes de Vent',
      basePrice: 250,
      priceMult: 1.75,
      maxLevel: 3,
      desc: '+18 % de vitesse de déplacement et saut amélioré.'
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

      // Bus musique
      this.musicMaster = null;
      this.musicFilter = null;
      this.nextNoteTime = 0;
      this.currentStep = 0;

      // Partition 8 mesures (128 doubles-croches) en Ré Majeur, motif joyeux inspiré du Printemps de Vivaldi
      this.stepDur = 60 / 116 / 4;
      this.melodyMap = new Map([
        // Mesure 1 (Ré Majeur)
        [0, [66, 0.28]], [2, [69, 0.26]], [4, [69, 0.26]], [6, [69, 0.24]],
        [8, [67, 0.16]], [9, [66, 0.16]], [10, [74, 0.55]],
        // Mesure 2 (Ré -> La)
        [16, [74, 0.16]], [17, [73, 0.16]], [18, [69, 0.26]], [20, [69, 0.26]],
        [22, [69, 0.24]], [24, [67, 0.16]], [25, [66, 0.16]], [26, [74, 0.55]],
        // Mesure 3 (Sol -> La)
        [32, [74, 0.18]], [33, [73, 0.18]], [34, [71, 0.25]], [36, [69, 0.25]],
        [38, [71, 0.25]], [40, [73, 0.25]], [42, [74, 0.25]], [44, [71, 0.25]], [46, [69, 0.32]],
        // Mesure 4 (Ré -> La cadence)
        [48, [66, 0.25]], [50, [69, 0.25]], [52, [74, 0.32]], [54, [69, 0.25]],
        [56, [66, 0.26]], [58, [64, 0.26]], [60, [62, 0.48]],
        // Mesure 5 (Sim -> Sol : cascade baroque)
        [64, [71, 0.24]], [66, [74, 0.24]], [68, [78, 0.28]], [70, [74, 0.24]],
        [72, [67, 0.24]], [74, [71, 0.24]], [76, [74, 0.28]], [78, [71, 0.24]],
        // Mesure 6 (La -> Ré)
        [80, [69, 0.24]], [82, [73, 0.24]], [84, [76, 0.28]], [86, [73, 0.24]],
        [88, [66, 0.24]], [90, [69, 0.24]], [92, [74, 0.36]], [94, [69, 0.24]],
        // Mesure 7 (Sol -> Mim -> La : envolée mélodique)
        [96, [67, 0.24]], [98, [71, 0.24]], [100, [74, 0.24]], [102, [79, 0.32]],
        [104, [78, 0.24]], [106, [76, 0.24]], [108, [74, 0.24]], [110, [73, 0.28]],
        // Mesure 8 (Ré -> La7 -> retour thème)
        [112, [74, 0.28]], [114, [69, 0.24]], [116, [66, 0.24]], [118, [62, 0.26]],
        [120, [64, 0.24]], [122, [67, 0.24]], [124, [66, 0.24]], [126, [64, 0.26]]
      ]);

      this.chordMap = new Map([
        [0, [50, [62, 66, 69]]],
        [16, [50, [62, 66, 69]]],
        [24, [45, [61, 64, 69]]],
        [32, [43, [59, 62, 67]]],
        [40, [45, [61, 64, 69]]],
        [48, [50, [62, 66, 69]]],
        [56, [45, [61, 64, 69]]],
        [64, [47, [59, 62, 66]]],
        [72, [43, [59, 62, 67]]],
        [80, [45, [61, 64, 69]]],
        [88, [50, [62, 66, 69]]],
        [96, [43, [59, 62, 67]]],
        [104, [45, [61, 64, 69]]],
        [112, [50, [62, 66, 69]]],
        [120, [45, [61, 64, 69]]]
      ]);

      this.bassMap = new Map([
        [0, 50], [4, 57], [8, 50], [12, 57],
        [16, 50], [20, 57], [24, 45], [28, 52],
        [32, 43], [36, 50], [40, 45], [44, 52],
        [48, 50], [52, 54], [56, 45], [60, 50],
        [64, 47], [68, 54], [72, 43], [76, 50],
        [80, 45], [84, 52], [88, 50], [92, 57],
        [96, 43], [100, 50], [104, 45], [108, 52],
        [112, 50], [116, 54], [120, 45], [124, 52]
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

      // Buffer de bruit blanc pour coupe d'herbe & vent
      const sr = this.ctx.sampleRate;
      this.noiseBuffer = this.ctx.createBuffer(1, sr * 0.5, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      // Chaîne musique chaleureuse (filtre passe-bas + écho léger + compresseur)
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

    scheduleMusicStep(step, t) {
      // 1. Mélodie pincée (marimba / célesta chaleureux)
      const mel = this.melodyMap.get(step);
      if (mel) {
        const [midi, dur] = mel;
        const freq = this.midiToFreq(midi);

        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const g = this.ctx.createGain();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, t);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, t); // Harmonique cristalline douce

        const g2 = this.ctx.createGain();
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

      // 2. Nappe d'accords douce (cordes célestes)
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

      // 3. Basse pizzicato rebondissante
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

      // Adoucit légèrement les aigus la nuit pour une ambiance nocturne apaisante
      const targetCutoff = 1950 + dayFactor * 1250;
      this.musicFilter.frequency.setTargetAtTime(targetCutoff, now, 0.2);

      if (this.muted || this.musicVolume <= 0.01) {
        this.nextNoteTime = now + 0.05;
        return;
      }

      if (this.nextNoteTime < now - 0.3) {
        this.nextNoteTime = now + 0.04;
      }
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
      const notes = [392.0, 493.88, 587.33];
      notes.forEach((f, idx) => {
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

    // 8. Atlas 2x2 (Herbe dessus | Herbe côté / Terre) pour rendu 1 draw call sur InstancedMesh
    const gAtlas = makeCanvas(256);
    gAtlas.ctx.drawImage(gTop.c, 0, 0);
    gAtlas.ctx.drawImage(gSide.c, 128, 0);
    gAtlas.ctx.drawImage(dirt.c, 0, 128);
    gAtlas.ctx.drawImage(dirt.c, 128, 128);

    const gAtlasBump = makeCanvas(256);
    gAtlasBump.ctx.drawImage(gBump.c, 0, 0);
    gAtlasBump.ctx.drawImage(dirtBump.c, 128, 0);
    gAtlasBump.ctx.drawImage(dirtBump.c, 0, 128);
    gAtlasBump.ctx.drawImage(dirtBump.c, 128, 128);

    return {
      grassTop: finishTex(gTop.c),
      grassBump: finishDataTex(gBump.c),
      grassSide: finishTex(gSide.c),
      grassAtlas: finishTex(gAtlas.c),
      grassAtlasBump: finishDataTex(gAtlasBump.c),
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

  // ==================== GÉOMÉTRIE ÉPIS DE BLÉ 3D (ÎLE N°2) ====================
  function createWheatStalkGeometry() {
    const positions = [];
    const normals = [];
    const colors = [];

    const pushTri = (p1, p2, p3, c1, c2, c3, n) => {
      positions.push(...p1, ...p2, ...p3);
      colors.push(...c1, ...c2, ...c3);
      normals.push(...n, ...n, ...n);
    };

    const addStalk = (ox, oz, angleY, height, lean) => {
      const cosA = Math.cos(angleY);
      const sinA = Math.sin(angleY);
      const rot = (lx, ly, lz) => [
        ox + lx * cosA - lz * sinA,
        ly,
        oz + lx * sinA + lz * cosA
      ];

      const colRoot = [0.54, 0.45, 0.15];
      const colStem = [0.88, 0.72, 0.23];
      const colEar = [1.0, 0.87, 0.34];
      const colTip = [1.0, 0.94, 0.56];

      const earStart = height * 0.66;
      const n = [-sinA * 0.35, 0.9, cosA * 0.35];

      // Tige croisée (2 rubans fins)
      const wStem = 0.028;
      const s0L = rot(-wStem, 0, 0);
      const s0R = rot(wStem, 0, 0);
      const s1L = rot(-wStem * 0.8, earStart, lean * 0.5);
      const s1R = rot(wStem * 0.8, earStart, lean * 0.5);
      pushTri(s0L, s0R, s1R, colRoot, colRoot, colStem, n);
      pushTri(s0L, s1R, s1L, colRoot, colStem, colStem, n);

      const s0F = rot(0, 0, -wStem);
      const s0B = rot(0, 0, wStem);
      const s1F = rot(0, earStart, lean * 0.5 - wStem * 0.8);
      const s1B = rot(0, earStart, lean * 0.5 + wStem * 0.8);
      pushTri(s0F, s0B, s1B, colRoot, colRoot, colStem, n);
      pushTri(s0F, s1B, s1F, colRoot, colStem, colStem, n);

      // Épi de blé doré bombé en haut de la tige
      const wEar = 0.072;
      const midY = (earStart + height) * 0.52;
      const midZ = lean * 0.78;
      const topZ = lean;

      const eBaseL = rot(-wEar * 0.55, earStart, lean * 0.5);
      const eBaseR = rot(wEar * 0.55, earStart, lean * 0.5);
      const eMidL = rot(-wEar, midY, midZ);
      const eMidR = rot(wEar, midY, midZ);
      const eTop = rot(0, height, topZ);

      pushTri(eBaseL, eBaseR, eMidR, colStem, colStem, colEar, n);
      pushTri(eBaseL, eMidR, eMidL, colStem, colEar, colEar, n);
      pushTri(eMidL, eMidR, eTop, colEar, colEar, colTip, n);

      // Plan perpendiculaire pour volume 3D de l'épi
      const eBaseF = rot(0, earStart, lean * 0.5 - wEar * 0.55);
      const eBaseB = rot(0, earStart, lean * 0.5 + wEar * 0.55);
      const eMidF = rot(0, midY, midZ - wEar);
      const eMidB = rot(0, midY, midZ + wEar);
      pushTri(eBaseF, eBaseB, eMidB, colStem, colStem, colEar, n);
      pushTri(eBaseF, eMidB, eMidF, colStem, colEar, colEar, n);
      pushTri(eMidF, eMidB, eTop, colEar, colEar, colTip, n);
    };

    addStalk(-0.10, -0.06, 0.2, 1.14, 0.14);
    addStalk(0.11, -0.04, 1.7, 1.05, 0.12);
    addStalk(-0.04, 0.11, 3.4, 1.18, 0.15);
    addStalk(0.08, 0.09, 4.9, 0.98, 0.11);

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
    ownedTools: new Set(['hands']),
    activeToolIndex: 0,
    lastHarvestToolIndex: 0,
    upgradeLevels: { blades: 0, boots: 0 },
    island1Completed: false,
    island2Completed: false,
    activeIslandView: 1,
    bridgeAnimProgress: 0,
    elapsedSeconds: 0,
    radarTimer: 0,
    dayTime: 0.31, // Démarre au matin (0.25 lever, 0.5 midi, 0.75 coucher, 0.0 minuit)
    sleeping: false,
    mouseSensitivity: 1.0,
    padSensitivity: 1.2,
    gamepadMode: false
  };

  try {
    const savedMouse = parseFloat(localStorage.getItem('skymeadow_mouse_sens'));
    if (!Number.isNaN(savedMouse) && savedMouse >= 0.2 && savedMouse <= 3.0) {
      gameState.mouseSensitivity = savedMouse;
    }
    const savedPad = parseFloat(localStorage.getItem('skymeadow_pad_sens'));
    if (!Number.isNaN(savedPad) && savedPad >= 0.3 && savedPad <= 3.0) {
      gameState.padSensitivity = savedPad;
    }
    const savedMusic = parseFloat(localStorage.getItem('skymeadow_music_vol'));
    if (!Number.isNaN(savedMusic) && savedMusic >= 0 && savedMusic <= 1) {
      sound.musicVolume = savedMusic;
    }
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
  renderer.toneMappingExposure = 1.08;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x98ccf0, 0.0062);

  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 600);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  const textures = createTextures(renderer.capabilities.getMaxAnisotropy());

  // ==================== CIEL DYNAMIQUE (CYCLE JOUR-NUIT) & ÉCLAIRAGE ====================
  const DAY_CYCLE_SECONDS = 150;
  const sunDir = new THREE.Vector3(0.56, 0.72, -0.41).normalize();
  const activeLightDir = new THREE.Vector3().copy(sunDir);

  const skyGeo = new THREE.SphereGeometry(420, 32, 20);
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
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = d.y;

        vec3 dayZenith = vec3(0.14, 0.45, 0.85);
        vec3 dayHorizon = vec3(0.68, 0.86, 0.98);
        vec3 dayAbyss = vec3(0.16, 0.28, 0.44);

        vec3 nightZenith = vec3(0.02, 0.04, 0.11);
        vec3 nightHorizon = vec3(0.06, 0.10, 0.20);
        vec3 nightAbyss = vec3(0.02, 0.04, 0.09);

        vec3 zenith = mix(nightZenith, dayZenith, uDayFactor);
        vec3 horizon = mix(nightHorizon, dayHorizon, uDayFactor);
        vec3 abyss = mix(nightAbyss, dayAbyss, uDayFactor);

        // Lueur orangée / rosée à l'aube et au crépuscule
        horizon = mix(horizon, vec3(0.96, 0.50, 0.30), uTwilight * 0.65);
        zenith = mix(zenith, vec3(0.24, 0.20, 0.45), uTwilight * 0.42);

        vec3 skyCol = h >= 0.0
          ? mix(horizon, zenith, pow(clamp(h, 0.0, 1.0), 0.58))
          : mix(horizon, abyss, pow(clamp(-h, 0.0, 1.0), 0.45));

        // Étoiles scintillantes la nuit
        float nightMask = clamp(1.0 - uDayFactor * 1.35, 0.0, 1.0);
        if (nightMask > 0.02 && h > 0.02) {
          vec2 starUv = floor(vec2(atan(d.z, d.x) * 42.0, asin(clamp(d.y, -1.0, 1.0)) * 42.0));
          float s = hash(starUv);
          if (s > 0.984) {
            float twinkle = 0.6 + 0.4 * sin(uTime * 3.2 + s * 100.0);
            skyCol += vec3(0.88, 0.94, 1.0) * nightMask * twinkle * smoothstep(0.02, 0.25, h) * 0.9;
          }
        }

        // Soleil + halo
        float sunAmt = max(dot(d, uSunDir), 0.0);
        float sunVis = smoothstep(-0.1, 0.15, uSunDir.y);
        skyCol += vec3(1.0, 0.78, 0.48) * pow(sunAmt, 8.0) * (0.25 + uTwilight * 0.45) * sunVis;
        skyCol += vec3(1.0, 0.97, 0.86) * smoothstep(0.997, 0.9994, sunAmt) * 1.45 * sunVis;

        // Lune opposée au soleil
        vec3 moonDir = -uSunDir;
        float moonAmt = max(dot(d, moonDir), 0.0);
        float moonVis = smoothstep(-0.08, 0.16, moonDir.y);
        skyCol += vec3(0.55, 0.72, 1.0) * pow(moonAmt, 16.0) * 0.18 * moonVis;
        skyCol += vec3(0.92, 0.96, 1.0) * smoothstep(0.9982, 0.9992, moonAmt) * 1.15 * moonVis;

        // Voiles de nuages doux en altitude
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
          everCutTufts: 0,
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
              everCut: false,
              regrowTimer: 0,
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

  // Géométrie UV-mappée sur l'atlas 2x2 (1 seul matériau = 100% compatible InstancedMesh r128)
  const grassBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  grassBoxGeo.clearGroups();
  {
    const uv = grassBoxGeo.attributes.uv;
    for (let vIdx = 0; vIdx < 24; vIdx++) {
      const face = Math.floor(vIdx / 4); // 0:+X, 1:-X, 2:+Y(top), 3:-Y(bot), 4:+Z, 5:-Z
      const u = uv.getX(vIdx);
      const v = uv.getY(vIdx);
      if (face === 2) {
        // Top-left quadrant (grassTop)
        uv.setXY(vIdx, 0.01 + u * 0.48, 0.51 + v * 0.48);
      } else if (face === 3) {
        // Bottom-left quadrant (dirt)
        uv.setXY(vIdx, 0.01 + u * 0.48, 0.01 + v * 0.48);
      } else {
        // Top-right quadrant (grassSide)
        uv.setXY(vIdx, 0.51 + u * 0.48, 0.51 + v * 0.48);
      }
    }
    uv.needsUpdate = true;
  }

  const grassBlockMat = new THREE.MeshStandardMaterial({
    map: textures.grassAtlas,
    bumpMap: textures.grassAtlasBump,
    bumpScale: 0.05,
    roughness: 0.87
  });
  const dirtMat = new THREE.MeshStandardMaterial({
    map: textures.dirt,
    bumpMap: textures.dirtBump,
    bumpScale: 0.05,
    roughness: 0.92
  });

  const grassBlockInst = new THREE.InstancedMesh(grassBoxGeo, grassBlockMat, topGrassCells.length);
  grassBlockInst.receiveShadow = true;
  grassBlockInst.castShadow = true;
  grassBlockInst.frustumCulled = false;

  // Blocs de terre affichés lorsque toute l'herbe d'un bloc est ramassée
  const mowedDirtBlockInst = new THREE.InstancedMesh(boxGeo, dirtMat, topGrassCells.length);
  mowedDirtBlockInst.receiveShadow = true;
  mowedDirtBlockInst.castShadow = true;
  mowedDirtBlockInst.frustumCulled = false;

  const uncutColor = new THREE.Color(0xffffff);
  const uncutColorIsland2 = new THREE.Color(0xd2b35c); // Sol doré des champs de blé

  topGrassCells.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    grassBlockInst.setMatrixAt(i, dummy.matrix);
    grassBlockInst.setColorAt(i, b.islandId === 2 ? uncutColorIsland2 : uncutColor);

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
  const treeLights = [];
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
      const pl = new THREE.PointLight(0xffb85c, 0.6, 11);
      pl.position.set(lp.x, lp.y - 0.2, lp.z);
      scene.add(pl);
      treeLights.push(pl);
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

  // ==================== HERBE (ÎLE 1) & BLÉ (ÎLE 2) ANIMÉS AU VENT ====================
  const grassBladeGeo = createGrassTuftGeometry();
  const wheatStalkGeo = createWheatStalkGeometry();
  const grassUniforms = {
    uTime: { value: 0 },
    uPlayerPos: { value: new THREE.Vector3() }
  };

  function createFoliageMaterial(maxHeight) {
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.04,
      side: THREE.DoubleSide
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
    return mat;
  }

  const grassMat = createFoliageMaterial(0.68);
  const wheatMat = createFoliageMaterial(1.18);

  const island1Tufts = [];
  const island2Tufts = [];
  grassTufts.forEach((g) => {
    if (g.islandId === 1) {
      g.instIdx = island1Tufts.length;
      island1Tufts.push(g);
    } else {
      g.instIdx = island2Tufts.length;
      island2Tufts.push(g);
    }
  });

  const grassInst = new THREE.InstancedMesh(grassBladeGeo, grassMat, island1Tufts.length);
  grassInst.castShadow = true;
  grassInst.receiveShadow = true;
  grassInst.frustumCulled = false;

  const wheatInst = new THREE.InstancedMesh(wheatStalkGeo, wheatMat, island2Tufts.length);
  wheatInst.castShadow = true;
  wheatInst.receiveShadow = true;
  wheatInst.frustumCulled = false;

  grassTufts.forEach((g) => {
    dummy.position.set(g.x, g.y, g.z);
    dummy.rotation.set(0, g.rotY, 0);
    dummy.scale.set(g.scale, g.scale, g.scale);
    dummy.updateMatrix();
    if (g.islandId === 1) {
      grassInst.setMatrixAt(g.instIdx, dummy.matrix);
    } else {
      wheatInst.setMatrixAt(g.instIdx, dummy.matrix);
    }
  });
  grassInst.instanceMatrix.needsUpdate = true;
  wheatInst.instanceMatrix.needsUpdate = true;
  scene.add(grassInst);
  scene.add(wheatInst);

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

    // 6: Petite Tente pliée tenue en main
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
        const m = new THREE.MeshBasicMaterial({
          color: 0x2ee58a,
          transparent: true,
          opacity: 0.48,
          depthWrite: false
        });
        ghostMats.push(m);
        return m;
      }
      return new THREE.MeshStandardMaterial({
        color,
        emissive,
        emissiveIntensity,
        roughness: 0.82
      });
    };

    const canvasMat = makeMat(0x289961);
    const trimMat = makeMat(0xebd8b0);
    const woodPoleMat = makeMat(0x7c5333);
    const bedMat = makeMat(0xd99b52);
    const lanternGlowMat = makeMat(0xffe184, 0xffaa33, 1.5);

    // Tapis de sol / couchage
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 1.92), trimMat);
    floor.position.set(0, 0.04, 0);
    const sleepingBag = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.14, 1.45), bedMat);
    sleepingBag.position.set(0, 0.12, -0.05);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.34), trimMat);
    pillow.position.set(0, 0.20, -0.58);

    // Toit en A incliné (deux pans)
    const slopeGeo = new THREE.BoxGeometry(1.22, 0.06, 2.0);
    const leftSlope = new THREE.Mesh(slopeGeo, canvasMat);
    leftSlope.position.set(-0.44, 0.64, 0);
    leftSlope.rotation.z = 0.86;
    const rightSlope = new THREE.Mesh(slopeGeo, canvasMat);
    rightSlope.position.set(0.44, 0.64, 0);
    rightSlope.rotation.z = -0.86;

    // Panneau arrière triangulaire (approché)
    const backWall = new THREE.Mesh(new THREE.ConeGeometry(0.86, 1.15, 4), canvasMat);
    backWall.rotation.y = Math.PI / 4;
    backWall.scale.set(1.2, 1.0, 0.08);
    backWall.position.set(0, 0.58, -0.94);

    // Poutre faîtière et piquets
    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.06, 8), woodPoleMat);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.set(0, 1.14, 0);
    const frontPost = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.16, 8), woodPoleMat);
    frontPost.position.set(0, 0.58, 0.96);

    // Petite lanterne à l'entrée
    const miniLantern = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.14), lanternGlowMat);
    miniLantern.position.set(0, 0.98, 0.86);

    group.add(floor, sleepingBag, pillow, leftSlope, rightSlope, backWall, ridge, frontPost, miniLantern);

    if (isGhost) {
      const ringGeo = new THREE.RingGeometry(0.95, 1.08, 28);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x2ee58a,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78,
        depthWrite: false
      });
      ghostMats.push(ringMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.03;
      group.add(ring);
    } else {
      group.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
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
    placed: false,
    x: 0,
    y: 0,
    z: 0,
    rotY: 0,
    previewValid: false,
    previewX: 0,
    previewY: 0,
    previewZ: 0
  };

  function isSleepTime() {
    return gameState.dayTime >= 0.71 || gameState.dayTime < 0.22;
  }

  function updateTentPreview() {
    const activeTool = TOOLS[gameState.activeToolIndex];
    const holdingTent =
      gameState.started &&
      !gameState.paused &&
      !gameState.shopOpen &&
      !gameState.victoryOpen &&
      !gameState.sleeping &&
      activeTool &&
      activeTool.id === 'tent';

    if (!holdingTent) {
      tentPreviewGroup.visible = false;
      tentState.previewValid = false;
      return;
    }

    // Raycast léger vers le sol devant la caméra
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    let hitCell = null;
    let hitX = player.x;
    let hitZ = player.z;

    for (let dist = 1.4; dist <= 6.2; dist += 0.22) {
      const px = camera.position.x + dir.x * dist;
      const py = camera.position.y + dir.y * dist;
      const pz = camera.position.z + dir.z * dist;
      const gx = Math.round(px);
      const gz = Math.round(pz);
      const cell = surfaceMap.get(keyXZ(gx, gz));
      if (cell && py <= cell.topY + 0.65 && py >= cell.topY - 0.8) {
        hitCell = cell;
        hitX = px;
        hitZ = pz;
        break;
      }
    }

    // Fallback devant le joueur si le regard est presque horizontal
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

    const gx = Math.round(hitX);
    const gz = Math.round(hitZ);
    const valid =
      hitCell.type === 'grass' &&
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
      showToast('Impossible de poser la tente ici : visez un terrain plat.', 'tent');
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

    // Repasse automatiquement à l'outil de tonte précédent
    equipTool(gameState.lastHarvestToolIndex || 0);
    showToast('Petite Tente posée ! Approchez-vous le soir/la nuit et appuyez sur [E] pour dormir.', 'tent');
  }

  function isNearPlacedTent() {
    if (!tentState.placed) return false;
    return Math.hypot(player.x - tentState.x, player.z - tentState.z) <= 3.4 &&
      Math.abs(player.y - tentState.y) <= 2.2;
  }

  function packTent() {
    if (!isNearPlacedTent()) return;
    tentState.placed = false;
    placedTentGroup.visible = false;
    tentLight.intensity = 0;
    sound.playPlace();
    const tentIdx = TOOLS.findIndex(t => t.id === 'tent');
    if (tentIdx >= 0 && gameState.ownedTools.has('tent')) {
      equipTool(tentIdx);
    }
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
      gameState.dayTime = 0.26; // Lever du jour doré (~06:15)
      // Fait légèrement avancer la repousse naturelle pendant la nuit
      for (let i = 0; i < grassTufts.length; i++) {
        const g = grassTufts[i];
        if (g.cut && g.regrowTimer > 0) {
          g.regrowTimer = Math.max(0.5, g.regrowTimer - 12);
        }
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

  // ==================== CONTRÔLES CLAVIER, SOURIS & MANETTE ====================
  const padInput = {
    connected: false,
    moveF: 0,
    moveR: 0,
    mow: false,
    jump: false,
    prevButtons: []
  };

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
      try {
        dom.canvas.requestPointerLock();
      } catch (_) {}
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
    if (!pointerLocked) {
      requestLock();
    }
    const activeTool = TOOLS[gameState.activeToolIndex];
    if (activeTool.isPlaceable) {
      placeTent();
      return;
    }
    mouseDown = true;
    tryHarvest(false);
  });

  document.addEventListener('mouseup', () => {
    mouseDown = false;
  });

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
    padInput.moveF = 0;
    padInput.moveR = 0;
    padInput.mow = false;
    padInput.jump = false;
  });

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    keys[code] = true;

    if (!gameState.started) return;

    if (code === 'Escape') {
      if (gameState.shopOpen) {
        toggleShop(false);
      } else if (!pointerLocked && !gameState.victoryOpen) {
        togglePauseMenu();
      }
    } else if (code === 'KeyB' || code === 'Tab') {
      e.preventDefault();
      if (!gameState.victoryOpen) toggleShop();
    } else if (code === 'KeyM') {
      toggleMute();
    } else if (code === 'KeyR') {
      triggerRadar();
    } else if (code === 'KeyE') {
      if (isNearPlacedTent()) sleepInTent();
    } else if (code === 'KeyF') {
      if (isNearPlacedTent()) packTent();
    } else if (code.startsWith('Digit')) {
      const slot = parseInt(code.replace('Digit', ''), 10) - 1;
      if (slot >= 0 && slot < TOOLS.length) {
        if (gameState.ownedTools.has(TOOLS[slot].id)) {
          equipTool(slot);
        } else {
          showToast(`${TOOLS[slot].name} coûte ${formatMoney(TOOLS[slot].price)} (Boutique [B])`, 'lock');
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
  function showToast(msg, iconKey = null) {
    if (iconKey && ICONS[iconKey]) {
      dom.toastBanner.innerHTML = `${ICONS[iconKey]}<span>${msg}</span>`;
    } else {
      dom.toastBanner.textContent = msg;
    }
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
        if (g.everCut) cut++;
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
      dom.islandTitle.innerHTML = `${ICONS.grass}<span>Île n°1 : Prairie Céleste</span>`;
      dom.islandHint.textContent = pct >= 100
        ? 'Île n°1 complétée ! Traversez le pont vers les Champs de Blé (Île n°2) !'
        : `Encore ${total - cut} touffes d’herbe à tondre pour débloquer l’Île n°2`;
    } else {
      dom.islandTitle.innerHTML = `${ICONS.wheat}<span>Île n°2 : Champs de Blé</span>`;
      dom.islandHint.textContent = pct >= 100
        ? 'L’herbe de l’Île n°1 et tout le blé de l’Île n°2 ont été récoltés à 100 % !'
        : `Blé doré (12 $ / gerbe) — Encore ${total - cut} épis de blé à moissonner`;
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
        <span class="slot-icon">${ICONS[tool.id]}</span>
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
    if (!t.isPlaceable) {
      gameState.lastHarvestToolIndex = idx;
    }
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
      const firstTime = !g.everCut;
      g.cut = true;
      g.everCut = true;
      g.animCut = 0.99;
      g.regrowTimer = 26 + Math.random() * 18;

      const baseVal = g.islandId === 2 ? 12 : 5;
      earned += baseVal * tool.valueBonus * bladeMult;
      if (g.islandId === 1) touchIsland1 = true;
      else touchIsland2 = true;

      spawnGrassBurst(g.x, g.y, g.z, g.islandId === 2);

      // Transforme le bloc en terre lorsque toute l'herbe dessus est ramassée
      const cell = surfaceMap.get(g.cellKey);
      if (cell) {
        cell.cutTufts = Math.min(cell.totalTufts, cell.cutTufts + 1);
        if (firstTime) cell.everCutTufts = Math.min(cell.totalTufts, cell.everCutTufts + 1);
        if (cell.cutTufts >= cell.totalTufts) {
          setCellSoilState(cell, true);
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
      'Bravo ! Toute l’herbe de la Prairie Céleste est coupée. Le Pont Céleste vers l’Île n°2 (Champs de Blé) est apparu (+500 $ de prime) !';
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

    dom.victoryTitle.textContent = 'MAÎTRE DES ÎLES CÉLESTES !';
    dom.victoryDesc.textContent =
      'Incroyable ! Vous avez tondu 100 % de l’herbe de l’Île n°1 ET moissonné 100 % du blé de l’Île n°2 !';
    dom.victoryStats.innerHTML = `
      <div class="v-stat">Herbe & blé récoltés<strong>${gameState.totalCutAllTime}</strong></div>
      <div class="v-stat">Richesse totale<strong>${formatMoney(gameState.totalEarned)}</strong></div>
    `;
    dom.btnTeleportIsland2.classList.add('hidden');
    dom.victoryModal.classList.remove('hidden');
  }

  function triggerRadar() {
    gameState.radarTimer = 6.0;
    const label = gameState.activeIslandView === 2 ? 'épis de blé restants brillent' : 'herbes restantes brillent';
    showToast(`Radar activé : les ${label} sur la carte et dans le ciel !`, 'radar');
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
        btnText = 'Équipé';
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
        <div class="shop-item-icon">${ICONS[tool.id]}</div>
        <div class="shop-item-info">
          <div class="shop-item-title">${tool.name}</div>
          <div class="shop-item-desc">${tool.desc}</div>
          <div class="shop-item-stats">${tool.isPlaceable ? 'Campement • Pose avec prévisualisation • Passer la nuit' : `Rayon ${tool.radius}m • ${tool.autoMow ? 'Tonte AUTO' : `Max ${tool.maxCut}/coup`} • Vitesse x${tool.speedMult}`}</div>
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
          showToast(`${tool.name} acheté et équipé !`, 'check');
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
        <div class="shop-item-icon">${ICONS[up.id]}</div>
        <div class="shop-item-info">
          <div class="shop-item-title">${up.name} (Niv. ${lvl}/${up.maxLevel})</div>
          <div class="shop-item-desc">${up.desc}</div>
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
        ctx.fillStyle = '#7a5536'; // Terre nue après ramassage
      } else if (cell.everCutTufts >= cell.totalTufts) {
        ctx.fillStyle = cell.islandId === 2 ? '#c49635' : '#3b9b5c'; // Repousse (progression déjà acquise)
      } else {
        ctx.fillStyle = cell.islandId === 2 ? '#f0c43d' : '#26c96e'; // Blé doré (île 2) / Herbe (île 1)
      }
      ctx.fillRect(mx - scale * 0.52, my - scale * 0.52, scale * 1.04, scale * 1.04);
    });

    // Mise en évidence des herbes jamais coupées restantes si <= 20 ou radar actif
    const activeCount = getIslandCounts(gameState.activeIslandView);
    const rem = activeCount.total - activeCount.cut;
    if (rem > 0 && (rem <= 20 || gameState.radarTimer > 0)) {
      const pulse = 2.4 + Math.sin(time * 8) * 0.9;
      ctx.fillStyle = '#ffe066';
      for (let i = 0; i < grassTufts.length; i++) {
        const g = grassTufts[i];
        if (g.everCut || g.islandId !== gameState.activeIslandView) continue;
        const [mx, my] = toMini(g.x, g.z);
        ctx.beginPath();
        ctx.arc(mx, my, pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Marqueur Tente posée sur la mini-map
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
    const actionActive = mouseDown || padInput.mow;
    const boosting = tool.autoMow && actionActive;
    const speed = 6.2 * tool.speedMult * bootMult * (boosting ? 1.38 : 1.0);

    // Direction ZQSD + WASD + Flèches + Stick Gauche Manette
    let moveF = padInput.moveF;
    let moveR = padInput.moveR;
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
    if (wishLen > 1.0) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    const accel = player.onGround ? 14.0 : 5.0;
    player.vx += (wishX * speed - player.vx) * Math.min(1, accel * dt);
    player.vz += (wishZ * speed - player.vz) * Math.min(1, accel * dt);

    // Saut (Espace ou Bouton A manette)
    if ((keys['Space'] || padInput.jump) && player.onGround) {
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
      showToast('Porté par le vent céleste vers la prairie !', 'wind');
    }

    // Cooldown & tonte continue / auto-tonte tracteur
    if (player.cutCooldown > 0) player.cutCooldown = Math.max(0, player.cutCooldown - dt);
    if (tool.autoMow) {
      tryHarvest(true);
    } else if (actionActive && tool.holdCut) {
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
        activeVm.userData.head.rotation.y += dt * (actionActive ? 28 : 5);
        activeVm.position.set(0, Math.sin(player.bobPhase * 1.4) * 0.012, actionActive ? -0.08 : 0);
      } else if (tool.id === 'tractor' || tool.id === 'harvester') {
        const steerTarget = -moveR * 0.42;
        const wg = activeVm.userData.wheelGroup;
        if (wg) wg.rotation.z = THREE.MathUtils.lerp(wg.rotation.z, steerTarget, dt * 10);
        if (activeVm.userData.reel) activeVm.userData.reel.rotation.x += dt * 14;
        activeVm.position.y = Math.sin(performance.now() * 0.05) * 0.004;
      } else if (tool.id === 'tent') {
        activeVm.position.set(0, Math.sin(player.bobPhase) * 0.015, 0);
      }
    }

    // Fait suivre la shadow camera autour du joueur pour des ombres ultra nettes partout
    const snapX = Math.round(player.x);
    const snapZ = Math.round(player.z);
    sunLight.target.position.set(snapX, 0, snapZ);
    sunLight.position.set(snapX + activeLightDir.x * 75, activeLightDir.y * 75, snapZ + activeLightDir.z * 75);

    // Info contextuelle d'interaction (tente posée / prévisualisation)
    if (isNearPlacedTent()) {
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
    gameState.ownedTools = new Set(['hands']);
    gameState.activeToolIndex = 0;
    gameState.lastHarvestToolIndex = 0;
    gameState.upgradeLevels = { blades: 0, boots: 0 };
    gameState.island1Completed = false;
    gameState.island2Completed = false;
    gameState.activeIslandView = 1;
    gameState.elapsedSeconds = 0;
    gameState.dayTime = 0.31;
    gameState.sleeping = false;
    tentState.placed = false;
    placedTentGroup.visible = false;
    tentPreviewGroup.visible = false;
    tentLight.intensity = 0;
    dom.interactPrompt.classList.add('hidden');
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

    // Réinitialise l'herbe, le blé et les blocs si relancé depuis le menu
    grassTufts.forEach((g) => {
      g.cut = false;
      g.everCut = false;
      g.regrowTimer = 0;
      g.animCut = 1.0;
      dummy.position.set(g.x, g.y, g.z);
      dummy.rotation.set(0, g.rotY, 0);
      dummy.scale.set(g.scale, g.scale, g.scale);
      dummy.updateMatrix();
      if (g.islandId === 1) {
        grassInst.setMatrixAt(g.instIdx, dummy.matrix);
      } else {
        wheatInst.setMatrixAt(g.instIdx, dummy.matrix);
      }
    });
    grassInst.instanceMatrix.needsUpdate = true;
    wheatInst.instanceMatrix.needsUpdate = true;

    surfaceMap.forEach((cell) => {
      cell.cutTufts = 0;
      cell.everCutTufts = 0;
      if (cell.blockIdx >= 0) setCellSoilState(cell, false);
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
    updateMuteButtonUI();
    if (!gameState.gamepadMode) requestLock();

    if (gameState.startingMoney >= 1500) {
      showToast('Vous avez 1 500 $ ! Appuyez sur [B] pour acheter le Tracteur Tondeuse !', 'tractor');
    } else if (gameState.startingMoney >= 500) {
      showToast('Appuyez sur [B] pour acheter des Cisailles ou la Faux d’Émeraude !', 'grass');
    } else {
      showToast('Mode Survie (0 $) : récoltez de l’herbe à mains nues pour débuter !', 'hands');
    }
  }

  dom.btnStartGame.addEventListener('click', startNewGame);
  dom.btnOpenShop.addEventListener('click', () => toggleShop(true));
  dom.btnCloseShop.addEventListener('click', () => toggleShop(false));
  dom.btnRadar.addEventListener('click', triggerRadar);

  function updateMuteButtonUI() {
    dom.btnMute.innerHTML = sound.muted
      ? `${ICONS.soundOff}<span>Muet</span>`
      : `${ICONS.soundOn}<span>Son</span>`;
  }
  updateMuteButtonUI();

  function toggleMute() {
    sound.setMuted(!sound.muted);
    updateMuteButtonUI();
  }
  dom.btnMute.addEventListener('click', toggleMute);

  dom.btnResume.addEventListener('click', () => {
    togglePauseMenu(false);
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
    if (!gameState.gamepadMode) requestLock();
    showToast('Bienvenue sur l’Île n°2 : les Champs de Blé !', 'wheat');
  });

  dom.btnVictoryContinue.addEventListener('click', () => {
    gameState.victoryOpen = false;
    dom.victoryModal.classList.add('hidden');
    if (!gameState.gamepadMode) requestLock();
  });

  // ==================== REDIMENSIONNEMENT ====================
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ==================== SUPPORT MANETTE (GAMEPAD API) ====================
  function applyDeadzone(v, dz = 0.16) {
    if (Math.abs(v) < dz) return 0;
    return ((Math.abs(v) - dz) / (1 - dz)) * Math.sign(v);
  }

  function pollGamepad(dt) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) {
        pad = pads[i];
        break;
      }
    }

    if (!pad) {
      if (padInput.connected) {
        padInput.connected = false;
        dom.gamepadBadge.classList.add('hidden');
      }
      padInput.moveF = 0;
      padInput.moveR = 0;
      padInput.mow = false;
      padInput.jump = false;
      return;
    }

    if (!padInput.connected) {
      padInput.connected = true;
      dom.gamepadBadge.classList.remove('hidden');
    }

    const isBtnDown = (i) => {
      const b = pad.buttons[i];
      return Boolean(b && (b.pressed || b.value > 0.35));
    };
    const justPressed = (i) => isBtnDown(i) && !padInput.prevButtons[i];

    const lx = applyDeadzone(pad.axes[0] || 0);
    const ly = applyDeadzone(pad.axes[1] || 0);
    const rx = applyDeadzone(pad.axes[2] || 0);
    const ry = applyDeadzone(pad.axes[3] || 0);

    // Détecte une activité manette pour passer en mode sans verrouillage souris obligatoire
    if (
      Math.abs(lx) > 0.1 || Math.abs(ly) > 0.1 ||
      Math.abs(rx) > 0.1 || Math.abs(ry) > 0.1 ||
      isBtnDown(0) || isBtnDown(7) || isBtnDown(2) || isBtnDown(9)
    ) {
      gameState.gamepadMode = true;
    }

    // Navigation Menu Principal à la manette
    if (!gameState.started) {
      const capBtns = Array.from(document.querySelectorAll('.capital-option'));
      const curIdx = capBtns.findIndex(b => b.classList.contains('selected'));
      if (justPressed(14)) {
        const next = (curIdx - 1 + capBtns.length) % capBtns.length;
        capBtns[next].click();
      } else if (justPressed(15)) {
        const next = (curIdx + 1) % capBtns.length;
        capBtns[next].click();
      } else if (justPressed(0) || justPressed(9)) {
        gameState.gamepadMode = true;
        startNewGame();
      }
    } else if (gameState.victoryOpen) {
      if (justPressed(0) && !dom.btnTeleportIsland2.classList.contains('hidden')) {
        dom.btnTeleportIsland2.click();
      } else if (justPressed(1) || justPressed(0)) {
        dom.btnVictoryContinue.click();
      }
    } else if (gameState.shopOpen) {
      if (justPressed(3) || justPressed(1) || justPressed(9)) {
        toggleShop(false);
      }
    } else if (gameState.paused) {
      if (justPressed(9) || justPressed(1) || justPressed(0)) {
        togglePauseMenu(false);
      }
    } else {
      // En jeu !
      if (justPressed(9)) {
        togglePauseMenu(true);
      } else if (justPressed(3)) {
        toggleShop(true);
      } else if (justPressed(4)) {
        cycleOwnedTool(-1);
      } else if (justPressed(5)) {
        cycleOwnedTool(1);
      } else if (justPressed(12)) {
        triggerRadar();
      } else if (justPressed(13)) {
        toggleMute();
      }

      padInput.moveR = lx;
      padInput.moveF = -ly;
      padInput.jump = isBtnDown(0);
      const activeTool = TOOLS[gameState.activeToolIndex];
      padInput.mow = !activeTool.isPlaceable && (isBtnDown(7) || isBtnDown(2));

      if (justPressed(2) && isNearPlacedTent()) {
        sound.init();
        sleepInTent();
      } else if (justPressed(7) || justPressed(2)) {
        sound.init();
        if (activeTool.isPlaceable) {
          placeTent();
        } else {
          tryHarvest(false);
        }
      }

      // Caméra Stick Droit avec courbe douce
      const lookSpeed = 2.4 * gameState.padSensitivity;
      player.yaw -= rx * Math.abs(rx) * lookSpeed * dt;
      player.pitch = Math.max(-1.42, Math.min(1.42, player.pitch - ry * Math.abs(ry) * lookSpeed * 0.8 * dt));
    }

    for (let i = 0; i < pad.buttons.length; i++) {
      padInput.prevButtons[i] = isBtnDown(i);
    }
  }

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

    // Direction d'éclairage : soleil le jour, lune la nuit (évite les ombres inversées par dessous)
    if (sunElev >= -0.05) {
      activeLightDir.copy(sunDir);
      sunLight.color.copy(sunDayCol).lerp(sunTwilightCol, twilight * 0.72);
      sunLight.intensity = 0.35 + dayFactor * 1.15;
    } else {
      activeLightDir.copy(sunDir).negate();
      sunLight.color.copy(moonCol);
      sunLight.intensity = 0.32;
    }
    if (activeLightDir.y < 0.18) {
      activeLightDir.y = 0.18;
      activeLightDir.normalize();
    }

    hemiLight.color.copy(hemiSkyNight).lerp(hemiSkyDay, dayFactor);
    hemiLight.groundColor.copy(hemiGroundNight).lerp(hemiGroundDay, dayFactor);
    hemiLight.intensity = 0.36 + dayFactor * 0.44;

    scene.fog.color.copy(fogNightCol).lerp(fogDayCol, dayFactor).lerp(fogTwilightCol, twilight * 0.52);
    cloudMat.color.copy(cloudNightCol).lerp(cloudDayCol, dayFactor).lerp(cloudTwilightCol, twilight * 0.55);

    const nightGlow = 1.0 - dayFactor;
    treeLights.forEach((pl) => {
      pl.intensity = 0.3 + nightGlow * 1.45;
    });
    if (tentState.placed) {
      tentLight.intensity = 0.45 + nightGlow * 1.85;
    } else {
      tentLight.intensity = 0;
    }

    // Horloge HUD
    const totalMins = Math.floor(gameState.dayTime * 24 * 60) % 1440;
    const hh = String(Math.floor(totalMins / 60)).padStart(2, '0');
    const mm = String(totalMins % 60).padStart(2, '0');
    const sleepingWindow = isSleepTime();
    const phase = sleepingWindow ? 'Nuit' : (twilight > 0.38 ? 'Crépuscule' : 'Jour');
    dom.timeBadge.innerHTML = `${sleepingWindow ? ICONS.moon : ICONS.sun}<span>${hh}:${mm} • ${phase}</span>`;

    // Volume & chaleur de la musique selon l'état du jeu et l'heure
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

    // Animation de rétrécissement des touffes/épis coupés + repousse progressive sans affecter la barre de progression
    let grassDirty = false;
    let wheatDirty = false;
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
          if (g.islandId === 1) {
            grassInst.setMatrixAt(g.instIdx, dummy.matrix);
            grassDirty = true;
          } else {
            wheatInst.setMatrixAt(g.instIdx, dummy.matrix);
            wheatDirty = true;
          }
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
                if (cell.cutTufts < cell.totalTufts) {
                  setCellSoilState(cell, false);
                }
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
        if (g.islandId === 1) {
          grassInst.setMatrixAt(g.instIdx, dummy.matrix);
          grassDirty = true;
        } else {
          wheatInst.setMatrixAt(g.instIdx, dummy.matrix);
          wheatDirty = true;
        }
      }
    }
    if (grassDirty) grassInst.instanceMatrix.needsUpdate = true;
    if (wheatDirty) wheatInst.instanceMatrix.needsUpdate = true;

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

    // Balises radar (ciblent les touffes jamais coupées restantes pour le 100 %)
    if (gameState.radarTimer > 0) {
      gameState.radarTimer -= dt;
      let bIdx = 0;
      for (let i = 0; i < grassTufts.length && bIdx < radarBeacons.length; i++) {
        const g = grassTufts[i];
        if (!g.everCut && g.islandId === gameState.activeIslandView) {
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
