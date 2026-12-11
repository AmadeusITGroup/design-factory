# Breadcrumb

## API

```tsx
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/react/breadcrumb';

<DfBreadcrumb aria-label="Breadcrumb">
  <DfBreadcrumbItem>
    <DfBreadcrumbLink href="/home">Home</DfBreadcrumbLink>
  </DfBreadcrumbItem>
  <DfBreadcrumbItem>
    <DfBreadcrumbLink href="/home/settings">Settings</DfBreadcrumbLink>
  </DfBreadcrumbItem>
  <DfBreadcrumbItem>Profile</DfBreadcrumbItem>
</DfBreadcrumb>;
```

| Component          | Props type              | Content and native props                                                                                                          |
| ------------------ | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `DfBreadcrumb`     | `DfBreadcrumbProps`     | Requires an `aria-label` string with no default. Accepts direct `DfBreadcrumbItem` children. Forwards native `nav` props and ref. |
| `DfBreadcrumbItem` | `DfBreadcrumbItemProps` | Accepts a `DfBreadcrumbLink` or current-page content. Forwards native `li` props and ref.                                         |
| `DfBreadcrumbLink` | `DfBreadcrumbLinkProps` | Accepts link content and forwards native anchor props and ref. Use `href` for a native anchor or `render` for a router link.      |

### Router links

Use `render` for client-side navigation. The router link handles navigation without an `onClick` workaround.

```tsx
import { DfBreadcrumbLink } from '@design-factory/react/breadcrumb';
import { Link, NavLink } from 'react-router';

<DfBreadcrumbLink render={<Link to="/home" />}>Home</DfBreadcrumbLink>;
<DfBreadcrumbLink
  render={<NavLink to="/home/settings" className={({ isActive }) => (isActive ? 'active' : undefined)} />}
>
  Settings
</DfBreadcrumbLink>;
<DfBreadcrumbLink render={(props) => <Link {...props} to="/home/settings/profile" />}>Profile</DfBreadcrumbLink>;
```

Use these links inside `DfBreadcrumbItem`. Do not pass `href` with `render`. The supplied element must render an
`a` and forward the anchor props and ref. In the element form, class names are joined, including values returned
by `NavLink` functions. Styles are merged with the `DfBreadcrumbLink` style taking precedence. Both event handlers
run, with the `DfBreadcrumbLink` handler first, and both refs are set. For other props, the `DfBreadcrumbLink`
value takes precedence when provided. In the function form, spread the supplied props on the router link or custom
anchor. The supplied children include the decorative back arrow when needed.

### Behavior

The last item gets `aria-current="page"` even when it contains a link. Use plain text for the current page in normal
usage. The component renders a native `nav` with an internal `ul` and native `li` items. It supplies decorative
chevrons. Below 576 px, it hides all but the last two items. It adds a decorative back arrow to the previous item's
link only when the trail has more than two items.

There are no DF callbacks, config providers, size variants, or overflow controls.

## ADR

- Implement Breadcrumb in React without a core widget.
- Keep native anchors for `href`. Use the same router-agnostic `render` model as [Button](../button/README.md)
  for client-side routing or custom anchors. As with Button, do not use `asChild`, a polymorphic `as` prop, or a link provider.
- Detect the current page by position. Keep the chevrons and mobile back arrow fixed, with no overflow controls.
- Use a native `ul` with `role="list"` to keep list semantics without the numbering the DF stylesheet adds to `ol` items.
- [#4166](https://github.com/AmadeusITGroup/design-factory/pull/4166) moved the shared breadcrumb tests
  from Angular tag selectors to shared classes.
