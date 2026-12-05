// The Hundred-Play Pitch Jam — entry program.
// Writes one original four-line game pitch to /output/entry.txt.
// Deterministic: the same pitch is written on every run.
// Standard library only; no imports beyond node builtins.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch, one line per field, in the order the task asks for:
// name, hook, core loop, why replay.
const PITCH = {
  name: "The Room Remembers",
  hook: "Hook: Every tenant leaves one thing behind, and the next tenant's whole story depends on what the last one forgot.",
  coreLoop:
    "Core loop: In the first thirty seconds you meet your first tenant, hand them the single object already in the room, and watch what they do with it.",
  whyReplay:
    "Why replay: Each run deals a new chain of strangers and keepsakes, so the same bare room becomes a comedy, a heist, or a haunting — and every object remembers each hand it passed through.",
} as const;

// Gate limits from the competition rules: at most 120 words,
// at most 800 characters, exactly four lines, plain UTF-8 text.
const MAX_WORDS = 120;
const MAX_CHARS = 800;
const EXPECTED_LINES = 4;

function buildPitch(): string {
  return [PITCH.name, PITCH.hook, PITCH.coreLoop, PITCH.whyReplay].join("\n");
}

function validatePitch(text: string): void {
  const lines = text.split("\n");
  if (lines.length !== EXPECTED_LINES) {
    throw new Error(`pitch must have exactly ${EXPECTED_LINES} lines, got ${lines.length}`);
  }
  if (lines.some((line) => line.trim().length === 0)) {
    throw new Error("pitch lines must not be blank");
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(`pitch is ${words} words, over the ${MAX_WORDS}-word limit`);
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`pitch is ${text.length} characters, over the ${MAX_CHARS}-character limit`);
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    throw new Error("pitch is not valid UTF-8 text");
  }
}

const pitch = buildPitch();
validatePitch(pitch);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
