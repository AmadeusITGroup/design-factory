import { Component } from '@angular/core';

@Component({
  template: `
    <div id="container" class="p-3">
      <ul id="list-group-basic" class="list-group">
        <li class="list-group-item">These Boots Are Made For Walking</li>
        <li class="list-group-item">Eleanor, Put Your Boots On</li>
        <li class="list-group-item">Puss 'n' Boots</li>
        <li class="list-group-item">Die With Your Boots On</li>
        <li class="list-group-item">Fairies Wear Boots</li>
      </ul>

      <ul id="list-group-badge" class="list-group mt-4">
        @for (item of badgeItems; track item.label) {
          <li class="list-group-item d-flex justify-content-between align-items-center">
            {{ item.label }}
            <span class="badge rounded-pill bg-info">{{ item.count }}</span>
          </li>
        }
      </ul>
    </div>
  `
})
export class LegacyListGroupBasic {
  readonly badgeItems = [
    { label: 'Cras justo odio', count: 14 },
    { label: 'Dapibus ac facilisis in', count: 2 },
    { label: 'Morbi leo risus', count: 1 }
  ];
}
