# Accordion

## API

```tsx
import { DfAccordion, DfAccordionItem, DfAccordionItemInteractive } from '@design-factory/react/accordion';
import { DfAccordionSelectable, DfAccordionItemSelectable } from '@design-factory/react/accordion';

<DfAccordion itemHeadingLevel={3} closeOthers addon="number" subtitleType="inline" separator>
  <DfAccordionItem title="Passengers" number="1" subtitle="2 adults" defaultExpanded>
    Passenger details
  </DfAccordionItem>
  <DfAccordionItem title="Payment" number="2" expanded={open} onExpandedChange={setOpen}>
    Payment details
  </DfAccordionItem>
  <DfAccordionItemInteractive title="Insurance" interactiveSection={<button type="button">Add</button>}>
    Insurance details
  </DfAccordionItemInteractive>
</DfAccordion>;

<DfAccordionSelectable itemHeadingLevel={3} aria-label="Fare" value={fare} onValueChange={setFare}>
  <DfAccordionItemSelectable value="light" title="Light">
    Light fare details
  </DfAccordionItemSelectable>
  <DfAccordionItemSelectable value="flex" title="Flex">
    Flex fare details
  </DfAccordionItemSelectable>
</DfAccordionSelectable>;
```

| Export                       | Description                                                                       |
| ---------------------------- | --------------------------------------------------------------------------------- |
| `DfAccordion`                | Root accordion. Renders a `div` with the `df-accordion` class.                    |
| `DfAccordionItem`            | Item. The whole header is the toggle button.                                      |
| `DfAccordionItemInteractive` | Item with interactive header content and a separate chevron toggle button.        |
| `DfAccordionSelectable`      | Single-selection root. Renders a `div` with the `radiogroup` role.                |
| `DfAccordionItemSelectable`  | Selectable item. Its header contains a radio input.                               |
| `DfAccordionConfigProvider`  | Sets accordion options for its subtree. Nested providers merge with their parent. |

`DfAccordion` and `DfAccordionSelectable` properties:

| Property                       | Type                            | Default         | Description                                                        |
| ------------------------------ | ------------------------------- | --------------- | ------------------------------------------------------------------ |
| `itemHeadingLevel`             | `1 \| 2 \| 3 \| 4 \| 5 \| 6`    |                 | Required. Heading level of the item headers.                       |
| `closeOthers`                  | `boolean`                       | `false`         | `DfAccordion` only. Only one item can be expanded at a time.       |
| `itemDestroyOnHide`            | `boolean`                       | `true`          | Removes the body of collapsed items from the DOM.                  |
| `size`                         | `'sm' \| 'md' \| 'lg'`          | `'md'`          | Item size.                                                         |
| `arrowPosition`                | `'start' \| 'end'`              | `'end'`         | Chevron position.                                                  |
| `addon`                        | `'none' \| 'icon' \| 'number'`  | `'none'`        | Addon before the title. Items set `iconClass` or `number`.         |
| `subtitleType`                 | `'none' \| 'inline' \| 'block'` | `'none'`        | Subtitle layout.                                                   |
| `separator`                    | `boolean`                       | `false`         | Shows a separator between items.                                   |
| `onItemShown` / `onItemHidden` | `(itemId: string) => void`      |                 | Called after the expand or collapse transition of an item.         |
| `animated`                     | `boolean`                       | `true`          | Animates the transitions.                                          |
| `ariaToggleButtonLabel`        | `string`                        | `'Toggle item'` | Accessible name of the `DfAccordionItemInteractive` toggle button. |
| `value` / `defaultValue`       | `string`                        |                 | `DfAccordionSelectable` only. Controlled or initial selection.     |
| `onValueChange`                | `(value: string) => void`       |                 | `DfAccordionSelectable` only. Called when the user selects.        |
| `name`                         | `string`                        | `useId()`       | `DfAccordionSelectable` only. Name of the radio inputs.            |
| `disabled`                     | `boolean`                       | `false`         | `DfAccordionSelectable` only. Disables all items.                  |

Item properties:

| Property                       | Type                            | Default         | Description                                                                |
| ------------------------------ | ------------------------------- | --------------- | -------------------------------------------------------------------------- |
| `title`                        | `ReactNode`                     |                 | Required. Header title.                                                    |
| `children`                     | `ReactNode`                     |                 | Item body.                                                                 |
| `id`                           | `string`                        | `useId()`       | Item id. Header and body DOM ids derive from it.                           |
| `subtitle`                     | `ReactNode`                     |                 | Secondary header text.                                                     |
| `iconClass` / `number`         | `string`                        |                 | Addon content.                                                             |
| `disabled`                     | `boolean`                       | `false`         | Disables the item.                                                         |
| `destroyOnHide`                | `boolean`                       | accordion value | Overrides `itemDestroyOnHide`.                                             |
| `onShown` / `onHidden`         | `() => void`                    |                 | Called after the expand or collapse transition.                            |
| `expanded` / `defaultExpanded` | `boolean`                       | `false`         | Not on selectable items. Controlled or initial expanded state.             |
| `onExpandedChange`             | `(expanded: boolean) => void`   |                 | Not on selectable items. Called when the user or `closeOthers` changes it. |
| `interactiveSection`           | `ReactNode`                     |                 | `DfAccordionItemInteractive` only. Interactive header content.             |
| `value`                        | `string`                        |                 | `DfAccordionItemSelectable` only. Required. Selected value.                |
| `subsection`                   | `ReactNode`                     |                 | `DfAccordionItemSelectable` only. Content visible below the header.        |
| `subtitleType`                 | `'none' \| 'inline' \| 'block'` | accordion value | `DfAccordionItemSelectable` only. Overrides the accordion value.           |

`animated` and `ariaToggleButtonLabel` are also `DfAccordionConfigProvider` options. An accordion property overrides
the provider value. All components forward native `div` attributes and refs to their root `div`.

Import the stylesheet explicitly when your bundler does not process component CSS imports:

```ts
import '@design-factory/react/accordion/styles.css';
```

## ADR

- Implement Accordion as a standalone React component; do not use `@design-factory/core`.
- Use a required `title` prop and `children` for the body, like `DfAlert`.
- Keep the expanded state on the items, like Angular. Support `expanded`, `defaultExpanded` and `onExpandedChange`.
- Do not expose the Angular imperative methods. Use controlled `expanded` or `value` instead.
- Selectable items get their expanded state from the group `value`.
- Use the private `useCollapse` / `whenTransitionsEnd` helpers for transitions and `clsx` for classes.
- `closeOthers` collapses uncontrolled items internally and requests `onExpandedChange(false)` on controlled items.
- Pass header content through `title`, `interactiveSection` and `subsection` props.
- Selectable groups support controlled and uncontrolled values, and render native radio inputs with a shared `name`
  that defaults to `useId()`.
- Config providers merge with their parent. Root properties override provider values.
- The React interactive item follows the current Angular accessibility. The change proposed in #4070 will be handled
  later.
- The `interactive-toggle` e2e route uses `DfToggle`.
- The `selectable-custom` e2e route renders a plain badge `<span>`, like the Angular route, until a React badge exists.
- No React-specific styles. The selectable item padding leak was fixed in the shared styles.
