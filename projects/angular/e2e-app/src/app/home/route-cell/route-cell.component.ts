import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteCell } from '../route-utils';

/**
 * One card per component family. Cards with deprecated variants split into
 * two labeled columns; cards without stay single-column at full width. Both
 * layouts share the label/list shape so rows align across the divider when
 * split.
 */

@Component({
  selector: 'app-route-cell',
  imports: [RouterLink],
  template: `
    <article class="cell">
      <h3 class="cell__title">{{ cell().component }}</h3>
      <div class="cell__columns" [class.cell__columns--split]="cell().deprecated.length > 0">
        <div class="cell__column">
          <div class="cell__label">Artisanal</div>
          <ul class="cell__list">
            @for (entry of cell().current; track entry.routerLink) {
              <li>
                <a [routerLink]="entry.routerLink">{{ entry.variant || '(default)' }}</a>
              </li>
            }
          </ul>
        </div>
        @if (cell().deprecated.length > 0) {
          <div class="cell__column cell__column--legacy">
            <div class="cell__label">Legacy</div>
            <ul class="cell__list">
              @for (entry of cell().deprecated; track entry.routerLink) {
                <li>
                  <a [routerLink]="entry.routerLink">{{ entry.variant || '(default)' }}</a>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </article>
  `,
  styleUrls: ['./route-cell.component.scss']
})
export class RouteCellComponent {
  readonly cell = input.required<RouteCell>();
}
