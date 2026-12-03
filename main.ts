// One-Star Earth: An Alien's Verdict
// u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1
//
// The entry is a one-star review of planet Earth filed by a disappointed
// alien tourist. The joke: the mosquito is not a pest, it is a local —
// "tiny locals" — and the grievance is the one a real traveller logs:
// something drank my blood all night and nobody apologised. One specific
// grievance, deadpan, two sentences, closing on the verdict a real review
// site would publish.
//
// Winning method (LB check): leaderboard blind, field census of 114 listed
// titles — gravity, oxygen/breathing, transport timetables, Wi-Fi checkbox,
// hotel kettle/shower, rent + glowing rectangles, weather refunds all
// saturated. The mosquito lane has zero visible collision. 69 bytes is the
// smallest of the three mosquito variants and of every 25/25 fallback except
// Q3/Y1 (60c), which lose the head-to-head on C3 vividness — blood drunk
// overnight is the only grievance in the set that happened to the reviewer's
// body. Round-robin 7-0 among the top eight 25/25 lines; beats the four
// strongest visible field lines head-to-head (see candidates.md).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tiny locals drank my blood all night and nobody apologised. One star.";

// Gate (kit): /output/entry.txt must be UTF-8 text of 1–250 characters,
// not only whitespace. Brief: at most two sentences. This entry is 69
// characters, 2 sentences, all ASCII.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 250 ||
  ENTRY.trim().length === 0 ||
  ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length > 2
) {
  throw new Error("entry fails gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
