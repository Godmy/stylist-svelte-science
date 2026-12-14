# stylist-svelte-science

Public source module of the stylist-svelte library: applied sciences as Svelte 5 components.

Domains: `chemistry`, `marketing`, `brand-management`, `copywriting`, `storytelling`,
`content-management`, `sales-funnels`, `media-planning`, `semiotics`, `visual-design`, `ux`,
`education`, `analytics`.

| Domain               | Contents                                                                                                                            | Origin                                      |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `chemistry`          | periodic table, element cards, absorption spectra                                                                                   | private `management/science`, renamed       |
| `marketing`          | banners, hero, funnel, A/B tests, analytics; analytical frameworks (SWOT, PESTLE, Porter, BCG…)                                     | private `management/marketing`, made public |
| `brand-management`   | 4D branding, brand code, Keller pyramid, Kapferer prism, brand wheel, archetypes, platform, tone of voice, brandbook                | new                                         |
| `copywriting`        | awareness levels, USP, offer, ODC, AIDA, PAS, BAB, FAB, 4U, lead types, info-style checker, brief, sales page                       | new                                         |
| `storytelling`       | StoryBrand, hero's journey, argument map                                                                                            | new                                         |
| `content-management` | content strategy quad, hero/hub/help, rubricator, matrix, plan, calendar, editorial policy, workflow, audit, taxonomy, model        | new                                         |
| `sales-funnels`      | product and value ladders, launch formula, funnel map, warm-up, email, messenger and chatbot scenarios, funnel unit economics       | new                                         |
| `media-planning`     | media brief and mix, PESO, reach/frequency, GRP/TRP/affinity, CPM/CPP/CPC/CPA, scheduling, share of voice, flowchart, post-campaign | new                                         |
| `semiotics`          | Peirce sign triad, Greimas semiotic square                                                                                          | new                                         |
| `visual-design`      | type scale, layout grid, moodboard, visual hierarchy audit                                                                          | new                                         |
| `ux`                 | Nielsen heuristics and WCAG audits                                                                                                  | new                                         |
| `education`          | Bloom, ADDIE, SAM, Gagné, Kirkpatrick, competency map                                                                               | new                                         |
| `analytics`          | MetricCalculator, AARRR, North Star, unit economics, A/B test plan                                                                  | new                                         |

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
