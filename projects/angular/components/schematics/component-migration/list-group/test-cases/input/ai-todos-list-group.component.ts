import { Component } from '@angular/core';

@Component({
  selector: 'app-ai-todos-list-group',
  template: `
    <ul class="list-group border-0">
      <li class="list-group-item">Static</li>
    </ul>

    <ul class="list-group">
      <a class="list-group-item" (click)="go()">Placeholder</a>
      <li class="list-group-item" (click)="go()">Clickable</li>
      <li class="list-group-item" [ngClass]="itemClass">Dynamic</li>
      <li class="list-group-item rounded-0">Static</li>
      <button class="list-group-item list-group-item-action">
        Name <button type="button" (click)="go()">Remove</button>
      </button>
    </ul>
  `
})
export class AiTodosListGroupComponent {
  itemClass = 'x';
  go() {}
}
