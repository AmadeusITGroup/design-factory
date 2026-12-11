import { isPlatformBrowser } from '@angular/common';
import { Service, InjectionToken, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { BehaviorSubject, combineLatest, fromEvent, Observable, Subscription } from 'rxjs';
import { map, take } from 'rxjs/operators';

// Default DF breakpoints
export const DF_BREAKPOINTS_VAR_DEFAULT = {
  xs: '--df-breakpoint-xs',
  sm: '--df-breakpoint-sm',
  md: '--df-breakpoint-md',
  lg: '--df-breakpoint-lg',
  xl: '--df-breakpoint-xl',
  xxl: '--df-breakpoint-xxl',
  xxxl: '--df-breakpoint-xxxl'
};

export const BREAKPOINTS_VARS = new InjectionToken('Bootstrap Breakpoints', {
  providedIn: 'root',
  factory() {
    return DF_BREAKPOINTS_VAR_DEFAULT;
  }
});

/**
 * @deprecated The DfBreakpoints service was deprecated in 22.0, use `trackWindow` from `@design-factory/angular/breakpoints` instead
 */
@Service()
export class DfBreakpoints {
  private readonly _breakPoints$ = new BehaviorSubject<Record<string, string> | null>(null);

  private readonly _breakPointsVar = inject<Record<string, string>>(BREAKPOINTS_VARS);
  private readonly platformID = inject(PLATFORM_ID);

  constructor() {
    this.initBreakpoints();
  }

  get breakPoints$(): Observable<Record<string, string> | null> {
    return this._breakPoints$.asObservable();
  }

  private initBreakpoints() {
    let breakPoints = null;
    if (isPlatformBrowser(this.platformID) && this._breakPoints$.value === null) {
      // we are in a browser so CSS variable are accessible
      // we init the BP only once
      const styles = window.getComputedStyle(document.documentElement) as any;
      const bpArray = [];
      for (const el of Object.keys(this._breakPointsVar)) {
        const curValue = this._breakPointsVar[el];
        const bpValue = Number.parseInt(styles.getPropertyValue(curValue), 10);
        if (isNaN(bpValue)) {
          // We should never enter here. Only if people did not put the correct list of CSS vars...
          // Or if the CSS is not arrived yet.
          // What should we do then?
          // TODO init from the default list provided if we want to?
        } else {
          bpArray.push([el, bpValue]);
        }
      }
      breakPoints = this.generate(bpArray);
      // In case the first page contains the directive and the CSS vars are not available
      // We may need to launch a second init at load time.
      if (Object.keys(breakPoints).length === 0) {
        fromEvent(window, 'load')
          .pipe(take(1))
          .subscribe(() => {
            // Init once as the service is available everywhere
            // We do not check if the CSS variable are changing over time
            // here onload the CSS var should be available
            this.initBreakpoints();
          });
      }
    }
    this._breakPoints$.next(breakPoints);
  }

  // Utilities to use if you want to create your own queries with your values.
  // sizes is an array of array BreakPoints with sizes[0] --> identifier of the BreakPoint
  // sizes[1] px value of the BreakPoint
  generate(sizes: any[][]): Record<string, string> {
    sizes = sizes.sort((a, b) => a[1] - b[1]);
    const dict: { [key: string]: string } = {};
    for (let i = 0; i < sizes.length; i++) {
      const name = sizes[i][0];
      const min = sizes[i][1];
      const max = i === sizes.length - 1 ? undefined : sizes[i + 1][1];
      if (min === 0) {
        dict[name] = `(max-width: ${max - 0.01}px)`;
      } else if (max) {
        dict[name] = `(max-width: ${max - 0.01}px) and (min-width: ${min}px)`;
      } else {
        dict[name] = `(min-width: ${min}px)`;
      }
    }
    return dict;
  }
}

export interface MediaQueryListMeta {
  mediaQueryList: MediaQueryList;
  mediaQueryList$: BehaviorSubject<MediaQueryListEvent>;
}

export interface MediaBreakpointsState {
  matches: boolean;
  breakpoints: { [key: string]: boolean };
}

/**
 * @deprecated The DfMediaQuery service was deprecated in 22.0, use `trackWindow` from `@design-factory/angular/breakpoints` instead
 */
@Service()
export class DfMediaQuery {
  private readonly _isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  notSupported(query: string): Partial<MediaQueryList> {
    return { matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {} };
  }

  matchMedia(query: string): MediaQueryList {
    if (this._isBrowser && window.matchMedia) {
      return window.matchMedia(query);
    } else {
      return this.notSupported(query) as MediaQueryList;
    }
  }
}

/**
 * @deprecated The DfMediaObserver service was deprecated in 22.0, use `trackWindow` from `@design-factory/angular/breakpoints` instead
 */
@Service()
export class DfMediaObserver implements OnDestroy {
  private readonly _subscription: Subscription = new Subscription();

  private readonly _queries = new Map<string, MediaQueryListMeta>();
  private readonly _mediaQuery = inject(DfMediaQuery);

  /**
   * Verifies if at least one of the provided media-queries is matching
   * the current viewport
   */
  matches(queries: string[] | string): boolean {
    queries = this._flattenQueries(Array.isArray(queries) ? queries : [queries]);
    return queries.some((q) => this._registerQuery(q)!.mediaQueryList.matches);
  }

  /**
   * Produces an observable for a set of media-queries that will emit
   * meta information for any changes of the given queries.
   * @param value One or more media-queries to be observed.
   * @returns A stream of matches meta object for the given media-queries.
   */
  observe(queries: string | string[]): Observable<MediaBreakpointsState> {
    queries = this._flattenQueries(Array.isArray(queries) ? queries : [queries]);
    return combineLatest(queries.map((q) => this._registerQuery(q)!.mediaQueryList$)).pipe(
      map((events: MediaQueryListEvent[]): MediaBreakpointsState =>
        events.reduce(
          (result, event) => {
            result.matches = result.matches || event.matches;
            result.breakpoints[event.media] = event.matches;
            return result;
          },
          { matches: false, breakpoints: {} } as MediaBreakpointsState
        )
      )
    );
  }

  ngOnDestroy() {
    this._subscription.unsubscribe();
  }

  private _flattenQueries(queries: string[]): string[] {
    return queries.map((q) => q.split(',')).reduce((flat, a) => flat.concat(a));
  }

  private _registerQuery(query: string): MediaQueryListMeta | undefined {
    if (this._queries.has(query)) {
      return this._queries.get(query);
    }
    const queryList: MediaQueryList = this._mediaQuery.matchMedia(query);
    const queryList$ = new BehaviorSubject<MediaQueryListEvent>({
      media: query,
      matches: queryList.matches
    } as MediaQueryListEvent);
    this._subscription.add(
      fromEvent(queryList, 'change').subscribe((event: Event) => {
        queryList$.next(event as MediaQueryListEvent);
      })
    );
    const meta: MediaQueryListMeta = { mediaQueryList: queryList, mediaQueryList$: queryList$ };
    this._queries.set(query, meta);
    return meta;
  }
}
