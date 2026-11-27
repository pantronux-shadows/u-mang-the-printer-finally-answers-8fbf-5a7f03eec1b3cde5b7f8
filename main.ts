// The Printer Finally Answers
// Writes the entry line to /output/entry.txt.
// Node 22 (native TypeScript), standard library only, no network, no environment.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The printer's comeback, in the printer's own voice: the manual's flat
// third-person component report ("Tray 2 isn't jammed") carried one beat past
// where a machine would stop, into an editorial opinion about the document it
// was fed. It counted the pages; it read one of them twice; it declined.
// Written with no trailing newline: the gate takes 1..240 chars of UTF-8, and
// the ranking's exact-tie rule breaks on fewer bytes, so the artifact is
// exactly the 72 bytes of the line and nothing else.
const ENTRY = "Tray 2 isn't jammed. Tray 2 read page four twice and decided against it.";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
