# Popover

`<df-popover>` displays content in a non-modal dialog. Connect it to a focusable trigger with `[dfPopover]`
and place its content in a direct `<ng-template>` child.

## API

```html
<!-- The trigger must be focusable; a button is recommended. -->
<button dfButton [dfPopover]="pop" [dfPopoverDisabled]="!infoAvailable">More information</button>

<df-popover
  #pop
  placement="bottom-start bottom-end top-start top-end"
  container="body"
  size="md"
  [animated]="true"
  [(opened)]="infoOpened"
  (shown)="onShown()"
  (hidden)="onHidden()"
>
  <ng-template>
    <df-popover-header>More information</df-popover-header>
    <df-popover-body>
      <p>Additional details about the selected item.</p>
      <a [href]="detailsUrl">View details</a>
    </df-popover-body>
  </ng-template>
</df-popover>
```

The header is optional. When provided, its ID supplies the dialog's accessible name through `aria-labelledby`.

The direct `<ng-template>` child is required. It is created each time the popover opens and destroyed once it has
finished closing. There is no template context: the template reads the variables in scope where `<df-popover>` is
declared (for example inside an `@for`).

```ts
import { Component, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader],
  templateUrl: './example.html'
})
export class ExampleComponent {
  private readonly popover = viewChild.required<DfPopover>('pop');

  protected readonly infoAvailable = true;
  protected readonly detailsUrl = '/items/42';
  protected infoOpened = false;

  protected onShown(): void {}
  protected onHidden(): void {}
}
```

```ts
// types
type DfPopoverPlacement = PlacementWithShortcuts; // Floating UI placement, plus 'auto' | 'vertical' | 'horizontal'
type DfPopoverPlacementArray = readonly DfPopoverPlacement[] | `${DfPopoverPlacement}${string}`; // like DfTooltipPlacementArray
type DfPopoverSize = 'sm' | 'md' | 'lg';

// [dfPopover] directive (DfPopoverAnchor), on the trigger element
dfPopover: DfPopover; // required, links the trigger to a <df-popover>; exactly one trigger per popover
dfPopoverDisabled: boolean; // default: false; only blocks the trigger click, open() / toggle() / [(opened)] still work

// df-popover inputs
id: string; // default: generated 'dfId-[number]'
placement: DfPopoverPlacementArray; // default: 'auto'; array or space-separated string, first one that fits wins
container: 'body' | null; // default: null (inline, like DfDropdown); 'body' resolves to the closest open dialog
size: DfPopoverSize; // default: 'md'
positionTarget: HTMLElement | undefined; // defaults to the trigger
animated: boolean; // default: true
opened: boolean; // default: false; model(), supports [(opened)]

// content sections
<df-popover-header id="...">...</df-popover-header>; // optional header; id defaults to a generated id
<df-popover-body>...</df-popover-body>; // optional body

// df-popover outputs
openedChange: boolean; // on every change of opened (user or programmatic)
shown: void; // after the enter transition
hidden: void; // after the leave transition and removal

// programmatic API: open / close / toggle take an optional `animated` (defaults to the input)
// and return a Promise<void> that resolves when the transition ends
await this.popover().open();
await this.popover().close(false);
await this.popover().toggle();
this.popover().isOpen(); // boolean
```

## Notes

- **Trigger:** a click event on the trigger opens/closes the popover (for buttons, Enter and Space also work as they
  fire the click event). There is no hover, focus or manual trigger mode: short text shown on hover is a `DfTooltip`,
  and the designer documentation recommends showing popovers on click only.
  - Focus changes have no impact on the open/closed state: tabbing out of the trigger and the popover does not close
    it (unlike `DfDropdown`).
  - Programmatic only: with `[dfPopoverDisabled]="true"` the trigger ignores clicks, and the popover opens only through
    `open()`, `toggle()` or `[(opened)]`. It still closes on Escape and outside click. The trigger then has no
    `aria-haspopup`, as it does not open the popover itself, and has `aria-expanded="true"` and `aria-controls` only
    while the popover is open, so that screen readers do not announce a collapsed dialog the user cannot open.
