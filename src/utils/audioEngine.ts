import { Track } from '../types/vybz';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class VybzAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private progressTimer: number | null = null;
  private currentTrack: Track | null = null;
  private isPlaying = false;
  private volume = 0.6;
  private elapsedSec = 0;
  private stepIndex = 0;
  private onProgressCb: ((sec: number) => void) | null = null;
  private onEndedCb: (() => void) | null = null;
  private lastTickMs = 0;

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume * 0.35;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public setCallbacks(onProgress: (sec: number) => void, onEnded: () => void): void {
    this.onProgressCb = onProgress;
    this.onEndedCb = onEnded;
  }

  public setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.35, this.ctx.currentTime, 0.04);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public play(track: Track, startAtSec = 0): void {
    this.stopLoops();
    this.currentTrack = track;
    this.elapsedSec = Math.max(0, Math.min(startAtSec, track.durationSec));
    this.stepIndex = Math.floor(this.elapsedSec * (track.bpm / 60) * 2);
    this.isPlaying = true;
    this.lastTickMs = performance.now();

    const ctx = this.ensureContext();
    if (!ctx) return;

    const eighthMs = (60 / track.bpm / 2) * 1000;

    this.triggerStep();
    this.stepTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.triggerStep();
    }, eighthMs);

    this.progressTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.currentTrack) return;
      const now = performance.now();
      const dt = (now - this.lastTickMs) / 1000;
      this.lastTickMs = now;
      this.elapsedSec += dt;
      if (this.elapsedSec >= this.currentTrack.durationSec) {
        this.elapsedSec = this.currentTrack.durationSec;
        this.onProgressCb?.(this.elapsedSec);
        this.pause();
        this.onEndedCb?.();
        return;
      }
      this.onProgressCb?.(this.elapsedSec);
    }, 150);
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopLoops();
  }

  public seek(sec: number): void {
    if (!this.currentTrack) return;
    this.elapsedSec = Math.max(0, Math.min(sec, this.currentTrack.durationSec));
    this.stepIndex = Math.floor(this.elapsedSec * (this.currentTrack.bpm / 60) * 2);
    this.onProgressCb?.(this.elapsedSec);
  }

  public stop(): void {
    this.isPlaying = false;
    this.stopLoops();
    this.elapsedSec = 0;
    this.currentTrack = null;
    this.onProgressCb?.(0);
  }

  private stopLoops(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  private triggerStep(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    const track = this.currentTrack;
    if (!ctx || !master || !track) return;

    const now = ctx.currentTime;
    const stepInBar = this.stepIndex % 8;
    const barIndex = Math.floor(this.stepIndex / 8) % track.chordRoots.length;
    const rootMidi = track.chordRoots[barIndex];
    const intervals = track.progressionSemitones[barIndex % track.progressionSemitones.length];
    const barDur = (60 / track.bpm) * 4;

    // Warm pad chord on beat 1 of each bar
    if (stepInBar === 0) {
      intervals.forEach((semi, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = track.mood === 'synthwave' || track.mood === 'retrowave' ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(midiToFreq(rootMidi + semi), now);
        osc.detune.value = (idx - 1.5) * 6;

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(
          track.mood === 'ambient' ? 680 : track.mood === 'lofi' ? 920 : 1450,
          now
        );

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(track.mood === 'ambient' ? 0.08 : 0.06, now + 0.18);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + barDur * 0.96);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start(now);
        osc.stop(now + barDur);
      });

      // Sub bass note
      const bass = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(midiToFreq(rootMidi - 12), now);
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.22, now + 0.06);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + barDur * 0.88);
      bass.connect(bassGain);
      bassGain.connect(master);
      bass.start(now);
      bass.stop(now + barDur);
    }

    // Subtle bass pulse on off-beat for house / synthwave / retrowave
    if (
      (track.mood === 'house' || track.mood === 'synthwave' || track.mood === 'retrowave') &&
      stepInBar % 2 === 1
    ) {
      const pulse = ctx.createOscillator();
      const pFilter = ctx.createBiquadFilter();
      const pGain = ctx.createGain();
      pulse.type = 'sawtooth';
      pulse.frequency.setValueAtTime(midiToFreq(rootMidi - 12), now);
      pFilter.type = 'lowpass';
      pFilter.frequency.setValueAtTime(340, now);
      pGain.gain.setValueAtTime(0.0001, now);
      pGain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
      pGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      pulse.connect(pFilter);
      pFilter.connect(pGain);
      pGain.connect(master);
      pulse.start(now);
      pulse.stop(now + 0.25);
    }

    // Melodic arpeggio / pluck
    const arpIdx = track.arpPattern[stepInBar % track.arpPattern.length];
    if (arpIdx >= 0) {
      const arpNote = rootMidi + 12 + intervals[arpIdx % intervals.length];
      const pluck = ctx.createOscillator();
      const pluckFilter = ctx.createBiquadFilter();
      const pluckGain = ctx.createGain();

      pluck.type = track.mood === 'lofi' || track.mood === 'chillhop' ? 'sine' : 'triangle';
      pluck.frequency.setValueAtTime(midiToFreq(arpNote), now);

      pluckFilter.type = 'lowpass';
      pluckFilter.frequency.setValueAtTime(track.mood === 'ambient' ? 1200 : 2200, now);

      const peak = track.mood === 'ambient' ? 0.075 : 0.095;
      pluckGain.gain.setValueAtTime(0.0001, now);
      pluckGain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
      pluckGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

      pluck.connect(pluckFilter);
      pluckFilter.connect(pluckGain);
      pluckGain.connect(master);
      pluck.start(now);
      pluck.stop(now + 0.38);
    }

    // Gentle synthesized drums for rhythmic tracks
    if (track.hasDrums) {
      // Soft kick
      if (stepInBar === 0 || stepInBar === 4) {
        const kick = ctx.createOscillator();
        const kGain = ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(125, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        kGain.gain.setValueAtTime(0.28, now);
        kGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        kick.connect(kGain);
        kGain.connect(master);
        kick.start(now);
        kick.stop(now + 0.24);
      }

      // Soft tick hat
      if (stepInBar % 2 === 1) {
        const bufferSize = Math.floor(ctx.sampleRate * 0.035);
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(6500, now);
        const hGain = ctx.createGain();
        hGain.gain.setValueAtTime(0.045, now);
        hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        noise.connect(hp);
        hp.connect(hGain);
        hGain.connect(master);
        noise.start(now);
      }

      // Mellow snare/clap on beat 3 (step 4? here 8 eighth steps = 1 bar: beats 2 & 4 are steps 2 & 6)
      if (stepInBar === 2 || stepInBar === 6) {
        const bufferSize = Math.floor(ctx.sampleRate * 0.09);
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
        }
        const snare = ctx.createBufferSource();
        snare.buffer = noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1600, now);
        const sGain = ctx.createGain();
        sGain.gain.setValueAtTime(track.mood === 'lofi' ? 0.055 : 0.08, now);
        sGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        snare.connect(bp);
        bp.connect(sGain);
        sGain.connect(master);
        snare.start(now);
      }
    }

    this.stepIndex += 1;
  }

  // Crisp synthesized game SFX
  public playSfx(type: 'click' | 'flip' | 'match' | 'wrong' | 'win' | 'lose' | 'draw', enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tone = (freq: number, endFreq: number, dur: number, delay = 0, vol = 0.09, wave: OscillatorType = 'triangle') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + delay + dur);
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(vol, now + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    };

    switch (type) {
      case 'click':
        tone(520, 420, 0.06, 0, 0.06, 'sine');
        break;
      case 'flip':
        tone(340, 560, 0.08, 0, 0.06, 'triangle');
        break;
      case 'match':
        tone(523.25, 523.25, 0.12, 0, 0.08, 'triangle');
        tone(659.25, 659.25, 0.16, 0.09, 0.08, 'triangle');
        break;
      case 'wrong':
        tone(240, 170, 0.16, 0, 0.07, 'sawtooth');
        break;
      case 'win':
        tone(523.25, 523.25, 0.14, 0, 0.09, 'triangle');
        tone(659.25, 659.25, 0.14, 0.1, 0.09, 'triangle');
        tone(783.99, 783.99, 0.24, 0.2, 0.1, 'triangle');
        break;
      case 'lose':
        tone(340, 290, 0.16, 0, 0.08, 'triangle');
        tone(240, 180, 0.25, 0.12, 0.08, 'triangle');
        break;
      case 'draw':
        tone(440, 440, 0.12, 0, 0.07, 'sine');
        tone(440, 440, 0.14, 0.14, 0.07, 'sine');
        break;
    }
  }
}

export const audioEngine = new VybzAudioEngine();

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
