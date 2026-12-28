// Balanced-brackets checker: one byte pass, true/false per line.
import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const buf = fs.readFileSync("/input/" + name);
// Fixed-size stack of openers; depth is tracked separately below.
const stack = new Uint8Array(40000);
const answers: string[] = [];
let depth = 0;
let balanced = true;

for (let i = 0; i < buf.length; i++) {
  const c = buf[i];
  if (c === 10) {
    answers.push(balanced && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    balanced = true;
  } else if (!balanced) {
    continue;
  } else if (c === 40 || c === 91 || c === 123) {
    stack[depth++] = c;
  } else if (c === 41 || c === 93 || c === 125) {
    const open = depth > 0 ? stack[--depth] : 0;
    if (open + (c === 41 ? 1 : 2) !== c) balanced = false;
  }
}

// The brief ends every line with an LF; flush a final unterminated line too.
if (buf.length > 0 && buf[buf.length - 1] !== 10) {
  answers.push(balanced && depth === 0 ? "true\n" : "false\n");
}

fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), answers.join(""));
