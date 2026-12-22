# Accordion extension mapping

`Accordion` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                     | Type                              | DF binding                                    | Notes                                                                                          |
| ----------------------------- | --------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `items`                       | accordion item array              | `<df-accordion-item>` list                    | Required. Each item renders one panel.                                                         |
| `items[].id`                  | string                            | unmapped                                      | Tracking and action context only; DF generates the DOM id.                                     |
| `items[].title`               | string                            | `dfAccordionItemTitle`                        | Required. Text only in this first version.                                                     |
| `items[].child`               | string                            | `<a2ui-v09-component-host>`                   | Required body component id.                                                                    |
| `items[].subtitle`            | string                            | `[subtitle]`                                  | Requires `subtitleType`.                                                                       |
| `items[].expanded`            | boolean                           | `[expanded]`                                  | Defaults to `false`.                                                                           |
| `items[].disabled`            | boolean                           | `[disabled]`                                  | Defaults to `false`.                                                                           |
| `items[].iconClass`           | string                            | `[iconClass]`                                 | Used when `addon` is `icon`.                                                                   |
| `items[].number`              | string                            | `[number]`                                    | Used when `addon` is `number`.                                                                 |
| `items[].headerAction`        | `{ label, action }`               | `df-accordion-item-interactive` with a button | Optional. Only the arrow and the button are interactive, the header does not toggle the panel. |
| `items[].headerAction.label`  | string                            | button label                                  | Required.                                                                                      |
| `items[].headerAction.action` | `{ event }` \| `{ functionCall }` | button `(click)` handler                      | Required. Adds `itemId` context.                                                               |
| `closeOthers`                 | dynamic boolean                   | `[closeOthers]`                               | Defaults to `false`.                                                                           |
| `size`                        | `sm` \| `md` \| `lg`              | `[size]`                                      | Optional.                                                                                      |
| `arrowPosition`               | `start` \| `end`                  | `[arrowPosition]`                             | Optional.                                                                                      |
| `addon`                       | `none` \| `icon` \| `number`      | `[addon]`                                     | Optional.                                                                                      |
| `subtitleType`                | `none` \| `inline` \| `block`     | `[subtitleType]`                              | Optional.                                                                                      |
| `separator`                   | dynamic boolean                   | `[separator]`                                 | Defaults to `false`.                                                                           |
| `itemHeadingLevel`            | `1` through `6`                   | `[itemHeadingLevel]`                          | Defaults to `2`.                                                                               |
| `action`                      | `{ event }` \| `{ functionCall }` | `(expandedChange)` handler                    | Adds `itemId` and `expanded` context.                                                          |
| `@accessibility.label`        | dynamic string                    | `aria-label` on `df-accordion`                | On `df-accordion`; adds `role="group"` when set.                                               |
| `@accessibility.description`  | dynamic string                    | `aria-description` on `df-accordion`          | On `df-accordion`; adds `role="group"` when set.                                               |
| `weight`                      | number                            | `[style.flex]` on the DF element              | Layout flex weight.                                                                            |

## Known gaps

| Gap                              | Reason                                                           |
| -------------------------------- | ---------------------------------------------------------------- |
| Titles and subtitles are text    | The first extension keeps item headers simple for generated UIs. |
| Body content requires a child id | Nested arbitrary rich content should be expressed as A2UI nodes. |
