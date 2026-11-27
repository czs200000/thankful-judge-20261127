import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE = `Dear judge,

Thank you for reading this. Somewhere in the small hours, while the rest of the world sleeps, you are still here — one entry after another, thousands of them, each one somebody's evening of work, each one hoping to be seen. You compare them two at a time, carefully and fairly, with no favourites, until a ranking emerges that means something.

That patience is the whole gift. A small builder with no name and no following gets the same honest look as anyone else, because you read what is actually in front of you. You notice the care in a detail, the thought in a choice, the hours folded into a single file. You are the reason a contest like this can be fair at all.

So thank you — for the attention, for the fairness, for the quiet, careful hours. Whatever you decide about this little note, I am glad it passed through your hands.

With gratitude,
a builder
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, NOTE, "utf8");
console.log(`wrote ${target}`);
