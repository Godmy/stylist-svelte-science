# stylist-svelte-science

Public source module of the stylist-svelte library: applied sciences as Svelte 5 components.

Domains: `chemistry`, `marketing`, `brand-management`, `copywriting`, `storytelling`,
`content-management`, `sales-funnels`, `media-planning`, `semiotics`, `visual-design`, `ux`,
`education`, `analytics`, `audience`, `publishing`.

| Domain               | Contents                                                                                                                                            | Origin                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `chemistry`          | periodic table, element cards, absorption spectra                                                                                                   | private `management/science`, renamed       |
| `marketing`          | banners, hero, funnel, A/B tests, analytics; analytical frameworks (SWOT, PESTLE, Porter, BCG…)                                                     | private `management/marketing`, made public |
| `brand-management`   | 4D branding, brand code, Keller pyramid, Kapferer prism, brand wheel, archetypes, platform, tone of voice, brandbook                                | new                                         |
| `copywriting`        | awareness levels, USP, offer, ODC, AIDA, PAS, BAB, FAB, 4U, lead types, info-style checker, brief, sales page                                       | new                                         |
| `storytelling`       | StoryBrand, hero's journey, argument map                                                                                                            | new                                         |
| `content-management` | content strategy quad, hero/hub/help, rubricator, matrix, plan, calendar, editorial policy, workflow, audit, taxonomy, model                        | new                                         |
| `sales-funnels`      | product and value ladders, launch formula, funnel map, warm-up, email, messenger and chatbot scenarios, funnel unit economics                       | new                                         |
| `media-planning`     | media brief and mix, PESO, reach/frequency, GRP/TRP/affinity, CPM/CPP/CPC/CPA, scheduling, share of voice, flowchart, post-campaign                 | new                                         |
| `semiotics`          | Peirce sign triad, Greimas semiotic square                                                                                                          | new                                         |
| `visual-design`      | type scale, layout grid, moodboard, visual hierarchy audit                                                                                          | new                                         |
| `ux`                 | Nielsen heuristics and WCAG audits                                                                                                                  | new                                         |
| `education`          | Bloom, ADDIE, SAM, Gagné, Kirkpatrick, competency map                                                                                               | new                                         |
| `analytics`          | MetricCalculator, AARRR, North Star, unit economics, A/B test plan                                                                                  | new                                         |
| `audience`           | customer avatar, empathy map, 5W, segment × product matrix, CJM, Mom Test interview, Kano, PMF survey, RFM, segment attractiveness, pains and gains | new                                         |
| `publishing`         | publishing chain: media plan, content plan, publication with channel placements, topic queue, channel regularity                                    | new                                         |

Part of the shared stylist-svelte package. Source ownership is registered in the umbrella
`modules.json`; indexing and sandbox integration are managed by the umbrella repository.
Imports use logical addresses `$stylist/<domain>/<cluster>/<joint>/<family>`; the module adds no
address level.

## Frameworks on shared layout primitives

Marketing frameworks contain no layout of their own. Each one maps its zones (`const/array/*-zone`)
and localized texts (`const/record/*-message`) to blocks and hands them to a layout primitive of
the public `layout` domain:

| Framework                                               | Layout         | Reused components                  |
| ------------------------------------------------------- | -------------- | ---------------------------------- |
| SwotAnalysis, PestleAnalysis, AnsoffMatrix, BcgMatrix   | `MatrixLayout` | FrameworkBlock                     |
| PorterFiveForces, MarketingMix4p, MarketingMix7p        | `RadialLayout` | FrameworkBlock, ScaleLayout, meter |
| StpSegmentation                                         | `FlowLayout`   | FrameworkBlock                     |
| ValuePropositionCanvas, BusinessModelCanvas, LeanCanvas | `CanvasLayout` | FrameworkBlock                     |
| BuyerPersona, JobsToBeDone                              | `CardsLayout`  | Grid, dl                           |

`FrameworkPanel` gives every framework a labelled section (`h3` heading and note).

```mermaid
flowchart LR
	zones["const/array zones"] --> create["function/create/framework-blocks"]
	messages["const/record messages"] --> create
	entries["entries prop"] --> create
	create --> blocks["LayoutFrameworkBlock[]"]
	blocks --> layout["layout primitive"]
	layout --> panel["FrameworkPanel"]
```

