/**
 * Fantasy RPG Audio Engine (Web Audio API)
 * Pure synthesized cheerful fantasy music & sound effects — zero external files needed.
 */
class FantasyAudio {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.musicTimer = null;
    this.musicPlaying = false;
    this.step = 0;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.7;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.16;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.45;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.7, this.ctx.currentTime, 0.06);
    }
    if (!this.isMuted && !this.musicPlaying) {
      this.startMusic();
    }
    return this.isMuted;
  }

  playTone(freq, duration = 0.25, type = 'sine', startOffset = 0, gainVal = 0.25, dest = null) {
    if (!this.ensureContext() || this.isMuted) return;
    const now = this.ctx.currentTime + startOffset;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(dest || this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  startMusic() {
    if (this.musicPlaying || !this.ensureContext()) return;
    this.musicPlaying = true;

    // Gentle storybook fantasy arpeggio loop (C - Am - F - G)
    const melody = [
      523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 659.25,
      440.00, 523.25, 659.25, 880.00, 659.25, 523.25, 493.88, 523.25,
      349.23, 440.00, 523.25, 698.46, 523.25, 440.00, 392.00, 440.00,
      392.00, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 523.25
    ];
    const bass = [
      261.63, null, null, null, 261.63, null, null, null,
      220.00, null, null, null, 220.00, null, null, null,
      174.61, null, null, null, 174.61, null, null, null,
      196.00, null, null, null, 196.00, null, null, null
    ];

    this.musicTimer = setInterval(() => {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running') return;
      const i = this.step % melody.length;
      const note = melody[i];
      if (note) {
        this.playTone(note, 0.42, 'triangle', 0, 0.22, this.musicGain);
        if (i % 4 === 0) {
          this.playTone(note * 2, 0.55, 'sine', 0.02, 0.06, this.musicGain);
        }
      }
      const b = bass[i];
      if (b) {
        this.playTone(b, 0.9, 'sine', 0, 0.28, this.musicGain);
      }
      this.step++;
    }, 340);
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  click() {
    this.playTone(587.33, 0.09, 'sine', 0, 0.22);
    this.playTone(880.0, 0.12, 'triangle', 0.04, 0.15);
  }

  collect() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.22, 'triangle', idx * 0.055, 0.25);
    });
  }

  hop() {
    if (!this.ensureContext() || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(560, now + 0.12);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.24, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  bloom() {
    const chord = [440, 554.37, 659.25, 880, 1108.73];
    chord.forEach((n, idx) => {
      this.playTone(n, 0.35, 'sine', idx * 0.04, 0.18);
    });
  }

  gateOpen() {
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.45, 'triangle', idx * 0.07, 0.22);
    });
  }

  correct() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.32, 'triangle', idx * 0.08, 0.28);
    });
    this.playTone(1046.5, 0.65, 'sine', 0.35, 0.24);
  }

  wrong() {
    this.playTone(330, 0.18, 'triangle', 0, 0.22);
    this.playTone(277.18, 0.26, 'sine', 0.12, 0.22);
  }

  victory() {
    const seq = [
      { f: 523.25, t: 0.00, d: 0.18 },
      { f: 659.25, t: 0.14, d: 0.18 },
      { f: 783.99, t: 0.28, d: 0.18 },
      { f: 1046.5, t: 0.44, d: 0.38 },
      { f: 783.99, t: 0.68, d: 0.16 },
      { f: 1046.5, t: 0.84, d: 0.72 },
      { f: 1318.5, t: 0.84, d: 0.72 }
    ];
    seq.forEach(s => {
      this.playTone(s.f, s.d, 'triangle', s.t, 0.26);
    });
  }
}

window.fantasyAudio = new FantasyAudio();
