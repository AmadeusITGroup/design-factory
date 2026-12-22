<h1 align="center">Amadeus Design Factory A2UI</h1>

Design Factory is the open-source Amadeus Design System for building travel digital experiences faster.  
Build with responsive and accessible tokens, components and patterns, backed by guidelines for consistent experiences at scale.

`@design-factory/a2ui` provides an Angular renderer catalog for agent-generated interfaces built with [A2UI](https://a2ui.org).

[Design Factory on GitHub](https://github.com/AmadeusITGroup/design-factory)

A2UI is a server driven UI protocol. An agent emits declarative JSON validated against a catalog (the set of components and functions the agent may use). This package publishes the Design Factory catalog extensions and the Angular provider needed to render them.

## What this package provides

This package ships the Design Factory A2UI renderer catalog. It combines the upstream A2UI 1.0 Basic Catalog with Design Factory renderers, Design Factory only extension components and catalog JSON metadata.

- `provideDfA2UI(options?)`: an Angular environment provider that wires the `A2uiRendererService` with a `DfA2uiCatalog`. Register it once at application or feature level.
- `DfA2uiCatalog` and `createDfA2uiCatalog(options?)`: the Design Factory A2UI catalog. It extends the upstream basic catalog and registers DF extension components.
- `DF_COMPONENT_OVERRIDES`: the override map for basic catalog types. It replaces basic catalog renderers with Design Factory renderers, listed in the components table below.
- `DF_EXTRA_COMPONENTS`: the Design Factory only extension components registered in the `design-factory` catalog, listed in the components table below.
- `@design-factory/a2ui/catalog`: the backend facing A2UI catalog JSON for the `design-factory` catalog. It extends the A2UI 1.0 Basic Catalog and adds DF proprietary extensions.
- `@design-factory/a2ui/catalog/source`: the source catalog JSON with `$ref` entries. Use it for human review, documentation, and catalog authoring.
- `SurfaceComponent` and `ComponentHostComponent`: re-exported from `@a2ui/angular` so consumers can embed a surface without importing the upstream package directly. Use `<a2ui-v09-surface [surfaceId]="id">` in templates.
- `A2UI_SPEC_VERSION`: the targeted A2UI protocol version (`'1.0'`).
- `DF_A2UI_CATALOG_ID`: the versioned catalog id (`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`).
- `DF_A2UI_CATALOG_VERSION`: the Design Factory catalog version (`'1.0'`, the A2UI spec version it follows).
- `@design-factory/a2ui/token-bridge`: shared Sass token bridge for A2UI CSS variables.

The base rendering infrastructure (the `A2uiRendererService`, `A2UI_RENDERER_CONFIG`, `BasicCatalogBase`, data binding resolution, action dispatch through `MessageProcessor`, and the `SurfaceComponent` and `ComponentHostComponent`) comes from the upstream `@a2ui/angular` root entry point (A2UI 1.0). This package does not reimplement it.

The catalog renders the components below with Design Factory components. An override replaces the basic catalog renderer of the same name. An extension is a Design Factory only component available in the `design-factory` catalog and is not portable to generic A2UI renderers. Other basic catalog components, such as Row, Column and List, use the upstream A2UI renderers with Design Factory styling.

<!-- prettier-ignore -->
| Component | Kind | DF component |
| --- | --- | --- |
| `Accordion` | DF-only extension | `df-accordion` |
| `Alert` | DF-only extension | `df-alert` |
| `Card` | DF renderer overriding the basic component | `df-card` |
| `CheckBox` | DF renderer overriding the basic component | `df-checkbox` |
| `ChoicePicker` | DF renderer overriding the basic component | `df-radio-group`, `df-checkbox` |
| `Divider` | DF renderer overriding the basic component | `df-separator` |
| `Slider` | DF renderer overriding the basic component | `df-slider` |
| `TextField` | DF renderer overriding the basic component | `df-form-field` with `dfInput` or `dfTextArea` |
| `Toggle` | DF-only extension | `df-toggle` |

The default catalog export is standalone and is the recommended backend validation input. The source catalog export keeps JSON Schema `$ref` entries to compose the upstream A2UI Basic Catalog and shared common types. This follows the A2UI recommendation: author modularly with `$ref`, but use a linked standalone catalog for production validation.

The package only targets one A2UI protocol line: 1.0. It does not carry multiple protocol versions in parallel. The package version follows the Design Factory release train, while the protocol version and catalog version are explicit constants.

## Usage

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideDfA2UI } from '@design-factory/a2ui';

bootstrapApplication(AppComponent, {
  providers: [provideDfA2UI()]
});
```

Embed a surface in a template:

```html
<a2ui-v09-surface [surfaceId]="surfaceId" />
```

Pass an action handler or a custom catalog when needed:

```ts
provideDfA2UI({
  actionHandler: (action) => console.log(action),
  catalog: myCustomCatalog
});
```

## Theming

Import the shared token bridge in a global stylesheet and add `.df-a2ui-theme` on a container that wraps the A2UI surface. The bridge does not import the component-specific style maps (`@design-factory/a2ui/components/*`): add one `@use` line for each component whose styling your surfaces need.

```scss
@use '@design-factory/a2ui/token-bridge';
@use '@design-factory/a2ui/components/date-time-input';
@use '@design-factory/a2ui/components/text-field';
```

```html
<div class="df-a2ui-theme">
  <a2ui-v09-surface [surfaceId]="surfaceId" />
</div>
```

Theming is via `--a2ui-*` CSS variables on the host element or a wrapping container. For example:

```css
a2ui-v09-surface {
  --a2ui-color-primary: var(--df-color-primary);
}
```

## Versions and installation

- Targets `@a2ui/angular` 0.16.0 (pinned exactly) and `@a2ui/web_core` ^0.16.1.
- Uses the `@a2ui/angular` root entry (A2UI 1.0). No v0_9 or v0_8 subpaths are used. `provideDfA2UI` enables `useUniversalComponents`, so each DF renderer mounts inside an `<a2ui-ng-<name>>` host (`display: contents`) that applies `@accessibility`.
- Install with a plain `npm install`. Do not use `--legacy-peer-deps`: it skips installing the workspace peer dependencies (notably `@amadeus-it-group/tansu`) and breaks the build. `@a2ui/angular` declares Angular `^22.2.3` as its peer.
- Depends on `@design-factory/angular` (peer dependency) for the Design Factory component renderers.
- The form control renderers also need `@angular/forms` and `@design-factory/core` (peer dependencies).

## Adding components

Add Design Factory only extension components by defining an API schema, a runtime component, and an entry in `DF_EXTRA_COMPONENTS`. Keep catalog JSON in sync with the runtime component names.

## License

This package is licensed under the [BSD 3-Clause License](https://github.com/AmadeusITGroup/design-factory/blob/main/LICENSE).
