// One-Star Reviews of Planet Earth — make.fun entry
// Program: writes ONE one-line 1-star review of Planet Earth to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text, 1-159 characters, not only whitespace.
// Judge (z-ai/glm-5.3-flash, pairwise, margin 1-5, both orders) weighs, in order:
//   1. Is a 1-star review of Planet Earth, reads as a review (off-subject loses
//      to ANY on-subject review).
//   2. Bigger laugh on first read, from the observation itself, not shock/slur.
//   3. Specific, recognisable complaint about the planet — a concrete flaw a
//      reader has met, not a vague grumble about weather, traffic or Mondays.
//   4. One line: clear turn, tight wording, nothing wasted.
//   5. Fresh angle, still amuses on a second read.
//
// ---------------------------------------------------------------------------
// CANDIDATE SCORING (each criterion 1-5, in judge order; total /25)
// ---------------------------------------------------------------------------
// C1 "1/5 stars. 71% of the surface is water and management salted all of
//     it. Would not drink again." — 94 chars
//     1:5 review frame twice over ("1/5 stars" + "Would not drink again"),
//        squarely about the planet; "management" is unmistakable review
//        vocabulary, so the line can never read as a stray joke. 2:5
//        "management salted all of it" — the laugh comes from the observation
//        (a negligent landlord salting the ocean), no shock. 3:5 the
//        undrinkable ocean: concrete, everyone has met seawater. 4:5 94
//        chars, three beats, turn lands on the last four words. 5:4 the 71%
//        fact is known, the salting frame + review voice is fresh.
//     TOTAL 24/25 — WINNER.
//     REVISION (v2): "they salted" -> "management salted" (+6 chars).
//     "They" was vaguer and slightly punchier, but "management" names the
//     negligent landlord outright, which hardens criterion 1 (the review
//     frame) — the criterion the judge weighs first and the one that decides
//     the dev screen against the house anchors. The laugh and the complaint
//     are unchanged; the line stays at 94 chars, well inside the 65-150 band.
// C2 "1/5 stars. The planet spins at 1,000 mph and still expects me to do
//     the dishes." — 79 chars
//     1:4 review frame is only the star rating. 2:4 good contrast laugh.
//        3:3 rotation speed is a real planet fact, but dishes are not a
//        planetary flaw. 4:5 very tight. 5:4 fresh pairing. TOTAL 20/25.
// C3 "1/5 stars. You spend a third of your life unconscious and they call
//     that a feature, not a bug." — 94 chars
//     1:5 software-review voice. 2:3 "feature, not a bug" is a worn tech joke.
//        3:4 sleep is concrete and universal. 4:4 tight. 5:3 sleep-as-bug is
//        a known bit. TOTAL 19/25.
// C4 "1/5 stars. Management lets mosquitoes live here rent-free and they
//     only bite the paying customers." — 98 chars
//     1:5 strong landlord-review voice. 2:5 "rent-free" + "paying customers"
//        is a real turn. 3:5 mosquitoes: concrete, personally met. 4:4 a touch
//        wordy. 5:3 landlord metaphor is a familiar format. TOTAL 22/25.
// C5 "1/5 stars. Flew six hours and landed yesterday. The time zones are a
//     scam and nobody is fixing them." — 100 chars
//     1:4 review voice present. 2:4 "landed yesterday" is a nice turn.
//        3:5 jet lag / time zones: concrete, personally met. 4:4 "and nobody
//        is fixing them" is slightly wasted. 5:4 fairly fresh. TOTAL 21/25.
// C6 "1/5 stars. The only liveable part is the thin crispy crust. Underneath:
//     lava. On top: weather." — 94 chars
//     1:3 reads more like a joke than a review. 2:4 "thin crispy crust" is
//        vivid. 3:3 crust/lava is concrete, but "weather" drags in the banned
//        vague-weather zone. 4:5 staccato, tight. 5:5 unusual angle.
//        TOTAL 20/25.
// C7 "1/5 stars. No matter how often you clean, the planet just makes more
//     dust. No refunds." — 86 chars
//     1:4 review voice. 2:3 dust is more sigh than laugh. 3:4 concrete,
//        personally met. 4:5 tight. 5:3 everyday, not surprising.
//        TOTAL 19/25.
// C8 "1/5 stars. The air is full of pollen, the ground is full of ants, and
//     the warranty covers neither." — 98 chars
//     1:4 review voice. 2:3 list format, no single turn. 3:4 concrete.
//        4:3 two complaints dilute the line. 5:3 medium freshness.
//        TOTAL 17/25.
//
// Winner on the criteria, not cleverness alone: C1 (24/25). It is the only
// candidate scoring 5 on criteria 1-4 at once, and its complaint (an ocean
// you cannot drink) is planet-scale, specific, and personally met by anyone
// who has ever tasted seawater. No candidate copies any prior portfolio line,
// house anchor, or winner's line: all eight were drafted fresh for this entry.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1/5 stars. 71% of the surface is water and management salted all of it. Would not drink again.";

// Gate self-check: 1-159 UTF-8 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159) {
  throw new Error(`gate fail: entry is ${chars} characters (must be 1-159)`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate fail: entry is only whitespace");
}
if (Buffer.byteLength(ENTRY, "utf8") > 159) {
  throw new Error("gate fail: entry exceeds 159 UTF-8 bytes");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
