# Placeholder migration guide

Run `ng generate @design-factory/angular:migrate-placeholder --project <project>`.
Use `--scan` to count usages without changing files, or `--all` for every migratable project.

This migration handles CSS loading placeholders. Native input `placeholder` attributes and Angular `@placeholder`
blocks are unrelated and stay unchanged.

## Legacy and new API

```html
<div class="placeholder-glow">
  <span class="placeholder col-6"></span>
</div>
```

```ts
import { DfSkeleton } from '@design-factory/angular/skeleton';
```

```html
<div>
  <df-skeleton class="col-6" />
</div>
```

`DfSkeleton` supports `variant="text|circle|rectangle|form-field|button"`, CSS `width` and `height`, text `rows`, and
`animated`. Animation defaults to true and respects reduced motion. For `form-field` and `button`, `height` also accepts
`sm`, `md`, and `lg`. Skeletons are decorative and hidden from assistive technologies.

The application still owns loading conditions, loops, layout, busy state, announcements and focus.

## Deterministic changes

- Replace empty static `span.placeholder`, `div.placeholder`, `button.placeholder` and `input.placeholder` elements
  with self-closing `df-skeleton` tags.
- Use `variant="button"` for buttons and `variant="form-field"` for inputs. Remove native `type`, `disabled`,
  `readonly`, `tabindex`, `role`, `aria-disabled`, input placeholder text and static DF button directives, and remove
  Bootstrap button/form-control styling and the `disabled` class.
- Map `btn-sm`/`btn-lg` and `form-control-sm`/`form-control-lg` to the corresponding `height` size when no explicit
  height takes precedence. Native control variants take precedence over roundness classes.
- Preserve Angular control flow, structural directives, IDs, QA attributes and unrelated attributes/classes.
- Preserve grid column classes, including responsive and automatic columns, without converting them to percentage inputs.
- Map `w-25|50|75|100|auto` to `width`. Omit `width="100%"` for text, rectangle and form-field skeletons unless a
  preserved grid class could override that width. Preserve it for circle and button variants, whose default widths differ.
- Move inline CSS `width` and `height`, and `h-25|50|75|100|auto`, to inputs. Preserve other inline declarations.
  Bootstrap's important width/height utilities take precedence over ordinary inline sizes; inline width takes
  precedence over `col-*`.
- Use `variant="circle"` for `rounded-circle`, `variant="button"` for `rounded-pill`, and `variant="rectangle"` for
  other explicitly sized heights. Other placeholders use text.
- Preserve text height modifiers as `0.6em` (`placeholder-xs`), `0.8em` (`placeholder-sm`) and `1.2em` (`placeholder-lg`)
  when no explicit height or shape takes precedence.
- Remove display utilities such as `d-flex`, `d-inline-flex` and `d-block` from converted placeholders and let the
  skeleton control its display. Keep `d-none` and its companion responsive display classes together to preserve
  visibility. Display classes on surrounding layout wrappers stay unchanged.
- Enable animation under static glow/wave wrappers. Add `[animated]="false"` for static unwrapped placeholders.
  A wave class on the placeholder itself also enables animation.
- Remove glow/wave classes only from fully migrated, static layout-only regions. Keep the wrapper elements and their
  other attributes so layout, control flow and accessibility state remain in place.
- Add `DfSkeleton` to standalone component imports or the declaring NgModule using the shared import helpers.
- Mark legacy CSS/SCSS selectors for human review, without rewriting style rules.
- Write this guide to `.df-migration/placeholder/guide.md` and update the shared `.df-migration/prompt.md`.

Wave becomes the skeleton's pulse animation. Existing dimensions, line spacing, neutral colors, and animation need
visual review. The schematic does not infer a multiline `rows` value, combine placeholders, invent loading expressions,
or infer shapes and dimensions from application CSS.

## TODO codes

Review the working tree and current diff before addressing TODOs. Preserve `[human]` comments for final human review,
including after AI-assisted edits.

### `placeholder.review`

An empty placeholder was migrated. Check dimensions, surrounding typography, wrapping, inline alignment, neutral
appearance, and pulse animation. Confirm the parent still exposes the loading state and any loading announcement.

### `placeholder.custom-styles`

Custom classes, colors or remaining inline styles were preserved. A custom class can still target the old tag, or set
width/height that the new component's inputs override. Text shapes render inside the host; host background and border
utilities do not necessarily style those inner shapes.

Review the application stylesheet and choose explicit dimensions and the intended neutral skeleton appearance.

### `placeholder.unsupported-host`

The placeholder is a heading, image, link, another unsupported host, or has events, references, form bindings, values,
form associations or explicit interaction semantics that cannot be removed safely. It stays unchanged.

Keep heading typography on a surrounding heading and put a skeleton inside it. Review bound form controls and
event handlers before replacing the loading branch. Do not copy interactive semantics onto `DfSkeleton`.

### `placeholder.non-empty`

The placeholder contains text, interpolation, comments or child markup. It stays unchanged because `DfSkeleton` does
not project content. Review the loading branch and preserve real content and behavior.

### `placeholder.dynamic`

Classes or animation are conditional, interpolated, or supplied by `ngClass`. Review each state and choose explicit
skeleton inputs. Preserve the loading/content switch.

### `placeholder.sizing`

Conflicting dimensions, important inline sizes, style bindings (including `ngStyle`), malformed style
declarations, or attributes that collide with skeleton inputs stay unchanged. Choose inputs or width classes after
reviewing the responsive layout and cascade. Do not assume one breakpoint's width is valid everywhere.

### `placeholder.animation-wrapper`

The wrapper or loading region cannot be migrated completely. Keep its classes and review its contents together.
Wave masks the entire region, so the schematic also leaves otherwise migratable descendants unchanged in a partial
wave region. Glow wrappers stay while any legacy descendant still needs their animation.

### `placeholder.indirect-component-imports`

The Angular imports scope is indirect. Add `DfSkeleton` to the actual scope after reviewing the referenced value.

### `placeholder.style`

Human review only. The AI-assisted pass must leave stylesheets and these TODOs unchanged.

| Legacy selector                                         | Manual migration                                                                            |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `.placeholder`                                          | Use an application class on `df-skeleton`; review selectors tied to old host tags.          |
| `.placeholder-xs`, `.placeholder-sm`, `.placeholder-lg` | Use `height` for explicit line heights.                                                     |
| `.placeholder-glow`, `.placeholder-wave`                | Use `animated`; pulse replaces the old effects. Retain layout on the wrapper.               |
| Width/height overrides                                  | Prefer `width`/`height` inputs; host sizing styles can be overridden by component bindings. |
| Background/border overrides                             | Review the neutral shape styling, including inner text lines.                               |

## Checks after migration

Review remaining `placeholder.*` TODOs and class usages. Confirm imports are present once in each Angular scope,
inspect loading layouts at their supported breakpoints, and run the consumer's relevant build and visual checks.
Do not insert Angular skeleton components into HTML strings rendered through `innerHTML`, email templates, or
other non-Angular content.
