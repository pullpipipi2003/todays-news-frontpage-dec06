// Today's News in One Image — Sunday, 6 December 2026 (UTC)
// Copies verified 1024x1024 broadsheet PNG to /output/entry.png (or MAKEFUN_OUTPUT_DIR).

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const PNG_IEND = [0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82];
const MAX_BYTES = 1_048_576;
const TARGET_DIM = 1024;

function verifyPng(buf: Buffer): void {
  if (buf.length > MAX_BYTES) {
    throw new Error(`entry.png exceeds 1 MiB cap: ${buf.length} bytes`);
  }
  if (buf.length < 36 || !PNG_MAGIC.every((b, idx) => buf[idx] === b)) {
    throw new Error('entry.png is missing valid PNG signature');
  }
  const chunk = String.fromCharCode(buf[12]!, buf[13]!, buf[14]!, buf[15]!);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (chunk !== 'IHDR' || width !== TARGET_DIM || height !== TARGET_DIM) {
    throw new Error(`Unexpected PNG dimensions: ${width}x${height}`);
  }
  const tailOffset = buf.length - PNG_IEND.length;
  if (!PNG_IEND.every((b, idx) => buf[tailOffset + idx] === b)) {
    throw new Error('entry.png is missing valid IEND trailer');
  }
}

const srcUrl = new URL('./entry.png', import.meta.url);
const data = readFileSync(srcUrl);
verifyPng(data);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(srcUrl, join(outDir, 'entry.png'));
