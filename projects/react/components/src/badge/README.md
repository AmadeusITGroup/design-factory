# Badge

Read-only label for status, notification, or supplementary information.

## API

The team approved this API with the `devin:api-approved` label.

```tsx
import { useRef } from 'react';
import { DfBadge } from '@design-factory/react/badge';
import { DfIcon } from '@design-factory/react/icon';

<DfBadge>Draft</DfBadge>;
<DfBadge type="success">Approved</DfBadge>;
<DfBadge type="warning" appearance="dot">
  Pending
</DfBadge>;
<DfBadge size="sm">Small</DfBadge>;
<DfBadge size="lg">Large</DfBadge>;
<DfBadge type="danger">
  <DfIcon className="fa-light fa-minus-octagon" /> Error
</DfBadge>;
```

```tsx
function Example() {
  const ref = useRef<HTMLSpanElement>(null);
  return <DfBadge ref={ref}>Draft</DfBadge>;
}
```

```ts
type DfBadgeType =
  'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'tip' | 'chromatic1' | 'chromatic2' | 'white';
type DfBadgeSize = 'sm' | 'md' | 'lg';
type DfBadgeAppearance = 'solid' | 'dot';

interface DfBadgeProps extends ComponentPropsWithRef<'span'> {
  type?: DfBadgeType; // default: 'info'
  size?: DfBadgeSize; // default: 'md'
  appearance?: DfBadgeAppearance; // default: 'solid'
}
```

| Prop         | Type                | Default   | Description                                                                                     |
| ------------ | ------------------- | --------- | ----------------------------------------------------------------------------------------------- |
| `type`       | `DfBadgeType`       | `'info'`  | Semantic type of the badge.                                                                     |
| `size`       | `DfBadgeSize`       | `'md'`    | Badge size.                                                                                     |
| `appearance` | `DfBadgeAppearance` | `'solid'` | Visual appearance. The dot is decorative; children remain the visible text and accessible name. |
| `children`   | `ReactNode`         | —         | Badge content, including optional consumer-projected icons.                                     |

The component renders `<span class="df-badge df-badge-<type> [df-badge-sm|lg] df-badge-solid|df-badge-dot">`.
The `md` size has no size class. Dot appearance prepends `<span class="df-badge-dot-indicator" aria-hidden="true">`.
It forwards native attributes, styles, refs and children, and merges `className`. The ref target is `HTMLSpanElement`.
It sets no role or tabindex and has no interaction. The disabled look comes from a disabled ancestor, not a badge prop:
`button:disabled`, `a` / `[role='button']` / `[role='tab']` with `aria-disabled="true"`, `.df-card-disabled`, or `.df-disabled`.

## ADR

Approved by the team (`devin:api-approved`):

- Standalone implementation with no core widget: the badge has no behaviour.
- Keep the `type` name from Angular and `DfAlert` for the semantic color.
- Render a native `span` instead of Angular's custom host element: the team chose standard HTML elements.
- Use native focus via the span ref, with no imperative handle.
- No `disabled`, `icon` or `onRemove` props. Icons are children; removable labels are tags.
