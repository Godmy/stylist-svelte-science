# Chatbot scenario

A branching dialogue of a chatbot: greeting, questions, answers and hand-offs. A good scenario covers the main intents, confirms understanding and always offers a way to reach a human.

## When to use {#use}

- Lead qualification, booking, FAQ and order status.

## Steps {#steps}

1. List the top user intents from support logs.
2. Design the happy path for each, then fallback and error branches.
3. Add a “talk to a person” exit at every step and test with real users.

## Example {#example}

Booking bot of a beauty salon.

- Greeting — What would you like: book, prices, or ask a question?
- Book — choose service → master → time → confirm.
- Fallback — “I did not get that” + buttons + operator link.

## Checklist {#checklist}

- [ ] Main intents are covered.
- [ ] Every step has an exit to a human.
- [ ] Fallbacks are designed.
