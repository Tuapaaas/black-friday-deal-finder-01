// DealBeacon — build script for the make.fun black-friday-deal-finder-01 entry.
// Copies app/ and screenshots/ into /output and writes /output/dossier.json
// using the kit's buildDossier. Node 22, stdlib only, no network.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const appDir = join(here, "app");
const shotsDir = join(here, "screenshots");

if (!existsSync(appDir)) {
  throw new Error("app/ directory is missing — nothing to build");
}
if (!existsSync(shotsDir) || readdirSync(shotsDir).length === 0) {
  throw new Error("screenshots/ is empty — at least one screenshot is required");
}

// Empty the output directory's contents (never the directory itself:
// the grader mounts /output as a volume, so removing it fails).
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

cpSync(appDir, join(out, "app"), { recursive: true });
cpSync(shotsDir, join(out, "screenshots"), { recursive: true });

// buildDossier returns the exact bytes the scorer writes — write them as-is.
const dossierBytes = buildDossier(resolve(out), {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
});
writeFileSync(join(out, "dossier.json"), dossierBytes);

console.log("DealBeacon built: dossier.json " + dossierBytes.length + " bytes");
