import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  imports: [DfListGroup, DfListGroupItem],
  styleUrls: ['./list-group.demo.scss'],
  template: `
    <div id="container" class="list-group-stage">
      <h3>Without border</h3>
      <ul id="list-group-borderless" dfListGroup borderless>
        @for (item of items; track item) {
          <li dfListGroupItem>{{ item }}</li>
        }
      </ul>
    </div>
  `
})
export class ListGroupBorderless {
  readonly items = ['These Boots Are Made For Walking', 'Eleanor, Put Your Boots On', "Puss 'n' Boots"];
}
