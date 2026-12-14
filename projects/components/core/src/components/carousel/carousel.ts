import { bindableProp, stateStores, writablesForProps } from '../../utils/stores';
import type { ConfigValidator, Directive, PropsConfig, SSRHTMLElement, Widget, WidgetFactory } from '../../types';
import {
  bindDirective,
  browserDirective,
  createAttributesDirective,
  directiveSubscribe,
  mergeDirectives
} from '../../utils/directive';
import type { EmblaCarouselType, EmblaPluginsType, EmblaPluginType } from 'embla-carousel';
import EmblaCarousel from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import type { ReadableSignal } from '@amadeus-it-group/tansu';
import { computed, readable, writable, asReadable, untrack } from '@amadeus-it-group/tansu';
import {
  createTypeEnum,
  typeArray,
  typeBoolean,
  typeFunction,
  typeNumber,
  typeNumberInRangeFactory,
  typeString,
  typeStringOrNull
} from '../../utils/writables';
import { createWidgetFactory } from '../../utils/widget';
import { createMatchMedia } from '../../services/matchMedia';

/**
 * Represents the Embla carousel options
 */
interface EmblaOptions {
  /**
   * Align the slides relative to the carousel viewport
   *
   * @see {@link https://www.embla-carousel.com/api/options/#align}
   * @defaultValue `'center'`
   */
  align: 'start' | 'center' | 'end';
  /**
   * Enables choosing a custom container element which holds the slides. By default, Embla will choose the first direct child element of the root element. Provide a valid CSS selector string.
   *
   * @see {@link https://www.embla-carousel.com/api/options/#container}
   *
   * @defaultValue `null`
   */
  container: string | null;
  /**
   * Clear leading and trailing empty space that causes excessive scrolling
   *
   * @see {@link https://www.embla-carousel.com/api/options/#containScroll}
   * @defaultValue `'trimSnaps'`
   */
  containScroll: false | 'trimSnaps' | 'keepSnaps';
  /**
   * Choose content direction between `ltr` and `rtl`
   *
   * @see {@link https://www.embla-carousel.com/api/options/#direction}
   * @defaultValue `'ltr'`
   */
  direction: 'ltr' | 'rtl';
  /**
   * Enables momentum scrolling
   *
   * @see {@link https://www.embla-carousel.com/api/options/#dragFree}
   * @defaultValue `false`
   */
  dragFree: boolean;
  /**
   * Drag threshold in pixels
   *
   * @see {@link https://www.embla-carousel.com/api/options/#dragThreshold}
   * @defaultValue `10`
   */
  dragThreshold: number;
  /**
   * Set scroll duration when triggered by any of the API methods
   *
   * @see {@link https://www.embla-carousel.com/api/options/#duration}
   * @defaultValue `25`
   */
  duration: number;
  /**
   * Enables infinite looping
   *
   * @see {@link https://www.embla-carousel.com/api/options/#loop}
   * @defaultValue `false`
   */
  loop: boolean;
  /**
   * Allow the carousel to skip scroll snaps if it's dragged vigorously
   *
   * @see {@link https://www.embla-carousel.com/api/options/#skipsnaps}
   * @defaultValue `false`
   */
  skipSnaps: boolean;
  /**
   * Enables dragging the carousel with a mouse or a touch interaction.
   *
   * @see {@link https://www.embla-carousel.com/api/options/#watchdrag}
   * @defaultValue `true`
   */
  watchDrag: boolean;
}

