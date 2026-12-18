---
category: navigation
title: Tabs
description: A2UI Tabs component mapped to the Design Factory tabset
layout: v2
since: DF v23.0
id: tabset
support: Override
accessibility: false
specification: /components/tabset
---

Renders the Design Factory [`df-tabset`](/components/tabset) from `@design-factory/angular/tabset`. Each A2UI tab becomes a `df-tab`: its `title` is the tab label and its `child` is rendered as the tab panel when the tab is first shown.

# Example

<df-demo-a2ui-tabs />

# Prop mapping

| A2UI prop                    | Type                        | DF binding                             | Notes                                                                                                               |
| ---------------------------- | --------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `tabs`                       | array of `{ title, child }` | one `df-tab` per entry                 | Required. `title` fills `dfTabLabel`, `child` fills `dfTabContent`.                                                 |
| `alignment`                  | `start` \| `justified`      | `[alignment]`                          | Optional Design Factory addition. Defaults to `start` when omitted. Other values are rejected by schema validation. |
| `appearance`                 | `basic` \| `card`           | `df-tabset`, in a `df-card` for `card` | Optional Design Factory addition. `basic` (default) is the open page-level tabset, `card` is "Within a card".       |
| `@accessibility.label`       | string or dynamic value     | `aria-label` on `df-tabset`            | On `df-tabset`; adds `role="group"` when set.                                                                       |
| `@accessibility.description` | string or dynamic value     | `aria-description` on `df-tabset`      | On `df-tabset`; adds `role="group"` when set.                                                                       |
| `weight`                     | number                      | `[style.flex]` on `df-tabset`          | Layout flex weight. With `appearance: "card"` it is on the `df-card`.                                               |

Use `appearance: "card"` when the tabs belong to a self-contained section. Do not put `basic` tabs inside a bordered container such as a Card: use `card` instead. Keep tab titles to one or two words.

# Styling

The upstream `--a2ui-tabs-*` variables (`--a2ui-tabs-border`, `--a2ui-tabs-content-padding`, `--a2ui-tabs-header-background`, `--a2ui-tabs-header-background-active`, `--a2ui-tabs-header-color` and `--a2ui-tabs-header-color-active`) are not mapped: `df-tabset` applies its own Design Factory tablist, tab and panel styles, so no `--a2ui-*` variable affects the tabs.

# Limitations

| Limitation                          | Reason                                                                                              |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| No per-tab `disabled` or `closable` | They are per-tab state, and closing is an imperative removal that belongs to the A2UI action model. |
| No initial `selected` tab or guard  | They are stateful and imperative. The first enabled tab is selected by default.                     |
