# Button Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-button` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy buttons are plain `button` or `a` elements styled with Bootstrap and legacy Design Factory classes:

- `btn`
- `btn-primary`
- `btn-outline-primary`
- `btn-neutral`
- `btn-outline-neutral`
- `btn-danger`
- `btn-outline-danger`
- `btn-link`
- `btn-sm`
- `btn-lg`
- `df-btn-tertiary`
- `df-btn-transparent`
- `df-btn-icononly`
- `df-btn-primary-mirror`
- `df-btn-outline-primary-mirror`
- `df-btn-neutral-mirror`
- `df-btn-outline-neutral-mirror`
- `df-btn-danger-mirror`
- `df-btn-outline-danger-mirror`

Some Bootstrap button-like patterns are not migrated deterministically, including dropdown toggles, unsupported button
group children, and radio/checkbox `btn-check` patterns.

## New API

New buttons use standalone exports from `@design-factory/angular/button`:

```ts
import { DfButton, DfIconButton } from '@design-factory/angular/button';
```

Supported directives:

- `button[dfButton]`
- `a[dfButton]`
- `button[dfIconButton]`
- `a[dfIconButton]`

Supported visual inputs:

- `variant`: `primary`, `neutral`, `danger`
- `appearance`: `solid`, `outline`, `text`
- `size`: `sm`, `md`, `lg`
- `transparent`
- `mirror`

Native `button` hosts default to `type="button"`. Preserve explicit non-default types such as `type="submit"`.

`dfIconButton` does not project content. Put migrated CSS icon classes on the `button` or `a` host. For SVG icons,
pass `SafeHtml` to the `icon` input.

## Deterministic Schematic Changes

The schematic handles static legacy button classes when the host is `button` or `a` and exact static class `btn` is
present.

It can:

- add `dfButton` or `dfIconButton`;
- convert supported static variant, appearance, size, transparent, mirror, and icon-only classes;
- migrate legacy `a.df-link-icononly` to `a[dfIconButton]` and map `df-link-sm` or `df-link-lg` to `size` when present;
- move a single static projected icon element class to the host for simple icon-only buttons;
- keep complex projected icon-only content in place while still migrating the host;
- remove `type="button"` from `button` hosts;
- preserve `type="submit"` and other non-default button types;
- preserve unrelated user classes;
- migrate supported buttons inside legacy button groups so `migrate-buttongroup` can convert the container in a later
  pass;
- add standalone imports;
- add TODO comments for review, skipped patterns, and dynamic legacy class logic.

The schematic intentionally ignores already migrated button directives.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

Some button TODO sections explicitly say to leave a pattern unchanged during the AI-assisted pass. Those instructions
override the general `[human]` rule because the behavior belongs to another component migration or changes host
semantics too much for a safe button-only pass.

### `button.review`

The button was migrated automatically. Verify behavior and visual appearance.

Keep or remove this TODO based on review. If no behavior issue is found, remove it.

Pay attention to custom classes preserved by the schematic. A class that previously relied on `.btn` may need a local
CSS adjustment after `.btn` is removed.

### `button.style`

The schematic found a CSS or SCSS selector that references legacy Bootstrap or Design Factory button classes. These
classes can also occur in dropdowns, button groups, selectable controls, and other patterns intentionally skipped by the
button migration.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

Component-specific mapping:

| Legacy selector                                                                                     | New selector or API                                         | Notes                                                                                                           |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `.btn`                                                                                              | `.df-btn` / `dfButton`                                      | The new class remains on the original `button` or `a` host.                                                     |
| `.btn-primary`, `.btn-neutral`, `.btn-danger`                                                       | `.df-btn.df-btn-solid.df-btn-{variant}` / `variant`         | Solid is the default appearance.                                                                                |
| `.btn-outline-primary`, `.btn-outline-neutral`, `.btn-outline-danger`                               | `.df-btn.df-btn-outline.df-btn-{variant}` / `appearance`    | Prefer `variant` plus `appearance="outline"`.                                                                   |
| `.df-btn-tertiary`                                                                                  | `.df-btn-text` / `appearance="text"`                        | The new API calls the tertiary visual treatment `text`.                                                         |
| `.btn-sm`, `.btn-lg`                                                                                | `.df-btn-sm`, `.df-btn-lg` / `size`                         | Prefer the `size` input.                                                                                        |
| `.df-btn-transparent`                                                                               | `.df-btn-transparent` / `transparent`                       | The class is now controlled by the `transparent` input and only applies to outline or text buttons.             |
| `.df-btn-icononly`                                                                                  | `.df-btn-icononly` / `dfIconButton`                         | Use the icon-only directive and keep icon classes plus an accessible name on the host.                          |
| `.df-btn-*-mirror`, `.df-btn-outline-*-mirror`                                                      | `.df-btn-mirror` plus variant/appearance classes / `mirror` | Mirror is now independent component state rather than part of a combined legacy class name.                     |
| `.btn-success`, `.btn-info`, `.btn-warning`, `.btn-tip`, `.btn-chromatic1`, `.btn-chromatic2`, etc. | No deterministic replacement                                | Supported variants are `primary`, `neutral`, and `danger`; semantic intent must determine any manual mapping.   |
| `.btn-link`                                                                                         | No supported direct replacement                             | `appearance="text"` may be visually close, but link behavior and semantics must be reviewed.                    |
| `.btn:hover`, `.btn:active`, `.btn:focus`, `.btn:disabled`                                          | `.df-btn` with the equivalent pseudo-class                  | The host remains the interactive element, but token-driven new states may make the customization obsolete.      |
| `.btn-check`, `.btn-group`, `.btn-group-vertical`, `.btn-toolbar`                                   | Out of scope for the button migration                       | These patterns have selection or group behavior and are intentionally not treated as ordinary migrated buttons. |

