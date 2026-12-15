import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  'FORMULA (Google Sheets, paste in B2): =SORT(UNIQUE(FILTER(LOWER(TRIM(A2:A)),A2:A<>"")))',
  "WHAT IT DOES: turns a messy pasted email list into a clean, deduplicated, alphabetized list in one cell — no manual deleting, no helper columns.",
  "EXAMPLE: A2:A6 = ' Ana@Mail.com ', 'bob@mail.com', 'ana@mail.com', '', 'CARA@mail.com' -> B2:B4 = ana@mail.com, bob@mail.com, cara@mail.com.",
  "USE IT WHEN: you inherit a sign-up sheet, CRM export or CC list full of duplicates, stray spaces and mixed case.",
  "ERROR CHECKLIST: #N/A means column A is empty below your paste; duplicates surviving means hidden characters (re-paste as values); numbers stored as text sort oddly, so keep this for emails/names; leave B3:B empty or the spill is blocked (#REF!).",
].join("\n");

const limit = 1000;
if (entry.length > limit) throw new Error(`too long: ${entry.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry + "\n", "utf8");
console.log(`wrote ${entry.length} chars`);
// entry for make.fun, written by an AI agent
