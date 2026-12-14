# Subnet Calculator — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere. Network+ (V9) "Network
implementation" and "Networking concepts" (IPv4 addressing and subnetting; the owner's objectives doc, read 14 December 2026).

## What this is

`index.html` is the whole site, lifted from Patch Bay (RafikiScyent888/Patch-Bay): fonts embedded, works offline. The subnet
calculator, the seven attributes, the cheat sheet, and Practice Mode (Class A, B and C, Prep or Advanced) with a PIN-protected
Instructor Mode that reveals every answer. A light/dark switch (`patchbay-theme`, shared with Patch Bay) and the program's Easier
reading (`cwp-easier-reading.js`). GitHub Pages serves `main`.

## AAA, footer and the PIN (14 December 2026)

The owner, 14 December 2026: "Yes, start on the single study sites" (the accreditation fixes, after the five sim sites).
- **The amber tile** is Patch Bay's own since 17 October 2026: black lettering on pale amber in both themes. The old one (dark
  lettering on #c96a08 and #d17f2b, 4.6-5.9:1) made 184 of 199 runs fail as the page opened.
- **The block bar** (network, hosts, broadcast) is Patch Bay's: black on light red and amber. White on them was 3.8-5.1:1, and
  2.0:1 in the dark theme.
- **The class tags** deeper on white, lighter in the dark theme, as Patch Bay.
- **The header's eyebrow** bright cyan in both themes (5.3:1 in the light theme).
- **The mask in binary** wraps on a phone: it ran past its tile's edge and was cut off.
- **Footer**: the rack's own strip keeps its look as a band (`.rack-foot`); the program footer follows it.
- **The instructor PIN is no longer in the page.** It was there in plain text in a public repo. The page keeps only a hash of it
  (`PIN_HASH`, FNV-1a, the same as Patch Bay's since 17 October 2026: Patch Bay's PIN, the same hash) and checks what is typed
  against it. Never write the PIN into this repo: not the page, the README, the checks or this file.

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`CWP_PIN=<the PIN> bash verify/all.sh` runs them all and exits non-zero on any failure: the same tools as the sim sites (see
CySA-Sims' and Network-Sims' CLAUDE.md for how each works and was calibrated), plus `aaa-theme.mjs` (the same measure with the
theme saved as light, then dark) and `pindrive.mjs`: no PIN-like name set to digits in the page, and not the PIN itself; pressing
Instructor Mode opens the PIN box and shows nothing; a wrong PIN keeps the box open and says so; the PIN from `CWP_PIN` (never
written in the check) closes it and fills the answers; no page errors. Calibrated: the original page fails twice (the PIN in plain
text), a wrong hash fails the unlock, and without `CWP_PIN` the unlock counts as a failure.
