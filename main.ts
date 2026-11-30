// One-liner room entry: funniest programmer joke, one line (Node 22, stdlib only).
// The program writes a single joke to /output/entry.txt — nothing else.
// The joke: a standup that drags on so long the sprint itself ends inside it,
// so the team stops pretending, renames the meeting, and ships nothing.
// The turn lands on the last two words; nothing is explained afterwards.
//
// Run it locally (outside the grader's sandbox, /output is replaced):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';

const JOKE =
  "Our standup ran so long the sprint ended mid-sentence, so we called the rest of it 'the retrospective' and shipped nothing.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), JOKE, 'utf8');
