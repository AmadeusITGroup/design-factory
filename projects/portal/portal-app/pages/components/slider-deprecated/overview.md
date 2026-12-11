---
order: -2
---

# Introduction

In Design Factory the slider widget it is based on [ngx-slider](https://angular-slider.github.io/ngx-slider/). This library is an external open-source library that was not actively maintained for a long time: that is why we have added this widget directly in Design Factory. However to allow new features, bug fixes and reduce our effort, it was decided to use another library.

The new suggested solution will rely on [AgnosUI](https://www.agnosui.dev), an open-source library developed and maintained by the same Amadeus team that is behind [ng-bootstrap](https://ng-bootstrap.github.io/#/home). Having an internal dependency will allow for faster bug-fixing when needed and faster feature integration.

There will be a progressive migration, with the deprecation of the actual solution based on [ngx-slider](https://angular-slider.github.io/ngx-slider/) in future Design Factory releases.

In this this page the DF slider will be referred as [ngx-slider](https://angular-slider.github.io/ngx-slider/) since they share the same API.

# AgnosUI and NgxSlider

The main difference in API between AgnosUI and NgxSlider is how the customization is applied: in the NgxSlider it is possible to provide an [Option object](https://angular-slider.github.io/ngx-slider/docs#options). With the AgnosUI Slider instead, it is possible to achieve the same results via the [inputs and outputs](https://www.agnosui.dev/latest/docs/angular/components/slider/api) or by injecting a [configuration](https://www.agnosui.dev/latest/docs/angular/headless/configuration).

# Structural changes

An important structural difference is that the `au-slider` allows one or more handles (while `ngx-slider` allows up to two). The input `auValues` receives as [input](https://www.agnosui.dev/latest/docs/angular/components/slider/api#sliderprops) argument an array of numbers which will be the values of the handles.

# Accessibility

A function can be supplied for `auAriaLabel` and `asAriaLabelledBy` to [customize Aria Labels](https://www.agnosui.dev/latest/docs/angular/components/slider/api#sliderprops). This input function approach is preferred, especially when dealing with multiple handles, as labeling one as _max_ and another as _min_ is not feasible due to the potential overlap of the handles.

# Form reactivity

Similarly to `ngx-slider`, in AgnosUI reactive forms are supported (`formControl` and `formControlName`).
**When using only one handle create a `formControl` of an array with one element.**

```typescript
const control = new FormControl([50]);
```

# Other differences

- In AgnosUI the selection bar is always shown and starts from the smallest possible value; in the case of multiple handles, the selection bar goes from the smallest value to the biggest value.
- There is no animation.
- The options `floor` and `ceil` are renamed as `auMin` and `auMax`.
- The options `hidePointerLabels` and `hideLimitLabels` are replaced by `auShowValueLabels` and `auShowMinMaxLabels` respectively: the values are the opposite.
