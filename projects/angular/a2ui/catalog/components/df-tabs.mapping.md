# A2UI Tabs (1.0) mapping

Override component: `DfTabsComponent`
A2UI Api name: `Tabs` (TabsApi.name)
Catalog key: `tabs`
Outcome: override delegating to the Design Factory tabset (`<df-tabset>`) from
`@design-factory/angular/tabset`

Api: `DfTabsApi` (see `df-tabs.api.ts`) — the upstream `TabsApi` extended with an optional,
backward-compatible `alignment` prop.

## Prop mapping

| A2UI prop                    | Type                                | DF binding                                                                                            |
| ---------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `tabs`                       | array of `{ title, child }` (min 1) | One `<df-tab>` per entry; title → `ng-template[dfTabLabel]`; child → `ng-template[dfTabContent]` host |
| `alignment` _(DF-extended)_  | string                              | DF tabset `alignment`. `start` \| `justified`. Clamped; unknown → `start`.                            |
| `appearance` _(DF-extended)_ | string                              | `df-tabset`, inside a `df-card` for `card`                                                            | `basic` \| `card`. "Within a card" guideline. Clamped; unknown → `basic`. |
| `@accessibility.label`       | string or dynamic value             | `aria-label` on `df-tabset`; adds `role="group"` when set.                                            |
| `@accessibility.description` | string or dynamic value             | `aria-description` on `df-tabset`; adds `role="group"` when set.                                      |
| `weight`                     | number                              | `[style.flex]` on `df-tabset` (on the `df-card` for `card`)                                           |

Each tab child is resolved via `a2ui-v09-component-host` inside the `dfTabContent`
template, so it is created when the tab is first shown. The DF tabset owns the tablist
markup, the ARIA `tab`/`tabpanel` contract, selection and panel transitions.

## API gap analysis (df-tabset vs A2UI Tabs)

The baseline A2UI `TabsApi` exposes only `tabs` (`{ title, child }`), `@accessibility` and
`weight`. `@design-factory/angular/tabset` offers more at both the tabset and per-tab level.

**Added (valuable and a clean fit for the declarative model):**

- `alignment` → DF tabset `alignment` (`start`/`justified`). A declarative layout choice that
  maps to a `z.enum` value prop. Other values are rejected by schema validation.

- `appearance` → Basic or "Within a card" (`basic`/`card`). `card` wraps the tabset in a `df-card`, as the DF tabset developer docs do. Do not put `basic` tabs in a bordered container.

**Deferred (valuable but not a clean fit yet):**

- Per-tab `disabled` → DF `df-tab` `disabled`. Clearly valuable and declarative, but it is a
  per-tab boolean inside the `tabs[]` array; a faithful boolean cannot be added to the tab
  element schema without introducing a Zod dependency to this package (the upstream v3 instance
  exposes no boolean base here). Deferred to avoid a dependency change in a renderer split.
- Per-tab `closable` → DF `df-tab` `closable` + `closeRequested`. Removal is imperative and the
  application owns it; in A2UI this belongs to the action/event model, not a static prop, so it
  collides with how A2UI expresses interaction. Deferred.
- `selected` / initial selection → DF tabset `[(selected)]`. Two-way selection state is stateful
  rather than declarative; A2UI surfaces do not currently carry per-component view state for this.
  Deferred (the DF default selects the first enabled tab).
- `canSelect` guard, `keepContent` → imperative / performance-tuning knobs. Framework-specific,
  not a fit for the declarative A2UI contract. Deferred.

## Component variables

The upstream `--a2ui-tabs-border`, `--a2ui-tabs-content-padding`, `--a2ui-tabs-header-background`,
`--a2ui-tabs-header-background-active`, `--a2ui-tabs-header-color` and
`--a2ui-tabs-header-color-active` are not mapped: the DF tabset provides its own themed tablist,
tab and panel styling, so no `--a2ui-*` variable affects the tabs. There is no `_tabs.scss` partial.

## Validation

Run `npm run test:a2ui` (covers `df-tabs.component.spec.ts`).
Manual visual check: render Tabs inside a `.df-a2ui-theme` container and verify the
tab bar matches the DF tabset design.
