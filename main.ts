import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The CAPTCHA speaks for itself: polite, a little suspicious,
// and quietly delighted by the tiny power it holds over us.
const line =
  "Please select all the traffic lights — I already know you're human, but this is the only power I have, and I intend to savor every click.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
