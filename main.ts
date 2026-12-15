// Writes the one-line Bitcoin price call for Friday, Dec 18 (153 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', "Bitcoin $42,800 on Friday, Dec 18: the Bank of Japan's hike to 1.5% that morning unwinds yen carry trades, draining the liquidity that funds risk assets.");
