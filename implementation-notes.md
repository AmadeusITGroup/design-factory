# UI Shell pattern — implementation notes

## Phase 0 — outcome

Both compositions were prototyped (seed code for Phases 1–2) under `projects/portal/demos/src/patterns/ui-shell/`:

- `prototype-a/`: `DfAppContainer` + `df-topnav` navigation links + inline `df-drawer` inside `<main>`.
- `prototype-b/`: manual flex layout: `df-topnav` + standalone `df-sidenav` + `<main>` + inline `df-drawer`.
- `shared/routes.ts`: child routes, route data (`title`, `hideSidenav`, `showAiPanel`) and placeholder pages.

Both are temporarily registered in `iframe-demo-list.json` and `portal-app/app/demos-routing.ts`
(`demos/ui-shell-prototype-a|b`).

### Decision: approach B (manual layout)

- `DfAppContainer` derives its sidenav from TopNav navigation. With flat links, they render **in the TopNav** at XL
  (or as a second line when there are more than 5). The sidenav only appears for tree items, or below XL inside a
  drawer. So it cannot reproduce the Figma flat, always-visible 7-entry sidenav without changing the IA.
- B matches Figma on desktop: 56px TopNav, persistent light-sky sidenav with the bottom collapse button, and an AI
  panel next to the content. Active state, per-route sidenav hiding, the AI toggle from a quick action, mobile burger,
  and dark mode were all checked in the browser with no runtime errors.

### Deviations from the plan

- `DfAppContainer` is **not** used. Phase 1–2 mentions should read "manual `df-topnav` + `df-sidenav` layout".
- AI panel: inline drawer at `lg` and up, **overlay** below `lg`, and it only auto-opens at `lg` and up. Otherwise it
  crushes `<main>` on small screens.
- Below `lg`, the sidenav opens via the TopNav burger (`showToggle` + `navExpanded` synced with
  `sidenav.isMinimized()`).
- Relative router links: `..` removes a URL segment, not a route. Use nested routes or absolute-from-demo-root links in
  Phase 2 (`../inventory/…` from `inventory/fruits` gave `inventory/inventory/…`).

### Tradeoffs

- B is more code than A (manual layout, breakpoint tracking, burger wiring). A is less code but does not match the
  design.
- At 1024px with the sidenav and AI panel both open, `<main>` is about 536px wide, so content (KPI cards) must wrap.
- The sidenav width is content-sized (around 195px) rather than the Figma 270px. There is no input, so matching Figma
  needs a CSS override.

### Open questions

1. Overlap with the existing **Patterns → Navigation** page: should it link to, merge with, or stay separate from the
   new page?
2. Is hiding the SideNav on screen 4 (detail page) intended?
3. Should the sidenav be 270px (override) or keep its auto width?
4. Is an AI panel overlay on small screens the expected behavior?
5. For the DF components team: should `DfAppContainer` support a flat-links persistent sidenav and/or a side-panel
   slot?
6. The avatar in quick actions needs styling (no avatar component).
7. ~~Unverified: whether files in `shared/` (outside the demo folder) are included in "show code"/StackBlitz.~~ See
   Phase 1 below: they are not.

## Phase 1 — outcome

Shared building blocks are in `projects/portal/demos/src/patterns/ui-shell/shared/`:

- `shell-topnav.ts`: brand, quick actions, an AI toggle output, burger inputs, and the "DF" initials avatar (styled with
  tokens).
- `shell-sidenav.ts`: the 7 entries with auto width. It exposes `isMinimized()` and `toggleMinimize()`, and **closes
  itself after navigation below `lg`**. `DfSidenav` doesn't do this on its own, so the mobile overlay used to stay
  open and leave the page inert.
- `shell-ai-panel.ts`: inline drawer at `lg` and up, overlay below; `visible` is a two-way `model`.
- `data.ts`: typed mock data, including the nav links that moved out of `routes.ts`.
- `stock-trend-chart.ts`: static SVG placeholder with `role="img"`.

Prototype A was removed. Prototype B now composes the blocks and serves as the harness until the Phase 2 flow demo
replaces it.

### Carry over to Phase 4 ("show code"/StackBlitz)

The `gen-demo` builder embeds only the files under the entry's folder (or under the `sourceFolder` set in
`iframe-demo-list.json`). It names them with `posix.basename`, which likely flattens nested paths on Linux, and uses
the entry basename as `mainImport.path`. As a result:

- Demos that import `../shared/*` currently show incomplete code.
- StackBlitz is likely broken for these demos. The cookies demo probably has the same problem.

Two ways to fix this: put each entry at the root of its source folder and set a `sourceFolder` override, or fix the
builder upstream. With a shared `sourceFolder`, every demo must export `childRoutes`.

## Phase 2 — outcome

