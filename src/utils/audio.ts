/**
 * Web Audio API Synthesizer for Birthday Surprise
 * Generates romantic ambient chords, Happy Birthday melody, balloon pop sounds, and confetti sparkles.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlayingMusic = false;
  private currentTrack: 'romantic' | 'happy' = 'romantic';
  private timerId: number | null = null;
  private volumeNode: GainNode | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMusic(enable?: boolean): boolean {
    this.initCtx();
    if (enable !== undefined) {
      this.isPlayingMusic = enable;
    } else {
      this.isPlayingMusic = !this.isPlayingMusic;
    }

    if (this.isPlayingMusic) {
      this.startMelody();
    } else {
      this.stopMelody();
    }
    return this.isPlayingMusic;
  }

  public setTrack(track: 'romantic' | 'happy') {
    this.currentTrack = track;
    if (this.isPlayingMusic) {
      this.stopMelody();
      this.startMelody();
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlayingMusic;
  }

  public getCurrentTrack(): 'romantic' | 'happy' {
    return this.currentTrack;
  }

  private stopMelody() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private startMelody() {
    this.stopMelody();
    if (!this.ctx) return;

    this.volumeNode = this.ctx.createGain();
    this.volumeNode.gain.setValueAtTime(0.12, this.ctx.currentTime);
    this.volumeNode.connect(this.ctx.destination);

    if (this.currentTrack === 'romantic') {
      this.playRomanticLoop();
    } else {
      this.playHappyBirthdayLoop();
    }
  }

  private playRomanticLoop() {
    // Romantic Arpeggio notes in F Major / D minor: F4, A4, C5, E5, D5, C5, A4, G4
    const notes = [
      349.23, 440.00, 523.25, 659.25,
      587.33, 523.25, 440.00, 392.00,
      329.63, 392.00, 440.00, 523.25,
      587.33, 659.25, 698.46, 523.25
    ];
    let noteIdx = 0;

    const playNextNote = () => {
      if (!this.ctx || !this.isPlayingMusic || !this.volumeNode) return;

      const freq = notes[noteIdx];
      noteIdx = (noteIdx + 1) % notes.length;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      // Soft sine/triangle sound
      osc.type = noteIdx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      noteGain.gain.setValueAtTime(0, this.ctx.currentTime);
      noteGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.1);
      noteGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.2);

      osc.connect(noteGain);
      noteGain.connect(this.volumeNode);

      osc.start();
      osc.stop(this.ctx.currentTime + 1.25);
    };

    playNextNote();
    this.timerId = window.setInterval(playNextNote, 450);
  }

  private playHappyBirthdayLoop() {
    // Happy Birthday melody in C Major
    // C4 C4 D4 C4 F4 E4
    // C4 C4 D4 C4 G4 F4
    // C4 C4 C5 A4 F4 E4 D4
    // A#4 A#4 A4 F4 G4 F4
    const sequence: { f: number; d: number }[] = [
      { f: 261.63, d: 300 }, { f: 261.63, d: 300 }, { f: 293.66, d: 600 }, { f: 261.63, d: 600 }, { f: 349.23, d: 600 }, { f: 329.63, d: 1000 },
      { f: 261.63, d: 300 }, { f: 261.63, d: 300 }, { f: 293.66, d: 600 }, { f: 261.63, d: 600 }, { f: 392.00, d: 600 }, { f: 349.23, d: 1000 },
      { f: 261.63, d: 300 }, { f: 261.63, d: 300 }, { f: 523.25, d: 600 }, { f: 440.00, d: 600 }, { f: 349.23, d: 600 }, { f: 329.63, d: 600 }, { f: 293.66, d: 1000 },
      { f: 466.16, d: 300 }, { f: 466.16, d: 300 }, { f: 440.00, d: 600 }, { f: 349.23, d: 600 }, { f: 392.00, d: 600 }, { f: 349.23, d: 1200 }
    ];

    let seqIdx = 0;

    const playNext = () => {
      if (!this.ctx || !this.isPlayingMusic || !this.volumeNode) return;

      const item = sequence[seqIdx];
      seqIdx = (seqIdx + 1) % sequence.length;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(item.f, this.ctx.currentTime);

      noteGain.gain.setValueAtTime(0, this.ctx.currentTime);
      noteGain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + (item.d / 1000));

      osc.connect(noteGain);
      noteGain.connect(this.volumeNode);

      osc.start();
      osc.stop(this.ctx.currentTime + (item.d / 1000) + 0.1);

      this.timerId = window.setTimeout(playNext, item.d + 50);
    };

    playNext();
  }

  public playPopSound() {
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Frequency pitch drop for pop
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.12);

    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }

  public playSparkleSound() {
    this.initCtx();
    if (!this.ctx) return;

    const freqs = [1046.50, 1318.51, 1567.98, 2093.00];
    freqs.forEach((f, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, this.ctx.currentTime + i * 0.06);

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.06 + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + i * 0.06);
      osc.stop(this.ctx.currentTime + i * 0.06 + 0.22);
    });
  }

  public playCandleBlowSound() {
    this.initCtx();
    if (!this.ctx) return;

    // White noise buffer for blow sound
    const bufferSize = this.ctx.sampleRate * 0.5;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    whiteNoise.start();
    whiteNoise.stop(this.ctx.currentTime + 0.5);
  }
}

export const soundEngine = new SoundEngine();
