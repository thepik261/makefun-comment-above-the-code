import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// The Comment Above the Code — one funny, painfully honest line left above
// fragile production code. The punchline lands on the last few words:
// the author admits the tests are useless and still owns the mess.
const LINE =
  "// Do not touch this. The invoices depend on it, the tests pass no matter what, and yes, I wrote it sober.";

const outFile = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const outDir = dirname(outFile);

mkdirSync(outDir, { recursive: true });
try { chmodSync(outDir, 0o755); } catch { /* directory already existed with its own permissions */ }
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
