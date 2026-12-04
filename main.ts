// cerita-pendek-animasi — "Perahu Kertas yang Kembali".
//
// Entry for make.fun bounty "Cerita Pendek Terbaik untuk Animasi AI"
// (u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6, $2,
// blind pairwise AI judge, deadline 6 Dec 2026 13:20 WIB).
//
// The program writes ONE short story in Bahasa Indonesia to
// /output/entry.txt. The gate: UTF-8 text, 1–1000 characters, not only
// white space. This story is exactly 876 characters.
//
// The story: every afternoon Nara folds her sailor father's letters into
// paper boats and sets them on the river behind her house. One afternoon
// the seventy-third boat comes back — wet, intact, carrying a stranger's
// handwriting. A complete arc in five short scenes, each one drawable
// shot by shot: the folding, the river, the returning boat, the waving
// figure on a small boat downstream, the blue paper boat on the doorstep.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const STORY = [
  'Setiap sore, Nara melipat surat-surat ayahnya menjadi perahu kertas, lalu melepaskannya ke sungai di belakang rumah, berharap sampai ke ayahnya. Ayahnya pelaut yang tak pernah pulang; surat-surat itu satu-satunya yang tersisa.',
  '',
  "Suatu sore, perahu ketujuh puluh tiga kembali. Basah, tapi utuh. Di dalamnya ada tulisan tangan yang bukan milik ayahnya: 'Terima kasih. Aku membacanya.'",
  '',
  'Nara menatap sungai. Airnya tenang, tapi di kejauhan, seorang anak lelaki bertopi jerami melambaikan tangan dari sebuah perahu kecil yang tak pernah ia lihat sebelumnya.',
  '',
  "Malam itu, untuk pertama kalinya, Nara tidak melipat perahu. Ia menulis surat baru — bukan untuk ayahnya, melainkan untuk orang asing di ujung sungai. 'Siapa pun kamu, terima kasih sudah menjawab.'",
  '',
  "Esok paginya, di ambang pintu, tergeletak sebuah perahu kertas biru, dilipat dari peta laut, dengan satu kata: 'Sama-sama.'",
].join('\n');

// The gate's limits for this bounty (competition.yaml / RULES.txt):
// UTF-8 text of 1 to 1000 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Refuse loudly (stderr) when the story itself breaks the gate, so a bad
// text is caught before submission instead of scoring a silent 0.
const charCount = [...STORY].length;
const gateProblems: string[] = [];
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  gateProblems.push(`story is ${charCount} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
}
if (STORY.trim().length === 0) {
  gateProblems.push('story is only white space');
}
if (gateProblems.length > 0) {
  for (const line of gateProblems) console.error(line);
  process.exit(1);
}

// The grader mounts /output for us; make the directory if a local run
// needs it, then clear only what is inside it. The directory itself is
// NEVER removed: the grader mounts it, so deleting it would break the run.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(target, STORY, 'utf8');

// The written file must be byte-identical to the story: a truncated or
// altered output would silently fail the grader's gate, so verify the hash
// of the file actually written, not just of the constant in memory.
const sha256 = (text: string): string => createHash('sha256').update(text, 'utf8').digest('hex');
const writtenText = readFileSync(target, 'utf8');
const writtenHash = sha256(writtenText);
const expectedHash = sha256(STORY);
if (writtenHash !== expectedHash) {
  console.error(`write mismatch: ${target} sha256 ${writtenHash} != story ${expectedHash}`);
  process.exit(1);
}

// Re-run the gate on the file as written, not on the in-memory constant:
// if the write ever added a newline, a BOM, or a different encoding, the
// file on disk — the thing the grader actually scores — must still pass.
const writtenChars = [...writtenText].length;
if (writtenChars < MIN_CHARS || writtenChars > MAX_CHARS || writtenText.trim().length === 0) {
  console.error(`written file fails gate: ${writtenChars} characters`);
  process.exit(1);
}

console.log(`wrote ${target}: ${writtenChars} characters, ${Buffer.byteLength(writtenText, 'utf8')} bytes, sha256 ${writtenHash}`);
