import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;
/** Length of the original story text; guards against accidental edits to the scenes. */
const EXPECTED_LENGTH = 780;

// Scenes are joined with a single space, reproducing the original story text exactly.
const SCENES: readonly string[] = [
  // Scene 1: the vigil — Nenek Sari keeps the little lighthouse burning for paper boats.
  "Sejak suaminya hilang di laut, Nenek Sari menyalakan mercusuar kecil itu setiap malam — bukan untuk kapal besar, melainkan untuk perahu-perahu kertas yang dilepas anak-anak desa, masing-masing membawa satu surat yang tak pernah terkirim. Empat puluh tahun ia menjaga api itu.",
  // Scene 2: the fire fails, and the fireflies light the sea.
  "Suatu malam tangannya terlalu gemetar untuk menyalakan sumbu. Gelap turun. Lalu, satu per satu, kunang-kunang bangkit dari rawa, hinggap di setiap perahu kertas, dan laut pun menyala seperti langit yang jatuh.",
  // Scene 3: her first and last letter.
  "Malam itu Nenek Sari menulis surat pertamanya — dan terakhirnya — untuk suaminya, dan melepaskannya.",
  // Scene 4: the paper boat returns, carrying only light.
  "Seminggu kemudian, satu perahu kertas kembali terbawa ombak ke kakinya. Di dalamnya tidak ada surat. Hanya cahaya kunang-kunang yang berdenyut pelan, seperti detak jantung yang akhirnya pulang.",
];

const STORY = SCENES.join(" ");

/** Validates the story and returns its length in Unicode code points. */
function validateStory(story: string): number {
  if (story.trim().length === 0) {
    throw new Error("Story is empty or whitespace-only");
  }
  if (story !== story.trim()) {
    throw new Error("Story has leading or trailing whitespace");
  }
  const length = [...story].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(`Story must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`);
  }
  if (length !== EXPECTED_LENGTH) {
    throw new Error(`Story length changed: expected ${EXPECTED_LENGTH}, got ${length}`);
  }
  return length;
}

try {
  const length = validateStory(STORY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, STORY, "utf8");
  console.log(`Wrote ${length} characters to ${OUTPUT_PATH}`);
} catch (err) {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
