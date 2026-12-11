---
order: -2
---

# Introduction

The **waves of progress** are a distinct Amadeus branding element. They inject our identity with a
sense of fluid movement that gives form to the pulse of travel and progressive technology. The element's
flexibility is perfect for a decorative usage, a banner and more.

# How to add Waves of Progress

In order to use the **waves of progress** directly into you app you need to add the wave of
progress _directive_ and specify the _color_ to use.

First add the _directive_ to the imports in your angular component.

```typescript
@Component({
  selector: 'df-demo-help-component',
  imports: [DfWavesOfProgressDirective],
  ...
})
export class DfDemoComponent { ... }
```

The _directive_ has two input:

1. the `type` of _wave of progress_
2. the brand `color` of _wave of progress_

The type of wave is one of the following:

- circleDiagonal
- circleUp
- arrowRight
- arrowUp

The `color` is made as a combination of `tonality` and `color`:`[tonality]-[color]` where `tonality` can be one of the following:

- dark
- vivid
- light

And the `[color]` can be one of the following:

- sky
- crimson
- pumpkin
- forest
- canary
- fuchsia
- violet

As an alternative is also possible to provide as color an array of two string with hex values (eg. `['#fff', '#000']`): the first color will be the background color while the second will be the line
color.

If not provided the default color is `dark-sky`

```html
<div dfWavesOfProgress="arrowUp">...</div>
<div color="dark-sky" dfWavesOfProgress="arrowRight">...</div>
<div [color]="['#fff', '#000']" dfWavesOfProgress="circleDiagonal">...</div>
```

The directive will automatically take the SVG corresponding to the specified wave type and match the colors set
by the `color` input.
