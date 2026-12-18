// Entrypoint: emit the one reply that ends any group-chat argument
// to /output/entry.txt.
//
// The joke, in one message: nobody wins a group-chat argument, so
// adjourn it like a meeting — and make typing next so expensive
// (hosting, dishes, explaining crypto to Grandma) that silence
// becomes everyone's favourite position. The threat is the
// punchline: the chat ends not because anyone agreed, but because
// replying now costs more than being wrong. The code just delivers
// that line deterministically, inside the 25-word / 280-char gate.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after a first run: "with slides" is the escalation that
// makes the punishment unanswerable — nobody types after that.
const reply =
  "Motion to adjourn: whoever types next has to host Thanksgiving, " +
  "do the dishes, and explain crypto to Grandma, in person, with slides.";

// Collapse any stray whitespace so the output is exactly one line
// with a single trailing newline on every run.
const line = reply.split(/\s+/).join(" ").trim();
const words = line.split(" ").length;
if (words > 25 || line.length < 1 || line.length > 280) {
  throw new Error(
    `entry must be <=25 words and 1-280 characters, got ${words} words, ${line.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`);
