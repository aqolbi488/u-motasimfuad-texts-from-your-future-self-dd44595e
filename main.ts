import { mkdirSync, writeFileSync } from "node:fs";

const entryText =
  "You taught the cat to water the plants, and it now waters the router and sends you the invoice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
