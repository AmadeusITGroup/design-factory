---
order: 2
---

# Basic Usage

Use `<df-badge>` to show a status or a short piece of extra information. By default, it is an `info`, medium, solid
badge.

Change the `type` (`success`, `info`, `warning`, `danger`, `neutral`, `tip`, `chromatic1`, `chromatic2` or `white`) to
give the badge a meaning. The text should always say what the badge means, not only its color. Use
`white` on dark or colored backgrounds.

<!-- prettier-ignore -->
```angular-html
<df-badge>Draft</df-badge>
<df-badge type="success">Approved</df-badge>
```

<df-demo-badge-basic-wrapped layout="compact"></df-demo-badge-basic-wrapped>

# Appearances

Choose how the badge looks with `appearance`: `solid` (default) or `dot`. The dot is only decoration, so keep a text
label next to it.

<!-- prettier-ignore -->
```angular-html
<df-badge type="info">New</df-badge>
<df-badge type="warning" appearance="dot">Pending</df-badge>
```

<df-demo-badge-appearances-wrapped layout="compact"></df-demo-badge-appearances-wrapped>

# Sizes

Badges can be small (`sm`), medium (`md`, default) or large (`lg`).

<!-- prettier-ignore -->
```angular-html
<df-badge size="sm">Small</df-badge>
<df-badge size="lg">Large</df-badge>
```

<df-demo-badge-sizes-wrapped layout="compact"></df-demo-badge-sizes-wrapped>

# With an Icon

To add an icon, put a `<df-icon>` before the text inside the badge. The space between the icon and the text is handled
for you.

```angular-html
<df-badge type="danger"><df-icon class="fa-light fa-minus-octagon" /> Error</df-badge>
```

<df-demo-badge-icons-wrapped layout="compact"></df-demo-badge-icons-wrapped>
