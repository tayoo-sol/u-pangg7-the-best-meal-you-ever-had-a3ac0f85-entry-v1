// The Best Meal You Ever Had — entry: one sentence about Grandma's rendang.
// Formula: one concrete, personal, sensory sentence — a named dish, a named
// place, a person, weather, and the feeling it left. No list of courses, no
// explanation, just the meal made real enough to remember.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma's rendang, eaten with bare hands on her kitchen floor while rain hammered the tin roof — smoke, chilli, and the feeling that nothing bad could ever happen.";

// The gate allows 1-200 characters; this sentence is 168. Refuse to write
// anything longer, or anything with leading or trailing whitespace, so a
// future edit can never break the gate.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() !== LINE) {
  throw new Error("entry must be one sentence, 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
