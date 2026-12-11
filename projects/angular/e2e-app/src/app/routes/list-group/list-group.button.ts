import { Component, signal } from '@angular/core';
import { DfListGroup, DfListGroupItemButton } from '@design-factory/angular/list-group';

@Component({
  imports: [DfListGroup, DfListGroupItemButton],
  styleUrls: ['./list-group.demo.scss'],
  template: `
    <div id="container" class="list-group-stage">
      <h3>As buttons</h3>
      <div id="list-group-buttons" dfListGroup role="group" aria-label="Airports">
        @for (item of items; track item; let index = $index) {
          <button
            dfListGroupItem
            [active]="selectedButton() === index"
            [disabled]="disabledIndex === index"
            (click)="selectedButton.set(index)"
          >
            {{ item }}
          </button>
        }
      </div>
    </div>
  `
})
export class ListGroupButton {
  readonly items = ['Paris - All Airports', 'Charles De Gaulle', 'Le Bourget'];
  readonly disabledIndex = 2;
  readonly selectedButton = signal(0);
}