interface CarouselCommonPropsState {
  /**
   * Content direction, `ltr` or `rtl`.
   *
   * When `undefined`, the carousel follows the CSS direction it inherits from the page, read when Embla is created or
   * re-initialized. When set, it is also applied as the `dir` attribute of the root element.
   *
   * @see {@link https://www.embla-carousel.com/api/options/#direction}
   * @defaultValue `undefined`
   */
  direction: 'ltr' | 'rtl' | undefined;
  /**
   * Aria label for navigation indicators
   *
   * @defaultValue `(index) => `Go to slide ${index + 1}``
   */
  ariaIndicatorLabel: (index: number) => string;
  /**
   * Aria label for previous button
   *
   * @defaultValue `'Previous slide'`
   */
  ariaPrevLabel: string;
  /**
   * Aria label for next button
   *
   * @defaultValue `'Next slide'`
   */
  ariaNextLabel: string;
  /**
   * Aria label for the button that starts the automatic rotation
   *
   * @defaultValue `'Start automatic slide show'`
   */
  ariaPlayLabel: string;
  /**
   * Aria label for the button that stops the automatic rotation
   *
   * @defaultValue `'Stop automatic slide show'`
   */
  ariaPauseLabel: string;
  /**
   * Aria label of a slide
   *
   * @defaultValue `(index, count) => `${index + 1} of ${count}``
   */
  ariaSlideLabel: (index: number, count: number) => string;
  /**
   * If `false`, the carousel jumps to the selected slide instead of scrolling to it.
   *
   * The carousel also jumps when the user prefers reduced motion.
   *
   * @defaultValue `true`
   */
  animation: boolean;
  /**
   * Index of the active slide.
   *
   * Before the carousel is initialized, it is the slide shown first.
   *
   * @defaultValue `0`
   */
  activeSlide: number;
  /**
   * Delay in milliseconds between two slides when the carousel rotates automatically. `0` turns the rotation off.
   *
   * The rotation pauses while the pointer is over the carousel and stops when the keyboard focus enters it.
   *
   * @defaultValue `0`
   */
  autoplayInterval: number;
}

/**
 * Represents the properties for the carousel component.
 */
