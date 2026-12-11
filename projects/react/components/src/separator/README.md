# Separator

## API

```tsx
import { DfSeparator } from '@design-factory/react/separator';

<DfSeparator />;
<DfSeparator orientation="vertical" style={{ marginInline: '1rem' }} />;
```

```ts
type DfSeparatorOrientation = 'horizontal' | 'vertical';

interface DfSeparatorProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'dangerouslySetInnerHTML' | 'role' | 'aria-orientation'
> {
  orientation?: DfSeparatorOrientation; // default: 'horizontal'
}
```

`DfSeparator` renders an empty `div` with `role="separator"`, `aria-orientation` and the shared `df-separator`,
`df-separator-horizontal` or `df-separator-vertical` classes. It forwards native `div` attributes, event handlers,
styles and refs, and merges `className`. Spacing is the consumer's responsibility.

## ADR

- Standalone implementation with no core widget.
- Renders a `div`, not an `hr`, to avoid Bootstrap `hr` styles.
- Always sets `aria-orientation`, matching Angular.
- No `decorative` prop; `role` and `aria-orientation` cannot be overridden.
- Available through the `@design-factory/react/separator` subpath.
