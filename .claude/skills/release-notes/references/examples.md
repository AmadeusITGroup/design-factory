# Worked example

This shows the full transformation from raw git history to the two release
artifacts, using real Design Factory commits.

## Input: raw `git log` slice

Range resolved as `upstream/release/21.1..upstream/main`, target version `21.2.0`:

```
d269e5725	feat(stylelint): introduce design factory stylelint plugins (#3351)
d168bc8e2	feat(sidenav): Expose component with input array for sidenav
ee1a6be42	feat(dropdown): close dropdown on item selection
ea3e35fb7	demo: converge md alerts (#3477)
c2e61afa9	feat(portal): buttongroup examples
31281f073	refactor(buttongroup): change default button group appearance from solid to outline
449bd08fc	refactor(buttongroup): move DfButtonGroup to buttongroup entrypoint and show api on portal
ea2ed3c55	feat(buttongroup): new df-button-group component
b2c6fe9c6	fix(dropdown): allows routerLink in dfDropdownItem
1b62a9037	fix(accordion): use df-disabled instead of disabled class (#3462)
0623509b7	feat(dropdown): add container input for wrapped dropdown positioning
719cc3c76	fix(dropdown): the toggle reflects its own variant pressed style
d9feebd01	chore: ngx-matomo-client angular 22 version (#3454)
e3d0b1960	fix(tabset)!: invalid text alignemnt of tab pills (#3232)
```

## Classification decisions

- `feat(buttongroup)` + the two `refactor(buttongroup)` commits → **one** ButtonGroup
  feature bullet. The refactors change user-facing behavior (default appearance,
  entrypoint), so their effect is folded into the feature description rather than
  listed separately or dropped.
- `feat(dropdown)` × 2 and `fix(dropdown)` × 2 → grouped by component. Features go
  under Features, fixes under Bug fixes.
- `feat(sidenav)`, `feat(stylelint)` → Features.
- `fix(tabset)!` → Bug fix **and** a breaking change (the `!`) → must be featured in
  the release notes' breaking-changes section even though it's a fix.
- `feat(portal)`, portal examples → **Portal Updates**.
- `chore: ngx-matomo-client angular 22 version` → **Miscellaneous** (dependency).
- `demo: converge md alerts` → **excluded** (internal, not consumer-facing).

## Intermediate: `release-notes/21.2.0.analysis.json`

The classification above is captured here first (abridged). Both outputs below are
generated from this file, not from git directly:

```json
{
  "version": "21.2.0",
  "range": "upstream/release/21.1..upstream/main",
  "depth": "code",
  "commits": [
    {
      "sha": "ea2ed3c55...",
      "short": "ea2ed3c",
      "pr": null,
      "type": "feat",
      "scope": "buttongroup",
      "component": "ButtonGroup",
      "breaking": false,
      "section": "Features",
      "summary": "new df-button-group component; default appearance is outline, API on portal",
      "migration": null,
      "snippet": "<df-button-group>\n  <button df-button>Day</button>\n</df-button-group>"
    },
    {
      "sha": "0623509b7...",
      "short": "0623509",
      "pr": null,
      "type": "feat",
      "scope": "dropdown",
      "component": "Dropdown",
      "breaking": false,
      "section": "Features",
      "summary": "add container input for Angular dropdown positioning; close on item selection",
      "migration": null,
      "snippet": null
    },
    {
      "sha": "e3d0b1960...",
      "short": "e3d0b19",
      "pr": 3232,
      "type": "fix",
      "scope": "tabset",
      "component": "Tabset",
      "breaking": true,
      "section": "Bug fixes",
      "summary": "corrected tab pill text alignment",
      "migration": "If you compensated for the old misalignment in custom styles, review tab pill layouts.",
      "snippet": null
    },
    {
      "sha": "ea3e35fb7...",
      "short": "ea3e35f",
      "pr": 3477,
      "type": "demo",
      "scope": null,
      "component": null,
      "breaking": false,
      "section": "excluded",
      "summary": "internal demo change",
      "migration": null,
      "snippet": null
    }
  ]
}
```

## Output A: `CHANGELOG.md` block (prepended)

