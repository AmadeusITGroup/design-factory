# Breakpoints

## API

```ts
import { trackWindow } from '@design-factory/angular/breakpoints';

// Returns an Angular Signal<boolean> that tracks whether the viewport matches the given breakpoint
const isSm = trackWindow('sm');
const isMd = trackWindow('md');
const isLg = trackWindow('lg');
const isXl = trackWindow('xl');
```

```ts
// types
type Breakpoint = 'sm' | 'md' | 'lg' | 'xl';
```

### Breakpoint values

Breakpoint values are coming from bootstrap.

| Breakpoint | Condition         |
| ---------- | ----------------- |
| `sm`       | viewport ≥ 576px  |
| `md`       | viewport ≥ 768px  |
| `lg`       | viewport ≥ 992px  |
| `xl`       | viewport ≥ 1200px |

### Usage in a component

```ts
import { Component } from '@angular/core';
import { trackWindow } from '@design-factory/angular/breakpoints';

@Component({
  selector: 'app-example',
  template: `
    @if (isLg()) {
      <p>Desktop layout</p>
    } @else {
      <p>Mobile layout</p>
    }
  `
})
export class ExampleComponent {
  readonly isLg = trackWindow('lg');
}
```

## Notes

- `trackWindow` returns an Angular `Signal<boolean>` that reactively tracks viewport size changes via `matchMedia`.
- Call `trackWindow` from an injection context outside any reactive computation, then retain and read the returned
  signal reactively.
