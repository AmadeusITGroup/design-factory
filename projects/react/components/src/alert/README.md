# Alert

## API

```tsx
import { DfAlert, DfAlertConfigProvider } from '@design-factory/react/alert';

<DfAlert type="info" title="Your changes are saved." />;

<DfAlert type="danger" title="The payment failed." expandable dismissible onClosed={() => setVisible(false)}>
  Check the card details and <a href="/help">try again</a>.
</DfAlert>;

<DfAlertConfigProvider
  config={{ ariaCloseButtonLabel: 'Fermer', expandLabel: 'Voir plus', collapseLabel: 'Voir moins' }}
>
  <App />
</DfAlertConfigProvider>;
```

| Export                  | Description                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| `DfAlert`               | Root alert. Renders a `div` with the `alert` or `status` role, the type icon and the buttons. |
| `DfAlertConfigProvider` | Sets alert options for its subtree. Nested providers merge with their parent.                 |

`DfAlert` properties:

| Property                        | Type                                                    | Default                     | Description                                                                |
| ------------------------------- | ------------------------------------------------------- | --------------------------- | -------------------------------------------------------------------------- |
| `title`                         | `ReactNode`                                             |                             | Required. Concise main message. Use short text or a fragment.              |
| `children`                      | `ReactNode`                                             |                             | Optional rich details below the title.                                     |
| `type`                          | `'success' \| 'info' \| 'warning' \| 'danger' \| 'tip'` | `'warning'`                 | Color, icon and role. `warning` and `danger` use `alert`, others `status`. |
| `appearance`                    | `'default' \| 'banner'`                                 | `'default'`                 | `banner` is for page-level messages.                                       |
| `size`                          | `'sm' \| 'md' \| 'lg'`                                  | `'md'`                      | Text, padding and button size.                                             |
| `dismissible`                   | `boolean`                                               | `false`                     | Shows the close button.                                                    |
| `expandable`                    | `boolean`                                               | `false`                     | Shows a button that expands and collapses the details.                     |
| `expanded` / `defaultExpanded`  | `boolean`                                               | `false`                     | Controlled or initial expanded state.                                      |
| `onExpandedChange`              | `(expanded: boolean) => void`                           |                             | Called when the user toggles the details.                                  |
| `onClosed`                      | `() => void`                                            |                             | Called after the close transition, when the alert DOM is removed.          |
| `animated`                      | `boolean`                                               | `true`                      | Animates the close transition and the details expansion.                   |
| `ariaCloseButtonLabel`          | `string`                                                | `'Close'`                   | Accessible name of the close button.                                       |
| `expandLabel` / `collapseLabel` | `string`                                                | `'See more'` / `'See less'` | Labels of the expand button.                                               |

`animated`, `ariaCloseButtonLabel`, `expandLabel` and `collapseLabel` are also `DfAlertConfigProvider` options. An
alert property overrides the provider value. `DfAlert` forwards native `div` attributes and refs. The ref targets the
element with the role. It is `null` after the alert closes.

Import the stylesheet explicitly when your bundler does not process component CSS imports:

```ts
import '@design-factory/react/alert/styles.css';
```

## ADR

- Implement Alert as a standalone React component; do not use `@design-factory/core`.
- Use a required `title` prop for the concise message and `children` for optional details.
- Keep alert visibility uncontrolled, notify dismissal with `onClosed`, and do not expose a `close()` method.
- Support controlled and uncontrolled details expansion with `expanded`, `defaultExpanded`, and `onExpandedChange`.
- Use provider option A: each Alert reads its nearest `DfAlertConfigProvider`; nested providers merge their config,
  and component props override provider values. Keep the context and read hook private.
- Use `DfButton` and `DfIconButton` for the expand and close buttons, as Angular does.
- Use `DfSeparator` from `@design-factory/react/separator` in the Alert E2E routes.
- Keep TopNav and AppContainer in the Alert E2E routes as native markup with shared styles.
- Use Angular's “See more” expansion label, not core's “Show more”.
- Wait for transitions with `whenTransitionsEnd` and `getAnimations()`; do not use timeouts.

## Notes

- The close button starts the close transition. Alert then removes its DOM and calls `onClosed`. The parent can unmount
  Alert at any time; that removes it immediately, without a transition.
- Details are visible when `expandable` is `false`.
- Alert has no outer margin. The parent sets the spacing.
