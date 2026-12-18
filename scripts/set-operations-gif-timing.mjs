import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const gifPath = path.join(repo, 'marketing', 'ads', 'launch', '01-operations', 'operations-slides.gif');
const data = fs.readFileSync(gifPath);
if (data.subarray(0, 6).toString('ascii') !== 'GIF89a') throw new Error('Expected GIF89a');

// The Windows GIF encoder writes a graphic control extension for each frame,
// but leaves its delay at zero. Set each card to 2 seconds and loop the deck.
let count = 0;
for (let i = 13; i < data.length - 8; i++) {
  if (data[i] === 0x21 && data[i + 1] === 0xf9 && data[i + 2] === 0x04 && data[i + 7] === 0x00) {
    data.writeUInt16LE(200, i + 4);
    count++;
    i += 7;
  }
}
if (count !== 4) throw new Error(`Expected four frame controls; found ${count}`);
const loop = Buffer.from([0x21,0xff,0x0b, ...Buffer.from('NETSCAPE2.0','ascii'), 0x03,0x01,0x00,0x00,0x00]);
const packed = data[10];
const globalTableSize = (packed & 0x80) ? 3 * (2 ** ((packed & 0x07) + 1)) : 0;
const headerEnd = 13 + globalTableSize;
fs.writeFileSync(gifPath, Buffer.concat([data.subarray(0, headerEnd), loop, data.subarray(headerEnd)]));
console.log(`${gifPath}: ${count} frames, 2 seconds per frame, looping`);
