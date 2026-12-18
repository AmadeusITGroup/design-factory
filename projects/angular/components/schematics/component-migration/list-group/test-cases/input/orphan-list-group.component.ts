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
  `
})
export class OrphanListGroupComponent {
  rows = ['One'];
  go() {}
}