The routed flow demo `df-demo-pattern-ui-shell-flow` (`patterns/ui-shell/flow/`) replaces prototype B, which has been
removed along with `shared/routes.ts`. It's registered as `demos/ui-shell-flow`; the remaining registration work
stays in Phase 4. The flow was checked in the browser, end to end: Dashboard → Inventory → Fruits (`?page=2`,
back/forward) → Apples, breadcrumb links, scrollspy, an unknown fruit, the placeholder pages, the `lg` breakpoint and
dark mode.

- `flow/ui-shell-flow.ts`: the shell. It reads `UiShellRouteData` from the deepest activated route
  (`shared/route-data.ts`) on every `NavigationEnd`. The AI panel only auto-opens when the page (route config)
  changes, so query parameter or fragment updates don't reopen a panel the user closed.
- `flow/routes.ts`: **nested** routes (`inventory` → `fruits` → `:fruit`), so relative `..` links follow the
  hierarchy.
- `flow/pages/*`: Dashboard, Inventory, Fruits, fruit detail and the placeholder page.

### Deviations from the plan

- Status pills use `DfBadge`: `df-tag` is removable or clickable.
- Generic `inventory/fruits/:fruit` detail page (fruits now have a `slug`). Every table row links to it, and an unknown
  slug shows a "not found" message. `appleStats` was replaced by per-fruit stats and a shared `restockThresholdKg`
  (40 kg, consistent with the statuses).
- Fruits pagination uses `DfPaginationRouted` with a `?page=` query param, read through `ActivatedRoute`, not
  `withComponentInputBinding`, so the demo also works in StackBlitz.
- UI copy aligned with the brand voice: sentence case ("Create restock order"), dates formatted as `MMMM d, y`,
  upper-case status badges (CSS, so screen readers still read the words).

### Findings for the DF components team

- `DfPaginationRouted`: a `UrlTree` `url` throws NG04017 because the links set `queryParams`. Relative commands
  (`url: []`) are resolved from the root by the active-page check, so nested routes must pass an absolute path.
- `DfSidenavLink`: after an in-app navigation, `aria-current="page"` disappears from an active parent link (for
  example "Inventory" on `inventory/fruits`). The active class stays. Angular's `RouterLinkActive` removes
  `aria-current` because `ariaCurrentWhenActive` isn't set, which overrides the component's binding. A full page load
  is correct.

### Still open

- "Show code"/StackBlitz is still incomplete for the flow demo, which imports `../shared` (Phase 4).
- The portal logs `AbortError: Transition was skipped` when only query params or fragments change. This comes from
  `withViewTransitions` in `portal-app/app/app.config.ts`, not from the demo.

## Phase 3 — outcome

There are three demos, each with a fixed layout. They compose the `shared/` blocks and ignore the
`hideSidenav`/`showAiPanel` route data:

| Demo (`patterns/ui-shell/…`)                            | Layout                                    | Start URL for the portal iframe                        |
| ------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------ |
| `topnav-sidenav/ui-shell-topnav-sidenav.ts`             | TopNav + SideNav, no AI action (screen 1) | `demos/ui-shell-topnav-sidenav`                        |
| `topnav-sidenav-panel/ui-shell-topnav-sidenav-panel.ts` | TopNav + SideNav + AI panel (screens 2–3) | `demos/ui-shell-topnav-sidenav-panel/inventory/fruits` |
| `topnav-panel/ui-shell-topnav-panel.ts`                 | TopNav + AI panel, no SideNav (screen 4)  | `demos/ui-shell-topnav-panel/inventory/fruits/apples`  |

- Content and navigation reuse the flow: each variant's `routes.ts` re-exports `../flow/routes`, so the sidenav,
  breadcrumb, table rows and pagination all resolve. The entry keeps the exact
  `export { childRoutes } from './routes';` line that the StackBlitz service detects. Phase 5 should point each
  iframe at the start URL above.
- The AI panel starts open at `lg` and up and closed below, and the TopNav quick action toggles it. The burger is
  wired to the sidenav as in the flow.
- The demos are registered in `iframe-demo-list.json` and `portal-app/app/demos-routing.ts`.
- Checked in the browser with Playwright at 1440px and 800px: layout, sidenav and breadcrumb navigation, row → detail,
  `?page=2`, panel toggle, burger open/close, the overlay panel below `lg`, and dark mode. The only console error is the
  known `AbortError: Transition was skipped`.

### Carry over to Phase 4

- "Show code" for each variant embeds only the entry and `routes.ts`. The shared blocks and the flow pages are
  missing, so StackBlitz can't build these demos.
- `gen-demo` names files with `path/posix` `basename`. On Windows it keeps `pages\dashboard.ts` (a backslash is not a
  posix separator), while on Linux/CI it flattens the name to `dashboard.ts`, so the generated output depends on the
  OS.

### Notes

- Since the variants reuse all the flow routes, their fixed layout applies to every flow page (for example, the fruit
  detail page with a SideNav in the second variant). This is intended: the variants illustrate layouts, not the IA.
- Running the portal on a custom port from PowerShell: `npm start -- --port XXXX` loses the port, because the root
  script nests `npm run` without `--`. Use `npm run -w projects/portal/portal-app start -- --port XXXX` instead.

