# Nielsen heuristics audit

Ten general principles of interface usability by Jakob Nielsen: visibility of system status, match with the real world, user control and freedom, consistency and standards, error prevention, recognition rather than recall, flexibility and efficiency, aesthetic and minimalist design, help recovering from errors, and help and documentation.

## When to use {#use}

- A quick expert review before or between user tests.
- Prioritising usability fixes on an existing product.

## Limitations {#limits}

- Experts find many issues, but not all; it does not replace testing with users.
- Severity ratings differ between evaluators; use three to five reviewers.

## Steps {#steps}

1. Define the key scenarios to review.
2. Each evaluator walks through them alone and notes violations with severity 0–4.
3. Merge findings, rate each heuristic and fix the most severe issues first.

## Example {#example}

Checkout of an online store.

- visibility: 3 — no progress indicator between steps.
- match: 4 — familiar words.
- control: 2 — cannot edit the cart from the payment step.
- errorPrevention: 2 — card number format is checked only after submit.
- recognition: 4 — saved addresses offered.
- recovery: 3 — error messages say what but not how to fix.

## Checklist {#checklist}

- [ ] Several evaluators worked independently.
- [ ] Every issue has a severity.
- [ ] Severe issues have owners.
