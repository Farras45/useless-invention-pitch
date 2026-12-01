// useless-invention-pitch: a one-line pitch for a completely useless everyday invention.
// Three beats (scene -> escalation -> punch): the Kettle Confessor boils the water,
// hears the kettle's regrets, then bills the owner for couples therapy.
// The entry line is a single const string, written exactly to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Investors, meet the Kettle Confessor: it boils your water, hears the kettle's regrets, then bills you for couples therapy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