```markdown
## [21.2.0](https://github.com/AmadeusITGroup/design-factory/tree/21.2.0) (2026-07-15)

### Features ✅

- **ButtonGroup:** add new `df-button-group` component; default appearance is now outline and the API is available on the portal ([ea2ed3c](https://github.com/AmadeusITGroup/design-factory/commit/ea2ed3c55...))
- **Dropdown:** add `container` input for Angular dropdown positioning and close the dropdown on item selection ([0623509](https://github.com/AmadeusITGroup/design-factory/commit/0623509b7...))
- **SideNav:** expose component with an input array ([d168bc8](https://github.com/AmadeusITGroup/design-factory/commit/d168bc8e2...))
- **Stylelint:** introduce Design Factory stylelint plugins ([d269e57](https://github.com/AmadeusITGroup/design-factory/commit/d269e5725...))

### Bug fixes 🐛

- **Tabset:** invalid text alignment of tab pills ([e3d0b19](https://github.com/AmadeusITGroup/design-factory/commit/e3d0b1960...))
- **Dropdown:** allow `routerLink` in `dfDropdownItem`; the toggle reflects its own variant pressed style ([b2c6fe9](https://github.com/AmadeusITGroup/design-factory/commit/b2c6fe9c6...))
- **Accordion:** use `df-disabled` instead of the `disabled` class ([1b62a90](https://github.com/AmadeusITGroup/design-factory/commit/1b62a9037...))

### Portal Updates 🌌

- ButtonGroup examples added

### Miscellaneous 🎡

- `ngx-matomo-client` updated for Angular 22 compatibility
```

(Full SHAs go in the URLs - truncated here with `...` for readability.)

## Output B: `release-notes/21.2.0.md`

Assume the user, when shown the highlight topics, chose to feature ButtonGroup and
the Dropdown `container` input, and to keep the rest brief.

````markdown
# 21.2.0

This release introduces the new ButtonGroup component and gives Dropdown more
control over positioning, alongside a set of fixes.

## ⚠️ Breaking changes

- **Tabset** - tab pill text alignment was corrected. If you relied on the previous
  (incorrect) alignment in custom styles, review your tab pill layouts.

## ✨ Highlights

- **New: ButtonGroup** - a dedicated `df-button-group` component for grouping
  related actions. The default appearance is **outline**:

  ```html
  <df-button-group>
    <button df-button>Day</button>
    <button df-button>Week</button>
    <button df-button>Month</button>
  </df-button-group>
  ```
````

