# Icon

`DfIcon` renders decorative icons from Font Awesome classes, Design Factory icon classes, or trusted inline SVG
content. It adds the `.df-icon` class and `aria-hidden="true"` to the host element.

## API

Import the standalone component:

```ts
import { DfIcon } from '@design-factory/angular/icon';
```

### CSS icons

Icon font rendering remains CSS-driven through classes on the host element.

```html
<!-- Font Awesome -->
<df-icon class="fa-light fa-check" />
<df-icon class="fa-solid fa-check" />

<!-- Design Factory icon font -->
<df-icon class="icon-df-bluetooth" />
<df-icon class="icon-df-bluetooth df-icon-solid" />

<!-- Inherit or override the current text color -->
<df-icon class="fa-light fa-check text-danger" />
<df-icon class="fa-light fa-check" style="color: var(--df-color-danger-alt-default-foreground)" />
```

### Inline SVG

The `icon` input accepts `SafeHtml`. Only mark SVG content as trusted when it comes from a controlled source.

```ts
import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  imports: [DfIcon],
  template: `<df-icon [icon]="customIcon" />`
})
export class Example {
  protected readonly customIcon = inject(DomSanitizer).bypassSecurityTrustHtml(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path fill="currentColor" d="M4 11h16v2H4z" />
    </svg>`
  );
}
```

When valid SVG content is supplied, the component:

- renders the first `<svg>` element from the provided content;
- adds `.df-icon-svg` to the host;
- sizes the SVG to fill the icon container while preserving its aspect ratio;
- makes the nested SVG non-focusable and decorative;
- supports inherited color when the SVG uses `currentColor`.

If the input is empty or does not contain an `<svg>` element, no SVG is rendered.

## Notes

- The icon fonts are Font Awesome (`fa-light`, `fa-solid`, `fa-brands`) and Design Factory
  (`icon-df-*` with `df-icon-solid` for solid weight).

### Using Font Awesome's Angular component

```ts
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';

// Import from Kit Packages (Pro+ Icons)
// import {faCloud} from "@awesome.me/kit-<KIT_ID>/icons/slab/regular";

@Component({
  imports: [FontAwesomeModule] // alternatively, individual components can be imported
})
export class AppComponent {
  faCoffee = faCoffee;
}
```

```html
<fa-icon [icon]="faCoffee" />
```

## ADR

- `df-icon` is a thin component. It does not need a headless AgnosUI layer.
- Font icon rendering stays CSS-driven through classes applied on the host element.
- Custom SVG rendering uses the `icon` input and Angular `SafeHtml`.
- The component adds `.df-icon` host class.
- The component does not manage icon name, library, weight, color, rotation, or flip.
- Accessibility defaults to decorative behavior with `aria-hidden="true"` on the host.

## Future work

These examples describe possible future APIs.

### Options

```html
<!-- Explicit sizing -->
<df-fa-icon class="fa-light fa-check" />

<!-- structured name-based variant -->
<df-icon icon="bluetooth" />
<df-icon icon="bluetooth" appearance="solid" />
<df-icon icon="bluetooth" color="danger" />

<!-- split components -->
<df-fa-icon class="fa-light fa-check" />
<df-icon icon="bluetooth" />
```

### Open questions

- If `df-icon` adds a higher-level Font Awesome API, should it rely on Font Awesome classes and utilities for weight, rotation, flip,
  animation, sizing, fixed width, and style families (`fa-light`, `fa-solid`, `fa-regular`, `fa-brands`,
  `fa-rotate-*`, `fa-flip-*`, `fa-spin`, `fa-pulse`, `fa-beat`, `fa-bounce`, `fa-xs`, `fa-sm`, `fa-lg`, `fa-2x`,
  `fa-fw`)?
- If `df-icon` adds a higher-level Font Awesome API, should all supported Font Awesome classes simply pass through untouched, or
  should `df-icon` restrict and normalize which Font Awesome features are allowed?
- If `df-icon` gets visual inputs such as `size` and `color`, who should win inside composed components: the icon
  itself or the parent component? Likely default: parent wins for `size`, while `color` may remain an intentional local
  override.
- If `df-icon` supports named DF icons, should the API expose a typed union of all supported DF icon names?
- Should `df-icon` handle **color** via an input, or always inherit `currentColor` from the parent?
- Should `aria-hidden` be overridable via an input for informative (non-decorative) icons?
- Should `size` be for standalone usage only? Inside size-aware parent components, the parent should control icon size.
