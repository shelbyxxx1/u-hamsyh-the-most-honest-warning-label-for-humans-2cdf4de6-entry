import { mkdir, writeFile } from "node:fs/promises";

const CHAMPION = "WARNING: Turns a tiny task into a moral referendum, then completes it at midnight for the applause of nobody.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(`${outputDir}/entry.txt`, `${CHAMPION}\n`, "utf8");
