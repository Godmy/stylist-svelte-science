# A/B test results

Reads the outcome of an experiment: conversion per variant, the uplift against control and its statistical significance. A result is trustworthy only if the test ran its planned length on a healthy split.

## When to use {#use}

- Deciding whether to roll out, iterate or drop a variant.

## Steps {#steps}

1. Check the sample ratio: the actual split should match the plan.
2. Wait for the planned sample size; do not stop at the first significant peek.
3. Compare uplift with its confidence interval, not only the p-value.
4. Check guardrail metrics before rolling out the winner.

## Example {#example}

Checkout button test after 14 days.

- Control: 4.1% conversion, 12,000 visitors.
- Variant B: 4.6% conversion, 11,950 visitors.
- Uplift +12%, p ≈ 0.04: roll out and monitor refunds.

## Checklist {#checklist}

- [ ] Sample ratio matches the plan.
- [ ] The planned duration is reached.
- [ ] Guardrail metrics did not degrade.
