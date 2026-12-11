# TabSet

## API

```html
<df-tabset
  aria-label="Record"
  [(selected)]="selected"
  [alignment]="'start'"
  [keepContent]="false"
  [animated]="true"
  [canSelect]="canSelect"
>
  <df-tab id="summary" label="Summary" keepContent>
    <ng-template dfTabContent>Record summary.</ng-template>
  </df-tab>
  <df-tab id="details" label="Details">
    <ng-template dfTabContent>Record details.</ng-template>
  </df-tab>
  <df-tab id="history" label="History" disabled>
    <ng-template dfTabContent>Record history.</ng-template>
  </df-tab>
</df-tabset>
```

```html
<!-- Minimal tabset: the first enabled tab is selected automatically. -->
<df-tabset aria-label="Record">
  <df-tab label="Summary">
    <ng-template dfTabContent>Record summary.</ng-template>
  </df-tab>
  <df-tab label="Details">
    <ng-template dfTabContent>Record details.</ng-template>
  </df-tab>
</df-tabset>
```

```ts
import { Component, signal } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import type { DfTabSetCanSelect } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSet, DfTab, DfTabContent],
  templateUrl: './example.html'
})
export class Example {
  readonly selected = signal<string | undefined>('summary');
  readonly canSelect: DfTabSetCanSelect = () => true;

  selectDetails(): void {
    // Programmatic selection through the bound model; bypasses canSelect.
    this.selected.set('details');
  }
}
```

```ts
// Exported guard contract. An application can return a confirmation dialog's promise.
type DfTabSetCanSelect = (selection: { current: string | undefined; next: string }) => boolean | Promise<boolean>;
```

### `df-tabset`

| Input / model     | Type                             | Default                 | Purpose                                                                      |
| ----------------- | -------------------------------- | ----------------------- | ---------------------------------------------------------------------------- |
| `selected`        | `string \| undefined`            | First enabled tab's ID  | Selected tab ID; supports `[(selected)]` and `(selectedChange)`.             |
| `alignment`       | `'start' \| 'justified'`         | `'start'`               | Content-sized tabs at the logical start, or equal-width tabs across the row. |
| `keepContent`     | `boolean`                        | `false`                 | Retains previously displayed content after leaving a tab.                    |
| `animated`        | `boolean \| undefined`           | Configured, then `true` | Fades out the old panel, then fades in the new panel.                        |
| `canSelect`       | `DfTabSetCanSelect \| undefined` | `undefined`             | Guards user selection; selection is allowed when omitted.                    |
| `panelOutlet`     | `DfTabSetOutlet \| undefined`    | `undefined`             | Renders panels in an external outlet instead of inside the tabset.           |
| `aria-label`      | `string \| undefined`            | `undefined`             | Accessible name for the tab list.                                            |
| `aria-labelledby` | `string \| undefined`            | `undefined`             | ID of a visible label for the tab list; takes precedence over `aria-label`.  |

### `df-tab`

