import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, 'entry.txt'),
  "I spent the entire day negotiating a peace treaty between my chair's squeak and my last remaining brain cell.\n"
);