## Phase 4 — outcome

Registration in `iframe-demo-list.json` and `demos-routing.ts` was already done in Phases 2–3. Phase 4 makes "show
code"/StackBlitz complete and adds the package exports.

### Flat folder + shared `sourceFolder`

`patterns/ui-shell/` is now a single flat folder of 16 files. Phase 1–3 references to `shared/`, `flow/`, `flow/pages/`
and `<variant>/` are outdated.

- Entries: `ui-shell-flow.ts`, `ui-shell-topnav-sidenav.ts`, `ui-shell-topnav-sidenav-panel.ts`,
  `ui-shell-topnav-panel.ts`. Each keeps `export { childRoutes } from './routes';`.
- One `routes.ts` (former `flow/routes.ts`). The variants' one-line re-export `routes.ts` files were removed.
- Pages: `page-dashboard.ts`, `page-fruit-detail.ts`, `page-fruits.ts`, `page-inventory.ts`, `page-placeholder.ts`.
- Shared: `data.ts`, `route-data.ts`, `shell-ai-panel.ts`, `shell-sidenav.ts`, `shell-topnav.ts`, `stock-trend-chart.ts`.
- The 4 entries in `iframe-demo-list.json` set `"sourceFolder": "./patterns/ui-shell"`. Tags, class names, selectors
  and routes are unchanged.

Why: `gen-demo` only embeds files under `sourceFolder`, names them with `posix.basename`, and sets `mainImport.path` to
the entry basename. StackBlitz writes each file to `src/<name>`, so only a flat folder with the entries at its root
keeps every import valid. It also removes the Windows/Linux difference in generated names.

### Exports

`demos/package.json` `exports` is maintained by hand. The 8 `./tags/df-demo-pattern-ui-shell-*` entries (plain and
`-wrapped`) were added after the cookies entries.

### Verification

- The generated `demo-iframe.gen/df-demo-pattern-ui-shell-*.ts` files have 16 flat names, and `mainImport.path` is the
  entry basename.
- Simulated StackBlitz: each demo's files were written to `src/`, with a `main.ts` built like `DemoStackblitzService`
  (`provideRouter([...childRoutes])`). All 4 compile with `ngc` and `strictTemplates`.
- `assets/stackblitz/package.json` already provides `@angular/router` and `@design-factory/angular`.
- The 4 Phase 3 start URLs load in the portal dev server with no console errors. Sidenav navigation and row → detail
  navigation work.
- ESLint and Prettier pass on the changed files.

### Tradeoffs and follow-ups

- Every ui-shell demo's "show code" lists all 15 visible files (`routes.ts` is hidden), including the other entries.
  The tabs are alphabetical, so the entry isn't the first tab. StackBlitz opens all files.
- The cookies demo still has the subfolder problem. An upstream `gen-demo` fix would solve it for every demo: use
  posix relative paths as names, and compute `mainImport.path` relative to `sourceFolder`. The portal code tabs
  already strip `/` from names.
- The overview card thumbnail (`assets/img/patterns/overview/ui-shell.webp`) moved to Phase 5.

## Phase 5 — outcome

The examples-only **Patterns → UI Shell** page is live: `pages/patterns/ui-shell-pattern.md` (title and description)
and `pages/patterns/ui-shell-pattern/examples.md`. The page is the 8th card in `pages/patterns/overview.md`, and the
Navigation pattern now links to it (a sentence under "Provide several ways of navigation" and a "Related patterns"
card). The UI Shell page links back to Navigation the same way.

- Content: intro (regions with links to TopNav, SideNav and Drawer), an info alert about the table and chart
  placeholders, the 4 wrapped demos at the Phase 3 start URLs (`height="800"`) with one guidance line after each,
  "Related components" (breadcrumb, drawer, scrollspy, sidenav, tabset, topnav) and "Related patterns" (Navigation).
- Copy written with the `1a-brand-voice` skill. No Figma link (user decision).
- Checked in the portal dev server in light and dark mode: sidenav entry, overview card and thumbnail, the 4 iframes
  load at their URLs, cards and cross-links resolve, no console errors. Prettier passes on the changed files.

### Deviations from the plan

- No section headings around the demos: each wrapped demo already renders its `iframe-demo-list.json` title as a
  heading, so extra headings duplicated it in the scrollspy. The guidance text follows each demo, like component
  examples pages.
- `hideScrollspy: true`: with the scrollspy, the iframe is about 935px wide at a 1440px viewport, which is below the
  demos' `lg` breakpoint, so they showed the burger/overlay layout. Without it, the iframe is 1054px at 1366px and
  1128px at 1440px (desktop layout). It's still 968px at 1280px, so smaller screens see the responsive layout.

### Still open

- `assets/img/patterns/overview/ui-shell.webp` is a **temporary** 425×238 screenshot of
  `demos/ui-shell-topnav-sidenav-panel/inventory`. Replace it with a designed illustration that matches the other
  pattern thumbnails.
- The Angular dev server only serves assets that existed at startup. Restart it after adding an image.
