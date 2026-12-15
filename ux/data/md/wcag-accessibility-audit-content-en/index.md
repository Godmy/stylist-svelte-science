# WCAG accessibility audit

WCAG organises accessibility requirements under four principles: perceivable, operable, understandable and robust (POUR). Success criteria have levels A, AA and AAA; most laws and policies require level AA of WCAG 2.1 or 2.2.

## When to use {#use}

- Checking a site or app before release or for legal compliance.
- Planning accessibility fixes by principle.

## Limitations {#limits}

- Automated tools find only part of the issues; manual and screen-reader testing is required.
- Conformance to WCAG does not guarantee a good experience for every disabled user.

## Steps {#steps}

1. Run an automated checker on key pages.
2. Test manually: keyboard only, zoom 200%, screen reader, contrast.
3. Record failures by success criterion, rate each principle and fix A/AA failures first.

## Example {#example}

Sign-up form audit.

- perceivable: 2 — placeholder used instead of labels; contrast 3.2:1.
- operable: 3 — focus visible, but a custom dropdown traps the keyboard.
- understandable: 4 — clear errors next to fields.
- robust: 3 — custom checkbox lacks a role.

## Checklist {#checklist}

- [ ] Manual and automated checks were both done.
- [ ] Failures reference success criteria.
- [ ] A and AA failures are prioritised.
