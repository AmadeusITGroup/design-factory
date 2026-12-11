# Skeleton

## API

Import the standalone exports from `@design-factory/angular/skeleton`.

```html
<df-skeleton width="20ch" />
<df-skeleton [rows]="3" />
<df-skeleton variant="circle" width="2rem" />
<df-skeleton variant="rectangle" height="10rem" />
<df-skeleton variant="form-field" width="30ch" />
<df-skeleton variant="button" width="15ch" height="sm" />
```

```ts
// types
type DfSkeletonVariant = 'text' | 'circle' | 'rectangle' | 'form-field' | 'button';
type DfSkeletonSize = 'sm' | 'md' | 'lg';

// standalone imports
imports: [DfSkeleton];
```

| Input      | Values                                                                                                                                     | Default   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `variant`  | `text`, `circle`, `rectangle`, `form-field` (input shape), `button`                                                                        | `text`    |
| `width`    | CSS length or percentage, e.g. `20ch`, `60%`                                                                                               | see below |
| `height`   | CSS length, e.g. `1em`, `3rem`; for `text` it overrides the height of each line. `form-field` and `button` also accept `sm`, `md` and `lg` | see below |
| `rows`     | Number of lines; applies to the `text` variant only. The last line of several is shorter                                                   | `1`       |
| `animated` | Pulse animation; disabled when the user prefers reduced motion                                                                             | `true`    |

Default sizes per variant:

| Variant      | Width  | Height                                   |
| ------------ | ------ | ---------------------------------------- |
| `text`       | `100%` | One line of the surrounding text per row |
| `circle`     | `3rem` | Same as the width                        |
| `rectangle`  | `100%` | `5rem`                                   |
| `form-field` | `100%` | `md`                                     |
| `button`     | `10ch` | `md`                                     |

The application chooses the count, layout and loading switch:

```ts
@Component({
  imports: [DfSkeleton],
  template: `
    <section [attr.aria-busy]="loading()">
      <h2>
        @if (loading()) {
          <df-skeleton width="20ch" />
        } @else {
          {{ user()?.name }}
        }
      </h2>
    </section>
  `
})
```

## Notes

- Set sizes with the `width` and `height` inputs. Inline `width` or `height` styles on `<df-skeleton>` are overridden by the inputs, even when the inputs are not set.
- For `form-field` and `button`, `height="sm"`, `"md"` and `"lg"` match the DF input and button sizes (`1.875rem`, `2.25rem` and `3rem`) and their border radius.
- A `circle` keeps a 1:1 ratio when only `width` is set. Set both `width` and `height` for an ellipse.

## ADR

- The skeleton is decorative (`aria-hidden="true"`); the surrounding region should expose the loading state, for example with `aria-busy`.
- Explicit shapes were chosen over automatic sizing from rendered content, which needs representative data and layout inference.
- Text lines follow the surrounding font size and line height, so a skeleton placed inside a heading or paragraph takes the same space as the text it replaces.
- Animation is on by default and uses the timing of Bootstrap `.placeholder-glow`.