- **One popover at a time:** opening a popover closes any other open popover. Popovers cannot be nested: a popover is
  not opened from inside another popover's content. Other overlays (`DfTooltip`, `DfDropdown`, select, datepicker)
  can be opened from inside a popover.
- **Closing:**
  - Escape closes only the most recently opened overlay. For example, with a tooltip shown inside a popover, the first
    Escape closes the tooltip and the second one closes the popover. Escape in a popover inside a modal closes only the
    popover. This logic is shared with `DfTooltip`, `DfDropdown` and `DfModal`.
  - The trigger toggles the popover unless disabled. A click outside the trigger, popover and optional position
    target closes the popover. Overlays opened from inside the popover (select, datepicker, dropdown) count as inside.
  - Content calls `pop.close()` after an action that should close the popover.
- **Focus:** opening never moves focus. On close, focus returns to the trigger if it was inside the popover (checked
  before the content is destroyed), or if the closing interaction would leave it on `body` (for example an outside
  click on a non-focusable area).
- **Accessibility:**

  | Element | Attributes                                                                                |
  | ------- | ----------------------------------------------------------------------------------------- |
  | Trigger | `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` (while the window is rendered) |
  | Header  | `role="heading"`, `aria-level="3"`, `id` input or a generated id                          |
  | Window  | `role="dialog"` (non-modal, no `aria-modal`), `aria-labelledby` = header when present     |

  The window has no fallback label when the header is absent. The trigger leaves `aria-describedby` available for
  `DfTooltip` on the same element.

- **Keyboard (Tab / Shift+Tab, as in `DfDropdown`):** the popover is inserted in the Tab order right after the trigger,
  whatever the resolved placement, and this works the same when the popover is rendered in `body`. Unlike `DfDropdown`,
  leaving the popover with Tab does not close it.
  - Tab from the trigger goes to the first focusable element of the popover. From inside the popover, Shift+Tab on the
    first element goes back to the trigger, and Tab on the last element goes to the element after the trigger.
  - Shift+Tab from the element after the trigger goes to the last focusable element of the popover. Shift+Tab from the
    trigger goes to the element before it.
  - If the popover contains no focusable element (for example a text-only error popover on an input), Tab keeps the
    normal page order.
- **Declaration:** declare `<df-popover>` right after its trigger. With `container=null` the popover is rendered where
  `<df-popover>` is declared, and that position defines the screen-reader reading order.
- **Styling:** `df-popover-*` classes based on DF tokens. The popover has no arrow, like `DfTooltip`.

## ADR

Decisions already taken, with the usage data behind them (1,542 `ngbPopover` usages in 170 repositories, from the
DepScanner export):

- **Component + trigger directive** rather than an attribute directive carrying all options, for consistency with
  `DfDropdown`. The trigger directive is `[dfPopover]="pop"`.
- **Required `<ng-template>`**, as in `DfModal`. Text-only popovers are wrapped in an `<ng-template>`. Content passed as
  a `TemplateRef` from an input or from TypeScript is rendered with `*ngTemplateOutlet`.
- **No template context** (`popoverContext` / `open(context)`). Only 20 usages (1.3%) set a context, and only 3 places
  share one template between triggers with different data. No `open(context)` call was found. Content that needs to
  close the popover uses the template reference (`pop.close()`).
- **Header and body content sections**, rather than a `heading` input. The header is optional, as many existing usages
  do not provide one. The body is optional too.
- **Non-modal dialog semantics** support both plain text and interactive content. Opening preserves the current focus.
  Keyboard users can tab into the dialog from the trigger.
- **Lifecycle outputs** `shown` and `hidden` let consumers react after rendering or removal. The name `hidden` matches
  the after-transition event in `DfModal`.
- **Click is the only trigger.** Short text triggered by hover belongs in `DfTooltip`. A click popover supports
  richer content.
- **One popover open at a time, and no nested popovers.** Opening a popover closes the previously open one.
- **Exactly one trigger per popover**: a `<df-popover>` is referenced by a single `[dfPopover]` element, which is
  responsible for `aria-expanded` / `aria-controls` and focus return.
- **Disabled state lives on the trigger directive** as `[dfPopoverDisabled]`. It only blocks the trigger (click,
  Enter, Space). `open()`, `toggle()` and `[(opened)]` still work.
  A disabled trigger has no `aria-haspopup`, and has `aria-expanded` / `aria-controls` only while the popover is open.
