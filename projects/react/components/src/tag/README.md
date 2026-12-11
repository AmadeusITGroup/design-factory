# Tag

Removable and interactive labels. `DfTag` is always removable; `DfTagButton` is clickable and never removable.

## API

The team approved this API with the `devin:api-approved` label.

```tsx
import { useRef } from 'react';
import { DfTag, DfTagButton } from '@design-factory/react/tag';
import { DfIcon } from '@design-factory/react/icon';

function Example() {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <>
      <DfTag
        ref={ref}
        type="warning"
        aria-label="Warning. Press Delete to remove"
        onCloseRequested={() => remove('warning')}
      >
        Warning
      </DfTag>
      <DfTagButton aria-label="Info. Press Enter to select" onClick={() => select('info')}>
        Info
      </DfTagButton>
      <DfTag disabled aria-label="Paris">
        Paris
      </DfTag>
      <DfTagButton disabled aria-label="Success">
        Success
      </DfTagButton>
      <DfTag type="danger" size="lg" appearance="outline" aria-label="Error. Press Delete to remove">
        <DfIcon className="fa-light fa-minus-octagon" /> Error
      </DfTag>
      <button type="button" onClick={() => ref.current?.focus()}>
        Focus tag
      </button>
    </>
  );
}
```

`remove` and `select` are consumer callbacks. The parent owns removal, focus after removal, and removal announcements.

```ts
type DfTagType = DfBadgeType;
type DfTagSize = Exclude<DfBadgeSize, 'sm'>;
type DfTagAppearance = 'soft' | 'outline';

interface DfTagVisualProps {
  type?: DfTagType; // default: 'info'
  size?: DfTagSize; // default: 'md'
  appearance?: DfTagAppearance; // default: 'soft'
}

interface DfTagProps
  extends
    DfTagVisualProps,
    Omit<ComponentPropsWithRef<'span'>, 'role' | 'tabIndex' | 'aria-label' | 'aria-disabled' | 'aria-keyshortcuts'> {
  'aria-label': string;
  disabled?: boolean; // default: false
  onCloseRequested?: () => void;
}

interface DfTagButtonProps
  extends DfTagVisualProps, Omit<ComponentPropsWithRef<'span'>, 'role' | 'tabIndex' | 'aria-label' | 'aria-disabled'> {
  'aria-label': string;
  disabled?: boolean; // default: false
}
```

### `DfTag`

| Prop               | Type                  | Default  | Description                                                                                        |
| ------------------ | --------------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `type`             | `DfTagType`           | `'info'` | Semantic type, derived from badge types.                                                           |
| `size`             | `'md' \| 'lg'`        | `'md'`   | Tag size.                                                                                          |
| `appearance`       | `'soft' \| 'outline'` | `'soft'` | Visual appearance.                                                                                 |
| `aria-label`       | `string`              | Required | Consumer-localized accessible name describing the value and keyboard actions.                      |
| `disabled`         | `boolean`             | `false`  | Removes the tag from tab order, blocks close actions and applies the disabled look.                |
| `onCloseRequested` | `() => void`          | —        | Called on close-control activation or Delete/Backspace on the focused host. Requests removal only. |
| `children`         | `ReactNode`           | —        | Label content, including optional icons.                                                           |

### `DfTagButton`

| Prop         | Type                                 | Default  | Description                                                                                                            |
| ------------ | ------------------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| `type`       | `DfTagType`                          | `'info'` | Semantic type, derived from badge types.                                                                               |
| `size`       | `'md' \| 'lg'`                       | `'md'`   | Tag button size.                                                                                                       |
| `appearance` | `'soft' \| 'outline'`                | `'soft'` | Visual appearance.                                                                                                     |
| `aria-label` | `string`                             | Required | Consumer-localized accessible name describing the value and keyboard action.                                           |
| `disabled`   | `boolean`                            | `false`  | Removes the host from tab order and blocks the primary action.                                                         |
| `onClick`    | `MouseEventHandler<HTMLSpanElement>` | —        | Inherited native event: pointer activation of the action or Enter/Space on the focused host. Not called when disabled. |
| `children`   | `ReactNode`                          | —        | Action content; must not contain interactive or focusable descendants.                                                 |

### Rendered DOM and focus

```html
<span
  class="df-tag df-tag-<type> [df-tag-lg] df-tag-soft|df-tag-outline"
  role="group"
  tabindex="0"
  aria-label="..."
  aria-keyshortcuts="Delete Backspace"
  [aria-disabled="true"]
>
  <span class="df-tag-label">children</span>
  <span class="df-tag-close" aria-hidden="true">
    <!-- DfIcon with the fixed xmark icon and className="df-tag-close-icon" -->
    <span class="df-icon df-icon-svg df-tag-close-icon" aria-hidden="true">...</span>
  </span>
</span>

<span
  class="df-tag-button df-tag-<type> [df-tag-lg] df-tag-soft|df-tag-outline"
  role="button"
  tabindex="0"
  aria-label="..."
  [aria-disabled="true"]
>
  <span class="df-tag-action" aria-hidden="true">children</span>
</span>
```

Bracketed attributes/classes are conditional; `|` denotes alternatives. The `md` size has no size class.
Disabled hosts have no tabindex. Internal action spans are not focusable. Close clicks stop propagation;
primary action clicks bubble, while direct clicks on the tag-button host and disabled clicks are blocked.
Pointer activation focuses the enabled host before calling the action callback.

Both components forward native attributes, styles, refs and children, and merge `className`.
The ref is the host `HTMLSpanElement`; `ref.current?.focus()` replaces Angular's `focus()` method, with no imperative handle.
A disabled host has no tabindex, so native `focus()` does nothing, matching Angular.
There is no selected state or controlled/uncontrolled removal state: the parent owns these concerns.

## ADR

Approved by the team (`devin:api-approved`):

- Standalone implementation with no core widget, following Angular's no-headless-core decision.
- Two components split by semantics like Angular: removable `DfTag` and clickable, never removable `DfTagButton`.
- `onCloseRequested` mirrors Angular's `closeRequested` output and follows the `on<Event>` convention.
- `DfTagButton` uses native `onClick`, like Angular's `(click)` and `DfButton`.
- Render native `span` elements instead of Angular's custom host elements: the team chose standard HTML elements.
- Use native focus via the span ref, with no imperative handle.
- Keep `DfTagVisualProps` internal, like Angular's visual directive; only component props and semantic types are exported.
- Keep the `type` name from Angular and `DfAlert` for the semantic color.
- The consumer supplies the required localized `aria-label`; no config context or built-in i18n is needed.
- The close icon is not customizable. Consumer icons are children.
- Semantic types and sizes derive from badge types; tag appearances are declared independently.