| Input              | Type                   | Default     | Purpose                                                               |
| ------------------ | ---------------------- | ----------- | --------------------------------------------------------------------- |
| `id`               | `string`               | Generated   | ID used for selection and the rendered tab button.                    |
| `label`            | `string`               | `''`        | Plain-text tab label.                                                 |
| `aria-label`       | `string \| undefined`  | `undefined` | Accessible name; overrides the name from the label content.           |
| `aria-describedby` | `string \| undefined`  | `undefined` | IDs of elements describing the tab; forwarded to the rendered button. |
| `disabled`         | `boolean`              | `false`     | Prevents selection and excludes the tab from keyboard navigation.     |
| `keepContent`      | `boolean \| undefined` | `undefined` | Overrides the tabset's policy; omitted or `undefined` inherits it.    |
| `closable`         | `boolean`              | `false`     | Shows a close control; see [Closing tabs](#closing-tabs).             |

`df-tab` emits `closeRequested` when the user asks to close an enabled, closable tab.

Omit `id` when the application does not need to control selection by ID. The generated value is stable for that tab
instance, but is not a persistent key across recreations or reloads. Supply explicit IDs for programmatic or persisted
selection. Explicit and generated IDs can be mixed in the same tabset.

The same ID is applied to the rendered tab button, not the hidden `df-tab` declaration. Its panel uses `<id>-panel`.
Applications are responsible for ensuring supplied IDs and derived panel IDs are unique across the page.

Boolean inputs support attribute shorthand: `disabled`, `keepContent`, `closable` and `animated`. Use `[keepContent]="false"`
on an individual tab to opt out when its tabset retains content.

### Label and content templates

```html
<df-tab>
  <ng-template dfTabLabel>
    <df-icon [icon]="infoIcon" />
    Summary
  </ng-template>
  <ng-template dfTabContent>Record summary.</ng-template>
</df-tab>
```

```html
<df-tab aria-label="Details for this record">
  <ng-template dfTabLabel><df-icon [icon]="infoIcon" /></ng-template>
  <ng-template dfTabContent>Record details.</ng-template>
</df-tab>
```

- `ng-template[dfTabLabel]` overrides the `label` input. Add `DfTabLabel` to the standalone imports and import `DfIcon`
  separately when using an icon.
- Labels support text, an icon with text, or an icon alone with `aria-label`. The accessible name is forwarded to the
  tab button; it does not change the visible label. Without it, the label text provides the name.
- `label` and `aria-label` can be used together, for example `label="Summary" aria-label="Summary for this record"`.
  Use `[aria-label]="name()"` for a dynamic input, not `[attr.aria-label]` on the hidden `df-tab` host.
- Label content must be non-interactive. Links, buttons and menus are not supported inside the label; use `closable`
  for a close control.
- `ng-template[dfTabContent]` supplies the panel body. Its creation and destruction follow `keepContent`.
- Neither template receives a component-defined template context.

### Reading selection state

`DfTab` and `DfTabLink` expose a read-only `isSelected` signal. Call `tab.isSelected()` through a component reference to
read whether that tab is selected, without binding the tabset's `selected` model:

```html
<df-tabset aria-label="Record">
  <df-tab #summary [label]="summary.isSelected() ? 'Summary (current)' : 'Summary'">
    <ng-template dfTabContent>Record summary.</ng-template>
  </df-tab>
  <df-tab #details keepContent>
    <ng-template dfTabLabel>
      <df-icon [icon]="details.isSelected() ? infoIconSolid : infoIcon" />
      Details
    </ng-template>
    <ng-template dfTabContent>
      <app-details [active]="details.isSelected()" />
    </ng-template>
  </df-tab>
</df-tabset>
```

Here `infoIcon` and `infoIconSolid` refer to `ɵcircleInfo` and `ɵcircleInfoSolid` from
`@design-factory/angular/icon`. `app-details` is an application component that can use its `active` input to pause
background work. With `keepContent`, previously visited content remains alive but observes `false` while its tab
is inactive; the tabset does not pause that content automatically.

- `isSelected()` reports selection, not keyboard focus, content lifetime or animation completion. It changes when
  selection is accepted, even if the outgoing panel is still fading out.
- The same signal is available on routed links, for example
  `<a dfTabLink #summary routerLink="summary">{{ summary.isSelected() ? 'Summary (current)' : 'Summary' }}</a>`.
  If several links match the route, only the first is selected. A disabled link remains selected when its route is current.
- Routed components have their own template scope and cannot directly access a link reference from the navigation
  template. Their lifetime remains controlled by the router.

### External panel placement

```html
<df-tabset aria-label="Record" [panelOutlet]="panels">
  <df-tab label="Summary">
    <ng-template dfTabContent>Record summary.</ng-template>
  </df-tab>
  <df-tab label="Details">
    <ng-template dfTabContent>Record details.</ng-template>
  </df-tab>
</df-tabset>

<df-env-banner>Staging Environment</df-env-banner>
<df-tabset-outlet #panels />
```

Import `DfTabSetOutlet` from `@design-factory/angular/tabset` and, for this example, `DfEnvBanner` from
`@design-factory/angular/topnav`. Give each tabset its own outlet. Without `panelOutlet`, panels render immediately
after the tab list inside `df-tabset`. External placement uses the same panel templates, retention policy and fades.
`DfTabSetOutlet` renders local tab content templates. Routed content uses `DfTabSetNavPanel`, described below.

### Routed navigation

Use `DfTabSetNav` and `DfTabLink` for navigation between routes. Import them from
`@design-factory/angular/tabset`, and import `RouterLink` from `@angular/router`. `DfTabLink` is an Angular component
on a native anchor: provide the label directly as its content. Both tabsets expose the same manual keyboard behavior
and `tablist` / `tab` / `tabpanel` semantics. The routed version renders one Angular router outlet below its tab list.

```html
<df-tabset-nav aria-label="Record">
  <a dfTabLink routerLink="summary">Summary</a>
  <a dfTabLink [routerLink]="['details']">Details</a>
  <a dfTabLink routerLink="history" disabled>History</a>
</df-tabset-nav>
```

Define the destinations as children of the route containing the navigation. The application also owns its default
redirect and guards:

```ts
{
  path: 'record/:id',
  component: RecordPage,
  children: [
    { path: '', pathMatch: 'full', redirectTo: 'summary' },
    { path: 'summary', component: SummaryPage },
    { path: 'details', component: DetailsPage, canDeactivate: [canLeaveDetails] },
    { path: 'history', component: HistoryPage }
  ]
}
```

`DfTabSetNav` inputs:

| Input             | Type                     | Default            | Behavior                                                                 |
| ----------------- | ------------------------ | ------------------ | ------------------------------------------------------------------------ |
| `alignment`       | `'start' \| 'justified'` | `'start'`          | Same horizontal layout as the local tabset.                              |
| `panel`           | `DfTabSetNavPanel`       | Internal placement | Optional external panel containing an application-owned router outlet.   |
| `aria-label`      | `string`                 | Unset              | Accessible name of the tab list.                                         |
| `aria-labelledby` | `string`                 | Unset              | References a visible tab-list label; takes precedence over `aria-label`. |

`DfTabLink` inputs:

| Input                     | Type                                                          | Default                               | Behavior                                                               |
| ------------------------- | ------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------- |
| `id`                      | `string`                                                      | Generated                             | ID applied to the tab anchor.                                          |
| `disabled`                | `boolean`                                                     | `false`                               | Same disabled click, keyboard and tab-order behavior as buttons.       |
| `routerLinkActiveOptions` | `Partial<IsActiveMatchOptions> \| { exact: boolean } \| null` | Subset paths; other URL parts ignored | Angular matching options; `null` disables route matching for this tab. |
| `closable`                | `boolean`                                                     | `false`                               | Shows a close control; see [Closing tabs](#closing-tabs).              |

`DfTabLink` emits `closeRequested` like `df-tab`.

`RouterLink` is applied directly to the anchor, so all of its routing inputs remain available without DF forwarding
them. Use `queryParams`, `queryParamsHandling`, `fragment`, `state`, `replaceUrl` and other routing options normally.
Native attributes such as `target`, `aria-label` and `aria-describedby`, and other directives such as tooltips,
also apply directly to the anchor. Do not add `routerLinkActive`; DF composes it automatically. DF owns tab roles,
panel associations and `tabindex`; these are not configurable. The `id` input sets the anchor's DOM ID and is generated
when omitted. It does not determine route selection. Applications are responsible for avoiding ID collisions across
the page.

Project plain text or an icon and text into the anchor. There is no routed `label` input or `dfTabLabel` template.
For an icon-only link, supply an accessible name on the anchor. Label content remains non-interactive.

When using a `UrlTree`, put query parameters and the fragment in that tree instead of providing them separately.
Relative route commands resolve against the route containing the component. Use exact matching for overlapping
destinations. If several tabs match, the first in declaration order is selected. Like disabled anchor buttons, disabled links retain their destination
and block click and keyboard activation. They still reflect the current route when entered directly; disabling a
link does not redirect away from a route that is already open.

The router determines selection through `RouterLinkActive`; tabs expose `aria-selected`. There is no
`selected` model, automatic first-link selection or `canSelect` callback. Browser history, redirects and successful
navigation update the current link. Pending or rejected guards leave the current route in place. Guards also cover
navigation from outside the tab strip. Anchors preserve native Enter, modifier-click and middle-click behavior;
Space activates on key release through the same click path. Arrow keys and Home/End move focus without navigating,
skip disabled tabs, and follow the same wrapping and RTL policy as the local tabset. Tab/Shift+Tab enter and leave
the strip, re-entering at the selected tab. The tabset does not move focus into content after navigation.
Holding Space shows native pressed styling on local tab buttons, but only focus styling on routed anchors.
Both activate on release; pointer presses use the same pressed styles.

Each routed tab controls the shared outlet panel, which is labelled by the selected tab. The panel itself is not a tab stop.
Nested tabsets have independent focus state and panel associations. When no tab matches the route, none is selected:
the first enabled tab is the keyboard entry point, and routed content renders in an ordinary wrapper without a
`tabpanel` role or tab label. This does not select a tab or redirect. If the selected route's tab is disabled, the
route stays selected while keyboard entry falls back to the first enabled tab.

For external placement or surrounding chrome, import `DfTabSetNavPanel` and project an application-owned
`RouterOutlet` into it:

```html
<df-tabset-nav aria-label="Record" alignment="justified" [panel]="contentPanel">
  <a dfTabLink routerLink="summary">Summary</a>
  <a dfTabLink routerLink="details">Details</a>
</df-tabset-nav>
<df-env-banner>Staging Environment</df-env-banner>
<df-tabset-nav-panel #contentPanel>
  <router-outlet />
</df-tabset-nav-panel>
```

Without `panel`, the navigation creates an internal `DfTabSetNavPanel` and primary router outlet automatically.
With `panel`, it only connects the tabs to the supplied panel; the application creates and owns the projected
router outlet. The panel host carries the ID, role and label association, with no extra wrapper.
`DfTabSetNavPanel` accepts an optional `id` input for its DOM ID; a value is generated when omitted.
The links' `aria-controls` follows the panel ID, and the panel's `aria-labelledby` follows the selected link ID.
Give each tabset its own panel and keep exactly one primary outlet per route context. Choose internal or external
placement when creating the view: switching between them can recreate routed content. The local `DfTabSet` keeps
its separate `panelOutlet` API for rendering content templates.

The router owns component creation, destruction and reuse. There are no `dfTabContent`, `keepContent` or `animated`
inputs on routed navigation. Route transitions belong to the application.
`DfTabSetConfig` applies only to the local `DfTabSet`.

When routed content must remain visible without navigation links, keep the external panel and outlet outside the
tabset's condition:

```html
@if (displayTabSet()) {
<df-tabset-nav aria-label="Documentation sections" [panel]="contentPanel">
  <a dfTabLink routerLink="overview">Overview</a>
  <a dfTabLink routerLink="developer">Developer</a>
</df-tabset-nav>
}
<df-tabset-nav-panel #contentPanel>
  <router-outlet />
</df-tabset-nav-panel>
```

Removing the tabset clears the external panel's tab-specific role and label; the panel remains an ordinary
container with the same outlet and routed component. Recreating the tabset restores its associations to the current
route. Removing a tabset with an internal outlet still removes that outlet and its content.

Panel styling is supplied by the tabset, not by `DfTabSetNavPanel`. If an external panel remains after the last
tabset is destroyed, the application is responsible for its standalone layout.

### Closing tabs

```html
<p id="close-tab-help">Focus a tab and press Delete to close it.</p>
<df-tabset aria-label="Documents">
  @for (doc of docs(); track doc.id) {
  <df-tab [label]="doc.title" aria-describedby="close-tab-help" closable (closeRequested)="close(doc.id)">
    <ng-template dfTabContent>{{ doc.body }}</ng-template>
  </df-tab>
  }
</df-tabset>
```

```ts
close(id: string): void {
  this.docs.update((docs) => docs.filter((doc) => doc.id !== id));
}
```

- `closable` renders a close control after the label. Clicking it, or pressing Delete on the focused tab, emits
  `closeRequested`. The tab stays until the application removes it, so the application can confirm or refuse.
- The close control is a mouse affordance: it is hidden from assistive technologies and is not a tab stop. Clicking it
  does not select, focus or navigate. Keyboard and assistive technology users close with Delete.
- Disabled tabs show a disabled close control and do not emit.
- Enabled closable tabs expose `aria-keyshortcuts="Delete"`. Use `aria-describedby` to associate local or routed tabs
  with visible closing instructions; use `[aria-describedby]` for a dynamic input on `df-tab`.
- Removing the selected local tab falls back to the first enabled tab. Routed tabs do not redirect: navigate away from
  a closed current route before removing its link.
- When a focused tab or routed link is removed, focus moves to the next enabled tab, or the previous enabled tab if
  there is no next tab. Removing an unfocused tab does not move focus. If no tabs remain, the application must focus a
  suitable control outside the tabset. With a confirmation modal, remove the tab only after the modal has hidden and
  returned focus to its trigger.

### Configuration

```ts
import { Component } from '@angular/core';
import { provideDfTabSetConfig } from '@design-factory/angular/tabset';

@Component({
  providers: [provideDfTabSetConfig({ animated: false })],
  template: ''
})
export class Example {}
```

- `DfTabSetConfig` contains only `animated: boolean`. The provider accepts a partial config or a function from the
  parent config to a partial config, matching the other DF component providers.
- Resolution order is the explicit `animated` input, the resolved DI configuration, then the built-in default `true`.
  Omitting the input or binding `undefined` inherits configuration; `animated` shorthand explicitly enables it.
- Configuration updates affect existing `DfTabSet` instances that inherit the setting. Explicit component inputs keep precedence.
  Both the panel CSS class and transition helper use the same resolved value.
- `injectDfTabSetConfig()` exposes writable local overrides, not the merged defaults. Call it from an injection context
  and retain the signal; set `{ animated: true }` to override or `{}` to restore inherited defaults. Provide configuration
  at a component boundary to scope runtime changes to that injector and its descendants.
- There are no built-in strings to translate in this component. Applications supply tab labels and the tabset's
  accessible name (`aria-label` or a visible label referenced by `aria-labelledby`) for each use case. These stay on
  the component rather than becoming global defaults.

## Notes

### Selection and guarding

- IDs are strings used for both selection and the rendered tab button. An omitted ID uses the tab's generated identity.
  Applications must keep supplied IDs and derived `<id>-panel` IDs unique across the page, including across tabsets.
- An absent, unknown or disabled selection falls back to the first enabled tab. If no enabled tab exists, selection
  becomes `undefined`. Disabled tabs cannot remain selected through a programmatic model update either.
- Clicking a tab or activating it with Enter/Space invokes `canSelect`, except for an already selected or disabled tab.
  Return `true` to accept, `false` to reject, or a `Promise<boolean>` to wait for an application-owned decision.
- While a guard promise is pending, the current selection stays unchanged and further user activations are ignored.
  Keyboard focus can still move. Rejected promises and thrown errors leave selection unchanged.
- An accepted asynchronous result is ignored if the selected ID changed while waiting, or if the target was removed,
  renamed or disabled. Destroying the tabset also prevents the result from being applied.
- Direct updates to `selected` and automatic initial/fallback selection bypass the guard. Update the bound model for
  programmatic selection; there is no public `select()` method.
- `selectedChange` reports selected ID changes, before panel fades finish. It is not an animation-completion
  event. Application-owned confirmation UI is responsible for its own focus behavior.

### Projected tab initialization

Tabs signal readiness in `ngOnInit`; the tabset waits before reading their inputs or choosing a fallback selection.
This ensures projected `@for` children use their bound IDs and disabled state rather than initial defaults.
See [Angular #59067](https://github.com/angular/angular/issues/59067)
and [Alex Rickabaugh's workaround](https://github.com/angular/angular/issues/59067#issuecomment-2880931140).

### Content lifetime and animations

- `keepContent=false` creates a panel's content when it is displayed and destroys it after its exit fade. Returning to
  that tab creates fresh content, so local component or form state is reset.
- `keepContent=true` creates content on first display and retains it while hidden. Unvisited tabs are not pre-created.
  Retained components remain alive, including their subscriptions and application effects.
- A tab's explicit policy overrides the tabset policy. Switching retention off releases inactive content unless the
  tab overrides that setting. Removing a tab also releases its content.
- Panel wrapper elements remain in the DOM for stable ARIA associations. Retention controls the content template
  inside those wrappers, not whether the wrappers exist.
- `contentTabs` uses a `linkedSignal` to remember which content was already rendered. Its previous value lets it retain
  visited content without creating every unvisited tab whose `keepContent` is enabled.
- The selected tab changes immediately. The outgoing panel remains displayed during its fade but becomes inert and
  hidden from the accessibility tree; the incoming panel is displayed after that fade finishes.
- The opacity fades use the shared DF transition mixin, currently 150 ms per fade. Reduced motion and
  `[animated]="false"` remove the transition. Initial rendering does not fade.
- [tabset-transition.ts](./tabset-transition.ts) coordinates the outgoing fade with `getAnimations()` and
  `Animation.finished`, waits with `Promise.allSettled()`, and ignores obsolete completions after another selection.
  CSS `@starting-style` supplies the incoming fade, including when retained content becomes visible again. The current
  implementation uses no discrete `display` transition or Angular `animate.leave` hook.
- The underline changes with selection; it does not animate between tabs.

### Accessibility, keyboard and layout

- Provide `aria-label` or `aria-labelledby` on the tabset. Each tab gets its accessible name from its own `aria-label`
  or, when omitted, its label content.
- Generated `aria-controls` and `aria-labelledby` connect each tab to its panel. `aria-selected`, native `disabled`
  and `aria-disabled` communicate tab state. Consumers can supply IDs but do not override these roles or associations.
- Tab enters the strip at the selected tab. Left/Right move focus between enabled tabs and wrap at the ends; direction
  follows RTL. Home/End focus the first/last enabled tab. These keys do not select a tab.
- Enter/Space select the focused tab through the guard. Up/Down keep their normal browser behavior.
- Tab leaves the strip rather than visiting every tab button. Panels are not tab stops: focus moves to the next
  focusable element in the content, or after the tabset when the content has none. External outlets participate at
  their actual document location.
- `start` follows the inherited text direction. `justified` gives tabs equal flex widths. The strip allows wrapping;
  there is no overflow menu, scrolling control, maximum label width or automatic ellipsis policy yet.
- Tabs are at least 48px tall, as designed, with content centered in the tab. Labels that wrap make the tab taller.
  Unselected tabs sit above the list's 1px bottom line, so hover and pressed backgrounds never cover it. The selected
  tab overlaps that line with its 3px underline and reduces its bottom padding, so selection does not shift the label.
  The close control uses the small icon-only button size.
- Place the tabset directly in a `df-card`: the card rounds the tabs touching its top corners, the first one and,
  when justified, the last one. A tabset in a legacy `.card`, `.card-body` or `.card-text` is not rounded anymore.

## ADR

- Use Angular components with declarative `df-tab` children. The component owns a consistent button-based tab list
  and panel markup instead of exposing the markup choices of `NgbNav` directives.
- Keep orchestration in Angular. Content queries, template lifetimes and model binding drive this component; a core
  widget would currently duplicate that coordination. Prefer composition when sharing behavior.
- Keep horizontal underline tabs with `start` and `justified` alignment. Pills, vertical tabs, the secondary style,
  centered/end alignment and proportional fill are intentionally excluded from this API.
- Use one manual activation policy and fixed `tablist`, `tab` and `tabpanel` roles, based on the
  [WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). Keyboard behavior and roles are not configurable.
- Use `selected` / `selectedChange` for state and a boolean or promise-returning `canSelect` callback for guarding.
  There is no cancellable navigation event or `preventDefault()` contract for selection.
- Create content lazily and destroy it on leaving by default. Retention is opt-in at tabset or tab level.
- Treat animation as a visual enhancement. Expose `animated` on the component and as the only DI-configurable default,
  without `shown` / `hidden` events. Reuse the shared configuration store while resolving the input in Angular.
- Keep routed navigation in `DfTabSetNav` / `DfTabLink`, separate from local `DfTabSet` selection. Use native
  `a[dfTabLink]` components with projected labels and Angular's `RouterLink` on the same element. Compose the existing
  button host behavior for disabled links and `RouterLinkActive` for route matching. Share styles and the internal
  `useTabSetFocus` helper. Selection, guards, activation and panel rendering remain with
  each component; there is no common selection controller, inheritance or routing flag on the local component.
- Use `DfTabSetNavPanel` for both internal and external routed panels. External panels project application-owned
  outlets so their lifetime is independent of the tab strip. The tabset manages accessibility associations only;
  no routed view is moved through a template outlet.
- Treat closing as a request: `closeRequested` leaves removal, confirmation and routed navigation to the application.
  The close control is an `aria-hidden` element inside the tab, with Delete as the keyboard path. A nested button is
  invalid inside a tab, and a sibling button breaks the required tab list children. Further per-tab actions would
  belong in a context menu rather than more controls inside the tab.

## Future work

These items are deferred or under consideration, not supported inputs or committed API names. Keep this section and the
implemented API above in sync as the component evolves.

- **Remove the Angular query workaround:** revisit the readiness checks once the upstream fix reaches DF's minimum
  supported Angular version, keeping the regression tests.
- **Eager content creation:** consider extending `keepContent` to `boolean | 'eager'`. `false` would keep the current
  create-on-selection/destroy-on-leave behavior; `true` would keep visited content; `'eager'` would create all content
  immediately and retain it. Preserve attribute shorthand and per-tab inheritance. Eager creation supports content
  that needs to initialize before its first selection.
- **Per-tab actions:** controls beyond closing are not part of V1; any later extension needs an explicit keyboard and
  focus contract.
- **Bold label width:** selecting a tab makes its label bold and slightly wider. Reserving that width needs a hidden bold
  copy of the label; routed tab content is projected once, so it would have to be copied in the browser.
- **Long labels and overflow:** agree with UX on maximum widths, ellipsis, access to the full label and overflowing
  strips. Keep existing wrapping until that design is settled. Mobile-specific behavior remains out of V1 scope.
- **Animated underline:** explore movement between selected tabs separately from the implemented panel fades, after
  agreeing the interaction and reduced-motion behavior with UX.
- **Cross-framework reuse:** revisit small shared primitives when a React implementation provides a second concrete
  consumer. Angular content-query coordination alone does not justify introducing a core TabSet widget.
