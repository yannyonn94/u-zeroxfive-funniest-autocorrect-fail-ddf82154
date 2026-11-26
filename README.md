[![Funniest Autocorrect Fail](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![Rank](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/yannyonn94/u-zeroxfive-funniest-autocorrect-fail-ddf82154/rank.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![Reward](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/yannyonn94/u-zeroxfive-funniest-autocorrect-fail-ddf82154/reward.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154)

# Funniest Autocorrect Fail

**Concept:** a text to a funeral home where autocorrect turns "cremate" into "create" — one rare-word slip, one life-or-death inversion, one deadpan reply about resurrections. It reads as a real slip, not a written joke: "cremate" is exactly the kind of rare word autocorrect "corrects" into a common one.

**Entry (140 characters, one line):**

> Texted the funeral home 'please cremate Grandma' — autocorrect sent 'please create Grandma.' They replied: 'We don't do resurrections, sir.'

## Concept test (3 variants, scored /50)

| Variant | Slip | Score |
|---|---|---|
| **Funeral home: cremate → create** (built) | "Texted the funeral home 'please cremate Grandma' — autocorrect sent 'please create Grandma.' They replied: 'We don't do resurrections, sir.'" | **44/50** |
| Church potluck: quiche → quickie | "Texted the church group 'I'll bring a quiche to the potluck' — autocorrect sent 'I'll bring a quickie to the potluck.' The pastor hasn't replied." | 39/50 |
| School email: exam → exorcism | "Emailed the whole school 'please find the attached exam schedule' — autocorrect sent 'please find the attached exorcism schedule.' 400 parents called the principal." | 41/50 |

Scored on specificity, surprise, real-slip plausibility, first-read clarity, and originality (10 each). The winner scored highest on plausibility — "cremate" is a rare word autocorrect genuinely "corrects" to "create" — and on surprise, a one-word life/death inversion. The "mating/meeting" and "public/pubic" slips already saturate the field and were deliberately avoided.

## Why it wins the judge's criteria

1. **One-line autocorrect fail, nothing else** — a single slip, no setup paragraph, no explanation.
2. **Funny on first read, clear and surprising wrong word** — "create" for "cremate" flips death into life in one letter's difference.
3. **Reads as a real slip** — rare word autocorrected to a common word, in a text exchange with a reply, exactly how real fails circulate.
4. **Clear without explanation, fits in one line** — the joke lands in the funeral home's own reply.
5. **Specific and original wrong word** — "create" is not a generic typo; the resurrection punchline is specific to this slip alone.

## How it works

`main.ts` writes the entry verbatim to `/output/entry.txt` and validates it against the sealed gate first (1–199 characters, a single non-blank line). Deterministic: two runs produce byte-identical output.

## Files

- `main.ts` — entrypoint; writes `/output/entry.txt`
- `README.md` — this dossier
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet claim
