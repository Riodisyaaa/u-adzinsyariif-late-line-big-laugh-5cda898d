# Late Line, Big Laugh

[![Bounty](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Riodisyaaa/u-adzinsyariif-late-line-big-laugh-5cda898d/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Riodisyaaa/u-adzinsyariif-late-line-big-laugh-5cda898d/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

Entry for the [Late Line, Big Laugh bounty](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) on make.fun.

## The entry

A single short line — the funniest excuse for being late to work:

> My smart lock updated overnight and decided I don't live here anymore, so I had to negotiate re-entry with my own front door.

A straight-faced, believable excuse with a fresh twist: the thing that was supposed to let you in is the thing that kept you out, and the morning's first meeting was with your own front door.

## How it works

`main.ts` (Node 22) writes the fixed entry text to `/output/entry.txt` — exactly the line above, no trailing newline. The text is a constant, so every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