See the [ButtonGroup docs](https://design-factory.amadeus.net/components/buttongroup).

- **Dropdown** - a new `container` input lets you control where an Angular dropdown
  is positioned (for example, attaching it to `body` to escape overflow clipping).
  Dropdowns now also close automatically when an item is selected.

## Other changes

- **SideNav** can now be configured with an input array.
- New Design Factory **stylelint** plugins are available.
- **Dropdown** allows `routerLink` in `dfDropdownItem`; pressed style now reflects
  the toggle's own variant.
- **Accordion** uses `df-disabled` instead of the `disabled` class.

```

Note what changed between the two outputs: the release notes drop all SHAs, promote
the `!` fix into a clearly-explained breaking change with migration guidance, add a
usage snippet for the headline feature, link to docs instead of commits, and demote
the long tail into a compact "Other changes" list.
```

## House-style reference: a real GitHub release body (22.0.0)

This is an actual maintainer-published DF release body. Mirror its **voice and
shape** for `release-notes/<version>.md` (not the CHANGELOG): warm enthusiastic
Overview with a headline `!`/`🔥`, a concrete migration command, a condensed
Deprecations paragraph, terse one-line component highlights each ending in "Check
the documentation", and code blocks reserved for the migration command and tooling
config - never one snippet per component.

```markdown
## Overview

This release officially supports Angular 22! 🔥

It comes with an expansion of the next-gen @design-factory/angular component library which now include Accordion, Alert, Button, ButtonGroup, Dropdown and Tooltip.

You may migrate your application to use those components using our new migration schematics.
For example for the Accordion, after installing version 22.0.0-next.0, you may launch the command `ng generate @design-factory/angular:migrate-accordion` and run the `.df-migration/prompt.md` with your favourite AI for a smooth migration!

## ⚠️ Breaking Changes

- **legacy SideNav removed** - the old @design-factory/design-factory SideNav (module, services, dfSideNav\* directives and styles) have been removed, following their deprecation in version 21. Migrate to the new SideNav from @design-factory/angular.
- **DfTitleTruncateDirective removed** - use the bootstrap class `text-truncate` or CSS property `text-overflow: ellipsis` instead.
- **SideNav responsive behavior** - a minimized sidebar is now hidden below the lg breakpoint (previously visible from md) and its minimized width is aligned to 80px, with Bootstrap button/input-group classes replaced by dfIconButton.
- **Drawer: duplicate sizeChange output removed** - bind to the size signal/binding instead of (sizeChange).
- **TopNav: navigation links only on the mirror nav** - the secondaryNavStyle input was removed, and mainNavStyle is ignored when any navigation link is present.
- **Forms: warning validation state removed** - only error validation feedback is supported. Remove any warning states or write your own styles.
- **Tokens & Styles:**
  - The page-background token was renamed - update usages of `--df-color-inert-neutral-pageBackground` to `--df-color-inert-neutral-main-pageBackground` (SCSS: `$df-color-inert-neutral-main-pageBackground`).
  - The default fallback font-family changed from the generic sans-serif to Arial.
  - Popup containers use borders instead of only shadows for accessibility reasons, especially on dark mode.
  - Tabset: tab-pill nav-link reverted from display:flex to display:block to correct text alignment.

## Deprecations

The legacy ng-bootstrap or css-class-based Accordion, Alert, Button, ButtonGroup, Dropdown and Tooltip are deprecated in favor of their Design Factory replacements. Their support will be removed in version 24.

## ✨ Highlights

### Angular 22

Design Factory is built and tested against Angular v22.
OnPush is now the default change detection strategy for Angular applications and all Design Factory components respect this default.
Angular Signal Forms are now also stable, and we have updated our form examples to showcase its usage.

### New stable components (@design-factory/angular)

Each component lives in its own secondary entry point, e.g. @design-factory/angular/button.

- **Accordion** - <df-accordion> with projected items, interactive headers, sizes and an optional single-select (radio-style) variant. [Check the documentation](https://design-factory.amadeus.net/components/accordion)
- **Alert** - <df-alert> with type, size, and dismissible/expandable behavior. It sets appropriate ARIA roles automatically and no longer applies outer spacing. [Check the documentation](https://design-factory.amadeus.net/components/alert)
- **Button** - dfButton / dfIconButton style a <button> or <a> as a Design Factory button, with appearance, size, icon and icon-only support. [Check the documentation](https://design-factory.amadeus.net/components/button)
- **ButtonGroup** - <df-button-group> groups related buttons; the default appearance is outline. [Check the documentation](https://design-factory.amadeus.net/components/buttongroup)
- **Dropdown** - Use <df-dropdown> for the menu content and connect it to a native button with [dfDropdownToggle]. Use button[dfDropdownItem] for commands and a[dfDropdownItem] for navigation items. [Check the documentation](https://design-factory.amadeus.net/components/dropdown)
- **Tooltip** - Add the dfTooltip directive to a focusable element and pass the tooltip content as its value. [Check the documentation](https://design-factory.amadeus.net/components/tooltip)

### Automated migration to the new components

A `ng generate` migration rewrites legacy ng-bootstrap or css-class-based Accordion, Alert, Button, Dropdown and Tooltip usage to the equivalents, and can run across every project in a workspace.

For example for the Accordion, after installing version 22.0.0-next.0, you may launch the command `ng generate @design-factory/angular:migrate-accordion` and run the `.df-migration/prompt.md` with your favourite AI for a smooth migration!

### Tooling

A new @design-factory/stylelint-plugins package ships a df-token-validation rule that flags invalid Design Factory token usage. We recommend the following stylelint config:

<stylelint config block here>

Per-package .ai/ documentation bundles are published for AI coding assistants, with an update-ai-rules migration to wire them into your project.

@design-factory/design-factory now exposes tree-shakeable per-component entry points (e.g. @design-factory/design-factory/alert); the catch-all DfModule is deprecated.

## Other changes

- Amadeus logo gains a color input (main / alt) to pick the logo color from theme tokens.
- New tokens have been added for Data Visualization purposes. [Check the documentation](https://design-factory.amadeus.net/foundations/colors)
```
