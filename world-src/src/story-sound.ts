/**
 * Sounds for the last extra stories, made on the spot with Web Audio (no files): wind, a rumble,
 * a crackling fire, a soft voice-like tone, stones and harp strings. Every story can be played
 * without them; whatever is heard is also shown.
 */
export type Noise = 'wind' | 'quake' | 'fire';
export interface StorySound {
  noise(kind: Noise, seconds: number): void;
  /** A quiet tone that grows as the walker stands still, 0…1; 0 ends it. */
  hush(level: number): void;
  thud(): void;
  string(frequency: number): void;
  /** Ends whatever still sounds. */
  stop(): void;
}

const SHAPE: Record<Noise, { type: BiquadFilterType; hz: number; to: number; gain: number }> = {
  wind: { type: 'bandpass', hz: 380, to: 900, gain: 0.16 },
  quake: { type: 'lowpass', hz: 90, to: 60, gain: 0.5 },
  fire: { type: 'highpass', hz: 1400, to: 900, gain: 0.05 },
};

export function storySound(audio: () => AudioContext): StorySound {
  let grain: AudioBuffer | null = null;
  let playing: { src: AudioScheduledSourceNode; gain: GainNode }[] = [];
  let tone: { o: OscillatorNode; gain: GainNode } | null = null;
  const safely = (run: (ctx: AudioContext) => void) => {
    try {
      run(audio());
    } catch {
      /* no audio */
    }
  };
  const buffer = (ctx: AudioContext) => {
    if (!grain) {
      grain = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = grain.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return grain;
  };
  const endTone = (ctx: AudioContext) => {
    if (!tone) return;
    tone.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
    tone.o.stop(ctx.currentTime + 1);
    tone = null;
  };
  return {
    noise: (kind, seconds) =>
      safely((ctx) => {
        const s = SHAPE[kind];
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = buffer(ctx);
        src.loop = true;
        const f = ctx.createBiquadFilter();
        f.type = s.type;
        f.frequency.setValueAtTime(s.hz, now);
        f.frequency.linearRampToValueAtTime(s.to, now + seconds / 2);
        f.frequency.linearRampToValueAtTime(s.hz, now + seconds);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(s.gain, now + seconds * 0.35);
        gain.gain.linearRampToValueAtTime(0.0001, now + seconds);
        src.connect(f).connect(gain).connect(ctx.destination);
        src.start(now);
        src.stop(now + seconds + 0.05);
        const entry = { src, gain };
        playing.push(entry);
        src.onended = () => (playing = playing.filter((p) => p !== entry));
      }),
    hush: (level) => {
      // Nothing to end and nothing to begin: do not wake the audio for silence.
      if (level <= 0 && !tone) return;
      safely((ctx) => {
        if (level <= 0) return endTone(ctx);
        if (!tone) {
          const o = ctx.createOscillator();
          const gain = ctx.createGain();
          o.type = 'sine';
          o.frequency.value = 523.25;
          gain.gain.value = 0.0001;
          o.connect(gain).connect(ctx.destination);
          o.start();
          tone = { o, gain };
        }
        tone.gain.gain.setTargetAtTime(0.004 + 0.028 * level, ctx.currentTime, 0.15);
      });
    },
    thud: () =>
      safely((ctx) => {
        const now = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.frequency.setValueAtTime(150, now);
        o.frequency.exponentialRampToValueAtTime(48, now + 0.18);
        g.gain.setValueAtTime(0.22, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        o.connect(g).connect(ctx.destination);
        o.start(now);
        o.stop(now + 0.3);
      }),
    string: (frequency) =>
      safely((ctx) => {
        const now = ctx.currentTime;
        for (const [k, level] of [[1, 0.16], [2, 0.05], [3, 0.02]] as const) {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = k === 1 ? 'triangle' : 'sine';
          o.frequency.value = frequency * k;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.exponentialRampToValueAtTime(level, now + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 1.5 / k);
          o.connect(g).connect(ctx.destination);
          o.start(now);
          o.stop(now + 1.6 / k);
        }
      }),
    stop: () => {
      if (!playing.length && !tone) return;
      safely((ctx) => {
        for (const p of playing) {
          p.gain.gain.cancelScheduledValues(ctx.currentTime);
          p.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
          p.src.stop(ctx.currentTime + 0.4);
        }
        playing = [];
        endTone(ctx);
      });
    },
  };
}
