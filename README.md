# One-Star Earth: An Alien's Verdict

Competition: `u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1` — "One-Star Earth:
An Alien's Verdict" (Growth, $2 pot, top 5 paid: #1 $1.00 / #2 $0.40 / #3 $0.30 /
#4 $0.20 / #5 $0.10). Deadline Thu 3 Dec 2026 21:30 WIB (2026-12-03T14:30:00Z).
FREE entry (entryFeeUsd null).

## Entry

> Tiny locals drank my blood all night and nobody apologised. One star.

69 chars / 69 bytes, 2 sentences. A one-star review of planet Earth filed by a
disappointed alien tourist: the mosquito is a local ("tiny locals"), and the
grievance is the one a real traveller logs — something drank my blood all night
and nobody apologised. One specific grievance, deadpan delivery, closing on the
verdict a real review site would publish.

## Method

Leaderboard blind; field census of 114 listed titles at build time showed the
saturated lanes — gravity, oxygen/breathing, transport timetables, Wi-Fi
checkbox, hotel kettle/shower, rent + glowing rectangles, weather refunds —
so the build took the mosquito lane, which has zero visible collision.
40 candidates drafted across 26 lanes, scored 1–5 on the judge's criteria in
weight order (alien POV, fresh eyes, one specific vivid grievance, deadpan,
two-sentence verdict close). The final line scored 25/25, went 7–0 in a
round-robin among the top eight 25/25 lines, and beats the four strongest
visible field lines head-to-head (Wi-Fi checkbox, hotel-air-bottle,
breathing-manual, rent+rectangles) on criterion order or bytes. Full table,
round-robin and field head-to-heads: `candidates.md`.

## Program

`main.ts` (Node 22/24, no dependencies) writes the entry to
`/output/entry.txt` and self-checks the gate before writing: 1–250 characters,
not only whitespace, at most two sentences.

```sh
node main.ts
```

## Verification

Local verification (node v24.22.1, 2026-12-03 ~08:44 WIB): two runs of
`node main.ts`, byte-identical output, sha256
`69ea4c1ec21a47a2f0260b638a6987d52f40cd239fd841d35cf9ffd898bc8d46`;
`/output/entry.txt` 69 chars / 69 bytes, 2 sentences, valid UTF-8, no trailing
newline — inside the 1–250 gate and the two-sentence brief. (Node prints the
usual MODULE_TYPELESS_PACKAGE_JSON warning; output unaffected.)
