import { Component } from '@angular/core';

@Component({
  selector: 'app-orphan-list-group',
  template: `
    <li class="list-group-item">Item rendered inside a parent group</li>

    @for (row of rows; track row) {
      <div class="list-group-item d-flex">
        {{ row }}
        <span class="list-group-item">Nested orphan</span>
      </div>
    }

    <ul class="list-group-numbered">
      <li class="list-group-item">Numbered</li>
    </ul>

    <ul dfListGroup>
      <li dfListGroupItem>Migrated</li>
      <li class="list-group-item" (click)="go()">Kept by a previous run</li>
    </ul>

    <div class="container-fluid list-group-item border-0 {{ dark ? 'bg-light' : '' }}">Interpolated class</div>
    <div [ngClass]="{ 'list-group-item': dark }">Bound class</div>
    <div [class.list-group-item]="dark">Class binding</div>
  `
})
export class OrphanListGroupComponent {
  rows = ['One'];
  dark = false;
  go() {}
}
