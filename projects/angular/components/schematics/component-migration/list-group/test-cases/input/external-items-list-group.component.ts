import { Component } from '@angular/core';

@Component({
  selector: 'app-external-items-list-group',
  template: `
    <ul class="list-group">
      <li class="list-group-item">Local</li>
      <app-row></app-row>
      <li>
        <app-row></app-row>
      </li>
      @for (row of rows; track row) {
        <app-row [row]="row"></app-row>
      }
      <ng-container [ngTemplateOutlet]="rowTemplate"></ng-container>
      <ng-content></ng-content>
      <app-wrapper>
        <li class="list-group-item">Projected</li>
      </app-wrapper>
    </ul>

    <div class="list-group">
      @for (row of rows; track row) {
        <app-row [row]="row"></app-row>
      }
    </div>
  `
})
export class ExternalItemsListGroupComponent {
  rows = ['One'];
  rowTemplate = null;
}
