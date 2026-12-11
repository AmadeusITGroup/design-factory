import { inject, Service, NgZone, DestroyRef, PLATFORM_ID, DOCUMENT, signal } from '@angular/core';
import { DfScrollSpyController } from './scrollspy';
import { isPlatformBrowser } from '@angular/common';
import { defaultProcessChanges, toFragmentElement } from './scrollspy.utils';

const MATCH_THRESHOLD = 3;

/** Scroll behavior used when neither `scrollTo()` nor `start()` specifies one. */
const DEFAULT_SCROLL_BEHAVIOR = 'smooth';

export type DfScrollSpyProcessChanges = (
  state: {
    entries: IntersectionObserverEntry[];
    rootElement: HTMLElement;
    fragments: Set<Element>;
    scrollSpy: DfScrollSpyService;
    options: DfScrollSpyOptions;
  },
  changeActive: (active: string) => void,
  context: object
) => void;

/**
 * Options passed to the `DfScrollSpyService.start()` method for scrollspy initialization.
 *
 * It contains a subset of the `IntersectionObserverInit` options, as well as additional optional properties
 * like `processChanges` or `fragments`.
 *
 * @since 22.1
 */
export interface DfScrollSpyOptions extends Pick<IntersectionObserverInit, 'root' | 'rootMargin' | 'threshold'> {
  /**
   * An optional initial fragment to scroll to when the service starts.
   */
  initialFragment?: string | HTMLElement;

  /**
   * An optional list of fragments to observe when the service starts.
   * You can alternatively use `.observe()` to add fragments individually.
   */
  fragments?: (string | HTMLElement)[];

  /**
   * An optional function that is called when the `IntersectionObserver` detects a change.
   * It is used to determine if currently active fragment should be changed.
   *
   * You can override this function to provide your own scrollspy logic.
   * It provides:
   *  - a scrollspy `state` (observer entries, root element, fragments, scrollSpy instance, etc.)
   *  - a `changeActive` function that should be called with the new active fragment
   *  - a `context` that is persisted between calls
   */
  processChanges?: DfScrollSpyProcessChanges;

  /**
   * An optional `IntersectionObserver` root element. If not provided, the document element will be used.
   */
  root?: HTMLElement;

  /**
   * An optional `IntersectionObserver` margin for the root element.
   */
  rootMargin?: string;

  /**
   * An optional default scroll behavior to use when using the `.scrollTo()` method.
   */
  scrollBehavior?: 'auto' | 'smooth';

  /**
   * An optional `IntersectionObserver` threshold.
   */
  threshold?: number | number[];
}

/**
 * A scrollspy service that tracks elements scrolling in and out of view.
 *
 * Provided automatically by the `dfScrollSpy` directive, or manually via a `providers` array.
 *
 * @since 22.1
 */
@Service()
export class DfScrollSpyService implements DfScrollSpyController {
  private _observer: IntersectionObserver | null = null;

  private _containerElement: HTMLElement | null = null;
  private readonly _fragments = new Set<Element>();
  /**
   * Fragments handed in before `start()`, buffered until the observer exists. With the directive the
   * container starts before its fragments register, so this only matters for direct service usage and
   * for the `fragments` start option.
   */
  private readonly _preRegisteredFragments = new Set<string | HTMLElement>();

  /**
   * The currently active fragment id, empty string if none.
   */
  private readonly _active = signal('');

  private readonly _document = inject(DOCUMENT);
  private readonly _platformId = inject(PLATFORM_ID);
  /** The scroll behavior passed to the current `start()` call, if any. */
  private _scrollBehavior: 'auto' | 'smooth' | undefined;
  private _scrollRequest = 0;
  private readonly _zone = inject(NgZone);

  constructor() {
    inject(DestroyRef).onDestroy(() => this._cleanup());
  }

  /**
   * The currently active fragment id. Returns empty string if none.
   */
  readonly active = this._active.asReadonly();

