# Dropdown Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-dropdown` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy dropdowns are based on `NgbDropdown` / `NgbDropdownModule` from `@ng-bootstrap/ng-bootstrap/dropdown` or
`@ng-bootstrap/ng-bootstrap`.

Common legacy template pieces:

- `ngbDropdown`
- `ngbDropdownToggle`
- `ngbDropdownAnchor`
- `ngbDropdownMenu`
- `ngbDropdownItem`
- `NgbDropdownButtonItem` in standalone imports
- `placement`
- `open`
- `openChange`
- `autoClose`
- `container`
- `display`
- `dropdownClass`
- `popperOptions`
- `#dropdown="ngbDropdown"`

## New API

New dropdowns use standalone imports from `@design-factory/angular/dropdown`.

Common template form:

```html
<button [dfDropdownToggle]="menu" appearance="outline">Actions</button>
<df-dropdown #menu placement="bottom-start bottom-end top-start top-end">
  <button dfDropdownItem>Action</button>
  <a dfDropdownItem href="/details">Details</a>
</df-dropdown>
```

Separator content is outside the dropdown migration's ownership. Legacy `<hr>` elements and existing
`<df-separator>` elements are recognized as valid menu content but are left unchanged. Run the separator migration
separately to convert legacy dividers and add `DfSeparator` imports.

Set the dropdown `role` when its content follows an ARIA popup pattern. It controls the popup role and the toggle's
`aria-haspopup`; dropdown items automatically receive `menuitem`, `option`, or `treeitem` for `menu`, `listbox`, or
`tree`. Review the required structure and states for the chosen pattern.

## Deterministic Schematic Changes

The schematic handles these changes when syntax is local and unambiguous:

- wrappers with one `ngbDropdownToggle`, one `ngbDropdownMenu`, and no anchor, split, nested-dropdown, or datepicker
  menu pattern
- `ngbDropdownToggle` -> `[dfDropdownToggle]="menuRef"`
- `ngbDropdownMenu` host element -> `<df-dropdown #menuRef>`
- `ngbDropdownItem` -> `dfDropdownItem` on `button` and `a` hosts
- static `dropdown-item` class removal on migrated items
- static `active` item class -> `active`
- `[class.active]` -> `[active]`
- separator content such as `<hr class="dropdown-divider">` and `<df-separator>` is preserved unchanged
- `placement` moved from wrapper to `df-dropdown`, with legacy `left` / `right` mapped to `start` / `end`
- legacy corner placement names such as `bottom-right` -> `bottom-end`
- static `auto` placements are preserved, for example `bottom-right auto` -> `bottom-end auto`
- `container` moved from wrapper to `df-dropdown`
- `dropdown-menu-right` / `dropdown-menu-end` class on the menu infers `placement="bottom-end bottom-start top-end top-start"` on `<df-dropdown>` when the wrapper has no explicit `placement`
- `aria-labelledby` removed from the `ngbDropdownMenu` host element during conversion to `<df-dropdown>`
- `[open]` -> `[opened]`
- `(openChange)` -> `(openedChange)`
- static dropdown menu size classes -> `size="sm"` / `size="lg"`
- `#dropdown="ngbDropdown"` template references moved to `<df-dropdown #dropdown>` when the dropdown is otherwise
  migratable
- supported legacy toggle button visual classes -> dropdown toggle visual inputs
- pre-existing `dfButton` attributes removed from migrated dropdown toggles, while existing visual inputs such as
  `appearance`, `variant`, and `size` are preserved
- resolved `button.dropdown-pattern` TODOs removed from toggles that are migrated successfully
- dropdown wrappers with legacy `.btn-group` classes are still migrated when the toggle itself is not a true split
  toggle; run `migrate-buttongroup` afterwards when the dropdown belongs to a larger button group
- standalone `DfDropdown`, `DfDropdownToggle`, `DfDropdownItemButton`, and `DfDropdownItemLink` imports where needed
- direct standalone `NgbDropdown*` imports, including `NgbDropdownButtonItem`, removed when no legacy dropdown template
  remains in the component scope
