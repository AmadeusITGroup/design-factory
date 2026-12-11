# Button

The `dfButton` and `dfIconButton` directives style native `<button>` and `<a>` elements.

## API

Import the standalone exports from `@design-factory/angular/button`.

```html
<button
  dfButton
  [disabled]="boolean"
  [type]="'button' | 'submit' | 'reset'"
  [variant]="'primary' | 'neutral' | 'danger'"
  [appearance]="'solid' | 'outline' | 'text'"
  [size]="'sm' | 'md' | 'lg'"
  transparent
  mirror
>
  Label
</button>

<button
  dfIconButton
  [disabled]="boolean"
  [type]="'button' | 'submit' | 'reset'"
  [variant]="'primary' | 'neutral' | 'danger'"
  [appearance]="'solid' | 'outline' | 'text'"
  [size]="'sm' | 'md' | 'lg'"
  transparent
  mirror
  aria-label="Close"
  class="fa-light fa-xmark"
></button>

<a
  dfButton
  [disabled]="boolean"
  href="..."
  [variant]="'primary' | 'neutral' | 'danger'"
  [appearance]="'solid' | 'outline' | 'text'"
  [size]="'sm' | 'md' | 'lg'"
  transparent
  mirror
>
  Label
</a>

<a
  dfIconButton
  [disabled]="boolean"
  href="..."
  [variant]="'primary' | 'neutral' | 'danger'"
  [appearance]="'solid' | 'outline' | 'text'"
  [size]="'sm' | 'md' | 'lg'"
  transparent
  mirror
  aria-label="Close"
  class="fa-light fa-xmark"
></a>
```

```ts
type DfButtonVariant = 'primary' | 'neutral' | 'danger';
type DfButtonAppearance = 'solid' | 'outline' | 'text';
type DfButtonSize = 'sm' | 'md' | 'lg';
```

```html
<!-- text only -->
<button dfButton>Continue</button>

<!-- icon + text -->
<button dfButton variant="neutral" appearance="outline">
  <df-icon class="fa-light fa-plus" />
  Add item
</button>

<!-- mirror -->
<button dfButton [mirror]="true">Continue</button>

<!-- transparent outline/text -->
<button dfButton appearance="outline" [transparent]="true">Continue</button>

<!-- icon only -->
<button dfIconButton variant="neutral" appearance="text" aria-label="Close" class="fa-light fa-xmark"></button>

<!-- link -->
<a dfButton href="/destination">Continue</a>

<!-- disabled link -->
<a dfButton href="/destination" [disabled]="true">Continue</a>

<!-- icon only with host icon class -->
<button dfIconButton variant="neutral" appearance="text" aria-label="Bluetooth" class="icon-df-bluetooth"></button>

<!-- icon only with SVG -->
<button dfIconButton [icon]="closeIcon" aria-label="Close"></button>
```

The `icon` input on `dfIconButton` accepts `SafeHtml`. See [Inline SVG](../icon/README.md#inline-svg) for how to
provide an SVG.

## Notes

- Transitions are suppressed for the first client frame to avoid Angular host-binding flicker on routed initial render.

## ADR

- Buttons are attribute directives on native `<button>` and `<a>` elements rather than wrapper components.
- The primitive is split into `dfButton` and `dfIconButton`.
- Styling is defined by five axes: `variant`, `appearance`, `size`, `transparent`, and `mirror`.
- `dfButton` content stays projected. The button does not own icon rendering.
- `dfIconButton` renders host icon classes or an SVG supplied through `icon`. Projected content is ignored.
- `dfIconButton` requires an accessible name on the host.
- `dfIconButton` and `dfButton` share the same disabled handling for button and anchor hosts.

## Future work

These examples describe possible future APIs.

### Options

```html
<!-- contextual mirror and size -->
<section data-df-surface="inverse" data-df-size="sm">
  <button dfButton>Continue</button>
</section>

<!-- explicit local override -->
<section data-df-size="sm">
  <button dfButton size="lg">Continue</button>
</section>

<!-- icon-only shortcut with class pass-through -->
<button dfIconButton="fa-light fa-xmark" appearance="outline" aria-label="Close" />

<!-- icon-only shortcut with icon input -->
<button dfIconButton icon="fa-light fa-xmark" aria-label="Close" />
```

```ts
import { faXmark } from '@fortawesome/pro-light-svg-icons';
```

```html
<!-- Angular icon import -->
<button [dfIconButton]="faXmark" aria-label="Close" />

<!-- explicit leading / trailing icon directive -->
<button dfButton>
  <df-icon dfIconLeft class="fa-light fa-download" />
  Download
</button>
```

### Open questions

- Should `mirror` eventually become a `surface` API or parent surface context such as `data-df-surface="inverse"`?
- Should `size` follow the same model: contextual default with local override?
- Should projected content remain the only composition model, or do we want optional helper directives for icon and
  label slots later?
- Should `dfIconButton` accept shorthand icon classes or Font Awesome icon definitions alongside the SVG input?
- Do we need any button-level configuration beyond the built-in defaults?
