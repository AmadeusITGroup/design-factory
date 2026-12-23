# Loader

## API

```html
<df-loader>Loading flights</df-loader> <df-loader aria-label="Loading booking" />

<section [dfLoaderOverlay]="loading()" dfLoaderOverlayLabel="Loading users">…</section>
```

```ts
import { DfLoader, DfLoaderOverlay, DfPageLoader } from '@design-factory/angular/progressindicator/loader';

// standalone imports
imports: [DfLoader, DfLoaderOverlay];

// page loading operation
const ref = inject(DfPageLoader).open({ ariaLabel: 'Loading booking' });
ref.close();
```

| Input             | Values                                         | Default                                |
| ----------------- | ---------------------------------------------- | -------------------------------------- |
| `icon`            | `SafeHtml` or `undefined`                      | Config icon or the Amadeus logo        |
| `aria-label`      | `string` or `undefined`                        | Config label or localized `Loading...` |
| `aria-labelledby` | Element ID references; `string` or `undefined` | Generated label reference              |

The corresponding component input signals are `ariaLabel` and `ariaLabelledby`; template bindings remain
`[aria-label]` and `[aria-labelledby]`.

### Loader overlay

`DfLoaderOverlay` is applied as an attribute on any container and covers it with a backdrop and a centered loader while
active.

| Input                     | Values                    | Default                         |
| ------------------------- | ------------------------- | ------------------------------- |
| `dfLoaderOverlay`         | `boolean`                 | Required                        |
| `dfLoaderOverlayBackdrop` | `'alt'` or `'main'`       | `'alt'`                         |
| `dfLoaderOverlayLabel`    | `string` or `undefined`   | Config label as accessible name |
| `dfLoaderOverlayIcon`     | `SafeHtml` or `undefined` | Config icon or the Amadeus logo |

The `alt` backdrop uses `--df-color-backdrop-alt-background` with the standalone loader colors.
The `main` backdrop uses `--df-color-backdrop-main-background`, like the page loader, with the alt loader colors.

### Page loader

`DfPageLoader.open(options?: DfLoaderConfig)` returns a `DfPageLoaderRef` with an idempotent `close()` method.
Its `isOpen` signal is true until all refs have closed. The first open supplies the shared label and icon,
using the same fallback order as a standalone loader.
The label supplies only the accessible name; the page loader has no visible text.

### Configuration

Use `provideDfLoaderConfig({ ariaLabel?, icon? })` in application providers to set defaults for standalone and page loaders.
Defaults inherit through the injector hierarchy and may also be configured for a subtree.
`DfPageLoader` is root-provided, so configure its defaults at the application level or override them per `open()` call.

`DfLoaderConfig`, `LOADER_CONFIG_KEY`, `provideDfLoaderConfig` and `injectDfLoaderConfig` are exported from
`@design-factory/angular/progressindicator/loader`. The provider accepts a partial config or a function of the parent config.
`injectDfLoaderConfig()` returns writable configuration for the current injector; call it outside reactive computations
and reuse the returned signal to update defaults.

Accessible-name precedence is the projected label via the generated `aria-labelledby`, or an explicit `aria-labelledby`
reference, then the `aria-label` input, config `ariaLabel`, and localized `Loading...`.
An explicit `aria-labelledby` replaces the generated reference. `undefined` restores input fallbacks;
an empty string is preserved.

#### Icons

Icons use Angular's `SafeHtml` directly, matching the `icon` input of `DfIcon`.
Use app-provided SVG content from a controlled source.
The default artwork is the Amadeus logo.

```ts
import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { DfLoader, provideDfLoaderConfig } from '@design-factory/angular/progressindicator/loader';

// application providers
providers: [provideDfLoaderConfig({ ariaLabel: 'Loading application data' })];

@Component({
  imports: [DfLoader],
  template: '<df-loader [icon]="loadingIcon">Loading flights</df-loader>'
})
export class LoadingExample {
  readonly loadingIcon = inject(DomSanitizer).bypassSecurityTrustHtml(
    '<svg viewBox="0 0 48 48"><circle class="df-loader-icon-background" cx="24" cy="24" r="22" /><path class="df-loader-icon-foreground" d="M24 4 44 24 24 44 4 24Z" /></svg>'
  );
}
```

Only trust SVG from controlled sources; never bypass sanitization for untrusted user content.
Components and templates are not accepted as icons.

| API                               | Value                     | Effect                                           |
| --------------------------------- | ------------------------- | ------------------------------------------------ |
| `provideDfLoaderConfig({ icon })` | `SafeHtml`                | App-wide default, including page loaders         |
| `DfPageLoader.open({ icon })`     | `SafeHtml` or `undefined` | Icon for the first opening of the shared overlay |

Precedence is the loader's `[icon]` input (or the first page loader opener's `icon`), then
config `icon`, then the Amadeus logo. Setting `icon` to `undefined` restores the default.
Later page loader openers and config updates do not change the active overlay's label or icon, even when the first opener
omits them. A new opening after all refs close reads the current defaults.
An empty or invalid SVG renders no icon rather than falling back to the logo.

Custom icons are decorative: the wrapper always has `aria-hidden="true"`.
Use projected text or ARIA inputs for the accessible name, not content inside the icon.
The wrapper sizes icons to 48×48px and supplies a neutral `currentColor` for inline loaders.
Page loaders use the contrasting alternate loader background token for `currentColor`.
Use an SVG with a `viewBox` and `currentColor` for scalable, theme-aware artwork.
All icons share the grow/shrink/hold animation starting at the dot-sized state.
SVG shapes can opt into loader styling with these public classes:

- `df-loader-icon-background`: loader background token color.
- `df-loader-icon-foreground`: loader foreground token color and the fade animation, starting transparent.

The classes use main loader tokens normally and alt tokens inside `.df-loader-page`.
The default Amadeus logo uses these classes on its circle and letter. Shapes without them keep
their `currentColor` or own fill and do not fade. Reduced motion slows both animations.

## Notes

- The host has `role="progressbar"` without value attributes.
- Projected content is the visible label. The host always references its wrapper through a generated `aria-labelledby`;
  an empty wrapper is hidden with CSS and the accessible name falls back to `aria-label`.
- Use `[aria-labelledby]` for dynamic references, not `[attr.aria-labelledby]`.
- The page loader opens a modal dialog, makes the page inert, prevents Escape dismissal, locks body scrolling and fades.
  It sets `aria-busy="true"` on the body while open and removes it when the final operation closes or the service is destroyed.
  Its dialog carries the accessible name; the inner loader is decorative and hidden from assistive technology.
  Close every returned ref when its operation finishes.
- The loader overlay wraps the host content in a `display: contents` element that is inert while active, so the covered
  content can be neither clicked nor focused. Content outside the host stays interactive.
- The overlay host gets `position: relative` with zero specificity; positioning classes on the host still apply.
  The backdrop inherits the host border radius and fades in.

## ADR

- There is no show delay; the application chooses when to show a loader.
- `[dfLoaderOverlay]` replaces the contextual `[dfProgressIndicator]` directive. It is a component with an attribute
  selector so the overlay is declared in its template and works with SSR. It accepts a label and an icon, not arbitrary
  templates, components or progress bars, and has no top/bottom positioning.
- The page loader is a service only.
- The standalone loader follows the theme. The page loader and the `main` overlay backdrop apply the dark/alt logo variant.
- The loader has a single 48px icon size per Figma. Button spinner sizes (14/16/18px) belong to button loading, not `df-loader`.
