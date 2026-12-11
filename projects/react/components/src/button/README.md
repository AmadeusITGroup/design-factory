# Button

## API

```tsx
import { DfButton, DfIconButton } from '@design-factory/react/button';
import { DfIcon } from '@design-factory/react/icon';
import { Link, NavLink } from 'react-router';

<DfButton onClick={save}>Save</DfButton>;

<DfButton variant="neutral" appearance="outline" size="sm">
  <DfIcon className="fa-light fa-plus" />
  Add item
</DfButton>;

<DfButton type="submit" disabled={!valid}>
  Submit
</DfButton>;

// native link
<DfButton href="/destination" disabled>
  Continue
</DfButton>;

// router and custom links
<DfButton render={<Link to="/settings" prefetch="intent" />}>Settings</DfButton>;
<DfButton render={<NavLink to="/inbox" className={({ isActive }) => (isActive ? 'active' : undefined)} />}>
  Inbox
</DfButton>;
<DfButton render={(props) => <Link {...props} to="/profile" />}>Profile</DfButton>;
<DfButton render={<MyAnchor />} variant="neutral">
  Custom link
</DfButton>;

// icon only
<DfIconButton variant="neutral" appearance="text" aria-label="Close" className="fa-light fa-xmark" />;
<DfIconButton aria-label="Close" icon={xmark} />;
<DfIconButton render={<Link to="/search" />} aria-label="Search" icon={searchSvg} />;
```

```ts
type DfButtonVariant = 'primary' | 'neutral' | 'danger';
type DfButtonAppearance = 'solid' | 'outline' | 'text';
type DfButtonSize = 'sm' | 'md' | 'lg';

interface DfButtonVisualProps {
  variant?: DfButtonVariant; // default: 'primary'
  appearance?: DfButtonAppearance; // default: 'solid'
  size?: DfButtonSize; // default: 'md'
  transparent?: boolean; // default: false, no effect on 'solid'
  mirror?: boolean; // default: false
}

type DfButtonRender = ReactElement | ((props: Omit<ComponentPropsWithRef<'a'>, 'href' | 'type'>) => ReactElement);

type DfButtonProps = DfButtonVisualProps &
  (
    | (ComponentPropsWithRef<'button'> & { type?: 'button' | 'submit' | 'reset' }) // default type: 'button'
    | (Omit<ComponentPropsWithRef<'a'>, 'href' | 'type'> & { disabled?: boolean; type?: never } & (
          { href: string } | { render: DfButtonRender }
        ))
  );

type DfIconButtonProps = Omit<DfButtonProps, 'children'> & {
  icon?: ReactElement<SVGProps<SVGSVGElement>, 'svg'>;
} & ({ 'aria-label': string } | { 'aria-labelledby': string });
```

(Simplified. `href` and `render` cannot be used together, and `DfIconButton` has no `children`.)

`DfButton` renders a native `button`, a native `a` when `href` is set, or the `render` element. It adds the shared
`df-btn` classes: `df-btn-{solid|outline|text}`, `df-btn-{primary|neutral|danger}`, and `df-btn-transparent`,
`df-btn-mirror`, `df-btn-sm` or `df-btn-lg` when set. `DfIconButton` also adds `df-btn-icononly` and the `DfIcon`
classes. Both forward native attributes, event handlers, styles and refs, and merge `className`.

- `button`: `type="button"` by default and native `disabled`.
- Link (`href` or `render`) with `disabled`: the `href` stays, `aria-disabled="true"` and `tabindex="-1"` are set, and
  click, `Enter` and `Space` activation is blocked before the link handlers.
- `render`: the element must render an `a`. `className` values are joined (a `NavLink` `className` function is
  evaluated with its state), `style` objects are merged with the `DfButton` style taking precedence, both event
  handlers are called with the `DfButton` handler first, and both refs are set. For other props, the `DfButton`
  value is used.

## ADR

- Standalone implementation with no core widget: `@design-factory/core` has no button widget.
- Two components, `DfButton` and `DfIconButton`, as Angular `dfButton` and `dfIconButton`. They render the native
  element, with no wrapper.
- Same five visual axes as Angular: `variant`, `appearance`, `size`, `transparent`, `mirror`. `DfButtonVisualProps` is
  exported so that other components with the button look (for example a dropdown toggle) can reuse it.
- `href` renders a native `a`. Router links and custom `<a>` components use the `render` prop (Base UI model), the same
  model as Angular `a[dfButton][routerLink]`. `asChild`, a polymorphic `as` prop and a link provider were rejected.
- A disabled link keeps its `href`, as in Angular and in the shared accessibility references.
- On links, `type` is not accepted (`type?: never`), as Angular renders `type` only on `button`.
- Disabled-link blocking uses React capture handlers to prevent activation before link handlers.
- `DfIconButton` requires `aria-label` or `aria-labelledby` in its types. Angular only documents it.
- `DfIconButton` has no `children`, as Angular ignores projected content. The icon comes from `icon` or from icon font
  classes in `className`.
- `disabledInteractive` is out of scope, as in Angular.
- No equivalent of the Angular `suppressInitialTransition`: React SSR renders the classes on the server.
- Button group is out of scope.
- Available through the `@design-factory/react/button` subpath.
