---
title: Catalog overview
description: Complete catalog of A2UI component types and their Design Factory mappings
order: 1
hideScrollspy: true
---

# Category guide

Each component page has a badge that describes how Design Factory supports the A2UI type.

| Category  | Badge                                                        | Meaning                                                                                                                                    |
| --------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Themed    | <df-md-badge type="neutral" size="sm">Themed</df-md-badge>   | Uses the upstream A2UI renderer and inherits Design Factory styling through shared theme tokens.                                           |
| Token Map | <df-md-badge type="info" size="sm">Token Map</df-md-badge>   | Uses the upstream A2UI renderer with component specific A2UI CSS variables mapped to Design Factory tokens.                                |
| Override  | <df-md-badge type="success" size="sm">Override</df-md-badge> | Replaces the upstream renderer with a Design Factory component or directive while preserving the A2UI schema contract.                     |
| Extension | <df-md-badge type="tip" size="sm">Extension</df-md-badge>    | Adds a Design Factory only component that is available through the `design-factory` catalog and is not portable to generic A2UI renderers. |

<df-md-alert type="tip" title="Design Factory catalog">

This package ships the upstream A2UI 1.0 Basic Catalog rendered with Design Factory styling, plus the Card and Divider overrides and the Design Factory extension components documented below. Design Factory extensions are available only when the surface uses `catalogId: "https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json"`. They are documented in the [catalog JSON](/a2ui/catalog-json) used by backend services.

</df-md-alert>

# Actions and controls

<df-demo-a2ui-component-category category="actions"></df-demo-a2ui-component-category>

# Actions and controls

<df-demo-a2ui-component-category category="actions"></df-demo-a2ui-component-category>

# Info and feedback

<df-demo-a2ui-component-category category="feedback"></df-demo-a2ui-component-category>

# Containers

<df-demo-a2ui-component-category category="containers"></df-demo-a2ui-component-category>
