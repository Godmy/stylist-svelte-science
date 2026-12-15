# Layout grid

A column grid divides the page width into columns separated by gutters, inside outer margins. Column width = (width − 2 × margin − (columns − 1) × gutter) / columns.

## When to use {#use}

- Setting up layouts for a site, app or print.

## Limitations {#limits}

- A grid is a tool, not a cage; full-bleed and broken elements are allowed on purpose.
- Each breakpoint usually needs its own number of columns.

## Steps {#steps}

1. Enter container width, number of columns, gutter and margin.
2. Check that column width is a comfortable value, ideally on a 4 or 8 px step.
3. Repeat for each breakpoint (for example 4, 8 and 12 columns).

## Example {#example}

Desktop grid.

- Width 1440, 12 columns, gutter 24, margin 72.
- Column width (1440 − 144 − 264) / 12 = 86 px.

## Checklist {#checklist}

- [ ] Gutters and margins follow the spacing scale.
- [ ] Each breakpoint has a grid.
- [ ] Components snap to columns.
