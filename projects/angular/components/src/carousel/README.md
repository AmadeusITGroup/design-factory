# Carousel

## API

```html
<df-carousel
  aria-label="Offers"
  [(activeSlide)]="index"
  [loop]="false"
  [autoplayInterval]="0"
  [disableSwipe]="false"
  [animation]="true"
  #carousel
>
  @for (offer of offers(); track offer.id) {
  <df-carousel-slide [captionTitle]="offer.title" [captionDescription]="offer.description">
    <app-offer-card [offer]="offer" />
  </df-carousel-slide>
  }
</df-carousel>
```

```html
<!-- minimal carousel -->
<df-carousel aria-label="Hotel photos">
  <df-carousel-slide><img src="lobby.jpg" alt="Lobby" /></df-carousel-slide>
  <df-carousel-slide><img src="room.jpg" alt="Double room" /></df-carousel-slide>
</df-carousel>
```

```ts
// standalone imports
imports: [DfCarousel, DfCarouselSlide];

// programmatic API
carousel.prev(); // no effect on the first slide unless `loop` is set
carousel.next(); // no effect on the last slide unless `loop` is set
carousel.select(index);
carousel.play();
carousel.pause();

// configurable via DI
provideDfCarouselConfig({
  animation: true,
  ariaPrevLabel: 'Previous slide',
  ariaNextLabel: 'Next slide',
  ariaPlayLabel: 'Start automatic slide show',
  ariaPauseLabel: 'Stop automatic slide show',
  ariaIndicatorLabel: (index: number) => `Go to slide ${index + 1}`,
  ariaSlideLabel: (index: number, count: number) => `${index + 1} of ${count}`
});
```

| Member                                   | Type            | Default  | Description                                                |
| ---------------------------------------- | --------------- | -------- | ---------------------------------------------------------- |
| `aria-label`                             | `string`        | required | Accessible name of the carousel region.                    |
| `activeSlide`                            | `model<number>` | `0`      | Index of the active slide.                                 |
| `loop`                                   | `boolean`       | `false`  | Goes from the last slide to the first slide and back.      |
| `autoplayInterval`                       | `number`        | `0`      | Interval between slides in ms. `0` turns autoplay off.     |
| `disableSwipe`                           | `boolean`       | `false`  | Turns off swipe and mouse drag.                            |
| `animation`                              | `boolean`       | `true`   | Slide transition.                                          |
| `df-carousel-slide`                      | component       |          | One slide.                                                 |
| `df-carousel-slide` `captionTitle`       | `string`        |          | Title of the caption shown when the slide is active.       |
| `df-carousel-slide` `captionDescription` | `string`        |          | Description of the caption shown when the slide is active. |

## ADR

- The carousel uses the Embla core widget from `projects/components/core/src/components/carousel`.
- `embla-carousel` and `embla-carousel-autoplay` are optional peer dependencies of `@design-factory/angular`, like
  `@floating-ui/dom`: apps that use the carousel install them. The public API does not expose Embla types or options.
- Slides are `<df-carousel-slide>` components, not a directive or `ng-template`, to match `df-accordion-item` and to
  keep the slide styles encapsulated.
- The active slide is an index, not a string id.
- The carousel shows one slide at a time. Several visible slides are planned for a later version.
- The caption belongs to the carousel, as in the design: slides only give its text with `captionTitle` and
  `captionDescription`, so every slide gets the same band. The inputs are
  not named `title` and `description`, to avoid the native `title` tooltip.
- The gap between slides is a DF token in the component styles and is not part of the API.

## Notes

- The carousel follows the APG tabbed carousel pattern: the indicators are a `tablist`, and each slide is a `tabpanel`
  with a label such as "2 of 5". Slides that are not visible are `inert`.
- Only the controls and the selected indicator are in the Tab order. The carousel and its slides never take the focus.
- The indicators are always shown, over the bottom of the slide.
- The previous arrow, the play/pause button and the next arrow are in a row centered above the bottom of the viewport.
  They are not rendered with only one slide. Each control keeps its own column, so a hidden control never moves the
  others. Without `loop`, the previous arrow is hidden on the first slide and the next arrow on the last slide. The
  play/pause button is only rendered when `autoplayInterval` is above `0`. Hidden controls are not in the Tab order. When a
  click hides the focused arrow, the focus moves to the opposite arrow.
- The indicators are in a band over the bottom of the viewport that does not slide. The band is always shown, also
  without a caption. When a slide has a caption, the carousel shows it in the band above the indicators, which can wrap
  on several rows. The caption is shown on every slide as soon as one slide has a caption.
  It is hidden from assistive technologies: each slide contains a visually hidden copy of its caption.
