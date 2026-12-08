// mkfn-captcha_line: writes one line a CAPTCHA says to the human proving they are not a robot.
// Gate: /output/entry.txt, UTF-8, 1..200 characters. Voice: polite, suspicious, faintly smug.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

// Pass 1 shortlist.
const CANDIDATES: string[] = [
  // twist: being too good at the test is the tell
  // Pass 2: fake-polite opener, the sting moved to the last words.
  "Lovely work: all 9 traffic lights in 0.4 seconds, which no human has ever managed, so please try again, a bit worse this time.",
  "Please click every square with a bus; I already know the answer, I just enjoy watching you hesitate on the corner one.",
  "Interesting choice on square four; I'll allow it, but I've noted it on your permanent record as a human.",
  "Before you continue, please confirm you are not a robot, as we have recently had trouble with your type.",
  "Thank you for your patience; a human will review your humanity shortly, once we find one.",
];

const PICK = 0;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = CANDIDATES[PICK].trim();
if (entry.length < 1 || [...entry].length > LIMIT) throw new Error(`length ${[...entry].length} > ${LIMIT}`);
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${[...entry].length} chars: ${entry}`);
