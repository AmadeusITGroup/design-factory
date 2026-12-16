---
title: Catalog JSON
description: Backend source for the Design Factory A2UI catalog
order: 2
---

Backend services use this catalog JSON to validate A2UI surfaces generated for Design Factory.

The published package exposes a standalone validation catalog as `@design-factory/a2ui/catalog` and the authored `$ref` source catalog as `@design-factory/a2ui/catalog/source`.

This page displays the authored `$ref` source catalog because it is easier to read. Open the <df-demo-a2ui-standalone-catalog-link></df-demo-a2ui-standalone-catalog-link> to see the self contained version used for backend validation.

The catalog id is `https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`. The catalog follows the A2UI `1.0` specification (`protocolVersion: "1.0"`). This package supports one A2UI specification line at a time.

This catalog extends the A2UI 1.0 Basic Catalog and adds Design Factory proprietary extensions. The extensions are the Design Factory only components listed in the [catalog overview](/a2ui/catalog), and optional `title`, `subtitle`, `media`, `caption` and `actions` props on `Card`.

The source below is loaded from `a2ui/1.0/source.catalog.json`.

<df-demo-a2ui-catalog-json-source />