- **Automatic outside-click dismissal**: Escape closes the most recently opened overlay only, and an
  outside click closes the popover, including one opened programmatically. This matches the legacy `DfPopoverConfig`
  default (`autoClose: 'outside'`), which ng-bootstrap also applies to manual popovers, and the most common explicit
  value (about 240 of the 374 usages that set it).
- **Positioning** defaults to the trigger. Bind `[positionTarget]="field"` on `<df-popover>` to align the popover
  with a nearby element such as `<input #field>` while keeping the button as the trigger.
- **No delay inputs**: there is no hover trigger to delay.
- **`container` defaults to `null`**, like `DfDropdown`.
- **Default placement is `'auto'`**.
- **Sizes are limited to `sm | md | lg`**.
- **No arrow**, like the new `DfTooltip`.
- **Window size uses the `size` input.** As with `DfModal`, the window itself has no custom class input.
- **`DfTooltip` remains separate**; it will not be extended to accept templates.
- **Small-screen layouts use the same anchored behavior**; recommend that consumers use a modal.
- **Use a focusable trigger.** A native button supplies the keyboard behavior because the directive adds no
  `tabindex`, `role`, or key handlers.

### Supporting research

The API review compared the Angular libraries report (Angular CDK, ng-bootstrap, ngx-bootstrap, PrimeNG,
NG-ZORRO), the designsystems.surf popover index, and existing DF components. These comparisons record
what the team considered at the time of the review.

1. **Lifecycle events:** Keep `shown` / `hidden` alongside `openedChange`. About 79 usages listen to ng-bootstrap's `(shown)` /
   `(hidden)`. Most of them only keep an "is open" flag in sync. Lifecycle events remain useful for consumers that need
   to react after content has been rendered. The API names the end event `hidden` rather than `closed`. In `DfModal`,
   `closed` is the "closed with a result" event (as opposed to `dismissed`)
   and `hidden` is the after-transition event, so `closed` would mean something different in the two components. Also,
   `opened` cannot be the pair of `hidden`, because it is already the model name.
   - ng-bootstrap: `shown` / `hidden` after the transition. ngx-bootstrap: `onShown` / `onHidden`. PrimeNG: `onShow` /
     `onHide`. NG-ZORRO: only `nzPopoverVisibleChange`. CDK: `attach` / `detach`.
   - Radix and Ant Design: `onOpenChange`; Radix adds `onOpenAutoFocus` / `onCloseAutoFocus` instead of lifecycle events.
   - DF: `DfDropdown` has only `openedChange`; `DfDrawer` has `visibleChange`; `DfModal` has `closed` / `dismissed` /
     `hidden`.

2. **ARIA role:** Use a non-modal `dialog` for every popover, including short, text-only popovers (mostly hover today). With
   `role="tooltip"` and `aria-describedby`, screen readers read the content with the trigger. With a `dialog`, they
   announce an expanded popup and the user has to Tab into it.
   - ng-bootstrap: `role="tooltip"` + `aria-describedby` for every trigger, even with interactive content. UAE design
     system: `role="tooltip"`.
   - PrimeNG, Radix (WAI-ARIA Dialog pattern), Salesforce Lightning and Twilio Paste: non-modal `dialog`.
   - PatternFly: hover popovers must not contain buttons, links, headings or lists. Elastic forbids hover or focus
     activation altogether.
   - Primer and Angular CDK: no role set; it is left to the application.

3. **Accessible name and description:** The header is optional. The API supplies no fallback label, `ariaLabel`, or
   `aria-describedby` when it is missing.
   - PrimeNG: `ariaLabel` / `ariaLabelledBy` inputs. Atlassian: `label` and `titleId`. Calcite: `label` is required.
     Twilio Paste: an accessible label is required.
   - Salesforce Lightning: `aria-labelledby` or `aria-label`, plus `aria-describedby` for the description.
   - DF: `DfModal` sets `aria-labelledby` to its heading.

