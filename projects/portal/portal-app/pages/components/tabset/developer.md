---
order: 2
---

# Basic usage

A tabset lets users navigate between related views within the same context. Selecting a tab displays its associated
content.

<df-demo-tabset-basic />

For local content, declare each tab with a label and a content template. The first enabled tab is selected
automatically. An `id` is generated when omitted; provide an explicit ID to control or persist selection.
The same ID belongs to the rendered tab button, and its panel uses `<id>-panel`; both must be unique across the page.
Generated IDs are stable for a tab instance but change when it is recreated.

```angular-html
<df-tabset aria-label="Record">
  <df-tab>
    <ng-template dfTabLabel><df-icon class="fa-light fa-circle-info" /> Summary</ng-template>
    <ng-template dfTabContent>Record summary.</ng-template>
  </df-tab>
  <df-tab label="Details">
    <ng-template dfTabContent>Record details.</ng-template>
  </df-tab>
</df-tabset>
```

Give each tab list a name using `aria-label`, or reference a visible heading with `aria-labelledby`.

## Two flavors

DF provides two flavors, depending on what drives tab selection. For local content, `df-tabset` manages selection
through its `selected` model, which your application can read or control, and displays content from templates.
For views with their own URLs, `df-tabset-nav` lets the Angular router determine the selected tab from the current
route and display the corresponding view through a router outlet.

