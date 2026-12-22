import {
  booleanAttribute,
  afterNextRender,
  Component,
  computed,
  contentChildren,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  numberAttribute,
  ViewEncapsulation
} from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';
import { ɵchevronLeft, ɵchevronRight, ɵpause, ɵplay } from '@design-factory/angular/icon';
import {
  booleanUndefinedAttribute,
  callWidgetFactory,
  UseDirective,
  useDirectiveForHost
} from '@design-factory/angular/internals';
import { createCarousel } from '@design-factory/core/components/carousel';
import { generateId } from '@design-factory/core/utils/id';

const DF_CAROUSEL_I18N_DEFAULTS = {
  ariaPrevLabel: $localize`:@@df.carousel.previous:Previous slide`,
  ariaNextLabel: $localize`:@@df.carousel.next:Next slide`,
  ariaPlayLabel: $localize`:@@df.carousel.play:Start automatic slide show`,
  ariaPauseLabel: $localize`:@@df.carousel.pause:Stop automatic slide show`,
  ariaIndicatorLabel: (index: number) => $localize`:@@df.carousel.indicator:Go to slide ${index + 1}:index:`,
  ariaSlideLabel: (index: number, count: number) =>
    $localize`:@@df.carousel.slide:${index + 1}:index: of ${count}:count:`
};

/**
 * One slide of a `df-carousel`.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-carousel-slide',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/carousel/carousel-slide';",
  host: {
    class: 'df-carousel-slide'
  },
  template: `
    <ng-content />
    @if (carousel['showCaption']()) {
      <!-- The carousel shows the caption on a band that does not slide, this copy is read with the slide -->
      <div class="df-carousel-slide-caption">
        @if (captionTitle()) {
          <div>{{ captionTitle() }}</div>
        }
        @if (captionDescription()) {
          <div>{{ captionDescription() }}</div>
        }
      </div>
    }
  `
})
export class DfCarouselSlide {
  private readonly id = generateId();

  /** Title of the caption shown by the carousel when this slide is active. */
  readonly captionTitle = input<string>();

  /** Description of the caption shown by the carousel when this slide is active. */
  readonly captionDescription = input<string>();

  private readonly carousel = inject(DfCarousel);

  private readonly index = computed(() => this.carousel['slides']().indexOf(this));

  constructor() {
    const slideDirective = useDirectiveForHost<{ id: string; index: number }>();
    effect(() => slideDirective.update(this.carousel['directives'].slide, { id: this.id, index: this.index() }));
  }
}

