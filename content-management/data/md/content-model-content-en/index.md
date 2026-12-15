# Content model

A content model describes content types, their fields and relations independently of page layout — for example an Event with title, date, venue and speakers. Structured content can be reused across channels and languages.

## When to use {#use}

- Choosing or configuring a headless CMS.
- Preparing content for several channels or languages.

## Limitations {#limits}

- Over-modelling makes editing painful; model what is reused or queried.
- Changing a model later requires migrating content.

## Steps {#steps}

1. List the things your domain talks about (types).
2. For each type define fields, which fields are translatable and required.
3. Define relations between types and validate with real content.

## Example {#example}

Conference website.

- Event — title*, date*, venue → Venue, speakers → Speaker[].
- Speaker — name*, photo, bio (translatable), talks → Talk[].
- Venue — name*, address, map link.

## Checklist {#checklist}

- [ ] Types follow the domain, not pages.
- [ ] Translatable fields are marked.
- [ ] The model was tested with real content.
