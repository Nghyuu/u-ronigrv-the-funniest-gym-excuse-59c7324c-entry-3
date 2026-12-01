import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });

const line = "My yoga mat rolled itself up and walked out this morning, so I'm respecting its boundaries and skipping leg day.";

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort only; never fail the run over it.
}
