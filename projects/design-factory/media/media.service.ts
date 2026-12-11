import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map, switchMap } from 'rxjs/operators';
import { DfBreakpoints, DfMediaObserver } from './mediaUtils.service';

/**
 * Services you can use to get indication about the current width screen of your application
 * the matchMedia JS feature (https://developer.mozilla.org/fr/docs/Web/API/Window/matchMedia)
 *
 * @deprecated The DfMedia service was deprecated in 22.0, use `trackWindow` from `@design-factory/angular/breakpoints` instead
 */
@Service()
export class DfMedia {
  private readonly mediaObserver = inject(DfMediaObserver);
  private readonly _breakPointsService = inject(DfBreakpoints);

  initQueries(mediaOrBreakpoints: string | string[], breakPoints: { [key: string]: string } = {}): string[] {
    const queries: string[] = [];
    if (Array.isArray(mediaOrBreakpoints)) {
      for (const el of mediaOrBreakpoints) {
        queries.push(breakPoints[el] ? breakPoints[el] : el);
      }
    } else {
      queries.push(breakPoints[mediaOrBreakpoints] ? breakPoints[mediaOrBreakpoints] : mediaOrBreakpoints);
    }
    return queries;
  }

  /**
   * Getter to have the observable indication if you are or not in the current scope of your queries
   * If one queries is matching result is `True` otherwise result is `False`
   * @param mediaOrBreakpoints either media query string/Array of string or/and in case of BS usage a
   * string/Array of string of the breakpoints name (sm...).
   */
  getObservable(mediaOrBreakpoints: string | string[]): Observable<boolean> {
    return this._breakPointsService.breakPoints$.pipe(
      map((breakpoints) => {
        return breakpoints ? this.initQueries(mediaOrBreakpoints, breakpoints) : this.initQueries(mediaOrBreakpoints);
      }),
      switchMap((query) => {
        return this.mediaObserver.observe(query);
      }),
      map((value) => value.matches),
      distinctUntilChanged()
    );
  }
}
