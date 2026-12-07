import { ref } from 'vue'

let ctx = null;
let master = null;
let schedulerId = null;
let nextNoteTime = 0;
let step = 0;

const NOTE_LENGTH = 0.42; // seconds per note (gentle tempo)
// Four arpeggiated chords (F, Dm, Bb, C) as MIDI note numbers
const BARS = [
  [65, 72, 77, 81, 84, 81, 77, 72],
  [62, 69, 74, 77, 81, 77, 74, 69],
  [58, 65, 70, 74, 77, 74, 70, 65],
  [60, 67, 72, 76, 79, 76, 72, 67]
];
const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

function setupSynth() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  ctx = new AudioCtx();

  master = ctx.createGain();
  master.gain.value = 0;

  // Warm the sound and add a soft echo
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 2600;

  const delay = ctx.createDelay();
  delay.delayTime.value = NOTE_LENGTH * 1.5;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.3;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;

  master.connect(tone);
  tone.connect(ctx.destination);
  tone.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(ctx.destination);
  return true;
}

function playNote(midi, time, volume) {
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  overtone.type = "triangle";
  osc.frequency.value = midiToHz(midi);
  overtone.frequency.value = midiToHz(midi) * 2;

  const overtoneGain = ctx.createGain();
  overtoneGain.gain.value = 0.12;

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.8);

  osc.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(master);

  osc.start(time);
  overtone.start(time);
  osc.stop(time + 1.9);
  overtone.stop(time + 1.9);
}

function scheduler() {
  while (nextNoteTime < ctx.currentTime + 0.3) {
    const bar = BARS[Math.floor(step / 8) % BARS.length];
    const index = step % 8;
    const volume = index === 0 ? 0.16 : 0.09; // a slightly stronger first beat
    playNote(bar[index], nextNoteTime, volume);
    nextNoteTime += NOTE_LENGTH;
    step++;
  }
}


export const playing = ref(false)
let requested = false
let muted = false
let revision = 0

export async function syncMusic() {
  const current = ++revision
  clearInterval(schedulerId)
  playing.value = false
  if (!requested || document.hidden) {
    if (ctx) await ctx.suspend().catch(() => {})
    return
  }
  try {
    if (!ctx && !setupSynth()) return
    await ctx.resume()
    if (current !== revision || ctx.state !== 'running') return
    nextNoteTime = ctx.currentTime + 0.08
    master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.15)
    schedulerId = setInterval(scheduler, 100)
    scheduler()
    playing.value = true
  } catch {
    if (current === revision) requested = false
  }
}

export function toggleMusic() {
  requested = !requested
  muted = !requested
  syncMusic()
}

export function playOnOpen() {
  if (!muted) {
    requested = true
    syncMusic()
  }
}
