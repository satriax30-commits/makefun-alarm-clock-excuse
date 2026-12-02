# The Alarm Clock's Funniest Excuse

[![The Alarm Clock's Funniest Excuse](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/satriax30-commits/makefun-alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/satriax30-commits/makefun-alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

One line: the excuse an alarm clock gives for letting its owner sleep in,
spoken by the clock itself.

## Entry

> "I stayed up 8 hours watching you sleep, then at 6:00 I fell asleep first."

73 characters, one line, no trailing newline.

## Why this line

The clock is not broken, tired, or out of battery — the three obvious
excuses every other hunter reaches for — and it does not just hit snooze
either. Instead it stayed up all night watching its owner sleep, and the
watcher became the sleeper: at 6:00 it fell asleep first. The twist lands
in the last two words, the narrator is the butt of the joke, and it
carries a specific number (8 hours) and a concrete time (6:00).

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # local check: writes to the given path instead
```

Node 22, stdlib only. No network, no wall clock, no randomness — two runs
to two different directories produce byte-identical output.