### `button.unsupported-static-classes`

The element has exact static `btn` but the deterministic schematic could not map the static legacy classes.

Do not resolve this TODO in the AI-assisted pass. Preserve the TODO and leave the markup unchanged unless the user
explicitly asks to map the unsupported visual style manually.

Buttons with only the base `btn` class and dynamic supported legacy visual classes, such as `[class.btn-primary]`, are
reported as `button.dynamic-legacy-class` instead of `button.unsupported-static-classes`.

Common cases:

- `btn-success`
- `btn-info`
- `btn-warning`
- `btn-secondary`
- `btn-light`
- `btn-dark`
  For unsupported color variants, prefer migrating the structural button API and mapping to the closest supported new
  variant only when the semantic intent is clear. Supported variants are `primary`, `neutral`, and `danger`.

If the old color was purely decorative or ambiguous, keep the migration local and leave a review note rather than
inventing behavior.

### `button.dropdown-pattern`

The button is part of a legacy dropdown pattern. Leave it for the dropdown migration unless the user explicitly asks to
handle dropdowns now.

When `migrate-dropdown` converts the toggle successfully, it removes this resolved TODO automatically. Unsupported
dropdown structures keep the TODO for follow-up.

Common detected patterns:

- dropdown toggles, such as `ngbDropdownToggle`, `dropdownToggle`, `dropdown-toggle`, or `dropdown-toggle-split`;
- dropdown item buttons such as `ngbDropdownItem` or `dropdown-item`.

Regular buttons inside dropdown containers are still handled by the button migration unless the button itself is a
dropdown toggle or item.

Do not blindly remove dropdown classes or directives. Preserve dropdown behavior, IDs used by menus, and test selectors.

### `button.link-pattern`

The button uses legacy `btn-link` styling.

The closest new API is probably `appearance="text"`, but `btn-link` is no longer supported by DF.
Do not resolve this TODO in the AI-assisted pass. Preserve the TODO and leave the button unchanged unless the user
explicitly asks to handle `btn-link` manually.

### `button.card-pattern`

The button is used as a selectable card or card-like control and was skipped by the deterministic migration.

Do not blindly remove `card` classes or custom selectable-card directives. Check whether this should remain custom card
markup, use a future card migration, or use a button directive only for keyboard/interaction behavior.

### `button.non-native-icon-only-pattern`

The element uses legacy icon-only button classes on a non-native host such as `span`.

Do not resolve this TODO in the AI-assisted pass. Preserve the TODO and leave the markup unchanged unless the user
explicitly asks to handle this pattern manually.

A non-native host may be purely decorative today, while a native button becomes focusable and clickable. Removing legacy
button classes can also change visual styling without proving intent.

### `button.projected-icon-only-content`

The legacy icon-only button projects content, but the new `dfIconButton` ignores projected content.

The deterministic schematic migrates the host to `dfIconButton` even when projected content is complex. It only removes
projected content for the safe case where the content is one static `span`, `i`, or `df-icon` element with a static
`class`. For this TODO, inspect the remaining projected content and migrate it only when intent is clear:

- move static icon classes to the `button` or `a` host;
- remove the projected icon element only if it has no behavior or meaningful attributes;
- convert projected visually-hidden label text to `aria-label` or `[attr.aria-label]` when the value is clear;
- preserve dynamic icon logic by moving it to host class bindings when straightforward;
- leave the TODO in place when there are multiple children, conditional content, events, directives, or unclear visual
  logic.

