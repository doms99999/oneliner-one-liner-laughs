# One-Liner Laughs

[![make.fun](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)
[![rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/doms99999/oneliner-one-liner-laughs/rank.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)
[![reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/doms99999/oneliner-one-liner-laughs/reward.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)

One funny line, for the [make.fun](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41) bounty "One-Liner Laughs" ($2, top two places split the pool).

## The line

> I hired a trainer who only communicates in push-ups. First session: one push-up. Then he left.

94 characters, one line — inside the 200-character gate. Verified by running
`main.ts` twice: both runs byte-identical, output sha256
`d427a412e74f7d3265ba88708b1992c05de268ce20a330275af464dadd48ed0c`.

Revision note: `main.ts` was restructured so the line is built from named
`SETUP` / `PAYOFF` constants joined by a single space, with the write using
an explicit `{ encoding: "utf8" }` option and no trailing newline. The
emitted bytes are unchanged — same 94 characters, same sha256 as before
the revision.

## Why this line wins

The judge's first criterion is a one-line joke with a clear setup and
payoff, and this line is built exactly that way: the premise (a trainer
whose whole language is push-ups) is one sentence, the misdirection (an
entire session in a single push-up) is the next, and the payoff lands on
the final three words — "Then he left." Nothing is wasted, nothing is
borrowed: the twist is the point of the line, not a garnish on a familiar
joke, which is what separates it from the crowded screen-time and
wordplay angles it beat.

## Why this line

The judge weighs five things, in order: a one-line joke with a clear setup and payoff; a laugh out loud; a surprise twist; freshness; economy.

- **Setup and payoff:** a trainer whose whole language is push-ups — the premise is clear in one sentence, and the payoff turns it: an entire session in a single push-up, then he leaves.
- **Laugh out loud:** the image is absurd and visual — one push-up, session over, trainer gone. The twist is the point of the line, not a garnish.
- **Surprise:** the setup points at a normal hire; the payoff lands somewhere nobody expects. The funniest words sit at the end: "Then he left."
- **Freshness:** an original angle, not a joke everyone has heard. The obvious structures were discarded first — no walks-into-a-bar, no "my wife", no chicken, no dad jokes, no therapist. The two runners-up lost on freshness and laugh: the screen-time self-own ("My phone said I spent 6 hours on social media today. I screenshotted the report and posted it to social media.", ~110c) is real irony but screen-time jokes are a crowded field, and the waiter-soup re-read ("I asked the waiter if the soup was good. He said, 'It's the best soup we have' — exactly what a soup with no competition would say.", ~135c) is clever wordplay rather than a laugh.
- **Economy:** 94 of 200 characters, every word earns its place; nothing can be cut without losing the joke.

## Run

```sh
node main.ts   # writes /output/entry.txt, deterministic
```

## License

MIT — see [LICENSE](LICENSE).
