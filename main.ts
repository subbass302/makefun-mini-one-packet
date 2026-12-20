// One Packet, One Genius Upgrade — make.fun one-sentence contest entry.
// Writes the egg-yolk-and-Kewpie emulsion upgrade to /output/entry.txt (165 chars, gate max 180).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Whisk the seasoning packet into a raw egg yolk and a spoon of Kewpie mayo, then loosen it with the hot noodle water: the broth turns silky, golden and tonkotsu-rich.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