- TODO comments for dynamic toggle button class logic
- TODO comments for cases that need review or AI/manual migration

Do not repeat these changes unless the schematic missed a local occurrence.

The schematic keeps the old wrapper element as a plain layout container. This preserves layout utility classes such as
`d-inline-block`, spacing, and width classes.

During AI-assisted cleanup, remove that wrapper only when it is empty or trivial and the DOM change is clearly harmless.
Keep it when it carries layout classes, ids, QA attributes, structural context, component CSS hooks, or anything whose
placement on the toggle button would not be equivalent.

When a migrated dropdown is part of a legacy button group, leave the button group container for `migrate-buttongroup`.
That later pass can convert the container and move migrated `<df-dropdown>` menus into the documented composition.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

### `dropdown.review`

The dropdown was migrated automatically. Verify behavior and visual appearance.

Keep or remove this TODO based on review. If no behavior issue is found, remove it.

### `dropdown.style`

The schematic found a CSS or SCSS selector that references legacy dropdown classes or Angular attributes. These names
may also be used by an ng-bootstrap typeahead, an unmigrated dropdown, or unrelated Bootstrap markup.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

Component-specific mapping:

| Legacy selector                                                                                 | New selector or API                | Notes                                                                                                                                 |
| ----------------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `.dropdown` / `[ngbDropdown]`                                                                   | No direct replacement              | The old wrapper remains as a plain layout container after deterministic migration. Keep wrapper layout styles only when still needed. |
| `.dropup`, `.dropend`, `.dropstart`, `.dropdown-center`, `.dropup-center`                       | `placement`                        | Prefer the dropdown placement API instead of retaining directional wrapper classes.                                                   |
| `.dropdown-menu` / `[ngbDropdownMenu]`                                                          | `df-dropdown-window.df-dropdown`   | The menu is rendered in a generated window outside its host; component-scoped and ancestor selectors may no longer reach it.          |
| `.dropdown-item` / `[ngbDropdownItem]`                                                          | `.df-dropdown-item`                | Applied by `dfDropdownItem`; active state becomes `.df-active` and is controlled by the `active` input.                               |
| `.dropdown-header`, `.dropdown-item-text`                                                       | No specialized replacement         | Preserve the content structure and use an application class only when its distinct presentation is still required.                    |
| `.dropdown-toggle` / `[ngbDropdownToggle]`                                                      | `.df-dropdown-toggle`              | Applied by `[dfDropdownToggle]`; the toggle remains a button host but now uses the Angular button styles.                             |
| `[ngbDropdownAnchor]`                                                                           | No direct replacement              | The new dropdown requires a supported toggle; custom anchor relationships need structural review.                                     |
| `.dropdown-toggle::after`                                                                       | No direct replacement              | The new toggle renders a real `df-icon`. Use `iconOnly` to hide it; rewrite custom chevron styling only when still required.          |
| `.dropdown-menu-*-start`, `.dropdown-menu-*-end`, `.dropdown-menu-left`, `.dropdown-menu-right` | `placement`                        | Responsive or directional menu alignment must be represented through supported placements or application layout.                      |
| `.dropdown-menu-dark`                                                                           | No direct replacement              | The new dropdown has one token-driven theme.                                                                                          |
| `.dropdown-menu-sm`, `.df-dropdown-menu-sm`                                                     | `size="sm"` / `.df-dropdown-sm`    | Prefer the `size` input on `df-dropdown`.                                                                                             |
| `.dropdown-menu-lg`, `.df-dropdown-menu-lg`                                                     | `size="lg"` / `.df-dropdown-lg`    | Prefer the `size` input on `df-dropdown`.                                                                                             |
| `.dropdown-divider`                                                                             | `<df-separator>` / `.df-separator` | Run `migrate-separator`; dropdown migration intentionally preserves divider markup.                                                   |
| `.dropdown-toggle-split`, `.df-dropdown-split`                                                  | No deterministic replacement       | Rebuild supported split buttons with the current dropdown and button-group APIs.                                                      |
| `.df-standalone-dropdown-toggle`                                                                | `iconOnly` where appropriate       | Standalone text toggles have no direct equivalent.                                                                                    |

