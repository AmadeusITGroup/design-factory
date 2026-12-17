import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-list-group',
  template: `
    <ul class="list-group" role="listbox">
      <li class="list-group-item" role="option" aria-selected="true">One</li>
    </ul>

    <ul class="list-group">
      <li class="list-group-item" [attr.aria-selected]="selected">One</li>
    </ul>

    <mat-tree class="list-group">
      <li class="list-group-item">Node</li>
    </mat-tree>

    <ul class="list-group list-group-horizontal">
      <li class="list-group-item">One</li>
    </ul>

    <ol class="list-group list-group-numbered">
      <li class="list-group-item">One</li>
    </ol>

    <ul class="list-group" [ngClass]="groupClass">
      <li class="list-group-item">One</li>
    </ul>

    <ul class="list-group">
      <li class="list-group-item">
        Outer
        <ul class="list-group list-group-horizontal">
          <li class="list-group-item">Inner</li>
        </ul>
      </li>
    </ul>
  `
})
export class SkippedListGroupComponent {
  selected = true;
  groupClass = 'x';
}
