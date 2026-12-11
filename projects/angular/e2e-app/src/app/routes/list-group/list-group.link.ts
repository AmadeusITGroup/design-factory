import { Component, signal } from '@angular/core';
import { DfListGroup, DfListGroupItemLink } from '@design-factory/angular/list-group';

@Component({
  imports: [DfListGroup, DfListGroupItemLink],
  styleUrls: ['./list-group.demo.scss'],
  template: `
    <div id="container" class="list-group-stage">
      <h3>As links</h3>
      <div id="list-group-links" dfListGroup>
        @for (item of items; track item; let index = $index) {
          <a
            dfListGroupItem
            href="javascript:void(0);"
            [active]="selectedLink() === index"
            [disabled]="disabledIndex === index"
            (click)="selectedLink.set(index)"
            >{{ item }}</a
          >
        }
      </div>
    </div>
  `
})
export class ListGroupLink {
  readonly items = ['Paris - All Airports', 'Charles De Gaulle', 'Le Bourget'];
  readonly disabledIndex = 2;
  readonly selectedLink = signal(0);
}