4. **Text inputs as triggers:** Not recommended (the designer documentation recommends a button), but not blocked:
   the trigger gets the same `aria-haspopup` / `aria-expanded` / `aria-controls` attributes as a button. Form-error
   popovers that open on focus today use a disabled trigger with `open()` / `close()`, or move to a button next to the
   input.
   - None of the surveyed libraries documents this case. ng-bootstrap avoids it by never setting these attributes.
     PatternFly's hover mode also opens on focus, which is the closest equivalent.

5. **Focus on open:** Do not move focus when the popover opens.
   - Moves focus in: Shopify Polaris (`autofocusTarget`), PrimeNG (`focusOnShow`, default `true`), Salesforce Lightning
     and Calcite (first focusable element, focus trapped), Twilio Paste (`initialFocusRef`, focus trapped), Elastic
     (`initialFocus`, focus trapped unless `ownFocus={false}`).
   - Configurable: Radix (`onOpenAutoFocus`), Atlassian (`autoFocus`).
   - Does not move focus: ng-bootstrap, ngx-bootstrap, NG-ZORRO. GitLab: Tab moves through the content and can leave it.
   - DF: `DfModal` focuses the native `autofocus` element, otherwise the first focusable element.

6. **Focus on close (Escape or outside click):** Return focus to the trigger if it was inside the popover (checked
   before the content is destroyed), or if the closing interaction would leave it on `body`.
   - Always back to the trigger: Radix, Washington Post, Salesforce Lightning, Twilio Paste, Shopify Polaris,
     Nordhealth, PrimeNG.
   - Configurable: Atlassian (`shouldReturnFocus`), Radix (`onCloseAutoFocus`).
   - No focus handling: ng-bootstrap, ngx-bootstrap, Angular CDK.

7. **Popovers that must stay open:** Do not provide an equivalent in v1 for legacy `[autoClose]="false"` use cases.
   About 100 usages set that option, many probably because ng-bootstrap treats an overlay opened inside the popover as an
   outside click.
   - ng-bootstrap: `autoClose` = `true | false | 'inside' | 'outside'`. ngx-bootstrap: `outsideClick` (default
     `false`). PrimeNG: `dismissable` (default `true`). Calcite: `autoClose` (default `false`).
   - Angular CDK: `disableClose` (Escape) and an `overlayOutsideClick` output. NG-ZORRO: `nzPopoverOverlayClickable`.
   - Radix: separate callbacks for Escape, pointer down outside, focus outside and interact outside. Atlassian:
     close-event filtering.
   - DF: `DfModal` has `disableUserDismissal` (boolean or a predicate on the dismissal reason).

8. **`positionTarget`** accepts an element reference. Legacy CSS selectors require migration to a template reference.
   - ng-bootstrap: `positionTarget`. NG-ZORRO: `nzPopoverOrigin`. PrimeNG: `target` argument of `show()` / `toggle()`.
     Angular CDK: the overlay origin.
   - Radix: a separate `Popover.Anchor` part. Nordhealth: `anchor` attribute.

9. **Trigger directive class name:** Keep `DfPopoverAnchor` for the `[dfPopover]` directive class. With no trigger-mode
   type any more, `DfPopoverTrigger` is free and could be used instead.
   - DF: `DfDropdownToggle` for the dropdown trigger.
   - Radix: `Popover.Trigger` (and `Popover.Anchor` for an alternate positioning element). UAE: `PopoverTrigger`.
     Shopify Polaris: `activator`.

10. **Trigger modes and hover support:** Click only; no `'hover'` (decided with the designer) and no `'manual'`
    (a disabled trigger supports programmatic control). About 43% of usages are hover popovers without a title.
    - 132 hover popovers sit on an element that also does something on click: a `(click)` handler (115 usages, for
      example delete buttons or counters) or a navigating link (17). A click trigger cannot coexist with that action.
      Of these 132, 99 show plain text (`DfTooltip`), 13 show rich content (labelled details, lists, a component) and
      20 have content not visible in the export.
    - Click by default: ng-bootstrap, ngx-bootstrap. Hover by default: NG-ZORRO, Ant Design. No trigger input
      (consumer calls methods): PrimeNG, Angular CDK.
    - Recommend click: Dell, eBay, GitLab, Shopify Polaris, Twilio Paste, Calcite. Elastic explicitly forbids hover and
      focus activation.
    - Hover available: Blueprint, PatternFly, Razorpay, Nordhealth, UAE.