/**
 * Carousel that shows one slide at a time. Slides are `df-carousel-slide` children.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-carousel',
  encapsulation: ViewEncapsulation.None,
  imports: [DfIconButton, UseDirective],
  styles: "@use '@design-factory/components-styles/carousel';",
  host: {
    class: 'df-carousel',
    '[attr.aria-label]': 'ariaLabel()',
    '[class.df-carousel-loop]': 'loop()'
  },
  template: `
    <!-- The core directives bound with dfUse set the aria-label of the buttons, which the lint rule cannot see -->
    <!-- eslint-disable @angular-eslint/template/elements-content -->
    <!-- APG order: the controls come before the slides, the styles show them over the slides -->
    <div class="df-carousel-overlay">
      @if (multipleSlides()) {
        <!-- Each button has its own column, so that the others do not move when one is removed -->
        <div class="df-carousel-controls">
          @if (state.canScrollPrev()) {
            <button
              dfIconButton
              variant="neutral"
              class="df-carousel-prev"
              [icon]="prevIcon"
              [dfUse]="directives.scrollPrev"
              (click)="keepFocus($event, 'next')"
            ></button>
          }
          @if (autoplayInterval() > 0) {
            <button
              dfIconButton
              variant="neutral"
              class="df-carousel-rotation"
              [icon]="state.playing() ? pauseIcon : playIcon"
              [dfUse]="directives.rotationButton"
            ></button>
          }
          @if (state.canScrollNext()) {
            <button
              dfIconButton
              variant="neutral"
              class="df-carousel-next"
              [icon]="nextIcon"
              [dfUse]="directives.scrollNext"
              (click)="keepFocus($event, 'prev')"
            ></button>
          }
        </div>
      }
      @let active = state.activeSlide();
      <!-- The caption above the indicators, which can wrap on several rows -->
      <div class="df-carousel-band">
        @if (showCaption()) {
          @let slide = slides()[active];
          <!-- Visual copy of the active slide caption, each slide contains its caption for assistive technologies -->
          <div class="df-carousel-caption" aria-hidden="true">
            @if (slide?.captionTitle()) {
              <div class="df-carousel-caption-title">{{ slide?.captionTitle() }}</div>
            }
            @if (slide?.captionDescription()) {
              <div class="df-carousel-caption-description">{{ slide?.captionDescription() }}</div>
            }
          </div>
        }
        <div class="df-carousel-indicators" [dfUse]="directives.tabList">
          @for (slide of slides(); track slide; let index = $index) {
            <button
              type="button"
              class="df-carousel-indicator"
              [dfUse]="[directives.tabIndicator, { index, id: slide['id'] }]"
            ></button>
          }
        </div>
      </div>
    </div>
    <!-- eslint-enable @angular-eslint/template/elements-content -->
    <div class="df-carousel-viewport">
      <div class="df-carousel-container" [dfUse]="directives.container">
        <ng-content />
      </div>
    </div>
  `
})
export class DfCarousel {
  private readonly prevIcon = ɵchevronLeft;
  private readonly nextIcon = ɵchevronRight;
  private readonly playIcon = ɵplay;
  private readonly pauseIcon = ɵpause;

  /** Accessible name of the carousel region (`aria-label`). */
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });

  /**
   * Index of the active slide.
   *
   * Supports two-way binding with `[(activeSlide)]`.
   *
   * @defaultValue `0`
   */
  readonly activeSlide = model(0);

  /**
   * Goes from the last slide to the first slide and back.
   *
   * @defaultValue `false`
   */
  readonly loop = input(false, { transform: booleanAttribute });

  /**
   * Interval between slides in milliseconds. `0` turns autoplay off.
   *
   * Above `0`, the carousel shows a play/pause button and pauses while the pointer is over it. Keyboard focus inside
   * the carousel stops the rotation until the play button is used or `play()` is called.
   *
   * @defaultValue `0`
   */
  readonly autoplayInterval = input(0, { transform: numberAttribute });

  /**
   * Turns off swipe and mouse drag.
   *
   * @defaultValue `false`
   */
  readonly disableSwipe = input(false, { transform: booleanAttribute });

  /**
   * Animates the slide transition. The transition is also turned off when the user prefers reduced motion.
   *
   * @defaultValue `true`
   */
  readonly animation = input(undefined, { transform: booleanUndefinedAttribute });

  private readonly slides = contentChildren(DfCarouselSlide);

  private readonly widget = callWidgetFactory(createCarousel, {
    defaultConfig: {
      ...DF_CAROUSEL_I18N_DEFAULTS,
      align: 'start',
      container: '.df-carousel-container'
    },
    events: {
      onActiveSlideChange: (index) => this.activeSlide.set(index)
    }
  });

  /** Access to the core widget state. */
  private readonly state = this.widget.state;

  /** Access to the core widget directives. */
  private readonly directives = this.widget.directives;

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  private readonly injector = inject(Injector);

  private readonly multipleSlides = computed(() => this.slides().length > 1);

  /** The caption is shown on every slide as soon as one slide has a caption, so the band keeps the same height. */
  private readonly showCaption = computed(() =>
    this.slides().some((slide) => slide.captionTitle() || slide.captionDescription())
  );

  constructor() {
    effect(() => {
      this.widget.patch({
        activeSlide: this.activeSlide(),
        loop: this.loop(),
        autoplayInterval: this.autoplayInterval(),
        animation: this.animation(),
        watchDrag: !this.disableSwipe()
      });
    });

    useDirectiveForHost(this.directives.root);
  }

  /** An arrow that is removed at the edge of the carousel while it has the focus hands it to the opposite arrow. */
  private keepFocus(event: Event, opposite: 'prev' | 'next') {
    const arrow = event.currentTarget as HTMLElement;
    if (arrow !== document.activeElement) {
      return;
    }
    afterNextRender(
      () => {
        if (!arrow.isConnected) {
          this.element.querySelector<HTMLElement>(`.df-carousel-${opposite}`)?.focus();
        }
      },
      { injector: this.injector }
    );
  }

  /** Moves to the previous slide. Has no effect on the first slide unless `loop` is enabled. */
  prev() {
    this.widget.api.scrollPrev();
  }

  /** Moves to the next slide. Has no effect on the last slide unless `loop` is enabled. */
  next() {
    this.widget.api.scrollNext();
  }

  /**
   * Moves to the given slide.
   *
   * @param index - index of the slide
   */
  select(index: number) {
    this.widget.api.scrollTo(index);
  }

  /** Starts the automatic rotation. Has no effect when `autoplayInterval` is `0`. */
  play() {
    this.widget.api.play();
  }

  /** Stops the automatic rotation. */
  pause() {
    this.widget.api.pause();
  }
}
