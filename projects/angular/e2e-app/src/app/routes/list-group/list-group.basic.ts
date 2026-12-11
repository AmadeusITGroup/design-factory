import { Component } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import {
  DfListGroup,
  DfListGroupItem,
  DfListGroupItemContent,
  DfListGroupItemTrailing
} from '@design-factory/angular/list-group';

@Component({
  imports: [DfBadge, DfListGroup, DfListGroupItem, DfListGroupItemContent, DfListGroupItemTrailing],
  styleUrls: ['./list-group.demo.scss'],
  template: `
    <div id="container" class="list-group-stage">
      <ul id="list-group-basic" dfListGroup>
        <li dfListGroupItem>These Boots Are Made For Walking</li>
        <li dfListGroupItem>Eleanor, Put Your Boots On</li>
        <li dfListGroupItem>Puss 'n' Boots</li>
      </ul>

      <div id="list-group-div" dfListGroup>
        @for (item of badgeItems; track item.label) {
          <div dfListGroupItem>
            <df-list-group-item-content>{{ item.label }}</df-list-group-item-content>
            <df-list-group-item-trailing>
              <df-badge type="info">{{ item.count }}</df-badge>
            </df-list-group-item-trailing>
          </div>
        }
      </div>
    </div>
  `
})
export class ListGroupBasic {
  readonly badgeItems = [
    { label: 'Cras justo odio', count: 14 },
    { label: 'Dapibus ac facilisis in', count: 2 },
    { label: 'Morbi leo risus', count: 1 }
  ];
}
