# stylist-svelte-science

Public source module of the stylist-svelte library: applied sciences as Svelte 5 components.

Domains: `chemistry`, `marketing`.

| Domain      | Contents                                                                                        | Origin                                      |
| ----------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `chemistry` | periodic table, element cards, absorption spectra                                               | private `management/science`, renamed       |
| `marketing` | banners, hero, funnel, A/B tests, analytics; analytical frameworks (SWOT, PESTLE, Porter, BCG…) | private `management/marketing`, made public |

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

Further framework domains (brand management, copywriting, storytelling, content, sales funnels,
media planning, semiotics, visual design, UX, education, analytics) follow the same pattern:
zones and messages in the domain, arrangement in `layout`, editors such as
`input/StructuredTextEditor` for formula-driven text.
