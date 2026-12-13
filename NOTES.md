# Notes — AI Coworker One-Liner Sprint

Competition: `u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604` (program/v1).
Brief: one funny line about working with an AI coworker, judged head-to-head on
humor, brevity, and freshness. Limit: 199 characters, single line.

## Variants built

- **vA (dry office humor, 121 characters):** "My AI coworker wrote the report in 30 seconds, then spent the meeting confidently presenting a chart it had hallucinated."
- **vB (passive-aggressive, 101 characters):** "My AI coworker never sleeps, never takes lunch, and still takes credit for every idea I type into it."
- **vC (absurd, 122 characters):** "My AI coworker asked for a raise, so I gave it a bigger context window; now it remembers all my mistakes since onboarding."

## Winner: vC

vB is the briefest, but the credit-stealing coworker is a familiar trope, and
vA's hallucinated chart is a well-worn AI joke. vC is the freshest: the raise
paid in context window is a specific, original twist, and it lands a second
punch — perfect recall of every mistake since onboarding — at 122 characters,
well inside the limit. Humor and freshness first, brevity still strong.

## How to run

```sh
node main.ts
```

Node 22+, no dependencies, erasable TypeScript only. The program holds the
line as a fixed string, validates it (trimmed, non-empty, single line, at
most 199 characters), creates `/output` if needed, writes the line plus a
newline to `/output/entry.txt`, and prints it to stdout.

## Verification

All three variants and the final `main.ts` were run locally with `node`:
each exited 0, printed its line, and wrote `/output/entry.txt` (121/101/122
characters plus the trailing newline). README checked for template
placeholders — none present.
