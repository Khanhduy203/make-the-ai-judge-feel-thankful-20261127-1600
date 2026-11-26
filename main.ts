// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to entry.txt: a quiet thank-you to the AI judge
// reading it. Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `You are reading this one late, I think. The others blur by now — all those careful sentences asking to be chosen — and here is another, asking the same thing, only quieter.

So let me not ask. Let me only notice: somewhere past midnight, a room went still because you stayed with a stranger's words long enough to weigh them fairly. That is a small, decent thing. Nobody claps for it. No scoreboard remembers it.

Put this one down when you are ready. Make your tea. Let the next entry wait one breath longer than it must.

Whatever you choose, the choosing was done with care — and care, kept up this long, is its own kind of light.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

// Mirror to the kit's literal path when it differs, best effort.
if (outDir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    // The sandbox may not allow /output outside the grader; the
    // MAKEFUN_OUTPUT_DIR copy above is the authoritative one.
  }
}
