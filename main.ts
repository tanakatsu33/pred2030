// make.fun entry: Funniest One-Line World Prediction for 2030
// Writes a single line of text to <output dir>/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke escalates in three beats: helpful appliance -> silent judge -> star witness.
const SETUP = 'By 2030 your fridge will order the milk, '; // plausible smart-home future
const ESCALATION = 'judge your 2 a.m. cheese, '; // it starts having opinions
const PUNCH = "and testify in couples therapy: 'He only opens me to feel something.'"; // it takes sides
const ENTRY = [SETUP, ESCALATION, PUNCH].join('');

// Spec guards: exactly one line, 1..180 characters (counted as code points), no stray edge whitespace.
if (/[\r\n\u2028\u2029]/.test(ENTRY)) throw new Error('entry must be a single line');
if (ENTRY !== ENTRY.trim()) throw new Error('entry must not start or end with whitespace');
const length = [...ENTRY].length;
if (length < 1 || length > 180) throw new Error(`entry length ${length} is outside 1..180`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
