# A/B test configurator

Sets up a controlled experiment: a hypothesis, a control and variants, the traffic split and the period. A well-configured test changes one thing and decides in advance what counts as success.

## When to use {#use}

- Testing a change in a page, price or message before rolling it out.

## Steps {#steps}

1. Write the hypothesis: changing X will move metric Y because Z.
2. Define the primary metric and guardrail metrics.
3. Compute the sample size and duration (see the A/B test plan).
4. Split traffic, usually evenly; do not change the setup while the test runs.

## Example {#example}

Checkout button test.

- Hypothesis: “Pay now” instead of “Continue” raises checkout completion.
- Control: “Continue”, 50% of traffic.
- Variant B: “Pay now”, 50% of traffic.
- Duration: 14 days, at least two full weeks.

## Checklist {#checklist}

- [ ] One hypothesis, one primary metric.
- [ ] Sample size is computed before the start.
- [ ] Weights add up to 100%.