export interface CarouselProps extends Omit<EmblaOptions, 'direction'>, CarouselCommonPropsState {
  /**
   * Plugins to extend the carousel with additional features
   * @defaultValue `[]`
   */
  plugins: EmblaPluginType[];
  /**
   * An event emitted when the active slide changes after a user interaction or an API call.
   *
   * @param activeSlide - the index of the new active slide
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onActiveSlideChange: (activeSlide: number) => void;
}

/**
 * Represents the state of a carousel component.
 */
export interface CarouselState extends CarouselCommonPropsState {
  /**
   * is the carousel currently scrolling
   */
  scrolling: boolean;
  /**
   * can carousel scroll to previous slide
   */
  canScrollPrev: boolean;
  /**
   * can carousel scroll to next slide
   */
  canScrollNext: boolean;
  /**
   * selected scroll snap
   */
  selectedScrollSnap: number;
  /**
   * is the carousel initialized
   */
  initialized: boolean;
  /**
   * number of slides with the slide directive
   */
  slideCount: number;
  /**
   * `false` when the automatic rotation was stopped by the user
   */
  playing: boolean;
  /**
   * `true` when the carousel rotates automatically: autoplay is on, the rotation is not stopped and there are several slides
   */
  rotating: boolean;
}

/**
 * Represents the API for a carousel component.
 */
export interface CarouselApi {
  /**
   * Scroll to the previous snap point if possible.
   * @param jump - scroll instantly, defaults to `true` when animation is off or the user prefers reduced motion
   */
  scrollPrev: (jump?: boolean) => void;
  /**
   * Scroll to the next snap point if possible.
   * @param jump - scroll instantly, defaults to `true` when animation is off or the user prefers reduced motion
   */
  scrollNext: (jump?: boolean) => void;
  /**
   * Scroll to a snap point by index
   * @param index - the snap point index
   * @param jump - scroll instantly, defaults to `true` when animation is off or the user prefers reduced motion
   */
  scrollTo: (index: number, jump?: boolean) => void;
  /**
   * Start the automatic rotation. Has no effect when `autoplayInterval` is `0`.
   */
  play: () => void;
  /**
   * Stop the automatic rotation.
   */
  pause: () => void;
  /**
   * Retrieve the enabled plugins
   */
  plugins: () => EmblaPluginsType | undefined;
  /**
   * Retrieve the inner EmblaApi object
   */
  emblaApi: () => EmblaCarouselType | undefined;
}

/**
 * Represents the directives for a carousel component.
 */
export interface CarouselDirectives {
  /**
   * The root directive. It pauses the rotation on hover and stops it on keyboard focus.
   * It adds the `df-carousel-ready` class just before Embla is created, which happens in the browser only.
   */
  root: Directive;
  /**
   * A directive to be applied to the element containing the slides. It sets the live region.
   */
  container: Directive;
  /**
   * A directive to be applied to a navigation button allowing to scroll to the previous slide.
   */
  scrollPrev: Directive;
  /**
   * A directive to be applied to a navigation button allowing to scroll to the next slide.
   */
  scrollNext: Directive;
  /**
   * A directive to be applied to the button starting and stopping the automatic rotation.
   */
  rotationButton: Directive;
  /**
   * A directive to be applied to each slide in the carousel.
   */
  slide: Directive<{ id: string; index: number }>;
  /**
   * A directive to be applied to a tab list allowing to navigate to the corresponding slide.
   * This directive adds the role `tablist` and handles the Left, Right, Home and End keys of the tabs.
   * It is recommended to be used together with {@link tabIndicator}.
   */
  tabList: Directive;
  /**
   * A directive to be applied to a navigation indicator allowing to scroll to the corresponding slide.
   * As this directive adds the role `tab` to the element, it is recommended to use it on a button or a link and the parent element should have the {@link tabList} directive attached.
   */
  tabIndicator: Directive<{ index: number; id: string }>;
}
/**
 * Represents a carousel widget with specific properties, state, API, and directives.
 */
export type CarouselWidget = Widget<CarouselProps, CarouselState, CarouselApi, CarouselDirectives>;

const defaultConfig: CarouselProps = {
  align: 'center',
  container: null,
  containScroll: 'trimSnaps',
  direction: undefined,
  dragFree: false,
  dragThreshold: 10,
  duration: 25,
  loop: false,
  skipSnaps: false,
  watchDrag: true,
  plugins: [],
  ariaPrevLabel: 'Previous slide',
  ariaNextLabel: 'Next slide',
  ariaPlayLabel: 'Start automatic slide show',
  ariaPauseLabel: 'Stop automatic slide show',
  ariaIndicatorLabel: (index: number) => `Go to slide ${index + 1}`,
  ariaSlideLabel: (index: number, count: number) => `${index + 1} of ${count}`,
  animation: true,
  activeSlide: 0,
  autoplayInterval: 0,
  onActiveSlideChange: () => {}
};

/**
 * Retrieve a shallow copy of the default Carousel config
 * @returns the default Carousel config
 */
export function getCarouselDefaultConfig(): CarouselProps {
  return { ...defaultConfig };
}

const configValidator: ConfigValidator<CarouselProps> = {
  dragFree: typeBoolean,
  plugins: typeArray,
  align: createTypeEnum(['start', 'center', 'end']),
  container: typeStringOrNull,
  containScroll: createTypeEnum([false, 'trimSnaps', 'keepSnaps']),
  direction: createTypeEnum(['ltr', 'rtl', undefined]),
  dragThreshold: typeNumber,
  duration: typeNumber,
  loop: typeBoolean,
  skipSnaps: typeBoolean,
  watchDrag: typeBoolean,
  ariaPrevLabel: typeString,
  ariaNextLabel: typeString,
  ariaPlayLabel: typeString,
  ariaPauseLabel: typeString,
  ariaIndicatorLabel: typeFunction,
  ariaSlideLabel: typeFunction,
  animation: typeBoolean,
  activeSlide: typeNumberInRangeFactory(0, Infinity),
  autoplayInterval: typeNumberInRangeFactory(0, Infinity),
  onActiveSlideChange: typeFunction
};

/**
 * An Embla Carousel widget factory.
 *
 * @internal
 * @param options$ - the store of Embla options
 * @param plugins$ - the store of Embla plugins
 * @param startIndex$ - the store of the snap index used when Embla is initialized
 * @param onReInit - called with the Embla api after each re-initialization
 * @returns the Embla carousel widget
 */
export function createEmblaCarousel(
  options$: ReadableSignal<Partial<Omit<EmblaOptions, 'direction'>> & { direction?: EmblaOptions['direction'] }>,
  plugins$?: ReadableSignal<EmblaPluginType[]>,
  startIndex$?: ReadableSignal<number>,
  onReInit?: (api: EmblaCarouselType) => void
): {
  directive: Directive;
  stores: {
    scrolling$: ReadableSignal<boolean>;
    canScrollPrev$: ReadableSignal<boolean>;
    canScrollNext$: ReadableSignal<boolean>;
    selectedScrollSnap$: ReadableSignal<number>;
    initialized$: ReadableSignal<boolean>;
  };
  api: EmblaCarouselType | undefined;
} {
  let emblaApi: EmblaCarouselType | undefined;

  const scrolling$ = writable(false);
  const canScrollPrev$ = writable(false);
  const canScrollNext$ = writable(true);
  const selectedScrollSnap$ = writable(0);
  const initialized$ = writable(false);

  const directiveArgs$ = computed(() => ({
    options: options$(),
    plugins: plugins$ ? plugins$() : []
  }));

  // Without an explicit direction, Embla follows the CSS direction inherited by the root element
  const withDirection = (element: HTMLElement, options: Partial<EmblaOptions>): Partial<EmblaOptions> => ({
    ...options,
    direction: options.direction ?? (getComputedStyle(element).direction === 'rtl' ? 'rtl' : 'ltr')
  });

  const updateSelection = (api: EmblaCarouselType) => {
    canScrollNext$.set(api.canScrollNext());
    canScrollPrev$.set(api.canScrollPrev());
    selectedScrollSnap$.set(api.selectedScrollSnap());
  };

  return {
    directive: bindDirective(
      browserDirective(
        (
          element: HTMLElement,
          { options, plugins }: { options: Partial<EmblaOptions>; plugins: EmblaPluginType[] }
        ) => {
          if (emblaApi) {
            throw new Error('Only one Embla directive can be attached per carousel widget !');
          }
          let latest = { options, plugins };
          // Embla keeps its options when it re-initializes by itself, for example on resize: the CSS direction may have
          // changed since. The direction is equal after the second pass, which ends the recursion.
          const syncDirection = (api: EmblaCarouselType) => {
            const { direction } = withDirection(element, latest.options);
            if (api.internalEngine().options.direction === direction) {
              return false;
            }
            api.reInit(withDirection(element, latest.options), latest.plugins);
            return true;
          };
          // startIndex is only read here: Embla keeps the selected snap when it is re-initialized
          emblaApi = EmblaCarousel(
            element,
            { ...withDirection(element, options), startIndex: startIndex$ ? untrack(startIndex$) : 0 },
            plugins
          );
          emblaApi.on('scroll', () => {
            scrolling$.set(true);
          });
          emblaApi.on('settle', () => {
            scrolling$.set(false);
          });
          emblaApi.on('select', updateSelection);
          emblaApi.on('init', () => {
            initialized$.set(true);
          });
          emblaApi.on('reInit', (api) => {
            if (syncDirection(api)) {
              return;
            }
            scrolling$.set(false);
            // A hidden carousel has no layout, and Embla would select the first snap: the selection is kept until it
            // is shown, when Embla re-initializes again
            if (api.rootNode().clientWidth === 0) {
              return;
            }
            // The hook restores the requested slide first: publishing Embla's selection before would overwrite it
            onReInit?.(api);
            updateSelection(api);
          });
          updateSelection(emblaApi);

          // Nothing resizes when the direction is switched, for example with the dir attribute of the page
          const directionObserver = new MutationObserver(() => syncDirection(emblaApi!));
          directionObserver.observe(element.ownerDocument, {
            attributes: true,
            attributeFilter: ['dir'],
            subtree: true
          });

          return {
            update: ({ options, plugins }: { options: Partial<EmblaOptions>; plugins: EmblaPluginType[] }) => {
              latest = { options, plugins };
              emblaApi!.reInit(withDirection(element, options), plugins);
            },
            destroy: () => {
              directionObserver.disconnect();
              emblaApi?.destroy();
              emblaApi = undefined;
              initialized$.set(false);
              scrolling$.set(false);
              canScrollPrev$.set(false);
              canScrollNext$.set(true);
              selectedScrollSnap$.set(0);
            }
          };
        }
      ),
      directiveArgs$
    ),
    stores: {
      scrolling$: asReadable(scrolling$),
      canScrollPrev$: asReadable(canScrollPrev$),
      canScrollNext$: asReadable(canScrollNext$),
      selectedScrollSnap$: asReadable(selectedScrollSnap$),
      initialized$: asReadable(initialized$)
    },
    get api() {
      return emblaApi;
    }
  };
}

/**
 * Create an CarouselWidget with given config props
 *
 * @param config - an optional carousel config
 * @returns a CarouselWidget
 */
export const createCarousel: WidgetFactory<CarouselWidget> = createWidgetFactory(
  'carousel',
  (config?: PropsConfig<CarouselProps>) => {
    const [
      {
        align$,
        container$,
        containScroll$,
        direction$,
        dragFree$,
        dragThreshold$,
        duration$,
        loop$,
        skipSnaps$,
        watchDrag$,
        plugins$,
        ariaPrevLabel$,
        ariaNextLabel$,
        ariaPlayLabel$,
        ariaPauseLabel$,
        ariaIndicatorLabel$,
        ariaSlideLabel$,
        animation$,
        activeSlide$: _dirtyActiveSlide$,
        onActiveSlideChange$,
        autoplayInterval$,
        ...stateProps
      },
      patch
    ] = writablesForProps(defaultConfig, config, configValidator);

    const slideCount$ = writable(0);
    // Keeps the active slide in range when slides are known, Embla clamps it again when it is initialized
    const activeSlide$ = bindableProp(_dirtyActiveSlide$, onActiveSlideChange$, (value) => {
      const count = slideCount$();
      return count ? Math.min(Math.floor(value), count - 1) : Math.floor(value);
    });

    const emblaOptions$ = computed(() => ({
      align: align$(),
      container: container$(),
      containScroll: containScroll$(),
      direction: direction$(),
      dragFree: dragFree$(),
      dragThreshold: dragThreshold$(),
      duration: duration$(),
      loop: loop$(),
      skipSnaps: skipSnaps$(),
      watchDrag: watchDrag$()
    }));

    const playing$ = writable(true);
    const hovered$ = writable(false);
    let rotationButton: HTMLElement | undefined;
    const rotating$ = computed(() => autoplayInterval$() > 0 && playing$() && slideCount$() > 1);

    const reducedMotion$ = createMatchMedia('(prefers-reduced-motion: reduce)');
    const shouldJump = () => !animation$() || reducedMotion$();

    // The plugin ignores a single slide by itself, and does not depend on the slide count: creating it again would
    // re-initialize Embla each time a slide registers. It starts stopped, the autoplay directive plays it when needed
    const emblaPlugins$ = computed(() => {
      const plugins = plugins$();
      const delay = autoplayInterval$();
      if (delay <= 0) {
        return plugins;
      }
      // The pointer and the focus are handled by the carousel root directive: the plugin only knows about the slides
      const autoplay = Autoplay({
        delay,
        jump: shouldJump(),
        playOnInit: false,
        stopOnInteraction: false,
        stopOnFocusIn: false,
        stopOnMouseEnter: false
      });
      return [...plugins, autoplay];
    });

    const emblaCarousel = createEmblaCarousel(emblaOptions$, emblaPlugins$, activeSlide$, (api) => {
      // Embla keeps its selected snap when it is re-initialized, which can differ from the active slide,
      // for example when the carousel was created while hidden
      const index = untrack(activeSlide$);
      if (index !== api.selectedScrollSnap() && index < api.scrollSnapList().length) {
        api.scrollTo(index, true);
      }
      activeSlide$.set(api.selectedScrollSnap());
    });
    const {
      stores: { initialized$, selectedScrollSnap$, ...emblaStores }
    } = emblaCarousel;

    const ticking$ = computed(() => rotating$() && !hovered$() && initialized$());

    const scrollTo = (target: 'prev' | 'next' | number, jump = shouldJump()) => {
      const api = emblaCarousel.api;
      if (!api || !initialized$()) {
        // Before Embla is ready, for example during hydration, only the active slide changes and Embla starts on it
        const count = slideCount$();
        const current = activeSlide$();
        const index = typeof target === 'number' ? target : current + (target === 'prev' ? -1 : 1);
        // The normalizer of activeSlide$ clamps the index to the slide count, only the loop wrap is needed here
        activeSlide$.set(loop$() && count ? (index + count) % count : Math.max(0, index));
        return;
      }
      if (target === 'prev') {
        api.scrollPrev(jump);
      } else if (target === 'next') {
        api.scrollNext(jump);
      } else {
        api.scrollTo(target, jump);
      }
    };

    // Follows Embla, and scrolls Embla when the active slide is changed with patch.
    // When Embla becomes ready, the active slide wins: it may have changed while Embla was initializing.
    const selectedSnapSync$ = computed(() => {
      const snap = selectedScrollSnap$();
      if (untrack(initialized$)) {
        activeSlide$.set(snap);
      }
    });
    const activeSlideSync$ = computed(() => {
      const index = activeSlide$();
      if (initialized$() && index !== untrack(selectedScrollSnap$)) {
        untrack(() => scrollTo(index));
      }
    });

    const canScrollPrev$ = computed(() => {
      if (initialized$()) {
        return emblaStores.canScrollPrev$();
      }
      return slideCount$() > 1 && (loop$() || activeSlide$() > 0);
    });
    const canScrollNext$ = computed(() => {
      if (initialized$()) {
        return emblaStores.canScrollNext$();
      }
      const count = slideCount$();
      return count > 1 && (loop$() || activeSlide$() < count - 1);
    });

    // The plugin does not exist, or has not started, when Embla has a single snap
    const getAutoplay = () => {
      const api = emblaCarousel.api;
      return api && api.scrollSnapList().length > 1 ? api.plugins().autoplay : undefined;
    };
    const syncAutoplay = () => (untrack(ticking$) ? getAutoplay()?.play() : getAutoplay()?.stop());
    const autoplayDirective = browserDirective(() => {
      const unsubscribeInit = initialized$.subscribe((initialized) => {
        const api = emblaCarousel.api;
        if (initialized && api) {
          api
            // The plugin re-arms its timer after each slide change, even when the rotation was stopped by the change handler.
            // It only marks itself as playing after emitting the event, so the stop must wait for the end of the call
            .on('autoplay:timerset', () =>
              queueMicrotask(() => {
                if (!untrack(ticking$)) {
                  getAutoplay()?.stop();
                }
              })
            )
            // A manual change of slide restarts the delay
            .on('select', () => getAutoplay()?.reset())
            // Embla initializes its plugins again, which stops the autoplay
            .on('reInit', syncAutoplay);
        }
      });
      const unsubscribeRotating = ticking$.subscribe(syncAutoplay);
      return {
        destroy: () => {
          unsubscribeRotating();
          unsubscribeInit();
        }
      };
    });

    const onKeydown = (event: KeyboardEvent) => {
      const tabList = event.currentTarget as HTMLElement;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      const count = slideCount$();
      let destination: number;
      switch (event.key) {
        case 'ArrowLeft':
        case 'ArrowRight': {
          // The arrows wrap between the first and the last tab, even when the carousel does not loop
          const step = (event.key === 'ArrowRight') === (getComputedStyle(tabList).direction === 'rtl') ? -1 : 1;
          destination = (activeSlide$() + step + count) % count;
          break;
        }
        case 'Home':
          destination = 0;
          break;
        case 'End':
          destination = count - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      scrollTo(destination);
      // The focus follows the selected tab
      tabList.querySelectorAll<HTMLElement>('[role="tab"]')[activeSlide$()]?.focus();
    };

    const slideRegistration: Directive<{ id: string; index: number }> = () => {
      slideCount$.update((count) => count + 1);
      return { destroy: () => slideCount$.update((count) => count - 1) };
    };

    return {
      ...stateStores({
        ...emblaStores,
        ...stateProps,
        initialized$,
        selectedScrollSnap$,
        canScrollPrev$,
        canScrollNext$,
        direction$,
        ariaPrevLabel$,
        ariaNextLabel$,
        ariaPlayLabel$,
        ariaPauseLabel$,
        ariaIndicatorLabel$,
        ariaSlideLabel$,
        animation$,
        activeSlide$,
        autoplayInterval$,
        slideCount$: asReadable(slideCount$),
        playing$: asReadable(playing$),
        rotating$
      }),
      patch,
      api: {
        scrollPrev: (jump?: boolean) => scrollTo('prev', jump),
        scrollNext: (jump?: boolean) => scrollTo('next', jump),
        scrollTo: (index: number, jump?: boolean) => scrollTo(index, jump),
        play: () => playing$.set(true),
        pause: () => playing$.set(false),
        plugins: () => emblaCarousel.api?.plugins?.(),
        emblaApi: () => emblaCarousel.api
      },
      directives: {
        root: mergeDirectives(
          // Set synchronously before Embla measures the slides: styles can show only the active slide until then
          browserDirective((element: HTMLElement) => {
            element.classList.add('df-carousel-ready');
            return { destroy: () => element.classList.remove('df-carousel-ready') };
          }),
          emblaCarousel.directive,
          directiveSubscribe(selectedSnapSync$),
          directiveSubscribe(activeSlideSync$),
          autoplayDirective,
          // An authored dir attribute is kept unless a direction is set. Not a browser directive: it renders on the server
          (element: SSRHTMLElement) => {
            let applied = false;
            const unsubscribe = direction$.subscribe((direction) => {
              if (direction) {
                element.setAttribute('dir', direction);
                applied = true;
              } else if (applied) {
                element.removeAttribute('dir');
                applied = false;
              }
            });
            return { destroy: unsubscribe };
          },
          createAttributesDirective(() => ({
            attributes: {
              role: readable('region'),
              'aria-roledescription': readable('carousel')
            },
            events: {
              // Touch and pen fire enter events on tap and only leave on a tap elsewhere, which would keep the rotation paused
              pointerenter: (event) => {
                if (event.pointerType === 'mouse') {
                  hovered$.set(true);
                }
              },
              pointerleave: (event) => {
                if (event.pointerType === 'mouse') {
                  hovered$.set(false);
                }
              },
              focusin: (event) => {
                const target = event.target as HTMLElement;
                // The APG pattern stops the rotation when the keyboard focus enters the carousel
                if (rotating$() && target !== rotationButton && target.matches(':focus-visible')) {
                  playing$.set(false);
                }
              }
            }
          }))
        ),
        container: createAttributesDirective(() => ({
          attributes: {
            'aria-live': computed(() => (rotating$() && !hovered$() ? 'off' : 'polite'))
          }
        })),
        scrollPrev: createAttributesDirective(() => ({
          attributes: {
            'aria-label': ariaPrevLabel$,
            disabled: computed(() => !canScrollPrev$() || undefined)
          },
          events: {
            click: () => scrollTo('prev'),
            // Embla must not start a drag from the arrows, but the click still moves the focus to them
            mousedown: (event) => event.stopPropagation(),
            touchstart: (event) => event.stopPropagation()
          }
        })),
        scrollNext: createAttributesDirective(() => ({
          attributes: {
            'aria-label': ariaNextLabel$,
            disabled: computed(() => !canScrollNext$() || undefined)
          },
          events: {
            click: () => scrollTo('next'),
            // Embla must not start a drag from the arrows, but the click still moves the focus to them
            mousedown: (event) => event.stopPropagation(),
            touchstart: (event) => event.stopPropagation()
          }
        })),
        rotationButton: mergeDirectives(
          browserDirective((element: HTMLElement) => {
            rotationButton = element;
            return {
              destroy: () => {
                if (rotationButton === element) {
                  rotationButton = undefined;
                }
              }
            };
          }),
          createAttributesDirective(() => ({
            attributes: {
              'aria-label': computed(() => (playing$() ? ariaPauseLabel$() : ariaPlayLabel$()))
            },
            events: {
              click: () => playing$.update((playing) => !playing)
            }
          }))
        ),
        tabList: createAttributesDirective(() => ({
          attributes: {
            role: readable('tablist')
          },
          // The keys only apply to the tabs: elsewhere, changing the slide would make the focused element inert
          events: {
            keydown: onKeydown
          }
        })),
        tabIndicator: createAttributesDirective((slide$: ReadableSignal<{ id: string; index: number }>) => {
          const selected$ = computed(() => slide$().index === activeSlide$());
          return {
            events: {
              click: () => scrollTo(slide$().index)
            },
            attributes: {
              'aria-label': computed(() => ariaIndicatorLabel$()(slide$().index)),
              'aria-selected': computed(() => (selected$() ? 'true' : 'false')),
              'aria-controls': computed(() => slide$().id),
              role: readable('tab'),
              tabindex: computed(() => (selected$() ? '0' : '-1'))
            }
          };
        }),
        slide: mergeDirectives(
          slideRegistration,
          createAttributesDirective((slide$: ReadableSignal<{ id: string; index: number }>) => {
            const selected$ = computed(() => slide$().index === activeSlide$());
            return {
              attributes: {
                id: computed(() => slide$().id),
                role: readable('tabpanel'),
                'aria-label': computed(() => ariaSlideLabel$()(slide$().index, slideCount$())),
                // Slides never take the focus: only the arrows and the indicators do. Hidden slides are not read.
                inert: computed(() => (selected$() ? undefined : ''))
              }
            };
          })
        )
      }
    };
  }
);