### `dropdown.structure`

The dropdown was left in legacy markup because it is not a supported one-toggle/one-menu pattern.
Adjacent TODOs usually name the unsupported feature, such as anchor, split button, datepicker, or programmatic API. When
there is no more specific adjacent TODO, inspect for missing toggles, missing menus, multiple toggles or menus, nested
dropdowns, or empty menu content.

Rebuild the dropdown using `[dfDropdownToggle]` and `<df-dropdown>` only when the behavior is clear. Keep the `[human]`
TODO after the conversion so the structure can be reviewed.

### `dropdown.dynamic-toggle-class`

Dynamic dropdown toggle classes were detected on a legacy-looking toggle.

This TODO is emitted only when the toggle has explicit dynamic legacy button class bindings, or when a generic `class`
or `ngClass` expression appears on a toggle that also has exact static `btn` evidence. It is not emitted for unrelated
class bindings such as spacing, icon, state, or layout classes.

Inspect `[class]`, `[ngClass]`, and class binding expressions. Convert legacy button styling to dropdown toggle inputs
only when the expression is clear:

- `[class.btn-lg]="large"` -> `[size]="large ? 'lg' : 'md'"`
- `[class.btn-sm]="small"` -> `[size]="small ? 'sm' : 'md'"`
- `[class.df-btn-tertiary]="text"` -> `[appearance]="text ? 'text' : defaultAppearance"` where `defaultAppearance`
  preserves the existing static style, such as `solid` or `outline`
- `[class.df-btn-transparent]="transparent"` -> `[transparent]="transparent"`
- `[class.df-btn-primary-mirror]="mirror"` -> `[mirror]="mirror"` and keep/default `variant="primary"`

When multiple dynamic legacy classes can conflict, prefer a small TypeScript helper that returns a typed value for
`variant`, `appearance`, or `size`.

Variant class bindings such as `btn-primary`, `btn-neutral`, `btn-danger`, and their `btn-outline-*` counterparts
almost always appear as mutually exclusive groups (e.g. `[class.btn-primary]="p"` alongside
`[class.btn-neutral]="!p"`). A single binding cannot be converted in isolation. When variant classes are involved,
always use a TypeScript helper that returns a typed `variant` and `appearance` value based on the full expression.

### `dropdown.auto-close`

Legacy `autoClose` behavior was not migrated.

The new dropdown has fixed outside-click dismissal behavior. Verify whether the old `inside`, `outside`, `false`, or
dynamic value still matters. Keep the `[human]` TODO for review after any related cleanup.

### `dropdown.anchor`

`ngbDropdownAnchor` is not supported by the new dropdown API.

Rebuild the anchor/toggle relationship only when the behavior is clear, using a supported toggle or another overlay
component. The new API expects a button with `[dfDropdownToggle]="menu"`. Keep the `[human]` TODO after any conversion.

### `dropdown.split`

Split dropdown button structure was not migrated.

This TODO is for true split toggles, such as `dropdown-toggle-split` or `df-dropdown-split`, where a primary action
button and a separate dropdown toggle form one compound control. A wrapper `btn-group` class by itself is not a split
button.

Rebuild using `DfButtonGroup` (`@design-factory/angular/buttongroup`) and `DfButton`
(`@design-factory/angular/button`) together with the existing dropdown imports only when the behavior is clear:

```html
<df-button-group aria-label="...">
  <button dfButton>Primary action</button>
  <button [dfDropdownToggle]="menu" aria-label="More options"></button>
</df-button-group>
<df-dropdown #menu> ... </df-dropdown>
```

Place `<df-dropdown>` as a sibling after `<df-button-group>`, not inside it. The chevron toggle button carries no
visible text, so `aria-label` is required on that button. Add `aria-label` to `<df-button-group>` for the accessible
group name. Keep the `[human]` TODO after any conversion.

### `dropdown.datepicker`

The dropdown menu contains an ng-bootstrap datepicker, which is not supported by the new dropdown API.

