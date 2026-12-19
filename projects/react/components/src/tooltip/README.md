# Tooltip

Tooltips display text next to a focusable trigger. Overflow tooltips show the full text when its container is too small.

## API

```tsx
import { DfButton } from '@design-factory/react/button';
import { DfTooltip, DfTooltipConfigProvider } from '@design-factory/react/tooltip';
import { DfOverflowTooltip } from '@design-factory/react/tooltip/overflow';

<DfTooltip content="Save the document">
  <DfButton>Save</DfButton>
</DfTooltip>;

<DfTooltip content="Very long tooltip message." placement="top bottom" size="sm">
  <DfButton variant="primary" appearance="outline">
    Button
  </DfButton>
</DfTooltip>;

<DfOverflowTooltip render={<p />}>Very long text that can overflow its container</DfOverflowTooltip>;

<DfTooltipConfigProvider config={{ animated: false, iconAriaLabel: 'Afficher le texte complet' }}>
  <App />
</DfTooltipConfigProvider>;
```

| Export                    | Entry point                              | Description                                                                     |
| ------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------- |
| `DfTooltip`               | `@design-factory/react/tooltip`          | Attaches a tooltip to its child element. Renders no wrapper element.            |
| `DfTooltipConfigProvider` | `@design-factory/react/tooltip`          | Sets tooltip options for its subtree. Nested providers merge with their parent. |
| `DfOverflowTooltip`       | `@design-factory/react/tooltip/overflow` | Shows text on one line and an icon with a tooltip when the text overflows.      |

Exported types: `DfTooltipProps`, `DfTooltipCommonProps`, `DfTooltipPlacement`, `DfTooltipPlacementArray`,
`DfTooltipSize`, `DfTooltipConfig`, `DfTooltipConfigProviderProps`, `DfOverflowTooltipProps`, `DfOverflowTooltipRender`.

`DfTooltip` properties:

| Property    | Type                          | Default  | Description                                                                         |
| ----------- | ----------------------------- | -------- | ----------------------------------------------------------------------------------- |
| `content`   | `string \| null \| undefined` |          | Required. Text of the tooltip. No tooltip is shown when it is empty.                |
| `children`  | `ReactElement`                |          | Required. One focusable trigger element that accepts a `ref`.                       |
| `size`      | `'sm' \| 'md' \| 'lg'`        | `'md'`   | Size of the tooltip.                                                                |
| `placement` | `DfTooltipPlacementArray`     | `'auto'` | Placements in order of preference. The first placement that fits the viewport wins. |
| `disabled`  | `boolean`                     | `false`  | The tooltip is not shown.                                                           |
| `animated`  | `boolean`                     | `true`   | Animates the show and hide transitions.                                             |

The child keeps its own props and `ref`. `DfTooltip` adds `aria-describedby` to the child while the tooltip is visible.
The tooltip is rendered with a portal in `document.body`, or in the closest open `dialog` of the trigger.

`DfOverflowTooltip` properties:

| Property        | Type                      | Default            | Description                                                  |
| --------------- | ------------------------- | ------------------ | ------------------------------------------------------------ |
| `children`      | `ReactNode`               |                    | Text that can overflow.                                      |
| `content`       | `string \| null`          | text of `children` | Text of the tooltip.                                         |
| `render`        | `DfOverflowTooltipRender` | `<div />`          | Element to render instead of the `div`, for example `<p />`. |
| `size`          | `'sm' \| 'md' \| 'lg'`    | `'md'`             | Size of the tooltip.                                         |
| `placement`     | `DfTooltipPlacementArray` | `'auto'`           | Placements in order of preference.                           |
| `animated`      | `boolean`                 | `true`             | Animates the show and hide transitions.                      |
| `iconAriaLabel` | `string`                  | `'Show full text'` | Accessible name of the icon.                                 |

`DfOverflowTooltip` forwards native `div` attributes and `ref` to the rendered element.

`animated` and `iconAriaLabel` are also `DfTooltipConfigProvider` options. A component property overrides the provider
value.

## ADR

- Implement Tooltip with the `@design-factory/core` `createTooltip` and `createOverflowTooltip` widgets.
- `DfTooltip` wraps one child element and renders no wrapper, because React has no attribute directives.
- `DfOverflowTooltip` uses the `render` prop to change its element, like `DfButton`.
- `DfOverflowTooltip` is in the `@design-factory/react/tooltip/overflow` entry point, like Angular.
- Keep the widget and directive lifecycle in private React hooks. Subscribe with `useSyncExternalStore`, patch props
  after each commit, and destroy directives through React ref cleanup.
- Render the tooltip window in a portal in the closest open dialog, or in the document body. Do not render a window
  on the server.
- Nested configuration providers merge their values. Component props override the provider values.
- Reuse the shared tooltip styles without React-specific additions.
- `DfTooltipPlacementArray` accepts readonly arrays (`readonly DfTooltipPlacement[]`), like Angular since the core
  placement arrays became readonly.

## Notes

- Empty tooltip content and disabled triggers do not show a window. Overflow content defaults to the children's text.
- Import `@design-factory/react/tooltip/styles.css` and `@design-factory/react/tooltip/overflow/styles.css` explicitly
  when your bundler does not process component CSS imports.
