# Accordion Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-accordion` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy accordions use ng-bootstrap directives and legacy Design Factory classes:

- `ngbAccordion`
- `ngbAccordionItem`
- `ngbAccordionHeader`
- `ngbAccordionButton`
- `ngbAccordionCollapse`
- `ngbAccordionBody`
- `df-accordion-sm`
- `df-accordion-lg`
- `df-accordion-withsep`
- `df-accordion-reverse`
- `df-withsubtitle`
- `df-subtitle`
- `df-accordion-number`

Some accordion-like patterns are not migrated deterministically, including selectable/radio accordions and custom
header/body structures.

## New API

New accordions use standalone exports from `@design-factory/angular/accordion`:

```ts
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
```

Supported default accordion structure:

```html
<df-accordion itemHeadingLevel="3">
  <df-accordion-item>
    <ng-template dfAccordionItemTitle>Title</ng-template>
    <ng-template dfAccordionItemBody>Body</ng-template>
  </df-accordion-item>
</df-accordion>
```

Useful inputs and outputs:

- `df-accordion`: `itemHeadingLevel`, `closeOthers`, `itemDestroyOnHide`, `animated`, `size`, `arrowPosition`, `addon`,
  `subtitleType`, `separator`, `itemShown`, `itemHidden`
- `df-accordion-item`: `id`, `expanded`, `disabled`, `destroyOnHide`, `subtitle`, `number`, `iconClass`, `shown`,
  `hidden`, `expandedChange`

Use `df-accordion-selectable` / `df-accordion-item-selectable` for radio/selectable accordions. Use
`df-accordion-item-interactive` when the header contains interactive controls.

## Deterministic Schematic Changes

The schematic migrates canonical ng-bootstrap accordion markup when syntax is local and unambiguous.

It can:

- replace `ngbAccordion` with `df-accordion`;
- replace `ngbAccordionItem` with `df-accordion-item`;
- move `ngbAccordionButton` content to `ng-template[dfAccordionItemTitle]`;
- move `ngbAccordionBody` content to `ng-template[dfAccordionItemBody]`;
- map `ngbAccordionItem="id"` and `[ngbAccordionItem]="expr"` to `id` / `[id]`;
- map static and bound `collapsed` to `expanded`;
- map accordion `[destroyOnHide]` to `[itemDestroyOnHide]`;
- map `[animation]` to `[animated]`;
- map accordion `(shown)` / `(hidden)` to `(itemShown)` / `(itemHidden)`;
- map accordion `(show)` / `(hide)` to `(itemShown)` / `(itemHidden)` with timing review TODOs;
- combine pre-event and post-event handlers when both exist;
- map `df-accordion-sm` / `df-accordion-lg` to `size`;
- map `df-accordion-withsep` to `separator`;
- map `df-accordion-reverse` to `arrowPosition="start"`;
- remove legacy `df-withsubtitle`;
- extract simple static `.df-subtitle` content to item `subtitle`;
- extract simple static `.df-accordion-number` content to item `number` and set accordion `addon="number"`;
- set accordion `subtitleType="inline"` or `subtitleType="block"` for extracted subtitles;
- add standalone imports;
- remove stale legacy accordion imports from simple scopes when no legacy accordion template usage remains;
- add TODO comments for review, skipped patterns, dynamic state, and behavior-sensitive cases.

Legacy `NgbAccordionConfig` usage is marked with a config TODO for human review, but configuration is not migrated
automatically.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

### `accordion.review`

The accordion was migrated automatically. Verify behavior and visual appearance.

Check spacing, separator, size, arrow position, initial expanded/collapsed state, disabled state, and custom classes
preserved by the schematic. If no issue is found, remove this TODO.

### `accordion.style`

The schematic found a CSS or SCSS selector that references legacy accordion elements, classes, or Angular attributes.
Bootstrap collapse and state classes may also be used by components other than accordions.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

Component-specific mapping:

