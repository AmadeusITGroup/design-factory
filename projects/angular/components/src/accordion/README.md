# Accordion

## API

Import the standalone exports from `@design-factory/angular/accordion`.

### `df-accordion`

```html
<df-accordion
  [closeOthers]="false"
  [itemDestroyOnHide]="true"
  [animated]="true"
  [itemHeadingLevel]="2"
  [size]="'md'"
  [arrowPosition]="'end'"
  [addon]="'none'"
  [subtitleType]="'none'"
  [separator]="false"
  (itemShown)="onItemShown($event)"
  (itemHidden)="onItemHidden($event)"
>
  <df-accordion-item>
    <ng-template dfAccordionItemTitle>Item title</ng-template>
    <ng-template dfAccordionItemBody>Item body content</ng-template>
  </df-accordion-item>
</df-accordion>
```

### `df-accordion-item`

```html
<df-accordion-item
  [id]="'my-item'"
  [destroyOnHide]="true"
  [disabled]="false"
  [expanded]="false"
  [subtitle]="'Subtitle text'"
  [iconClass]="'fa-icon fa-star'"
  [number]="'1'"
  (shown)="onShown()"
  (hidden)="onHidden()"
  (expandedChange)="onExpandedChange($event)"
>
  <ng-template dfAccordionItemTitle>Item title</ng-template>
  <ng-template dfAccordionItemBody>Item body content</ng-template>
</df-accordion-item>
```

### `df-accordion-item-interactive`

```html
<df-accordion-item-interactive
  [id]="'my-interactive-item'"
  [destroyOnHide]="true"
  [disabled]="false"
  [expanded]="false"
  [subtitle]="'Subtitle text'"
  [iconClass]="'fa-icon fa-star'"
  [number]="'1'"
  (shown)="onShown()"
  (hidden)="onHidden()"
  (expandedChange)="onExpandedChange($event)"
>
  <ng-template dfAccordionItemTitle>Item title</ng-template>
  <ng-template dfAccordionItemInteractiveSection>
    <!-- Interactive controls (buttons, toggles, etc.) placed in the header -->
  </ng-template>
  <ng-template dfAccordionItemBody>Item body content</ng-template>
</df-accordion-item-interactive>
```

### `df-accordion-selectable`

```html
<df-accordion-selectable
  [id]="'my-selectable'"
  [animated]="true"
  [itemHeadingLevel]="2"
  [size]="'md'"
  [arrowPosition]="'end'"
  [addon]="'none'"
  [subtitleType]="'none'"
  [separator]="false"
  [ariaLabel]="'Choose an option'"
  [ariaLabelledBy]="'heading-id'"
  [formField]="selectedOption"
>
  <df-accordion-item-selectable
    [id]="'item-1'"
    [value]="'option-1'"
    [expanded]="false"
    [destroyOnHide]="true"
    [disabled]="false"
    [subtitle]="'Subtitle text'"
    [iconClass]="'fa-icon fa-star'"
    [number]="'1'"
    (shown)="onShown()"
    (hidden)="onHidden()"
    (expandedChange)="onExpandedChange($event)"
  >
    <ng-template dfAccordionItemTitle>Option 1</ng-template>
    <ng-template dfAccordionItemSelectableSubsection>
      <!-- Optional subsection content in the header -->
    </ng-template>
    <ng-template dfAccordionItemBody>Option 1 details</ng-template>
  </df-accordion-item-selectable>
</df-accordion-selectable>
```

```ts
// types
type DfAccordionSize = 'sm' | 'md' | 'lg';
type DfAccordionArrowPosition = 'start' | 'end';
type DfAccordionAddon = 'none' | 'icon' | 'number';
type DfAccordionSubtitleType = 'none' | 'inline' | 'block';
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

// programmatic API (on DfAccordionComponent)
// The optional `animated` argument overrides the accordion's `[animated]` setting for that call only.
await this.accordion.toggle(itemId, animated?); // Promise<void>
await this.accordion.expand(itemId, animated?); // Promise<void>
await this.accordion.expandAll(animated?); // Promise<void>
await this.accordion.collapse(itemId, animated?); // Promise<void>
await this.accordion.collapseAll(animated?); // Promise<void>
this.accordion.isExpanded(itemId); // boolean

// programmatic API (on DfAccordionItemComponent / DfAccordionItemInteractiveComponent)
// The optional `animated` argument overrides the accordion's `[animated]` setting for that call only.
await this.item.toggle(animated?); // Promise<void>
await this.item.expand(animated?); // Promise<void>
await this.item.collapse(animated?); // Promise<void>
this.item.isExpanded(); // boolean

// configurable via DI (animation and i18n labels only)
provideDfAccordionConfig({
  ariaToggleButtonLabel: 'Toggle item',
  animated: true
});
```

## Notes

- `df-accordion-item` uses a single button in the header for toggling. Use `df-accordion-item-interactive` when you need
  interactive elements (buttons, toggles, etc.) inside the header alongside the expand/collapse control.
- Use `df-accordion-selectable` with `df-accordion-item-selectable` for a radio-group pattern where expanding an item
  selects it. The container implements the signal-forms `FormValueControl<string>` contract: bind a field with
  `[formField]` and its `value` holds the selected option (each item's `value` input is the option id).
  The whole group is disabled via the bound field's disabled state; disable a single option with `[disabled]` on the
  item. The selectable accordion always enforces `closeOthers` and uses `role="radiogroup"`.
  Optionally, use `ng-template[dfAccordionItemSelectableSubsection]` to add content to the header alongside the title.
- Do not set the initial selection in two ways at once. When using `[formField]`, the bound field is the single source
  of truth for which item is selected — set the initial selection through the field's value, not through `[expanded]` on
  an item. If both are used and disagree, the field value wins: it overrides the item's `[expanded]` and collapses it. If
  the field value is empty, a `[expanded]` item appears expanded but the field value stays empty, so the form does not
  reflect the open item until the user selects one. Use `[formField]` (set the initial value on the field) or `[expanded]`
  — not both.
- Clearing the bound value collapses the accordion. When the field value becomes empty or no longer matches any item's
  `value` (for example `field().reset('')` or setting the model to `''`), the open item is collapsed so the accordion
  reflects the empty selection. Note that `field().reset()` with no argument only clears the touched/dirty state and
  leaves the value unchanged, so it does not collapse anything — pass a value (`reset('')`) to clear the selection.
- Content templates are provided via `ng-template[dfAccordionItemTitle]` and `ng-template[dfAccordionItemBody]`.
  The interactive variant also accepts `ng-template[dfAccordionItemInteractiveSection]` for header controls.
- `itemHeadingLevel` is set on `df-accordion` and applies to all items. It accepts integers 1–6; invalid values fall
  back to `2`.
- Item-level `destroyOnHide` overrides its accordion-level counterpart (`itemDestroyOnHide`) when set. Animation is
  configured at the accordion level with `[animated]`.
- `addon` and `subtitleType` are set at the accordion level. `addon="icon"` requires `[iconClass]` on each item;
  `addon="number"` requires `[number]`. `subtitleType="inline"` or `"block"` requires `[subtitle]` on items.
- On the interactive variant, `subtitleType="inline"` is not supported; it always displays as `"block"`.
- `destroyOnHide` (default `true`) removes the item body from the DOM when collapsed. Set to `false` to preserve
  component state at the cost of keeping it rendered.
- `closeOthers` enforces single-panel mode: expanding one item collapses all others.
