import { inject, InjectionToken, Signal } from '@angular/core';
import { NavigationEnd, PRIMARY_OUTLET, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';

export interface DfNavigation {
  url: string;
  baseUrl: string;
  fragment: string;
  segments: string[];
}

/**
 * Converts router's `NavigationEnd` event stream into a much simpler signal of DfNavigation
 */
export const NAVIGATION = new InjectionToken<Signal<DfNavigation>>('NAVIGATION', {
  providedIn: 'root',
  factory: () => {
    const router = inject(Router);
    return toSignal<DfNavigation, DfNavigation>(
      router.events.pipe(
        filter((event) => event instanceof NavigationEnd),
        map(() => router.currentNavigation()?.finalUrl),
        filter((urlTree) => !!urlTree),
        map((urlTree) => {
          const segments = urlTree.root.children[PRIMARY_OUTLET]?.segments.map((s) => s.path) ?? [];
          return {
            url: urlTree.toString(),
            baseUrl: '/' + segments.join('/'),
            fragment: urlTree.fragment ?? '',
            segments
          };
        })
      ),
      { initialValue: { url: '', baseUrl: '', fragment: '', segments: [] } }
    );
  }
});
