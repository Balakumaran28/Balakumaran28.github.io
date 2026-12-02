/**
 * Procedural Web Audio Sketchbook Sound Synthesizer
 * Synthesizes organic sketchbook, wood, and paper sound effects
 * using the Web Audio API without requiring any external audio files.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = false;
  private ambientGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientTimer: number | null = null;
  private ambientStep: number = 0;

  private initCtx() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setEnabled(on: boolean) {
    this.enabled = on;
    if (on) {
      this.initCtx();
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Subtle, Vibrant & Positive Ambient Soundtrack
   * Uplifting Major-7th / Cmaj9 progression with soft warm pads and gentle pentatonic plucks
   */
  private startAmbient() {
    if (typeof window === "undefined" || !this.enabled) return;
    if (this.ambientTimer !== null) return;

    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2100, now);
    filter.Q.setValueAtTime(0.6, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.22, now + 1.1);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.ambientFilter = filter;
    this.ambientGain = masterGain;
    this.ambientStep = 0;

    // Schedule first phrase immediately so background music starts smoothly right on click
    this.scheduleAmbientStep();
    this.ambientTimer = window.setInterval(() => {
      if (!this.enabled || document.hidden) return;
      this.scheduleAmbientStep();
    }, 390);
  }

  private stopAmbient() {
    if (typeof window !== "undefined" && this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }

    const gain = this.ambientGain;
    const filter = this.ambientFilter;
    this.ambientGain = null;
    this.ambientFilter = null;

    if (gain && this.ctx) {
      const now = this.ctx.currentTime;
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
        gain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
        window.setTimeout(() => {
          try {
            gain.disconnect();
            filter?.disconnect();
          } catch {
            // Ignore cleanup errors when audio graph is already torn down
          }
        }, 360);
      } catch {
        // Ignore teardown timing edge cases
      }
    }
  }

  private scheduleAmbientStep() {
    if (!this.enabled || !this.ctx || !this.ambientFilter) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dest = this.ambientFilter;

    // 4-bar uplifting progression: Fmaj7 -> G6 -> Em7 -> Cmaj9 (8 steps per chord)
    const chords: readonly (readonly number[])[] = [
      [174.61, 261.63, 329.63, 440.0], // Fmaj7
      [196.0, 293.66, 392.0, 493.88],  // G6
      [164.81, 246.94, 392.0, 493.88], // Em7
      [130.81, 261.63, 329.63, 392.0], // Cmaj9
    ];
    const melodies: readonly (readonly (number | null)[])[] = [
      [523.25, 659.25, 587.33, 880.0, null, 783.99, 659.25, 523.25],
      [587.33, 783.99, 659.25, 987.77, null, 783.99, 659.25, 587.33],
      [493.88, 659.25, 783.99, 987.77, null, 880.0, 783.99, 659.25],
      [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, null],
    ];

    const stepInPhrase = this.ambientStep % 8;
    const chordIdx = Math.floor((this.ambientStep / 8) % chords.length);
    this.ambientStep += 1;

    // Warm sustained chord pad at the start of each bar
    if (stepInPhrase === 0) {
      const chord = chords[chordIdx];
      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const padGain = ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now);

        const peak = idx === 0 ? 0.045 : 0.022;
        padGain.gain.setValueAtTime(0.0001, now);
        padGain.gain.linearRampToValueAtTime(peak, now + 0.65);
        padGain.gain.linearRampToValueAtTime(peak * 0.72, now + 2.3);
        padGain.gain.linearRampToValueAtTime(0.0001, now + 3.25);

        osc.connect(padGain);
        padGain.connect(dest);
        osc.start(now);
        osc.stop(now + 3.3);
      });
    }

    // Light vibrant sparkle bell melody note
    const noteFreq = melodies[chordIdx][stepInPhrase];
    if (noteFreq) {
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(noteFreq, now);

      harmonic.type = "sine";
      harmonic.frequency.setValueAtTime(noteFreq * 2, now);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.065, now + 0.025);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.72);

      osc.connect(noteGain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(noteGain);
      noteGain.connect(dest);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 0.75);
      harmonic.stop(now + 0.75);
    }
  }

  /**
   * Tactile Paper Rustle / Parchment Open Sound
   * Filtered white noise burst with exponential decay
   */
  public playPaperRustle() {
    if (!this.enabled) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 0.18; // 180ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.Q.setValueAtTime(1.8, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  }

  /**
   * Warm Wooden Door Creak / Knock Sound
   * Low frequency resonant pulse with wood-like harmonics
   */
  public playDoorKnock() {
    if (!this.enabled) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.14);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  /**
   * Graphite Pencil Stroke / Filter Tab Scratch
   */
  public playPencilScratch() {
    if (!this.enabled) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.09;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(2400, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
  }

  /**
   * Harmonic Brass Trophy Chime
   */
  public playTrophyChime() {
    if (!this.enabled) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [587.33, 880, 1174.66]; // D5, A5, D6 harmonic chord

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      gain.gain.setValueAtTime(0.12, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.52);
    });
  }

  /**
   * Tactile Button Click
   */
  public playClick() {
    if (!this.enabled) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.04);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.045);
  }
}

export const sound = new SoundEngine();
