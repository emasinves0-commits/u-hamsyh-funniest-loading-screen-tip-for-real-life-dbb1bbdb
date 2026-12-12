// Loading Screen Tip for Real Life — entry writer.
//
// The joke borrows the stealth rule every gamer knows by heart: crouch,
// carry something, and the patrols slide right past you. Adult life runs
// the same physics with one cruel patch note. The laundry basket is not
// camouflage, it is a quest marker — whoever is holding it has just
// volunteered, visibly and permanently, for every chore in the house.
// The tip keeps the fake-helpful loading screen voice, names one small
// familiar indignity, and turns once at the end: the invisibility works,
// it just works for everyone else.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tip: enemies cannot see you while you are holding a laundry basket, which is why every chore in this house routes through you.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);
}

main();

