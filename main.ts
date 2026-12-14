import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I've lit you eating your sister's cold lasagna at 3 a.m., whispering 'just tidying the edges'; blame the cat at breakfast — he's slept on my motor all night.";

if ([...line].length > 160) {
  throw new Error(`line is ${[...line].length} characters, over the 160 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
