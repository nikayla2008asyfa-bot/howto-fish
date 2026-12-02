let ctx: AudioContext | null = null;
let gain: GainNode | null = null;
let started = false;

function start() {
  if (started) return;
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    ctx = new AC();

    const size = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const out = buffer.getChannelData(0);
    for (let i = 0; i < size; i++) out[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 500;

    gain = ctx.createGain();
    gain.gain.value = 0.025;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    started = true;
  } catch (e) {
    console.log("Audio tidak dapat dimulai:", e);
  }
}

export function muteSound() {
  if (gain && ctx) gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
}

export function unmuteSound() {
  start();
  if (gain && ctx) gain.gain.setTargetAtTime(0.025, ctx.currentTime, 0.05);
}

export function clickSound(enabled: boolean) {
  if (!enabled) return;
  start();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 520;
  g.gain.value = 0.035;
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start();
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
  osc.stop(ctx.currentTime + 0.12);
}