The following sections cover the local content tabset (`df-tabset`). For tabs driven by the Angular router
(`df-tabset-nav`), start with [Routed Navigation](/components/tabset/developer#routed-navigation).

Choose the flavor that matches how your application controls selection and content:

|                  | Local content            | Routed navigation                      |
| ---------------- | ------------------------ | -------------------------------------- |
| Components       | `df-tabset` and `df-tab` | `df-tabset-nav` and `a[dfTabLink]`     |
| Selection        | The `selected` model     | The current Angular route              |
| Content          | `dfTabContent` templates | An Angular router outlet               |
| Tab change guard | `canSelect`              | Angular route guards                   |
| Content lifetime | `keepContent`            | Router creation, destruction and reuse |

# Selection and disabled tabs

Use `[(selected)]` when the application needs to read or control the selected tab. Set its initial value to a tab's ID.
For programmatic selection, update the bound model.

```angular-ts
readonly selected = signal<string | undefined>('summary');

selectDetails(): void {
  this.selected.set('details');
}
```

Bind the selection model to the tabset:

```angular-html
<df-tabset aria-label="Record" [(selected)]="selected">
  <!-- Tab declarations -->
</df-tabset>
```

Disabled tabs cannot be activated by the user and are skipped during keyboard navigation. If `selected` is absent or
refers to an unknown, removed or disabled tab, the tabset selects the first enabled tab. If none exists, `selected`
becomes `undefined`.

<df-demo-tabset-selection-wrapped layout="compact" />

# Labels and templates

Use `label` for plain text. For an icon with text or another non-interactive label, use `ng-template[dfTabLabel]`.
The template takes precedence over `label`.

```angular-html
<df-tab #history aria-label="Record history">
  <ng-template dfTabLabel>
    <df-icon class="fa-circle-info" [class]="history.isSelected() ? 'fa-solid' : 'fa-light'" />
  </ng-template>
</df-tab>

<df-tab>
  <ng-template dfTabLabel><df-icon class="fa-light fa-circle-info" /> Details</ng-template>
</df-tab>

<df-tab label="Summary" />
```

Use a tab reference and its read-only `isSelected()` signal to adapt the label to selection, as the icon above does.
The signal reports selection, rather than keyboard focus or animation completion.

Keep links, buttons and menus out of label content. Use the built-in `closable` control for closing tabs.

<df-demo-tabset-labels-wrapped layout="compact" />

# Alignment

Default `start` alignment gives tabs content-sized widths at the logical start of the row. `alignment="justified"`
gives them equal widths. There is no scrolling control, overflow menu or automatic ellipsis at the moment.

<df-demo-tabset-alignment-wrapped layout="compact" />

# Within a card

Place the tabset directly in a `<df-card>` to group related content within a card. The card rounds the corner tabs.

<df-demo-tabset-within-card-wrapped layout="compact" />

# Content lifetime

By default, content is created when its tab is displayed and destroyed after leaving it, once the fade animation
finishes. Returning creates fresh content, resetting any component state it owns.

Add `keepContent` to keep previously visited content in the DOM while hidden. Unvisited tabs are still created only on the
first display.

<df-md-alert type="warning" title="Keep application state outside rendered panels">

Application state that must survive tab changes should be held independently of the rendered panels, for example in
a parent component or a service. Avoid relying on the DOM or retained panel instances to preserve it whenever possible.

</df-md-alert>

Each tab can override the tabset's policy:

```angular-html
<df-tabset aria-label="Record" keepContent>
  <df-tab #notes label="Notes">
    <ng-template dfTabContent><app-notes [active]="notes.isSelected()" /></ng-template>
  </df-tab>
  <df-tab label="Preview" [keepContent]="false">
    <ng-template dfTabContent><app-preview /></ng-template>
  </df-tab>
</df-tabset>
```

Retained components keep running while hidden. In this example, the application's `app-notes` component can use its
`active` input to pause background work when `notes.isSelected()` is `false`.

<df-demo-tabset-keep-content-wrapped layout="compact" />

# Guarding selection

Provide a `canSelect` guard to decide whether a user can leave the current tab and select another one. The callback
receives `{ current, next }` and returns `boolean | Promise<boolean>` to allow or prevent selection. For example, a tab with an
unsaved draft can ask the user to confirm before switching.

```angular-ts
readonly canSelect: DfTabSetCanSelect = ({ next }) => {
  return !this.form().dirty() || this.confirmLeave(next);
};
```

Confirmation UI belongs to the application. The demo uses a declarative `DfModal` whose outcome determines the guard result.

<df-demo-tabset-can-select-wrapped layout="compact" url="/demos/tabset-can-select" height="360" />

<df-md-alert type="warning" title="Programmatic selection bypasses the guard">

`canSelect` runs when a user clicks another enabled tab or activates it with Enter or Space. Direct updates to `selected`, initial
selection and fallback selection bypass it. Guard any programmatic tab change separately when it needs confirmation.

</df-md-alert>

While a promise is pending, selection stays unchanged and further user activations are ignored. A thrown error or
rejected promise cancels the switch. An accepted result is discarded if the current selection changed, the target tab
was removed, renamed or disabled, or the tabset was destroyed while waiting.

# Dynamic and closable tabs

Declare dynamic tabs with `@for` and track their stable IDs. Add `closable` and handle `(closeRequested)` when the
application should support closing them.

Use `aria-describedby` to associate each closable tab with visible closing instructions. Enabled closable tabs also
expose `aria-keyshortcuts="Delete"`.

```angular-html
<p id="close-tab-help">Focus a tab and press Delete to close it.</p>
<df-tabset aria-label="Documents">
  @for (doc of docs(); track doc.id) {
    <df-tab
      [id]="doc.id"
      [label]="doc.title"
      aria-describedby="close-tab-help"
      closable
      (closeRequested)="close(doc.id)"
    >
      <ng-template dfTabContent>{{ doc.body }}</ng-template>
    </df-tab>
  }
</df-tabset>
```

Remove the tab when handling its close request:

```angular-ts
close(id: string): void {
  this.docs.update((docs) => docs.filter((doc) => doc.id !== id));
  // The application can choose a different selection or focus destination.
}
```

A close request expresses the user's intent to close a tab. The application decides whether to remove the tab, confirm
first, or refuse. Removing the selected local tab selects the first enabled tab, unless the application selects another tab.

<df-demo-tabset-closable-wrapped layout="compact" url="/demos/tabset-closable" height="360" />

<df-md-alert type="warning" title="Focus after removing a tab">

Removing a focused tab moves focus to the next enabled tab, or the previous enabled tab if none follows. Removing an
unfocused tab leaves focus unchanged. Focus and selection are managed separately. If no enabled tabs remain, focus a
suitable control outside the tabset, as the demo does with **Add document**.

When confirming closure with a `DfModal`, await the reference's `hidden` promise before removing the tab. This lets the
modal close and return focus before the tabset moves it to an adjacent tab.

</df-md-alert>

# Panel placement

Local panels normally render inside `df-tabset`. To render content separately from the tab strip, connect `panelOutlet`
to a `df-tabset-outlet`. Everything else works as usual.

```angular-html
<df-tabset aria-label="Record" [panelOutlet]="panels">
  <!-- Tab declarations -->
</df-tabset>

<df-tabset-outlet #panels />
```

<df-demo-tabset-outlet-wrapped layout="compact" />

# Routed Navigation

When the tabset content is provided by the router and tabs match URLs, use `DfTabSetNav` and `DfTabLink`. Apply
`dfTabLink` and `routerLink` to the same native anchor and handle URLs as usual with the Angular Router.
An optional `id` sets the link's DOM ID, not route selection; supplied IDs must be unique across the page.

```angular-html
<df-tabset-nav aria-label="Record">
  <a dfTabLink #summary routerLink="summary">
    <df-icon class="fa-circle-info" [class]="summary.isSelected() ? 'fa-solid' : 'fa-light'" /> Summary
  </a>
  <a dfTabLink routerLink="details">Details</a>
  <a dfTabLink routerLink="history" disabled>History</a>
</df-tabset-nav>
```

Routed links expose the same read-only `isSelected()` signal as local tabs. Here it switches the Summary icon
between outlined and filled variants as the route changes.

The component creates a panel and primary router outlet below the strip. Provide `redirectTo` for initial tab selection:

```angular-ts
{
  path: 'record/:id',
  component: RecordPage,
  children: [
    { path: '', pathMatch: 'full', redirectTo: 'summary' },
    { path: 'summary', component: Summary },
    { path: 'details', component: Details },
    { path: 'history', component: History }
  ]
}
```

<df-demo-tabset-navigation-wrapped layout="compact" url="/demos/tabset-navigation" height="220" />

The router owns selection. There is no `selected` model, automatic first-link selection or `canSelect` callback.
When no tab matches, no tab is selected. A disabled link blocks user activation but can still represent the current
route when it matches the current URL. Use a route guard to prevent navigation to that destination through other links or URLs;
see [Guarding Routed Navigation](/components/tabset/developer#guarding-routed-navigation).

# Route Matching

DF adds `RouterLinkActive` automatically to the link; do not add it to the anchor. By default, child paths keep their
parent tab selected, and query parameters, matrix parameters and fragments do not affect matching. Use
`routerLinkActiveOptions` to configure exact matching. If multiple tabs match, the first one is selected.

```angular-html
<a dfTabLink routerLink="./" [routerLinkActiveOptions]="{ exact: true }">Summary</a>
<a dfTabLink routerLink="details" [queryParams]="{ view: 'full' }" fragment="note">Details</a>
```

All Angular `RouterLink` options remain available on the anchor. Here is a complex example with a nested tabset and route
matching.

<df-demo-tabset-navigation-matching-wrapped layout="compact" url="/demos/tabset-navigation-matching" height="340" />

# Guarding Routed Navigation

Use standard Angular route guards to protect navigation between tabs.

```angular-ts
const canLeaveNotes: CanDeactivateFn<GuardedNotes> = (component) => component.canLeave();

const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'details' },
  { path: 'summary', component: Summary },
  { path: 'details', component: GuardedNotes, canDeactivate: [canLeaveNotes] }
];
```

The demo shows an editable routed component whose `canLeave()` returns a confirmation promise. Edit its draft, try
Summary, and observe that the URL changes only when navigation succeeds.

<df-demo-tabset-navigation-guard-wrapped layout="compact" url="/demos/tabset-navigation-guard" height="390" />

# Routed Panel Placement

For separate panel placement, set `[panel]` and put the Angular `RouterOutlet` into `df-tabset-nav-panel`.
The panel's DOM ID is generated unless supplied through `id`.

```angular-html
<df-tabset-nav aria-label="Record" [panel]="contentPanel">
  <!-- Tab links -->
</df-tabset-nav>

<df-tabset-nav-panel #contentPanel>
  <router-outlet />
</df-tabset-nav-panel>
```

The demo places a banner between the tab strip and its routed content.

<df-demo-tabset-navigation-panel-wrapped layout="compact" url="/demos/tabset-navigation-panel" height="240" />

Routed tabs also support `closable` and `(closeRequested)`. Closing does not navigate or remove the link. When closing
the current route, navigate to a suitable destination before removing its tab link.
Removing a focused link follows the [same focus rules](/components/tabset/developer#dynamic-and-closable-tabs) as local tabs.
