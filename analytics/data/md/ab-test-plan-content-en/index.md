# A/B test plan

Plans the size and duration of an A/B test from the baseline conversion, the minimum detectable effect (MDE), daily traffic and the number of variants, at the usual 5% significance and 80% power.

## When to use {#use}

- Before launching a test: is it feasible with our traffic?

## Limitations {#limits}

- Assumes a binary conversion metric and a fixed-horizon test.
- Smaller effects need disproportionately more traffic: halving the MDE roughly quadruples the sample.

## Steps {#steps}

1. Enter baseline conversion and the smallest relative uplift worth detecting.
2. Enter daily visitors and the number of variants.
3. Round the duration up to whole weeks; if it is too long, test a bolder change.

## Example {#example}

Checkout test.

- Baseline 4%, MDE 10% relative, 2 variants, 3,000 visitors/day.
- About 39,000 visitors per variant → about 26 days, run 4 weeks.

## Checklist {#checklist}

- [ ] The MDE is meaningful for the business.
- [ ] Duration covers full weeks.
- [ ] The plan is fixed before the start.
