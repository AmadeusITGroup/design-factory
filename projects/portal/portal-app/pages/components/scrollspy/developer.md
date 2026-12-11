---
order: 2
---

# Basic Usage

Apply `dfScrollSpy` to the scrollable content container and `dfScrollSpyFragment` to each section heading. Bind the
container's exported reference to `df-scrollspy-menu`, then match every item's `fragment` with a section ID. Add `nested`
to visually indent a subsection.

<df-demo-scrollspy-basic-wrapped layout="compact" url="/demos/scrollspy-basic" height="340"></df-demo-scrollspy-basic-wrapped>

# Status Indicators

Set `status` to `warning` or `error` to highlight sections that need attention. The default status is included in the
item's accessible name; use `statusLabel` when a more specific description is useful.

<df-demo-scrollspy-status-wrapped layout="compact" url="/demos/scrollspy-status" height="340"></df-demo-scrollspy-status-wrapped>

# Using the Service

Use `DfScrollSpyService` directly when the content cannot use the `dfScrollSpy` and `dfScrollSpyFragment` directives.
Provide the service at the component level, call `start()` after rendering with the root and fragments, and read its
`active` signal for the current section. A menu in the same injector hierarchy uses that service automatically.

<df-demo-scrollspy-service-wrapped layout="compact" url="/demos/scrollspy-service" height="340"></df-demo-scrollspy-service-wrapped>