### `button.icon-only-accessible-name`

Verify that the icon-only button has the correct accessible name.

This TODO is marked `[human]`. AI may add or adjust an accessible name when the intent is clear from nearby text, a
projected visually-hidden label, icon class names, click handlers, or component context, but the TODO must remain for
human review. Leave the markup unchanged when the label would be a guess.

### `button.non-native-button-pattern`

The element uses legacy button classes on a non-native host such as `span`.

Do not resolve this TODO in the AI-assisted pass. Preserve the TODO and leave the markup unchanged unless the user
explicitly asks to handle this pattern manually.

Changing the host to a native button can alter layout, focus behavior, keyboard behavior, form behavior, and
accessibility semantics. Removing legacy button classes can also change visual styling without proving intent.

### `button.trigger-click-pattern`

The element uses `dfTriggerClick` with legacy button-like markup.

Do not resolve this TODO in the AI-assisted pass. Preserve the TODO and leave the markup unchanged unless the user
explicitly asks to handle this pattern manually.

`dfTriggerClick` often delegates interaction to another control, such as a hidden file input. Replacing it with a native
button and direct click handler changes behavior and must be reviewed manually.

### `button.dynamic-class`

Dynamic button classes were detected on a legacy-looking button.

This TODO is emitted only when the element has exact static `btn` with a generic class expression, or explicit dynamic
legacy button class bindings. It is not emitted for non-button class bindings such as icon or state classes, and it is
not emitted when the element already has a hard-stop TODO, such as `button.unsupported-static-classes`,
`button.card-pattern`, `button.dropdown-pattern`, `button.link-pattern`, `button.non-native-button-pattern`,
`button.non-native-icon-only-pattern`, or `button.trigger-click-pattern`.

Arbitrary dynamic-class buttons without legacy button evidence should not be migrated.

Inspect `[class]`, `[ngClass]`, and class binding expressions. Convert legacy button styling to new inputs only when the
expression is clear.

### `button.dynamic-legacy-class`

An explicit dynamic legacy button class binding was detected, for example `[class.btn-lg]` or
`[class.btn-primary]`.

Convert to input logic when possible:

- `[class.btn-lg]="large"` -> `[size]="large ? 'lg' : 'md'"`
- `[class.btn-sm]="small"` -> `[size]="small ? 'sm' : 'md'"`
- `[class.df-btn-tertiary]="text"` -> `[appearance]="text ? 'text' : defaultAppearance"` where `defaultAppearance`
  preserves the existing static style, such as `solid` or `outline`
- `[class.df-btn-transparent]="transparent"` -> `[transparent]="transparent"`
- `[class.df-btn-primary-mirror]="mirror"` -> `[mirror]="mirror"` and keep/default `variant="primary"`

Static `df-btn-tertiary` maps to `appearance="text"` even when the variant or mirror styling comes from dynamic legacy
classes. Preserve `appearance="text"` in cases such as:

```html
<button dfIconButton variant="neutral" appearance="text" [mirror]="!light" size="sm" class="fa-xmark"></button>
```

When multiple dynamic legacy classes can conflict, prefer a small TypeScript helper that returns a typed value for
`variant`, `appearance`, or `size`.

### `button.indirect-component-imports`

The component needs one or more DF button imports, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add the required imports, such as `DfButton` or `DfIconButton`, only when
the shape is clear. If the imports value is computed, shared, or otherwise ambiguous, preserve the TODO for human
review.

## Links

For `a.btn.disabled` legacy links, prefer `a dfButton disabled` when the anchor should behave as a disabled button.
Clean up stale `disabled` class, `aria-disabled`, or `tabindex` only when the new directive now owns the behavior and no
custom logic relies on those attributes.

Legacy icon-only links with `df-link-icononly` are migrated to `a[dfIconButton]`. When `df-link-sm` or `df-link-lg` is
present, the schematic converts it to `size="sm"` or `size="lg"`. The migrated anchor also gets
`variant="neutral"` and `appearance="text"` to preserve the legacy icon-link visual semantics.

Preserve `href`, `routerLink`, query params, targets, rel attributes, click handlers, and test selectors.

## Configuration Migration

Configuration migration is out of scope for this component migration. Do not migrate global or shared button styling,
theme configuration, or wrapper defaults unless the user explicitly asks for configuration migration.

## Validation

After AI-assisted button migration:

1. Confirm no unexpected legacy `btn` button usages remain for the selected scope.
2. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
3. Run visual or e2e checks for links, disabled states, dropdowns, button groups, icon-only buttons, and dynamic class
   logic.
4. Ask the user before running broad or expensive validation commands if the right command is unclear.
