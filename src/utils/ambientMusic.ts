/**
 * Synthesizes a soft, warm felt-piano / music-box bridal progression via Web Audio API.
 * Uses zero external network audio files and activates only from an explicit user gesture.
 */

const MELODY_SEQUENCE: ReadonlyArray<{ notes: number[]; delaySec: number; durationSec: number }> = [
  // Fmaj7
  { notes: [174.61, 261.63, 329.63, 440.0], delaySec: 0.0, durationSec: 2.8 },
  { notes: [523.25], delaySec: 0.9, durationSec: 1.6 },
  { notes: [440.0], delaySec: 1.8, durationSec: 1.5 },
  // C/E
  { notes: [164.81, 261.63, 329.63, 392.0], delaySec: 2.7, durationSec: 2.8 },
  { notes: [493.88], delaySec: 3.6, durationSec: 1.6 },
  { notes: [392.0], delaySec: 4.5, durationSec: 1.5 },
  // Dm7
  { notes: [146.83, 220.0, 261.63, 349.23], delaySec: 5.4, durationSec: 2.8 },
  { notes: [440.0], delaySec: 6.3, durationSec: 1.6 },
  { notes: [349.23], delaySec: 7.2, durationSec: 1.5 },
  // Bbmaj7 -> Csus4
  { notes: [116.54, 233.08, 293.66, 349.23], delaySec: 8.1, durationSec: 2.6 },
  { notes: [440.0], delaySec: 9.0, durationSec: 1.5 },
  { notes: [130.81, 261.63, 349.23, 392.0], delaySec: 10.2, durationSec: 2.6 },
  { notes: [329.63, 392.0], delaySec: 11.4, durationSec: 1.8 },
];

const LOOP_DURATION_MS = 12800;

class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private playing = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1450;
      filter.Q.value = 0.6;
      filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      (this.masterGain as GainNode & { inputFilter?: BiquadFilterNode }).inputFilter = filter;
    }
    return this.ctx;
  }

  private scheduleLoop(): void {
    const ctx = this.ctx;
    const master = this.masterGain as (GainNode & { inputFilter?: BiquadFilterNode }) | null;
    if (!ctx || !master || !this.playing) return;
    const target = master.inputFilter ?? master;
    const baseTime = ctx.currentTime + 0.06;

    for (const step of MELODY_SEQUENCE) {
      step.notes.forEach((freq, idx) => {
        const start = baseTime + step.delaySec + idx * 0.09;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const noteGain = ctx.createGain();
        const overGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, start);
        overGain.gain.setValueAtTime(0.08, start);

        const peak = idx === 0 ? 0.22 : 0.14;
        noteGain.gain.setValueAtTime(0.0001, start);
        noteGain.gain.linearRampToValueAtTime(peak, start + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, start + step.durationSec);

        osc.connect(noteGain);
        overtone.connect(overGain);
        overGain.connect(noteGain);
        noteGain.connect(target);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + step.durationSec + 0.05);
        overtone.stop(start + step.durationSec + 0.05);
      });
    }
  }

  public async play(): Promise<boolean> {
    if (this.playing) return true;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return false;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.playing = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.085, now + 1.0);

      this.scheduleLoop();
      this.loopTimer = window.setInterval(() => {
        this.scheduleLoop();
      }, LOOP_DURATION_MS);
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public pause(): void {
    this.playing = false;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer();