- When `autoplayInterval` is above `0`, the carousel pauses while the pointer is over it. Keyboard focus inside the carousel
  stops autoplay until `play()` or the play/pause button is used, as the APG pattern requires. Focus on the play/pause
  button itself does not stop autoplay. The button shows a pause icon while the carousel rotates and a play icon
  otherwise, and an application can also call `play()` and `pause()`. The live region is `off` while autoplay runs and `polite`
  otherwise. At the last slide, autoplay goes back to the first slide.
- The animation follows `prefers-reduced-motion`. The release of a swipe is always animated.
- On the indicator tabs, Left and Right arrows move to the previous and next slide, Home and End to the first and last
  slide, and the focus follows the selected tab. The keys do nothing elsewhere in the carousel.
- The direction comes from the `dir` of the page when the carousel is created and whenever it is re-initialized, so RTL
  works without an input. Set RTL with the `dir` attribute: with only the CSS `direction` property, the slides scroll
  right to left but the arrow icons are not mirrored.
- The first render shows the slide at `activeSlide`, also with SSR.

## Migration

### Old API

```html
<ngb-carousel
  #carousel="ngbCarousel"
  [activeId]="'slide-1'"
  [interval]="5000"
  [wrap]="true"
  [keyboard]="true"
  [pauseOnHover]="true"
  [pauseOnFocus]="true"
  [showNavigationArrows]="true"
  [showNavigationIndicators]="true"
  [animation]="true"
  (slide)="onSlide($event)"
  (slid)="onSlid($event)"
>
  <ng-template ngbSlide id="slide-1">Slide content</ng-template>
</ngb-carousel>
```

```ts
// types
interface NgbSlideEvent {
  prev: string;
  current: string;
  direction: NgbSlideEventDirection; // 'start' | 'end'
  paused: boolean;
  source?: NgbSlideEventSource; // 'timer' | 'arrowLeft' | 'arrowRight' | 'indicator'
}

// programmatic API
carousel.select(id, source?);
carousel.prev(source?);
carousel.next(source?);
carousel.pause();
carousel.cycle();
carousel.focus();

// configurable via DI
providers: [NgbCarouselConfig];
```

### Old CSS

```
ng-bootstrap host and internal classes:
- .carousel, .slide            on the ngb-carousel host
- .carousel-inner              slide container
- .carousel-item, .active      each slide and the active slide
- .carousel-indicators         indicator list (role="tablist")
- .carousel-control-prev       previous button
- .carousel-control-next       next button
- .carousel-control-prev-icon  previous icon
- .carousel-control-next-icon  next icon
- .visually-hidden             "Slide i of n" text and hidden indicators
```

### Migration Notes

| ngb                                                 | DF                                                                                                  |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `<ng-template ngbSlide>`                            | `<df-carousel-slide>`                                                                               |
| `activeId` + `ngbSlide [id]`                        | `activeSlide`. The ids must be mapped to indexes.                                                   |
| `interval` (default `5000`)                         | `autoplayInterval` (default `0`). Set `[autoplayInterval]="5000"` to keep the ngb default rotation. |
| `wrap` (default `true`)                             | `loop` (default `false`). Set `loop` to keep the ngb default wrapping.                              |
| `showNavigationArrows` / `showNavigationIndicators` | Removed. Arrows and indicators are always shown, arrows are hidden with one slide.                  |
| `pauseOnHover` / `pauseOnFocus`                     | Removed. The carousel always pauses on hover and stops on keyboard focus.                           |
| `keyboard`                                          | Removed. Keyboard navigation is always on.                                                          |
| `(slide)` / `(slid)`                                | `[(activeSlide)]`. The model has indexes, not ids.                                                  |
| `.carousel-caption` with a heading and a paragraph  | `captionTitle` and `captionDescription` on `df-carousel-slide`.                                     |
| `cycle()`                                           | `play()`                                                                                            |
| `focus()`                                           | Removed.                                                                                            |
| `NgbCarousel`, `NgbSlideEvent`, `NgbCarouselConfig` | `DfCarousel`, none, `provideDfCarouselConfig()`                                                     |

- Install `embla-carousel` and `embla-carousel-autoplay`, optional peer dependencies of `@design-factory/angular`.
- The DOM and the CSS classes change. Update app styles and test selectors that use `.carousel-item` or
  `.carousel-control-*`.
- Swipe is built in. Remove HammerJS `(swipeleft)` and `(swiperight)` handlers that call `prev()` and `next()`.
- Indicators are always shown. Remove CSS workarounds that hide `.carousel-indicators`.
