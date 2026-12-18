import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(repo, 'marketing', 'ads', 'launch', '01-operations', 'v2', 'ad01-original-bed.wav');
const rate = 44100;
const duration = 20;
const samples = rate * duration;
const chords = [
  [146.83, 185.00, 220.00, 293.66],
  [123.47, 146.83, 185.00, 246.94],
  [98.00, 146.83, 196.00, 246.94],
  [110.00, 164.81, 220.00, 277.18],
];
const pcm = Buffer.alloc(samples * 4);
function tone(t, f) { return Math.sin(2 * Math.PI * f * t) + 0.16 * Math.sin(4 * Math.PI * f * t); }
for (let i = 0; i < samples; i++) {
  const t = i / rate;
  const section = Math.min(3, Math.floor(t / 5));
  const local = t - section * 5;
  const chord = chords[section];
  const attack = Math.min(1, local / 0.35);
  const release = Math.min(1, (5 - local) / 0.6);
  let v = 0;
  for (const f of chord) v += tone(t, f) * 0.022 * attack * release;
  for (let beat = 0; beat < 5; beat++) {
    const dt = local - (beat + 0.18);
    if (dt >= 0 && dt < 1.2) {
      const f = chord[(beat + section) % 4] * 2;
      v += Math.sin(2 * Math.PI * f * dt) * Math.exp(-4.3 * dt) * 0.075;
    }
  }
  if (local < 0.32) v += Math.sin(2 * Math.PI * (82 - local * 120) * local) * Math.exp(-16 * local) * 0.06;
  const globalFade = Math.min(1, t / 0.5, (duration - t) / 0.7);
  const sample = Math.max(-1, Math.min(1, v * Math.max(0, globalFade)));
  const left = Math.round(sample * 32767);
  const right = Math.round(sample * 0.97 * 32767);
  pcm.writeInt16LE(left, i * 4);
  pcm.writeInt16LE(right, i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write('RIFF', 0); header.writeUInt32LE(36 + pcm.length, 4); header.write('WAVE', 8);
header.write('fmt ', 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20);
header.writeUInt16LE(2, 22); header.writeUInt32LE(rate, 24);
header.writeUInt32LE(rate * 4, 28); header.writeUInt16LE(4, 32); header.writeUInt16LE(16, 34);
header.write('data', 36); header.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(output, Buffer.concat([header, pcm]));
console.log(output);
