// Late Line, Big Laugh — writes one late-for-work excuse to /output/entry.txt
// The entry text is a fixed constant, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My smart lock updated overnight and decided I don't live here anymore, so I had to negotiate re-entry with my own front door.";

// No trailing newline: the file content must be exactly the entry text.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
