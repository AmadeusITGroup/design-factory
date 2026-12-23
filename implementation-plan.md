# Implementation plan — "UI Shell" pattern page (DF Portal)

## 1. Problem & approach

Add a new **Patterns → UI Shell** page to the DF portal that showcases application shell (navigation layout)
examples defined in Figma ([UI-SHELL › Example flow](https://www.figma.com/design/ElUtDothJdzgLPJYng3sar/UI-SHELL?node-id=33249-37131)).

Approach: build live, **iframe-routed demos** in `@design-factory/df-portal-demo` using only **next-gen wrapped DF
components** (`@design-factory/angular/*`), then expose them on an **examples-only** pattern page.

Decisions (confirmed with user):

| Topic              | Decision                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| Page structure     | Examples only (single tab), no separate overview/guidelines tab                                  |
| Demos              | **Both**: one full routed "flow" demo + focused per-layout demos                                 |
| Table / chart gaps | Table → DF/Bootstrap `.table` styles; chart → static SVG/image placeholder                       |
| AI Assistant panel | `df-drawer` `configuration="inline"` `position="inline-end"`, toggled from a TopNav quick action |
| Figma screen 5     | Duplicate of screen 4 → ignored                                                                  |

## 2. Figma source analysis

Section `33249:37131` "Example flow" — fictional grocery **inventory** product:

| #   | Figma frame   | Route (flow demo)          | Shell regions                  | Content components                                                                        |
| --- | ------------- | -------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------- |
| 1   | `33249:30226` | `/` Dashboard              | TopNav + SideNav               | KPI cards, list cards (low stock / deliveries), KPI summary card                          |
| 2   | `33363:34550` | `/inventory`               | TopNav + SideNav + AI panel    | KPI cards, line chart card (static SVG)                                                   |
| 3   | `33257:32194` | `/inventory/fruits`        | TopNav + SideNav + AI panel    | `.table` with status tags, Pagination                                                     |
| 4   | `33257:34964` | `/inventory/fruits/apples` | TopNav + AI panel (no SideNav) | Breadcrumb, title + primary Button, Tabset, text, Scrollspy, Card with Alert + stat tiles |
| 5   | `33661:32099` | —                          | —                              | Duplicate of #4, ignored                                                                  |

Shared shell parts:

- **TopNav**: brand "Amadeus · Product name | Module name", quick actions (search, target/locate, apps grid, AI sparkle,
  help, notifications, user avatar "DF").
- **SideNav**: Dashboard, Inventory, Orders, Suppliers, Deliveries, Reports, Administration; collapse button at bottom.
- **AI Assistant panel** (right, ~293px): header, Alert (danger) + outline Button "Create Restock Order", bottom
  textarea Input + icon-only send Button.

Component mapping (all from `@design-factory/angular/*`):

| Figma element                           | DF next-gen component                                                                    |
| --------------------------------------- | ---------------------------------------------------------------------------------------- |
| TopNav / brand / quick actions / search | `DfAppContainer`, `DfTopNav`, `DfTopNavBrand`, `DfTopNavQuickActions` (+ search, button) |
| SideNav                                 | `DfSidenav` (+ items/links, `collapsible`)                                               |
| AI panel                                | `DfDrawer` (inline, inline-end, `dfDrawerHeader/Body/Footer`)                            |
| Alerts                                  | `DfAlert`                                                                                |
| Buttons (primary, outline, icon-only)   | `DfButton`                                                                               |
| Message input                           | `DfInput` / form-field (textarea)                                                        |
| Status pills                            | `DfTag` (or `DfBadge`)                                                                   |
| Pagination                              | `DfPagination`                                                                           |
| Breadcrumb                              | `DfBreadcrumb`                                                                           |
| Tabs                                    | `DfTabset`                                                                               |
| In-page nav                             | `DfScrollspy`                                                                            |
| KPI / list / stock cards                | `DfCard`                                                                                 |
| Icons                                   | `DfIcon`                                                                                 |
| Data table                              | ⚠ no next-gen component → DF-styled Bootstrap `.table`                                   |
| Line chart                              | ⚠ no component → static SVG placeholder                                                  |

## 3. Phases

### Phase 0 — Preparation & validation of assumptions

- Read `doc/COMPONENTS.md`, `projects/portal/demos/README.md`, `projects/portal/common/README.md`.
- Check the APIs of the components listed above (`projects/angular/components/src/**`, `.ai` docs). Focus on
  `DfAppContainer` + `DfSidenav` + inline `DfDrawer` layout composition, and on whether TopNav quick actions can
  toggle the drawer.
- Check how the portal builds the sidenav and tabs for pattern pages when there is a single tab file (e.g. a
  `ui-shell-pattern/examples.md` with `order: -1`).
- Get detailed Figma context (`get_design_context`) per frame for spacing and tokens. Confirm icons are available in
  the DF icon set.
- **Exit criteria:** component APIs confirmed and shell layout composition prototyped locally. Any blocker (e.g. the
  SideNav and inline Drawer can't coexist in `DfAppContainer`) is raised to the DF components team before Phase 1.

### Phase 1 — Shared shell building blocks (demos library)

Location: `projects/portal/demos/src/patterns/ui-shell/shared/`

- `shell-topnav` component: brand + quick actions (search, icon buttons, avatar), with an output/handle to toggle the
  AI panel.
- `shell-sidenav` component: the 7 navigation entries using `routerLink`, collapsible.
- `shell-ai-panel` component: inline `df-drawer` (end position) with header, alert, CTA button, and textarea + send
  button in the footer.
- Mock data module (`data.ts`): KPIs, fruits list (12 rows plus pagination), deliveries, stock levels.
- Static chart asset/SVG component (`stock-trend-chart`), clearly marked as a placeholder.
- Use DF tokens/utility classes only (no hard-coded colors). Add a minimal SCSS file only if needed, and follow
  stylelint rules.
- **Exit criteria:** the building blocks render in isolation with no lint/type errors.

### Phase 2 — Full routed "flow" demo

Location: `projects/portal/demos/src/patterns/ui-shell/flow/`

- `ui-shell-flow.ts` (`df-demo-pattern-ui-shell-flow`): shell layout (TopNav + SideNav + router-outlet + AI panel),
  `export { childRoutes } from './routes'`.
- `routes.ts` with page components: Dashboard, Inventory, Fruits (table + pagination, rows link to the detail page),
  Apples detail (breadcrumb, tabs, scrollspy, stock card).
- Route data drives shell variants: `hideSidenav` on the detail page (screen 4) and `showAiPanel` on screens 2–4.
- Make sure SideNav active state, breadcrumb links and table row navigation work within the iframe base path.
- **Exit criteria:** the full flow is navigable end to end under `demos/ui-shell-flow`.

### Phase 3 — Focused per-layout demos

Location: `projects/portal/demos/src/patterns/ui-shell/<variant>/`. Each demo reuses the shared blocks with minimal
content:

1. `topnav-sidenav`: TopNav + SideNav + content (screen 1 layout).
2. `topnav-sidenav-panel`: TopNav + SideNav + AI side panel (screens 2–3 layout).
3. `topnav-panel`: TopNav + AI side panel, no SideNav, breadcrumb-driven detail page (screen 4 layout).

- Add childRoutes only where navigation is meaningful.
- **Exit criteria:** each variant renders correctly and navigates within its iframe. Complete "show code"/StackBlitz
  for every ui-shell demo is deferred to Phase 4 (see the implementation notes).

### Phase 4 — Demo registration

- Register every demo in `projects/portal/demos/src/iframe-demo-list.json` (`componentName: "Pattern"`, titles).
- Add routes in `projects/portal/portal-app/app/demos-routing.ts` (`loadComponent` + `loadChildren` for routed ones).
- Regenerate tags/exports (`demos/package.json` exports, `tags/`). Use the existing generation script; don't edit
  generated files by hand.
- Make "show code"/StackBlitz complete: flatten `patterns/ui-shell/` into one folder and set a shared `sourceFolder`
  (see the implementation notes). This replaces the `shared/`, `flow/` and `<variant>/` folders from Phases 1–3.
- No chart asset is needed (the chart is an SVG component). The overview card thumbnail moves to Phase 5.
- **Exit criteria:** `demos/ui-shell-*` URLs load in the portal dev server.

### Phase 5 — Portal documentation page

- `projects/portal/portal-app/pages/patterns/ui-shell-pattern.md` with front matter `title: 'UI Shell'` and a
  `description`. This makes the page appear as **UI Shell** in the Patterns sidenav.
- `projects/portal/portal-app/pages/patterns/ui-shell-pattern/examples.md` (`order: -1`):
  - Short intro (what an application shell is; regions: TopNav, SideNav, main content, contextual side panel).
  - Full flow demo: `<df-demo-pattern-ui-shell-flow-wrapped url="demos/ui-shell-flow" height="…"/>`.
  - One section per layout variant with its wrapped demo and 1–2 lines of when to use it.
  - Note about the table/chart placeholders.
  - "Related components" cards (topnav, sidenav, drawer, breadcrumb, tabset, scrollspy).
- Add `<df-md-card link="/patterns/ui-shell-pattern/examples">` to `pages/patterns/overview.md`, in alphabetical
  order. Add its thumbnail as `projects/portal/portal-app/assets/img/patterns/overview/ui-shell.webp` (the path is
  derived from the page title by `dfBannerImageResolver`).
- Load the `1a-brand-voice` skill before writing any user-facing copy.
- **Exit criteria:** the page is reachable from Patterns → UI Shell, demos display, and links resolve.

### Phase 6 — Quality & validation

- Accessibility: landmarks (`header`, `nav`, `main`, `aside`), focus order, drawer keyboard handling, `aria-current`
  on active nav, labelled icon-only buttons, table caption/headers.
- Responsiveness: check SideNav mobile mode and TopNav behavior inside the iframe at small widths. Check dark mode
  with DF theme tokens.
- Run checks for the touched scope: `npm run lint`, `npm run format:check`, `npm run stylelint:demo` (if SCSS was
  added), unit tests for any non-trivial logic (as with `cookies.service.spec.ts`).
- Visual check with `npm start -- --port XXXX`, compared side by side with the Figma frames.
- Optional: add a portal e2e smoke test (page loads, flow navigation works) in `projects/portal/e2e`.

### Phase 7 — Review & release

- Design review against Figma with the UX owner.
- Commit using the CONTRIBUTING commit syntax (e.g. `docs(portal): add UI Shell pattern examples`).
- Add a CHANGELOG / What's New entry through the `release-notes` process.

## 4. Risks & open points

- **Layout composition:** combining `DfAppContainer` + `DfSidenav` + inline `DfDrawer` may need extra layout CSS, or
  may reveal missing component capabilities. Validate in Phase 0.
- **No next-gen Table / Chart:** placeholders may need replacing later. Keep them isolated so they're easy to swap.
- **Iframe height:** a full-page shell needs a generous `height` (~750–900px). Check that it's usable on small
  portal viewports.
- **Hiding the SideNav on the detail route** (screen 4) is a UX decision taken from Figma. Confirm it's intended
  guidance and not a Figma artifact.
- **Guidance content:** the page is examples-only for now. Usage guidelines (do/don't, accessibility) could be added
  later as an Overview tab.
