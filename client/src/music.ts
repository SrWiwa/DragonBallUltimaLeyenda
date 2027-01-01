// Música y efectos sintetizados estilo Dragon Ball (sin archivos ni temas
// con copyright): menú orquestal/rock heroico, combate intenso distinto y
// efectos anime (carga de Ki, aura SSJ, teletransporte, golpes, rayos,
// explosiones y ultimate). Volumen agradable con compresor; bucle limpio.
// Solo suena tras la primera interacción del usuario (política autoplay).
export type MusicMode = "menu" | "battle" | null;

const NOTE: Record<string, number> = {};
["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"].forEach((n, i) => {
  for (let oct = 1; oct <= 6; oct++) NOTE[`${n}${oct}`] = 440 * Math.pow(2, (i - 9 + (oct - 4) * 12) / 12);
});

class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private nextTime = 0;
  mode: MusicMode = null;
  enabled = typeof localStorage !== "undefined" && localStorage.getItem("db-sound") !== "off";

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 6; comp.attack.value = 0.004; comp.release.value = 0.24;
      comp.connect(this.ctx.destination);
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.62;
      this.master.connect(comp);
      this.musicBus = this.ctx.createGain(); this.musicBus.gain.value = 0.5; this.musicBus.connect(this.master);
      this.sfxBus = this.ctx.createGain(); this.sfxBus.gain.value = 0.9; this.sfxBus.connect(this.master);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    try { localStorage.setItem("db-sound", on ? "on" : "off"); } catch { /* noop */ }
    if (!on) this.stopLoop();
    else if (this.mode) this.startLoop();
  }

  setMode(mode: MusicMode) {
    if (this.mode === mode) return;
    this.mode = mode;
    this.step = 0;
    if (mode && this.enabled) this.startLoop();
    else this.stopLoop();
  }

  private startLoop() {
    const ctx = this.ensure();
    if (!ctx || this.timer !== null) return;
    this.nextTime = ctx.currentTime + 0.08;
    this.timer = window.setInterval(() => this.schedule(), 40);
  }
  private stopLoop() {
    if (this.timer !== null) { clearInterval(this.timer); this.timer = null; }
  }

  private tone(freq: number, time: number, dur: number, type: OscillatorType, vol: number,
    opts: { slideTo?: number; bus?: GainNode | null; detune?: number; cutoff?: number; attack?: number } = {}) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    if (opts.detune) osc.detune.value = opts.detune;
    if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.slideTo), time + dur);
    const attack = opts.attack ?? 0.012;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(vol, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    let node: AudioNode = osc;
    if (opts.cutoff) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass"; filter.frequency.value = opts.cutoff;
      osc.connect(filter); node = filter;
    }
    node.connect(gain); gain.connect(opts.bus ?? this.musicBus ?? this.master);
    osc.start(time); osc.stop(time + dur + 0.05);
  }

  // Guitarra synth con distorsión suave (chugs y riffs de combate)
  private guitar(freq: number, time: number, dur: number, vol: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator(); osc.type = "sawtooth"; osc.frequency.value = freq;
    const shaper = this.ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(2.6 * x); }
    shaper.curve = curve;
    const filter = this.ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 2600;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(shaper); shaper.connect(filter); filter.connect(gain); gain.connect(this.musicBus);
    osc.start(time); osc.stop(time + dur + 0.03);
  }

  private noise(time: number, dur: number, vol: number, freq: number,
    opts: { type?: BiquadFilterType; bus?: GainNode | null; slideTo?: number; q?: number } = {}) {
    if (!this.ctx || !this.master) return;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len * 0.55);
    const src = this.ctx.createBufferSource(); src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = opts.type ?? "bandpass"; filter.frequency.setValueAtTime(freq, time);
    if (opts.slideTo) filter.frequency.exponentialRampToValueAtTime(opts.slideTo, time + dur);
    filter.Q.value = opts.q ?? 0.9;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(filter); filter.connect(gain); gain.connect(opts.bus ?? this.musicBus ?? this.master);
    src.start(time);
  }

  private kick(t: number, vol = 0.5) { this.tone(130, t, 0.16, "sine", vol, { slideTo: 42 }); }
  private snare(t: number, vol = 0.22) { this.noise(t, 0.11, vol, 1900, { type: "highpass" }); this.tone(210, t, 0.07, "triangle", vol * 0.5); }
  private hat(t: number, vol = 0.07) { this.noise(t, 0.035, vol, 8200, { type: "highpass" }); }

  private schedule() {
    if (!this.ctx || !this.mode || !this.enabled) return;
    const bpm = this.mode === "battle" ? 160 : 118;
    const stepDur = 60 / bpm / 2; // corcheas
    while (this.nextTime < this.ctx.currentTime + 0.18) {
      this.playStep(this.step, this.nextTime, stepDur);
      this.nextTime += stepDur;
      this.step = (this.step + 1) % 128; // 8 compases: bucle largo y limpio
    }
  }

  private playStep(step: number, t: number, dur: number) {
    const bar = Math.floor(step / 16);
    const inBar = step % 16;
    if (this.mode === "menu") {
      // Heroico orquestal/rock: D – Bm – G – A (x2), metales + cuerdas + guitarra
      const roots = ["D3", "B2", "G2", "A2", "D3", "B2", "G2", "A2"];
      const chords = [
        ["D4", "F#4", "A4"], ["B3", "D4", "F#4"], ["G3", "B3", "D4"], ["A3", "C#4", "E4"],
        ["D4", "F#4", "A4"], ["B3", "D4", "F#4"], ["G3", "B3", "D4"], ["A3", "C#4", "E4"],
      ];
      const root = roots[bar]!;
      const chord = chords[bar]!;
      if (inBar === 0 || inBar === 8) this.tone(NOTE[root]!, t, dur * 7, "triangle", 0.2, { cutoff: 900 });
      if (inBar % 4 === 0) this.kick(t, 0.34);
      if (inBar === 4 || inBar === 12) this.snare(t, 0.16);
      if (inBar % 2 === 0) this.hat(t, 0.045);
      // Cuerdas: acorde sostenido desafinado en coro
      if (inBar === 0) for (const n of chord) {
        this.tone(NOTE[n]!, t, dur * 15, "sawtooth", 0.028, { cutoff: 1800, detune: -7, attack: 0.14 });
        this.tone(NOTE[n]!, t, dur * 15, "sawtooth", 0.028, { cutoff: 1800, detune: 7, attack: 0.14 });
      }
      // Guitarra rítmica en corcheas suaves
      if (inBar % 2 === 0) this.guitar(NOTE[root]! * 2, t, dur * 0.8, 0.05);
      // Melodía de metales (original, espíritu aventurero)
      const melody: (string | null)[] = [
        "A4", null, "D5", null, "F#5", null, "E5", "D5", "C#5", null, "D5", null, null, null, "A4", null,
        "B4", null, "D5", null, "F#5", null, "E5", "D5", "B4", null, "A4", null, null, null, null, null,
        "G4", null, "B4", null, "D5", null, "B4", "G4", "A4", null, "B4", null, null, null, "D5", null,
        "C#5", null, "E5", null, "A5", null, "G5", "E5", "C#5", null, "D5", null, null, null, null, null,
        "A4", null, "D5", null, "F#5", null, "A5", null, "G5", null, "F#5", "E5", "D5", null, null, null,
        "B4", null, "F#5", null, "E5", null, "D5", "B4", "A4", null, "B4", null, null, null, null, null,
        "G4", null, "D5", null, "B4", null, "G4", "A4", "B4", null, "D5", null, "E5", null, null, null,
        "C#5", null, "E5", null, "D5", null, "C#5", "B4", "A4", null, null, null, "D5", null, null, null,
      ];
      const note = melody[step];
      if (note) {
        this.tone(NOTE[note]!, t, dur * 2.1, "sawtooth", 0.075, { cutoff: 3200, attack: 0.03 });
        this.tone(NOTE[note]! / 2, t, dur * 2.1, "triangle", 0.05, { cutoff: 1600 });
      }
    } else {
      // Combate intenso: menor armónico, doble bombo, chugs y riff
      const roots = ["D2", "D2", "Bb1", "C2", "D2", "D2", "F2", "A1"];
      const root = roots[bar]!;
      const base = NOTE[root]!;
      if (inBar % 2 === 0 || inBar === 7 || inBar === 15) this.kick(t, 0.46);
      if (inBar === 4 || inBar === 12) this.snare(t, 0.26);
      this.hat(t, inBar % 2 === 0 ? 0.08 : 0.05);
      // Chug de guitarra en semicorcheas (aprox. con corcheas + acentos)
      const accent = inBar % 8 === 6 ? 1.5 : inBar % 8 === 3 ? Math.pow(2, 3 / 12) : 1;
      this.guitar(base * 2 * accent, t, dur * 0.72, 0.13);
      this.tone(base, t, dur * 0.9, "sawtooth", 0.1, { cutoff: 700 });
      // Riff principal con quinta
      const riff: Record<number, string> = {
        0: "D4", 2: "D4", 4: "F4", 6: "D4", 8: "G4", 10: "F4", 12: "E4", 14: "C#4",
        16: "D4", 18: "D4", 20: "F4", 22: "A4", 24: "G4", 26: "F4", 28: "E4", 30: "F4",
        32: "Bb3", 34: "Bb3", 36: "D4", 38: "Bb3", 40: "F4", 42: "D4", 44: "C4", 46: "Bb3",
        48: "C4", 50: "C4", 52: "E4", 54: "G4", 56: "A4", 58: "G4", 60: "E4", 62: "C#4",
        64: "D4", 66: "D4", 68: "F4", 70: "D4", 72: "A4", 74: "G4", 76: "F4", 78: "E4",
        80: "D4", 82: "D4", 84: "F4", 86: "A4", 88: "D5", 90: "C#5", 92: "A4", 94: "F4",
        96: "F4", 98: "F4", 100: "A4", 102: "C5", 104: "Bb4", 106: "A4", 108: "G4", 110: "F4",
        112: "A3", 114: "C#4", 116: "E4", 118: "A4", 120: "G4", 122: "E4", 124: "C#4", 126: "D4",
      };
      const note = riff[step];
      if (note) {
        this.tone(NOTE[note]!, t, dur * 1.5, "sawtooth", 0.06, { cutoff: 3400, detune: -6 });
        this.tone(NOTE[note]!, t, dur * 1.5, "sawtooth", 0.06, { cutoff: 3400, detune: 6 });
      }
      if (step === 0 || step === 64) this.noise(t, 0.5, 0.05, 5000, { type: "highpass" }); // platillo
    }
  }

  // Efectos estilo anime Dragon Ball, sintetizados
  sfx(kind: string) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.sfxBus) return;
    const t = ctx.currentTime + 0.01;
    const bus = this.sfxBus;
    const boom = (at: number, vol = 0.5) => {
      this.tone(110, at, 0.55, "sine", vol, { slideTo: 34, bus });
      this.noise(at, 0.5, vol * 0.55, 420, { type: "lowpass", bus });
    };
    const auraSwell = (at: number, dur: number, vol: number) => {
      // Aura SSJ: ruido filtrado que sube + coro de sierras desafinadas
      this.noise(at, dur, vol, 500, { slideTo: 2600, q: 2.2, bus });
      for (const det of [-14, -6, 0, 8, 15]) {
        this.tone(196, at, dur, "sawtooth", vol * 0.32, { slideTo: 392, detune: det, cutoff: 2400, attack: dur * 0.55, bus });
      }
    };
    switch (kind) {
      case "fisico": // golpe seco con impacto
        this.noise(t, 0.1, 0.34, 1100, { bus });
        this.tone(190, t, 0.16, "sine", 0.42, { slideTo: 52, bus });
        this.noise(t + 0.02, 0.07, 0.18, 3400, { type: "highpass", bus });
        break;
      case "ki": // rayo de Ki: carga breve + disparo + impacto
        this.tone(700, t, 0.16, "sawtooth", 0.1, { slideTo: 2100, cutoff: 4200, bus });
        this.noise(t + 0.1, 0.3, 0.16, 2800, { slideTo: 900, q: 1.6, bus });
        boom(t + 0.3, 0.34);
        break;
      case "ultimate": // carga épica, rayo enorme y explosión
        auraSwell(t, 0.55, 0.2);
        this.tone(240, t, 0.55, "sawtooth", 0.12, { slideTo: 1600, cutoff: 3800, bus });
        this.noise(t + 0.5, 0.65, 0.3, 3200, { slideTo: 700, q: 1.4, bus });
        this.tone(90, t + 0.5, 0.7, "sawtooth", 0.16, { slideTo: 48, cutoff: 900, bus });
        boom(t + 0.72, 0.62);
        break;
      case "charge": // carga de Ki con aura
        auraSwell(t, 0.7, 0.16);
        this.tone(220, t, 0.7, "triangle", 0.12, { slideTo: 880, bus });
        break;
      case "storyEvent": // evento guionizado de historia: transformación/fusión narrativa
        auraSwell(t, 0.85, 0.26);
        this.tone(160, t, 0.85, "sawtooth", 0.13, { slideTo: 1320, cutoff: 3600, bus });
        this.noise(t + 0.7, 0.5, 0.2, 1800, { slideTo: 5000, q: 2, bus });
        boom(t + 0.82, 0.55);
        [1046, 1318, 1568, 2093].forEach((f, i) => this.tone(f, t + 0.86 + i * 0.07, 0.4, "sine", 0.09, { bus }));
        break;
      case "heal":
        [523, 659, 784, 1046].forEach((f, i) => this.tone(f, t + i * 0.1, 0.32, "sine", 0.1, { bus }));
        break;
      case "buff":
        auraSwell(t, 0.4, 0.12);
        this.tone(440, t, 0.36, "square", 0.07, { slideTo: 990, cutoff: 3000, bus });
        break;
      case "debuff":
        this.tone(720, t, 0.4, "square", 0.08, { slideTo: 240, cutoff: 2400, bus });
        this.noise(t, 0.3, 0.08, 900, { slideTo: 300, bus });
        break;
      case "switch": // teletransporte
        this.noise(t, 0.2, 0.16, 600, { slideTo: 5200, q: 3, bus });
        this.tone(420, t, 0.2, "sine", 0.12, { slideTo: 1680, bus });
        this.noise(t + 0.18, 0.16, 0.12, 5200, { slideTo: 900, q: 3, bus });
        break;
      case "miss": // esquiva: whoosh
        this.noise(t, 0.18, 0.14, 900, { slideTo: 4200, q: 2.4, bus });
        break;
      case "faint":
        this.tone(440, t, 0.65, "triangle", 0.14, { slideTo: 82, bus });
        boom(t + 0.35, 0.3);
        break;
      case "summon":
        auraSwell(t, 0.9, 0.14);
        [392, 523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, t + i * 0.14, 0.5, "triangle", 0.11, { bus }));
        break;
      case "reveal":
        this.noise(t, 0.22, 0.1, 6500, { type: "highpass", bus });
        [1046, 1568].forEach((f, i) => this.tone(f, t + i * 0.09, 0.4, "sine", 0.11, { bus }));
        break;
      case "stun":
        this.tone(980, t, 0.3, "square", 0.08, { slideTo: 490, cutoff: 2800, bus });
        break;
      case "guard": // barrera de Ki que se levanta
        this.tone(520, t, 0.32, "triangle", 0.13, { slideTo: 1040, bus });
        this.noise(t, 0.28, 0.07, 2400, { slideTo: 3600, q: 2.4, bus });
        break;
      case "dodge": // esquiva veloz
        this.noise(t, 0.2, 0.16, 700, { slideTo: 4600, q: 2.6, bus });
        this.tone(880, t, 0.16, "sine", 0.06, { slideTo: 1760, bus });
        break;
      case "counter": // aguanta y devuelve el golpe
        this.noise(t, 0.08, 0.2, 1500, { bus });
        this.tone(240, t + 0.06, 0.2, "sine", 0.45, { slideTo: 58, bus });
        this.noise(t + 0.08, 0.1, 0.3, 1000, { bus });
        break;
      case "status": // quemadura / parálisis
        this.noise(t, 0.34, 0.14, 3200, { slideTo: 1400, q: 1.8, bus });
        this.tone(1240, t, 0.3, "square", 0.05, { slideTo: 620, cutoff: 3000, bus });
        break;
      case "phase": // el jefe cambia de fase: aura que explota
        auraSwell(t, 0.8, 0.24);
        this.tone(130, t, 0.8, "sawtooth", 0.14, { slideTo: 980, cutoff: 3600, bus });
        boom(t + 0.78, 0.58);
        this.noise(t + 0.78, 0.5, 0.2, 2000, { slideTo: 5200, q: 2, bus });
        break;
      default:
        this.tone(660, t, 0.08, "sine", 0.05, { bus });
    }
  }
}

export const music = new MusicEngine();
