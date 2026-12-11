# Basic Usage

Use `trackWindow` from `@design-factory/angular/breakpoints` to create a signal that returns `true` when the viewport is at least the given breakpoint.  
The signal can be used to conditionally show elements, change appearances and more.

Note that `trackWindow` must be called from an Angular injection context, such as a component, directive or service field.

```angular-ts
import { Component } from '@angular/core';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfButton } from '@design-factory/angular/button';

@Component({
  imports: [DfButton],
  template: `
    <button dfButton [appearance]="isMd() ? 'solid' : 'outline'">Apply</button>
    @if (isMd()) {
      <button dfButton appearance="outline" class="ms-2">Cancel</button>
    }
  `
})
export class DfDemoMediaqueriesBasic {
  readonly isMd = trackWindow('md');
}
```

\
<df-demo-mediaqueries-basic></df-demo-mediaqueries-basic>

# Breakpoints

`trackWindow` supports the following breakpoints:

- **sm:** >= 576px
- **md:** >= 768px
- **lg:** >= 992px
- **xl:** >= 1200px
- **xxl:** >= 1400px

<df-demo-mediaqueries-breakpoints-wrapped layout="compact"></df-demo-mediaqueries-breakpoints-wrapped>

# Server Rendering

On the server, `trackWindow` returns `false` by default because there is no viewport to measure.
Pass an optional second boolean argument to choose a different server-rendered layout:

```typescript
readonly isLg = trackWindow('lg', true);
```

In the browser, this argument is ignored and the signal tracks the actual viewport.

# Conditional Display: CSS or JavaScript?

Bootstrap lets you conditionally show content using CSS classes.

```html
<div class="d-md-none">Content hidden at md and larger breakpoints</div>
```

\
So, when to use CSS classes vs `trackWindow`?  
CSS classes should generally be used when the content is **native HTML** and does not include Angular components.

Indeed, Angular components inside of `d-none` utilities will still be created and their lifecycle executed, potentially creating unwanted side effects.  
Here is an example where an unwanted `console.log` still runs in a component hidden at `md` and larger breakpoints:

```angular-ts
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hidden-containee',
  template: `Hidden content`
})
export class HiddenContainee implements OnInit {
  ngOnInit() {
    console.log('I am hidden but am still running!');
    // potential negative side-effect
  }
}

@Component({
  imports: [HiddenContainee],
  template: `
    <div class="d-md-none">
      <app-hidden-containee />
    </div>
  `
})
export class Container {}
```

\
In this context, `trackWindow` and Angular's control flow are recommended:

```angular-ts
@Component({
  imports: [HiddenContainee],
  template: `
    @if (!isMd()) {
      <app-hidden-containee />
    }
  `
})
export class Container {
  readonly isMd = trackWindow('md');
}
```