Rebuild it with a datepicker component or another dedicated overlay. Legacy datepicker dropdowns often use custom
anchoring, refs, open/close calls, and focus handling that should not be migrated as a regular menu. Keep the `[human]`
TODO after any conversion.

### `dropdown.rich-menu`

The dropdown menu contains non-item content such as forms, filters, or arbitrary layout.

This pattern is not supported by the new dropdown API and will not be supported in future versions. Rebuild the content
with supported dropdown items, or use another overlay component such as a popover or dialog. Keep the `[human]` TODO for
review after any conversion.

### `dropdown.custom-positioning`

Legacy positioning configuration was not fully migrated.

Review `display`, `popperOptions`, `dropdownClass`, and dynamic `placement` values. Keep intentional `auto`
placements. `container` is migrated to `df-dropdown`. Convert old `left` / `right` values to `start` / `end` when
they still exist in expressions. Keep the `[human]` TODO for review after any related cleanup.

### `dropdown.custom-menu-classes`

The legacy menu had custom classes.

The new menu content is rendered in an overlay window, so classes left on `<df-dropdown>` may not style the rendered
overlay. Replace the styling with supported inputs or updated CSS only when the styling intent is clear. Keep the
`[human]` TODO for review after any related cleanup.

### `dropdown.unsupported-item-host`

`ngbDropdownItem` was used on a host other than `button` or `a`.

Convert the item to a supported host only when semantics are clear, or rebuild the content if it is not a menu item.
Keep the `[human]` TODO after any conversion.

### `dropdown.icon-only-accessible-name`

An icon-only dropdown toggle needs an accessible name.

Add `aria-label`, `aria-labelledby`, or the project-standard equivalent after verifying the visible context. Keep the
`[human]` TODO after any conversion.

### `dropdown.btn-link-toggle`

The legacy toggle used `btn-link`.

There is no deterministic dropdown visual equivalent. Verify and choose the intended button appearance only when the
intent is clear. Keep the `[human]` TODO after any conversion.

### `dropdown.programmatic-api`

Programmatic `NgbDropdown` API usage was not migrated.

The schematic preserves simple template-reference names by moving `#dropdown="ngbDropdown"` to `<df-dropdown
#dropdown>` when the dropdown is otherwise migratable. Calls to `open()`, `close()`, `toggle()`, and `isOpen()` are
available on the new component, but TypeScript queries and imports are not equivalent.

Replace `ViewChild(NgbDropdown)`, `ViewChildren(NgbDropdown)`, typed `NgbDropdown` parameters, and any private legacy
usage such as `_nativeElement` with the new API manually. Keep the `[human]` TODO after any conversion.

### `dropdown.legacy-import`

A legacy dropdown import remains after deterministic migration.

Legacy modules such as `NgbDropdownModule` are intentionally kept for second-pass verification. Remove legacy imports
only after no legacy dropdown APIs remain.

### `dropdown.indirect-component-imports`

The component needs new DF dropdown imports, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add the required standalone imports to the actual imports list only when the
shape is clear.

## Configuration Migration

Legacy `NgbDropdownConfig` is not supported anymore and is marked with `TODO(df-migration dropdown.config)` for human
review.

Do not migrate it automatically. `DfDropdown` currently has no `provideDfDropdownConfig()` equivalent, so review legacy
defaults manually and decide whether they should become local dropdown inputs or application-specific cleanup.

## Validation

After AI-assisted dropdown migration:

1. Confirm no unexpected `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`, `ngbDropdownItem`, `NgbDropdown`,
   `NgbDropdownButtonItem`, or `NgbDropdownModule` usages remain in app code.
2. Confirm every migrated toggle points to the intended `df-dropdown` reference.
3. Run the separator migration separately when dropdown menus still contain legacy `<hr>` divider markup.
4. Confirm dynamic `placement` values use supported new placements and preserve intentional `auto` values.
5. Verify dynamic toggle button class logic.
6. Verify icon-only and split-button accessible names.
7. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
8. Run visual or e2e checks for menus with custom classes, rich content, custom positioning, or programmatic control.
9. Ask the user before running broad or expensive validation commands if the right command is unclear.
