# Card

## API

```tsx
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardCheckbox,
  DfCardHeader,
  DfCardLink,
  DfCardMedia,
  DfCardRadio,
  DfCardRadioGroup
} from '@design-factory/react/card';

<DfCard>
  <DfCardMedia src="/mountains.webp" alt="" withPadding />
  <DfCardHeader>
    <h3>Mountain escape</h3>
  </DfCardHeader>
  <DfCardBody>
    <p>Explore the trails.</p>
  </DfCardBody>
  <DfCardActions>
    <a href="/trails">See the trails</a>
  </DfCardActions>
</DfCard>;

<DfCardLink href="/itinerary">
  <DfCardHeader>View itinerary</DfCardHeader>
</DfCardLink>;

<DfCardCheckbox defaultChecked>
  <DfCardHeader>Travel insurance</DfCardHeader>
  <DfCardBody>Cancellation and medical cover.</DfCardBody>
</DfCardCheckbox>;

<DfCardRadioGroup aria-label="Fare" defaultValue="light" hideRadioButton>
  <DfCardRadio value="light" hideRadioButton={false}>
    <DfCardHeader>Light</DfCardHeader>
  </DfCardRadio>
  <DfCardRadio value="flex">
    <DfCardHeader>Flex</DfCardHeader>
  </DfCardRadio>
</DfCardRadioGroup>;
```

| Component                                          | Props and ref                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DfCard`                                           | `borderless` removes the border. Children stay in author order. Native HTML attributes and the ref apply to the card.                                                                                                                                                                                                       |
| `DfCardButton`                                     | Native button props and ref, plus `borderless`. The default `type` is `button`.                                                                                                                                                                                                                                             |
| `DfCardLink`                                       | Native anchor props and ref, plus `borderless` and `disabled`. Use `href` or the same anchor `render` option as `DfButton`. A disabled link keeps its URL, blocks activation, and leaves the tab order.                                                                                                                     |
| `DfCardHeader`, `DfCardBody`                       | Native HTML attributes and refs. Each generates an `id` when omitted. The header supplies the choice name. The body supplies the description.                                                                                                                                                                               |
| `DfCardSubtitle`, `DfCardCaption`, `DfCardActions` | Native HTML attributes, refs, and children. Put independent controls in `DfCardActions` on a presentational card only.                                                                                                                                                                                                      |
| `DfCardMedia`                                      | Renders an `img` by default. Set `as` to use a different native HTML element. Props and ref apply to that element. `withPadding` insets the media; the default is flush to the card edge.                                                                                                                                   |
| `DfCardGroup`                                      | Native HTML attributes, ref, and children. Joins its direct cards from the `sm` breakpoint and stacks them with gaps below it.                                                                                                                                                                                              |
| `DfCardCheckbox`                                   | Uses `checked`, `defaultChecked` (default: `false`), and `onCheckedChange`. Accepts `borderless`, `hideCheckboxButton`, and checkbox form props. The ref points to the input.                                                                                                                                               |
| `DfCardCheckboxGroup`                              | Owns the label, validation, shared `disabled` state, and `hideCheckboxButton` default. Each card owns its selection. `size` does not resize the cards. The ref points to the group.                                                                                                                                         |
| `DfCardRadio`                                      | Requires a `value` and a parent `DfCardRadioGroup`. Accepts `disabled`, `borderless`, `hideRadioButton`, and native radio attributes. The ref points to the input.                                                                                                                                                          |
| `DfCardRadioGroup`                                 | Use `value` and `onValueChange` for controlled selection, or `defaultValue` for uncontrolled selection. Matches options by strict equality. Generates a shared `name` unless set. Supports `disabled`, `required`, `invalid`, and `hideRadioButton`. The ref focuses the selected enabled radio or the first enabled radio. |

- `borderless` and group indicator flags default to `false`. Omit an individual indicator flag to inherit the group value.
  A card without a header always hides its indicator. Put a `DfCardGroup` inside a choice group to join the cards.
- On choice cards, `className`, `style`, and data attributes apply to the wrapper. The input receives its `id`,
  native events, and ARIA attributes. Give a headerless choice its own accessible name.
- Use phrasing content inside a button or link card. Do not nest other controls in a button, link, or choice card.
- Use `onBlur` to track touch. Set `invalid` and render `DfError` from application form state. Invalid choices show
  feedback without changing card borders.

## ADR

- The team approved the proposed API in PR #4165. Card is standalone React, not a core widget. It reuses the shared
  styles and private Button, Checkbox, Radio, and Form Field behavior without changing their public APIs.
- Keep separate native `DfCardButton` and `DfCardLink` components. Keep the Button `render` convention for router links.
- Default `DfCardMedia` to `img`. Use typed `as` to match Angular media on other native elements.
- Keep checkbox selection and aggregate validation in application state rather than adding an Angular Signal Forms
  value model. Track touch with native `onBlur`.
- Match Angular's `borderless` option and separate responsive layout group. Only the Checkbox Group keeps the
  inherited `size` for the form-field label; it does not resize card indicators.
- Use native input refs for choices in place of Angular's component focus methods. Use the Radio Group focus handle
  to focus the selected or first enabled radio.
- Render IDs and projected input associations during SSR. Unlike Angular, Card does not suppress initial transitions
  in JavaScript because React SSR renders the initial state classes.