| Legacy selector                                              | New selector or API                                    | Notes                                                                                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `ngb-accordion`, `[ngbAccordion]`                            | `df-accordion`                                         | This maps the Angular component host.                                                                                   |
| `.accordion`                                                 | `.df-accordion`                                        | The new visual container is an inner element rendered by `df-accordion`.                                                |
| `ngb-panel`, `[ngbAccordionItem]`, `.accordion-item`         | `df-accordion-item`, `.df-accordion-item`              | The new item host carries `.df-accordion-item`.                                                                         |
| `[ngbAccordionHeader]`, `.accordion-header`                  | `.df-accordion-header`                                 | The heading level is controlled by `itemHeadingLevel`.                                                                  |
| `[ngbAccordionButton]`, `[ngbAccordionToggle]`               | `.df-accordion-button`                                 | The new default toggle is a generated button; custom legacy toggles need structural review.                             |
| `.accordion-button`                                          | `.df-accordion-button`                                 | The default variant renders a real button inside the item.                                                              |
| `.accordion-button::after`                                   | `.df-accordion-chevron`                                | The chevron is a real element rather than a button pseudo-element.                                                      |
| `[ngbAccordionCollapse]`, `.accordion-collapse`              | `.df-accordion-collapse`                               | Collapse transition classes are managed by the new component.                                                           |
| `[ngbAccordionBody]`, `[ngbPanelContent]`, `.accordion-body` | `.df-accordion-body`                                   | Body content is supplied through `ng-template[dfAccordionItemBody]`.                                                    |
| `.collapsed`                                                 | `.df-collapsed`                                        | Bare `.collapsed` is not treated as accordion-specific by deterministic detection because other components also use it. |
| `.df-accordion-sm`, `.df-accordion-lg`                       | `size` / `.df-accordion-sm`, `.df-accordion-lg`        | Prefer the accordion `size` input. The new modifier is applied to the inner `.df-accordion`.                            |
| `.df-accordion-reverse`                                      | `arrowPosition="start"` / `.df-accordion-toggle-left`  | Arrow position is component state rather than a consumer-applied modifier.                                              |
| `.df-accordion-withsep`                                      | `separator` / `.df-accordion-separator`                | Prefer the `separator` input.                                                                                           |
| `.accordion-flush`                                           | No direct replacement                                  | Review the intended border and radius treatment manually.                                                               |
| `.df-withsubtitle`, `.df-subtitle`                           | `subtitle`, `subtitleType`, `.df-accordion-subtitle-*` | The new API renders inline or block subtitle elements from item inputs.                                                 |
| `.df-accordion-number`                                       | `addon="number"`, `number` / `.df-accordion-number`    | Prefer accordion and item inputs; the class now belongs to a generated addon element.                                   |
| `.df-accordion-radio`                                        | `df-accordion-selectable` / `.df-accordion-selectable` | Selectable accordions have a dedicated component and ControlValueAccessor behavior.                                     |
| `.disabled` within legacy accordion selectors                | `.df-disabled` or native `:disabled`                   | Bare `.disabled` is not treated as accordion-specific because it is shared by unrelated Bootstrap markup.               |

### `accordion.selectable-pattern`

The accordion uses selectable/radio markup and was not migrated deterministically.

Try to convert it to `df-accordion-selectable` and `df-accordion-item-selectable` when the form/control behavior is
clear. Preserve `formControlName`, `ngModel`, item values, ARIA labels, disabled state, custom content, and test
selectors. Keep the `[human]` TODO after the conversion so the selectable behavior can be reviewed.

Do not migrate this as a default `df-accordion`; selectable accordions have different semantics.

### `accordion.non-canonical-structure`

The legacy markup does not match the canonical ng-bootstrap header/body structure.

Inspect the header and body and attempt a best-effort migration when the behavior is clear. Keep the `[human]` TODO
after migrating so the result remains visible for review. Use:

- `df-accordion-item` for a regular toggle-only header;
- `df-accordion-item-interactive` when the header includes buttons, links, inputs, menus, toggles, or click side
  effects;
- `df-accordion-selectable` when expanding an item selects a form value.

Extra button classes, `qa-id` attributes, bound attributes, body wrapper classes, icons, and simple title wrappers are
not blockers by themselves. Preserve custom header controls and behavior. Do not flatten interactive markup into
`dfAccordionItemTitle` if it would put interactive controls inside the toggle button. Leave the legacy markup in place
only when the behavior cannot be mapped confidently.

### `accordion.pre-event`

Legacy `show` / `hide` events fired before the state change. The new migrated outputs fire after the item is shown or
hidden.

The deterministic schematic maps them to `itemShown` / `itemHidden` on the accordion, or `shown` / `hidden` on an item.
Review handlers for timing-sensitive logic such as measuring DOM before animation, loading content before expansion, or
blocking side effects. If the handler only logs, tracks analytics, or reacts after the change, the migrated output is
usually acceptable.

### `accordion.event-conflict`

Both legacy pre-event and post-event handlers existed for the same transition.

The deterministic schematic combines both handlers on the migrated output, preserving call order. Verify that combining
them after the state change is acceptable. If one handler depends on pre-change timing, split the behavior manually.

### `accordion.programmatic-api`

Template reference exports such as `#acc="ngbAccordion"` or `#item="ngbAccordionItem"` were removed.