11. **Short text-only hover popovers:** Keep `DfTooltip` separate; do not add template support to it.
    - ng-bootstrap and NG-ZORRO: tooltip and popover both accept a template; NG-ZORRO's popover shares its options with
      `nz-tooltip`.
    - PatternFly, GitLab, Calcite and Washington Post: use a tooltip for brief non-interactive content.

12. **Default placement:** Use `'auto'`, like `DfTooltip`.
    - `auto`: ng-bootstrap, Carbon, Calcite, DF tooltip. `top`: ngx-bootstrap, NG-ZORRO, Ant Design, GitLab. `bottom`
      (aligned center): Radix. `right`: Cloudscape.
    - Fallback lists: NG-ZORRO (placement array), Calcite (fallback placements), Angular CDK (ordered positions).

13. **Size presets vs width:** Keep only the `sm | md | lg` presets; do not add a free width input.
    - Presets: Cloudscape (210 / 310 / 460 px maximum widths), DF `DfModal` (`width`), DF `DfTooltip` (`size`).
    - Fixed default width: GitLab (280 px), Washington Post (240), Twilio (up to a size token).
    - Free sizing through CSS or classes: ng-bootstrap (`popoverClass`), PrimeNG (`style`), Angular CDK (`width`,
      `minWidth`, ...).

14. **Custom window class:** Do not add a custom class input, following `DfModal`. Content can
    already be styled with classes inside the `<ng-template>`, `size` replaces the main legacy use
    (`popoverClass="popover-sm"` / `"popover-lg"`).
    - ng-bootstrap: `popoverClass`. NG-ZORRO: `nzPopoverOverlayClassName`. PrimeNG: `styleClass`. Radix and Ant Design:
      `className` on the content.
    - DF: `DfDrawer` has `className` (its window is portaled). `DfDropdown`, `DfTooltip` and `DfModal` have none;
      `DfModal` dropped ng-bootstrap's `windowClass`.

15. **Overlay container:** Keep the `container` option (`null` or `'body'`); do not use the native Popover API/top layer.
    - Top layer: Porsche, Nordhealth (browser Popover API), Calcite (`topLayerDisabled` to opt out). Angular CDK's
      `OverlayConfig` has a native popover placement option.
    - Append target: ng-bootstrap (`container`), ngx-bootstrap (`container`), PrimeNG (`appendTo`), PatternFly (body
      by default), Radix (`Portal`, `document.body` by default).

16. **Small viewports:** Keep responsive sheet/modal behavior out of scope for v1; recommend a modal on small screens.
    - Nordhealth (full-width sheet by default), eBay (sheet-like), SumUp (modal on mobile), Atlassian
      (`UNSAFE_modal-below-sm`). Cloudscape shrinks it to fit the viewport.
    - None of the Angular libraries surveyed does this.

17. **Escape with multiple overlays:** Close only the most recently opened overlay (tooltip, dropdown, popover,
    modal). With a tooltip shown inside a popover, the first Escape closes the tooltip and the second one closes the
    popover. This logic is shared with `DfTooltip`, `DfDropdown` and `DfModal`.
    - DF today: `DfModal` keeps a modal stack where only the top modal handles Escape, and skips events already
      handled (`defaultPrevented`). `DfDropdown` and `DfTooltip` stop the propagation of the Escape they handle.
    - Topmost layer only (not from the attached reports): Radix (stacked dismissable layers), Angular CDK (the overlay
      keyboard dispatcher sends keydown to the most recently attached overlay), native `popover="auto"` (popovers
      opened from inside another one form a stack based on their invoker, not only the DOM).
    - Discourage nested or stacked popovers: Cloudscape, eBay, Elastic, NSW, Washington Post.

18. **Several popovers:** Only one popover is open at a time; opening one closes the other. Popovers are not nested.
    - ng-bootstrap: popovers are independent, any number can be open.
    - Native `popover="auto"`: showing one closes the other auto popovers, except the ones it was opened from.
    - Discourage nested or stacked popovers: Cloudscape, eBay, Elastic, NSW, Washington Post.
