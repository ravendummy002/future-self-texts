// Texts From Your Future Self — one text from the author's
// future self. make.fun entry for
// u-motasimfuad-texts-from-your-future-self-dd44595e.
// Writes the text, one line, to /output/entry.txt.
//
// The text is funny because the future self's advice is a mix
// of the mundane and the prophetic: stop buying the 2 AM snacks,
// delete the ex's number tonight, and yes — tomorrow's meeting
// is as bad as feared. The investment tip is to buy the
// umbrella company, because the future is rainy in every sense.

import * as fs from "node:fs";

const text =
  "Future me here. Stop the 2 AM snacks, delete the ex's number tonight, and yes — the meeting tomorrow is as bad as you think. Invest in the umbrella company. Trust me.";

const MAX = 200;

if (text.length < 1 || text.length > MAX) {
  throw new Error(`text must be 1-${MAX} characters; got ${text.length}`);
}
if (text.trim() === "" || text.includes("\n")) {
  throw new Error("text must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} characters)`);
console.log(text);