Review any TypeScript or template calls using those references. New accordion methods return `Promise<void>`, so callers
may need `await`, `void`, or async handling. Preserve behavior for `toggle`, `expand`, `collapse`, `expandAll`,
`collapseAll`, and `isExpanded`.

### `accordion.programmatic-import`

The file still imports legacy TypeScript APIs such as `NgbAccordionDirective` or `NgbAccordionItem`.

Review actual TypeScript usage before removing imports. Replace programmatic APIs with `DfAccordion` / `DfAccordionItem`
refs only when the new async contract is handled.

### `accordion.config`

Legacy `NgbAccordionConfig` is not supported anymore.

Do not migrate it automatically. Review the legacy defaults and decide whether they should become local accordion inputs,
new `provideDfAccordionConfig()` usage, or application-specific cleanup.

### `accordion.subtitle`

Legacy subtitle markup was too complex for deterministic extraction and was preserved for review.

For simple cases, the deterministic schematic already removes `df-withsubtitle`, extracts `.df-subtitle` text to the
item `subtitle` input, and sets `subtitleType` on the accordion. For remaining TODOs:

- remove the legacy `df-withsubtitle` class from the accordion host;
- move plain `.df-subtitle` text to `subtitle="..."` or `[subtitle]="..."` on the related `df-accordion-item`;
- remove the old `.df-subtitle` element from `dfAccordionItemTitle` after extracting it;
- set `subtitleType="inline"` when title and subtitle were sibling content in the button;
- set `subtitleType="block"` when subtitle was nested under the title in a stacked layout;
- if `.df-accordion-number` was used, set `addon="number"` on the accordion and `number="..."` on each item, without
  the trailing dot;
- for dynamic or rich subtitle content, preserve equivalent visible content in the title template when the new `subtitle`
  input cannot represent it safely;
- preserve the `[human]` TODO when subtitle content is conditional, projected through complex markup, translated in a
  non-obvious way, or mixed with behavior.

Do not leave `.df-subtitle` or `df-withsubtitle` as styling hooks in migrated markup unless the user explicitly asks for
temporary compatibility.

### `accordion.heading-level`

The schematic could not infer one consistent heading level and defaulted `itemHeadingLevel` to `2`.

Choose the correct semantic heading level for the page. Prefer matching the surrounding document outline, not merely the
old visual size. Keep the value between `1` and `6`.

### `accordion.custom-classes`

Custom classes were preserved on the accordion or item.

Check whether the class targeted old Bootstrap/ng-bootstrap DOM such as `.accordion`, `.accordion-item`,
`.accordion-button`, `.accordion-collapse`, `.accordion-body`, `.collapsed`, or `::after`. Update local CSS to the new
DF DOM only when the styling is still needed.

### `accordion.dynamic-class`

Dynamic class bindings were preserved on the accordion host.

Inspect `[class]`, `[ngClass]`, and class binding expressions. Remove legacy accordion classes from the expression or
convert them to new inputs when clear:

- `df-accordion-sm` / `df-accordion-lg` -> `size`
- `df-accordion-withsep` -> `separator`
- `df-accordion-reverse` -> `arrowPosition`
- `df-withsubtitle` -> `subtitleType` plus item `subtitle`

Leave the TODO when the expression is computed or shared in a way that needs human review.

### `accordion.dynamic-collapsed`

A legacy collapsed expression was inverted to `expanded`.

Verify that `[expanded]="!(expr)"` still matches the intended state. If the expression is already inverted or confusing,
prefer a small component getter/helper with a clear name.

### `accordion.legacy-import`

A legacy ng-bootstrap accordion import remains for second-pass verification.

The deterministic schematic removes stale legacy imports for simple fully migrated scopes. If this TODO remains, the
file still has legacy accordion markup, an indirect/shared imports shape, or programmatic TypeScript usage.

Remove the import only after confirming no remaining legacy accordion template/directive API or programmatic TypeScript
API is used in the file.

### `accordion.indirect-component-imports`

The component needs DF accordion imports, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add `DfAccordion`, `DfAccordionItem`, `DfAccordionItemBody`, and
`DfAccordionItemTitle` only when the imports shape is clear. Preserve the TODO when the imports value is computed,
shared, or otherwise ambiguous.

## Validation

- Review every `TODO(df-migration accordion.*)` comment.
- Check visual spacing, separator, size, arrow position, subtitle layout, and number/icon addons.
- Check expanded/collapsed initial state and `closeOthers` behavior.
- Check programmatic calls and template references.
- Check custom CSS and tests/page objects that query Bootstrap `.accordion-*` selectors.
