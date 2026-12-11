import { afterNextRender, Component, effect, inject, Injector, model } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { form, FormField } from '@angular/forms/signals';

const QUERY_PARAM = 'q';

/**
 * Controlled search input with a clear button. Owns its sync with the `?q=`
 * URL param so the parent only deals with the value as a signal.
 *
 * URL sync runs browser-only via `afterNextRender` — running it during SSR
 * would let `@angular/ssr` observe the `Location.replaceState` call and
 * emit it as a 302, stripping `?q=` before the client ever sees it.
 *
 * The URL is read once as a deep-link seed via `route.snapshot.queryParamMap`;
 * we don't subscribe to changes. Back-navigation still works because the
 * router destroys and reconstructs the host on each visit, re-running the seed.
 *
 * Writes use `router.createUrlTree` (correct encoding, `relativeTo`
 * resolution, `merge` to preserve unrelated params) but bypass `navigate` —
 * `Location.replaceState` updates the address bar with no history entry, no
 * zone churn, no debouncing needed.
 */
@Component({
  selector: 'app-search-box',
  imports: [FormField],
  template: `
    <div class="search">
      <input
        class="search__input"
        type="search"
        placeholder="Search routes…"
        aria-label="Search routes"
        [formField]="valueForm"
      />
      @if (value()) {
        <button type="button" class="search__clear" aria-label="Clear search" (click)="value.set('')">×</button>
      }
    </div>
  `,
  styleUrls: ['./search-box.component.scss']
})
export class SearchBoxComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);

  readonly value = model.required<string>();
  readonly valueForm = form(this.value);

  constructor() {
    const injector = inject(Injector);
    afterNextRender(() => {
      this.value.set(this.route.snapshot.queryParamMap.get(QUERY_PARAM) ?? '');

      effect(
        () => {
          const tree = this.router.createUrlTree([], {
            relativeTo: this.route,
            queryParams: { [QUERY_PARAM]: this.value() || null },
            queryParamsHandling: 'merge'
          });
          this.location.replaceState(this.router.serializeUrl(tree));
        },
        { injector }
      );
    });
  }
}
