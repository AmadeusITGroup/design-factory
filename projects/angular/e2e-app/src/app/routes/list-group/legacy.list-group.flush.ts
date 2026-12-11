import { Component } from '@angular/core';

@Component({
  template: `
    <div id="container" class="p-3">
      <h3>Without radius</h3>
      <ul id="list-group-no-radius" class="list-group rounded-0">
        @for (item of items; track item) {
          <li class="list-group-item rounded-0">{{ item }}</li>
        }
      </ul>

      <h3 class="mt-4">Without border</h3>
      <ul id="list-group-flush" class="list-group list-group-flush">
        @for (item of items; track item) {
          <li class="list-group-item">{{ item }}</li>
        }
      </ul>

      <h3 class="mt-4">Without border and x-padding</h3>
      <ul id="list-group-flush-no-padding" class="list-group list-group-flush">
        @for (item of items; track item) {
          <li class="list-group-item px-0">{{ item }}</li>
        }
      </ul>
    </div>
  `
})
export class LegacyListGroupFlush {
  readonly items = [
    'These Boots Are Made For Walking',
    'Eleanor, Put Your Boots On',
    "Puss 'n' Boots",
    'Die With Your Boots On'
  ];
}