The other framework domains reuse the same pieces from `marketing` (`FrameworkPanel` and the
`function/create/framework-*` helpers) and pick the primitive by the shape of the framework:

| Shape of the framework                     | Built on                                                      | Props                                      |
| ------------------------------------------ | ------------------------------------------------------------- | ------------------------------------------ |
| zones (grid, wheel, pyramid, flow, funnel) | `MatrixLayout`, `RadialLayout`, `PyramidLayout`, `FlowLayout` | `entries`, `values`, `selected`, `subject` |
| text formula, brief, checklist of wording  | `input/StructuredTextEditor`                                  | `values`, `onchange`                       |
| audit or rating                            | `ScaleLayout` (native `meter`)                                | `scores` or `items`                        |
| scenario with conditions and delays        | `GraphLayout`                                                 | `steps`, `links`                           |
| plan, calendar, workflow                   | `TimelineLayout` (gantt, calendar, kanban)                    | `items`, `lanes`                           |
| catalogue of items                         | `CardsLayout`                                                 | items array                                |
| formula with numbers                       | `analytics/MetricCalculator` + `function/count/*`             | `values`, `onchange`                       |

Calculators keep inputs and output formats in `const/preset/*-metric`, labels in the message
catalog and the arithmetic in a pure `function/count/*`, so the numbers are unit-tested apart
from the markup.

## Content: reference and practice

Every component of the module carries notes about its method on disk, next to the code. The
facts are language-neutral; the text is one Markdown file per language:

```text
<domain>/data/json/<family>-content/index.json      facts: kind, status, dates, level, tags, origin, sources, related
<domain>/data/md/<family>-content-en/index.md       English text (required, the fallback)
<domain>/data/md/<family>-content-ru/index.md       Russian text
<domain>/data/md/<family>-content-pt-br/index.md    any other language: add a directory, nothing to register
```

| Field of `index.json` | Meaning                                                                                |
| --------------------- | -------------------------------------------------------------------------------------- |
| `id`                  | address of the component, `<domain>/component/organism/<family>`                       |
| `kind`                | `reference` (explains the method), `practice` (helps apply it) or both                 |
| `status`              | `draft` (written, not checked by an expert), `reviewed`, `outdated`                    |
| `version`, `updated`  | content version and ISO date of the last change                                        |
| `reviewAfter`         | ISO date after which the content counts as `outdated` until someone checks it again    |
| `level`, `tags`       | `basic`, `intermediate` or `advanced`; free tags for search                            |
| `origin`, `sources`   | author and year of the method; published works the text relies on (title, author, url) |
| `related`             | addresses of related components, in this or other domains                              |

The Markdown file starts with `# Title` and a summary paragraph. Sections are `## Heading {#id}`:
headings are translated, ids are not. Standard ids are `use` and `limits` (reference), `steps`,
`example` and `checklist` (practice); any other id becomes a section of its own, so a language
can add notes without touching code. In `example`, `- zoneId: text` lines are values of the
framework's zones and are shown with the zone labels of the current language.

```mermaid
flowchart LR
	json["data/json/*-content/index.json"] --> library["const/record/<domain>-content"]
	md["data/md/*-content-<locale>/index.md"] --> library
	library --> load["function/async/framework-content"]
	locale["LocaleProvider: locale → language → fallback → en"] --> load
	load --> parse["function/transform/framework-content-markdown"]
	parse --> guide["marketing/FrameworkGuide"]
	library --> index["function/create/framework-content-index"]
	guide --> frameworks["every framework (guide={false} hides it)"]
```

- `FrameworkGuide` renders the notes as a disclosure under every framework, in the current
  locale, with status, level, author, update date, the languages on disk and the sources.
- `createFrameworkContentIndex` lists a domain's content with the status effective today
  (`outdated` once `reviewAfter` has passed), for catalogues and search.
- `checkFrameworkContent` is the completeness rule; `test/unit/<domain>-content` runs it in
  every domain: each component has facts and `en`/`ru` text, required sections exist, example
  keys are zones, related addresses are well-formed. The files on disk are therefore the
  current state, and a stale or missing piece fails the tests.

All content was written on 2026-12-15 with `status: draft` and `reviewAfter: 2027-12-15`; set
`reviewed` after an expert check.
