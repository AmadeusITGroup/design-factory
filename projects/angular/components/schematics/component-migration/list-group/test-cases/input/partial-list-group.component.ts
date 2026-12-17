import { Component } from '@angular/core';

@Component({
  selector: 'app-partial-list-group',
  template: `
    <ul class="list-group">
      <li class="list-group-item">Plain</li>
      <li class="list-group-item"><input type="checkbox" /> Checkbox</li>
      <li class="list-group-item list-group-item-danger">Danger</li>
      <li class="list-group-item" (keydown.enter)="go()">Keyboard</li>
      <button type="button" class="list-group-item">Plain button</button>
      <span class="list-group-item">Span host</span>
      <li class="list-group-item">
        <div class="d-flex">
          <app-row class="flex-grow-1 list-group-item border-0"></app-row>
        </div>
      </li>
      <li class="list-group-item d-flex justify-content-between">
        <span class="list-group-item">Nested leading</span>
        <span class="badge">1</span>
      </li>
    </ul>
  `
})
export class PartialListGroupComponent {
  go() {}
}
