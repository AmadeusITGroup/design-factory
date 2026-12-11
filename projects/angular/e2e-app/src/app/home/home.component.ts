import { Component, computed, signal } from '@angular/core';
import { extract, partial_ratio } from 'fuzzball';
import generatedRoutes from '../app.routes.generated';
import { RouteCellComponent } from './route-cell/route-cell.component';
import { groupByComponent, parseTestRoute, RouteCell, RouteEntry } from './route-utils';
import { SearchBoxComponent } from './search-box/search-box.component';

/** Minimum fuzzball score (0-100). Tuned to forgive typos without matching noise. */
const FUZZY_CUTOFF = 80;

/** Generated route list is static — parse once at module load. */
const ALL_ENTRIES: readonly RouteEntry[] = generatedRoutes.map((r) => parseTestRoute(r.path));

/**
 * Index page listing every generated test route, grouped by component family
 * and filterable by fuzzy search. URL persistence of the query lives inside
 * `<app-search-box>`.
 */
@Component({
  selector: 'app-home',
  imports: [SearchBoxComponent, RouteCellComponent],
  template: `
    <div class="home">
      <header class="home__header">
        <app-search-box [(value)]="searchInput" />
      </header>

      @if (cells().length === 0) {
        <p class="home__empty">No routes match &ldquo;{{ searchInput() }}&rdquo;</p>
      } @else {
        <div class="home__grid">
          @for (cell of cells(); track cell.component) {
            <app-route-cell [cell]="cell" />
          }
        </div>
      }
    </div>
  `,
  styleUrls: ['./home.component.scss']
})
export default class HomeComponent {
  readonly searchInput = signal('');

  /**
   * Visible cells. With an empty query we group all entries; otherwise we
   * fuzzy-filter first. Fuzzball returns `[match, score, originalIndex]`
   * tuples, so we can map indexes back into `ALL_ENTRIES` instead of keeping
   * a parallel search-key array.
   */
  readonly cells = computed<RouteCell[]>(() => {
    const trimmed = this.searchInput().trim().toLowerCase();
    if (!trimmed) {
      return groupByComponent(ALL_ENTRIES);
    }
    const matches = extract(
      trimmed,
      ALL_ENTRIES.map((e) => e.searchKey),
      { scorer: partial_ratio, cutoff: FUZZY_CUTOFF }
    );
    return groupByComponent(matches.map(([, , i]) => ALL_ENTRIES[i]));
  });
}
