# A2UI Text (1.0) token map

Partial: `@design-factory/a2ui/components/text`
A2UI Api name: `Text` (TextApi.name)
Catalog key: `text`
Outcome: token map (no override component; the upstream TextComponent renders as-is)

## Prop mapping

| A2UI prop                    | Type                              | Notes                                                                               |
| ---------------------------- | --------------------------------- | ----------------------------------------------------------------------------------- |
| `text`                       | string or DynamicValue (required) | Rendered as markdown; not mapped via CSS variables                                  |
| `variant`                    | `"caption" \| "body"`             | Applied as a CSS class by the upstream component                                    |
| `@accessibility.label`       | string or dynamic value           | Rendered as `aria-label` on the body or caption span, which also gets `role="note"` |
| `@accessibility.description` | string or dynamic value           | Rendered as `aria-description` on the body or caption span                          |
| `weight`                     | number                            | Layout flex weight; handled at surface level                                        |

## Component variables

| Variable                    | Value under `.df-a2ui-theme`                 | Upstream default             | Notes                                                                                                                                                                                                                                                                                                |
| --------------------------- | -------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--a2ui-text-color-text`    | Not set                                      | `--a2ui-color-on-background` | Text color of the `body` variant. The bridge maps `--a2ui-color-on-background` to `--df-color-inert-neutral-main-foreground`.                                                                                                                                                                        |
| `--a2ui-text-caption-color` | `--df-color-subtext-foreground`              | `light-dark(#666, #aaa)`     | Text color of the `caption` variant.                                                                                                                                                                                                                                                                 |
| `--a2ui-text-a-color`       | `--df-link-color-primary-default-foreground` | `inherit`                    | Color of Markdown links.                                                                                                                                                                                                                                                                             |
| `--a2ui-text-a-font-weight` | `--df-typo-weight-regular`                   | `inherit`                    | Font weight of Markdown links.                                                                                                                                                                                                                                                                       |
| `--a2ui-font-family-title`  | `--df-typo-font-primaryFamily`               | `inherit`                    | Font family of Markdown headings.                                                                                                                                                                                                                                                                    |
| `--a2ui-text-margin`        | `--a2ui-spacing-m` (`--df-spacing-3`)        | `0`                          | Margin of the paragraphs, headings, lists, quotes and code blocks rendered from Markdown. Bridged to the private `--_a2ui-text-margin` the renderer reads, on the Text element itself, so it can be overridden on a surface or on a single Text; Texts inside a Button keep the Button's `0` margin. |

## Shared variables (already in token-bridge.scss, not re-mapped here)

`--a2ui-font-size-*`, `--a2ui-line-height-headings`, `--a2ui-line-height-body`,
`--a2ui-color-on-background`, `--a2ui-spacing-m` (used as fallback for text-margin above).

## Validation

Token maps have no unit test. Validate with `npm run test:a2ui` and a manual
visual check of both variants (caption, body) inside a `.df-a2ui-theme`
container.
