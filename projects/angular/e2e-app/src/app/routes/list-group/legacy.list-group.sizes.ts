import { Component } from '@angular/core';

@Component({
  template: `
    <div id="container" class="d-flex flex-column gap-5 p-3">
      @for (size of sizes; track size.id) {
        <div>
          <h3>{{ size.label }}</h3>
          <div [id]="'list-group-' + size.id" class="list-group" [class]="size.cssClass">
            @for (item of items; track item; let index = $index) {
              <button
                type="button"
                class="list-group-item list-group-item-action"
                [class.active]="index === 0"
                [disabled]="index === 4"
                [attr.aria-current]="index === 0 ? true : null"
              >
                {{ item }}
              </button>
            }
          </div>
        </div>
      }
    </div>
  `
})
export class LegacyListGroupSizes {
  readonly sizes = [
    { id: 'sm', label: 'Small', cssClass: 'df-list-group-sm' },
    { id: 'lg', label: 'Large', cssClass: 'df-list-group-lg' }
  ];
  readonly items = [
    'Paris - All Airports',
    'Beauvais Tille',
    'Chalons Vatry',
    'Charles De Gaulle',
    'Le Bourget',
    'Orly'
  ];
}