  /**
   * Starts the scrollspy service and observes specified fragments.
   *
   * You can specify a list of options to pass, like the root element, initial fragment, scroll behavior, etc.
   * See the [`DfScrollSpyOptions`](#/components/scrollspy/api#DfScrollSpyOptions) interface for more details.
   */
  start(options?: DfScrollSpyOptions) {
    // The `dfScrollSpy` directive calls this from `afterNextRender`, which never runs on the server,
    // so this guard is only reached when the service is used directly - which is supported, and would
    // otherwise blow up on `IntersectionObserver` during SSR.
    if (!isPlatformBrowser(this._platformId)) {
      return;
    }

    this._cleanup();

    const { root, rootMargin, scrollBehavior, threshold, fragments, processChanges } = options ?? {};
    this._containerElement = root ?? this._document.documentElement;
    this._scrollBehavior = scrollBehavior;

    const processChangesFn = processChanges ?? defaultProcessChanges;
    // Both are constant for this run: `context` is deliberately shared across callbacks so
    // `processChanges` can persist state between them, and copying the options once avoids
    // re-allocating an object on every intersection callback.
    const context = {};
    const resolvedOptions = { ...options };

    this._observer = new IntersectionObserver(
      (entries) =>
        processChangesFn(
          {
            entries,
            rootElement: this._containerElement!,
            fragments: this._fragments,
            scrollSpy: this,
            options: resolvedOptions
          },
          (active: string) => this._active.set(active),
          context
        ),
      {
        root: root ?? this._document,
        ...(rootMargin && { rootMargin }),
        ...(threshold && { threshold })
      }
    );

    // fragments registered before starting are merged with the ones passed as options
    for (const element of [...this._preRegisteredFragments, ...(fragments ?? [])]) {
      this.observe(element);
    }

    this._preRegisteredFragments.clear();
  }

  /**
   * Stops the service and unobserves all fragments.
   */
  stop() {
    this._cleanup();
    this._active.set('');
  }

  /**
   * Scrolls to a fragment, it must be known to the service and contained in the root element.
   * An id or an element reference can be passed.
   *
   * Standard [`ScrollOptions`](https://developer.mozilla.org/docs/Web/API/ScrollOptions) can be passed.
   */
  scrollTo(fragment: string | HTMLElement, options?: ScrollOptions) {
    // Not started yet: there is nothing to scroll. This is what makes an early `scrollTo` harmless.
    const containerElement = this._containerElement;
    if (!containerElement) {
      return;
    }

    const fragmentElement = toFragmentElement(containerElement, fragment);
    if (!fragmentElement) {
      return;
    }

    const { behavior } = { behavior: this._scrollBehavior ?? DEFAULT_SCROLL_BEHAVIOR, ...options };
    const scrollRequest = ++this._scrollRequest;
    containerElement.scrollTo({ top: fragmentElement.offsetTop - containerElement.offsetTop, behavior });

    let lastOffset = containerElement.scrollTop;
    let matchCounter = 0;

    // The active fragment must only be updated once scrolling has settled, and there is no clean way
    // to detect that at the moment.
    // TODO: replace this requestAnimationFrame polling with the `scrollend` event once it is
    // available across our supported browsers (missing in Safari at the time of writing).
    this._zone.runOutsideAngular(() => {
      // Ignore stale settle callbacks after a newer navigation, stop, or restart.
      const updateActiveWhenScrollingIsFinished = () => {
        if (scrollRequest !== this._scrollRequest) {
          return;
        }

        const sameOffsetAsLastTime = lastOffset === containerElement.scrollTop;
        matchCounter = sameOffsetAsLastTime ? matchCounter + 1 : 0;

        if (!sameOffsetAsLastTime || matchCounter < MATCH_THRESHOLD) {
          lastOffset = containerElement.scrollTop;
          requestAnimationFrame(updateActiveWhenScrollingIsFinished);
          return;
        }

        // No `NgZone.run` needed: writing a signal schedules change detection on its own,
        // independently of zones. The loop stays outside the zone so it does not trigger change
        // detection on every animation frame.
        this._active.set(fragmentElement.id);
      };

      requestAnimationFrame(updateActiveWhenScrollingIsFinished);
    });
  }

  /**
   * Adds a fragment to observe. It must be contained in the root element.
   * An id or an element reference can be passed.
   */
  observe(fragment: string | HTMLElement) {
    if (!this._observer) {
      this._preRegisteredFragments.add(fragment);
      return;
    }

    const fragmentElement = toFragmentElement(this._containerElement, fragment);

    if (fragmentElement && !this._fragments.has(fragmentElement)) {
      this._fragments.add(fragmentElement);
      this._observer.observe(fragmentElement);
    }
  }

  /**
   * Unobserves a fragment.
   * An id or an element reference can be passed.
   */
  unobserve(fragment: string | HTMLElement) {
    if (!this._observer) {
      this._preRegisteredFragments.delete(fragment);
      return;
    }

    const fragmentElement = toFragmentElement(this._containerElement, fragment);
    // Skip the observer churn below unless we actually removed something we were observing.
    if (!fragmentElement || !this._fragments.delete(fragmentElement)) {
      return;
    }

    // Removing and re-adding the remaining fragments makes the observer report again, which is what
    // recomputes the active fragment.
    this._observer.disconnect();
    for (const remaining of this._fragments) {
      this._observer.observe(remaining);
    }
  }

  private _cleanup() {
    this._scrollRequest++;
    this._fragments.clear();
    this._observer?.disconnect();
    this._scrollBehavior = undefined;
    this._observer = null;
    this._containerElement = null;
  }
}
