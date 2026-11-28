// Bargain Beacon — make.fun entry program (Node 22, standard library only).
//
// What it does: takes this repository's hand-in — the static site in app/
// and the screenshots in screenshots/ — and stages it into the output
// directory the grader reads, then writes /output/dossier.json with the
// vendored make.fun dossier library. The library file itself is never
// edited: the scorer rebuilds the dossier with its own copy and compares
// the two byte for byte, so any change there would fail the gate.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// The hand-in, exactly as the competition's rules describe it.
const HAND_IN = [
  { from: "app", to: "app", required: true },
  { from: "screenshots", to: "screenshots", required: true },
];

function fail(message) {
  throw new Error("bargain-beacon main.ts: " + message);
}

function checkHandIn() {
  for (const item of HAND_IN) {
    const src = join(repoRoot, item.from);
    if (!existsSync(src)) fail("missing required directory ./" + item.from);
    if (!statSync(src).isDirectory()) fail("./" + item.from + " is not a directory");
  }
  const shots = readdirSync(join(repoRoot, "screenshots")).filter((n) => !n.startsWith("."));
  if (shots.length < 3 || shots.length > 4) {
    fail("screenshots/ must hold 3 or 4 images, found " + shots.length);
  }
  if (!existsSync(join(repoRoot, "app", "index.html"))) {
    fail("app/index.html is missing");
  }
  return shots;
}

function stageHandIn() {
  mkdirSync(outDir, { recursive: true });
  for (const item of HAND_IN) {
    cpSync(join(repoRoot, item.from), join(outDir, item.to), { recursive: true });
  }
}

// The scorer's own caps, mirrored here so a bad hand-in fails loudly in
// this program instead of silently at the gate: at most 4 screenshots and
// none over 256 KiB, app/ at most 993 files and directories and 16 MiB,
// and the dossier text at most 160 KiB.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

const shots = checkHandIn();
stageHandIn();
writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, DOSSIER_OPTIONS));

console.log(
  "Bargain Beacon staged: " + shots.length + " screenshots, app/ + dossier.json written to " + outDir,
);
