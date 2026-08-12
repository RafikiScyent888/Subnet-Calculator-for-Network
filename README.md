# Subnet Calculator

The Subnet Calculator module from [Patch Bay](https://rafikiscyent888.github.io/Patch-Bay/), lifted out and given its own page — for handing students subnetting on its own, without the other seven modules around it.

**Live site:** https://rafikiscyent888.github.io/Subnet-Calculator-for-Network/

## What's inside

| | |
|---|---|
| **Calculator** | Enter an IPv4 address and CIDR prefix — network and broadcast address, subnet mask, wildcard mask, first and last usable host, usable and total addresses, and the mask in binary |
| **Block bar** | A visual of the block layout — NET, usable hosts, BCAST |
| **Reference** | The 7 attributes explained, the block-size method for finding a target IP, and the subnet masking cheat sheet |
| **Practice Mode** | Three drills per round, one per IP class — A, then B, then C. Type each attribute; it only unlocks when you're exactly right, wrong guesses stay covered, and a hint appears after 3 misses |
| **PREP / ADVANCED** | PREP draws prefixes from /17–/32, ADVANCED from /1–/16. The cheat sheet follows the mode |

The calculator **won't hand out the answer** to a practice problem that's currently on screen and unsolved — it says so and stays blank until you've worked it out below.

## Instructor Mode

The toggle in Practice Mode is PIN-protected and reveals every answer for classroom walkthroughs — the same PIN as Patch Bay.

## How it's built

One self-contained HTML file — fonts embedded, no external requests, no build step, no server. It follows the system's light/dark theme with an in-page override, and prints cleanly.

Copied verbatim from Patch Bay: the markup, CSS and JavaScript for this module are unchanged, so the two stay in step. Only the page title, header text and footer differ. A few shared helper functions that happen to live inside Patch Bay's other modules came along with it and are simply unused here.

## Usage

Open `index.html` in a browser, or use the GitHub Pages link above.

## Disclaimer

For educational purposes only. Not affiliated with, endorsed by, or sponsored by CompTIA®. All trademarks belong to their respective owners.
