---
order: 2
---

# Basic Usage

Use the default alert when the standard appearance is enough. Adjust `type` and `size` when the message needs a
different semantic meaning or more visual emphasis.

<df-demo-alert-basic-wrapped layout="compact"></df-demo-alert-basic-wrapped>

# Title and Details

Use the title for the short summary that should stay easy to scan. Use details for supporting information, longer
descriptions or follow-up instructions. `<df-alert-title>` is optional. When there is no explicit title slot, direct
content projected into `<df-alert>` is used as the title.

```angular-html
<!-- short version -->
<df-alert>Short description</df-alert>

<!-- preferred -->
<df-alert>
  <df-alert-title>Short description</df-alert-title>
  <df-alert-details>
    More detailed content can include longer text, formatting and additional guidance.
  </df-alert-details>
</df-alert>

<!-- possible -->
<df-alert>
  Short description
  <df-alert-details>More details go here.</df-alert-details>
</df-alert>
```

By default, details are visible immediately. Add the `expandable` attribute only when the details should be collapsible.

# Dismissal

Alerts are not dismissible by default. Add `dismissible` when the user should be able to close the alert. Treat
dismissal as parent-owned state: listen to `(closed)` and remove the alert from your own state, either with conditional
rendering or by updating a collection.

```angular-html
@if (!closed()) {
  <df-alert dismissible (closed)="closed.set(true)">Dismissible alert</df-alert>
}
```

<df-demo-alert-dismissal-wrapped layout="compact"></df-demo-alert-dismissal-wrapped>

# Expandable Version

Use `<df-alert-details>` for the secondary content. Add `expandable` when the "See more" control should be
rendered, and use `[(expanded)]` when that state must be controlled.

```angular-html
<df-alert expandable [(expanded)]="expanded">
  <df-alert-title>Short description</df-alert-title>
  <df-alert-details>More details go here</df-alert-details>
</df-alert>
```

If no explicit `<df-alert-title>` is provided, any projected content outside of `<df-alert-details>` is treated as the
title.

<df-demo-alert-expandable-wrapped layout="compact"></df-demo-alert-expandable-wrapped>

# Banner Version

Use `appearance="banner"` when the alert should use banner styling. It can be used inside nested layouts, or positioned
at page level when it should span the full content width.

<df-demo-alert-card-wrapped layout="compact"></df-demo-alert-card-wrapped>

<df-demo-alert-banner-wrapped url="/demos/alert-banner" height="200" layout="compact"></df-demo-alert-banner-wrapped>
