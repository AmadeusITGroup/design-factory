import { Component } from '@angular/core';

@Component({
  selector: 'app-orphan-list-group',
  template: `
    <!-- TODO(df-migration list-group.orphan-item): This list-group-item is not inside a list group in this template; its group is usually in a parent template. It was kept: find the parent group and migrate both together; see guide. -->
    <li class="list-group-item">Item rendered inside a parent group</li>

    @for (row of rows; track row) {
      <!-- TODO(df-migration list-group.orphan-item): This list-group-item is not inside a list group in this template; its group is usually in a parent template. It was kept: find the parent group and migrate both together; see guide. -->
      <div class="list-group-item d-flex">
        {{ row }}
        <span class="list-group-item">Nested orphan</span>
      </div>
    }

    <!-- TODO(df-migration list-group.layout-variant): [human] Horizontal or numbered list groups have no dfListGroup equivalent. Reassess the layout and migrate manually. -->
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
