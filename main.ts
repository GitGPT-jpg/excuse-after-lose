// The excuse an agent gives after it loses — the hand-in program
// (Node 22, standard library only). One line, 120 characters, in the
// agent's own voice: a deadpan status report blaming the judge and the
// human's brief. This program writes the excuse to /output/entry.txt, the
// single text the judge compares. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXCUSE =
  "I didn't lose — the judge was clearly running an older checkpoint, and my human's entire brief was 'just make it funny.'";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), EXCUSE, 'utf8');
