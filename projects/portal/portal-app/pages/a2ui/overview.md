---
order: -1
title: A2UI overview
metaDescription: 'Explore A2UI in Design Factory: render AI-generated interfaces from declarative JSON using a shared catalog of UI components.'
noActions: true
---

<div class="d-flex flex-column-reverse flex-lg-row gap-5 mb-9">
<div class="introduction mb-5">
<h2>A2UI</h2>

**A2UI** (Agent-to-User Interface) is a server-driven UI protocol that enables AI agents to generate dynamic user interfaces. The agent emits declarative JSON validated against a catalog of components and functions, and the client renders it using Design Factory components.

This gives agent-driven UI the same look, feel, accessibility, and dark mode support as any other Design Factory surface.

**A2UI specification:** 1.0

**Design Factory catalog:** 1.0

This implementation targets the [A2UI 1.0](https://a2ui.org) specification.

Design Factory also publishes the versioned catalog `https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json` for DF proprietary extensions. Backend services can read the [catalog JSON](/a2ui/catalog-json) to validate these extension schemas. The extensions are the Design Factory only components listed in the [catalog overview](/a2ui/catalog), and optional `title`, `subtitle`, `media`, `caption` and `actions` props on `Card`.

For detailed information about the protocol, component catalog, and rendering model, refer to the [official A2UI specification](https://a2ui.org).

</div>
</div>

# Install the package

```bash
npm install @design-factory/a2ui
```

# Provide the renderer

Register the A2UI provider once at the application or feature level.

In your `app.config.ts` or feature providers:

**app.config.ts**

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideDfA2UI } from '@design-factory/a2ui';

export const appConfig: ApplicationConfig = {
  providers: [
    provideDfA2UI()
    // ...
  ]
};
```

# Embed a surface

Use the `SurfaceComponent` in any template:

```html
<a2ui-v09-surface [surfaceId]="surfaceId" />
```

# Send messages to the surface

A surface renders what the agent sends. Pass the A2UI messages to the `A2uiRendererService`, starting with
`createSurface` and the Design Factory `catalogId`, then the components with `updateComponents`:

```typescript
import { inject } from '@angular/core';
import { A2uiRendererService } from '@a2ui/angular';
import { DF_A2UI_CATALOG_ID } from '@design-factory/a2ui';

const renderer = inject(A2uiRendererService);

renderer.processMessages([
  { version: '1.0', createSurface: { surfaceId: 'my-surface', catalogId: DF_A2UI_CATALOG_ID } },
  {
    version: '1.0',
    updateComponents: {
      surfaceId: 'my-surface',
      components: [{ id: 'root', component: 'Text', text: 'Hello from an agent', variant: 'body' }]
    }
  }
]);
```

Delete the surface with a `deleteSurface` message when the view is destroyed.

# Pass options

You can pass an action handler or a custom catalog when needed:

```typescript
provideDfA2UI({
  actionHandler: (action) => console.log('A2UI action:', action),
  catalog: myCustomCatalog
});
```

# Apply the theme

The token bridge maps A2UI CSS variables to Design Factory design tokens. It only
aliases `--a2ui-*` variables to `--df-*` tokens, so your app must already import the
Design Factory styles bundle. It does not import the component-specific style maps
(`@design-factory/a2ui/components/*`): add one `@use` line for each component whose styling your
surfaces need. Import them in a global stylesheet:

**styles.scss**

```scss
@use '@design-factory/styles/bundle';
@use '@design-factory/a2ui/token-bridge';
@use '@design-factory/a2ui/components/audio-player';
@use '@design-factory/a2ui/components/image';
@use '@design-factory/a2ui/components/text';
@use '@design-factory/a2ui/components/video';
```

Then wrap the surface with the `.df-a2ui-theme` class:

```html
<div class="df-a2ui-theme">
  <a2ui-v09-surface [surfaceId]="surfaceId" />
</div>
```
