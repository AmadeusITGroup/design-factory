import { Component, signal } from '@angular/core';

@Component({
  selector: 'e2e-tables-expandable',
  template: `
    <table class="table">
      <caption class="visually-hidden">
        Expandable table
      </caption>
      <thead>
        <tr>
          <th>Header 1</th>
          <th>Header 2</th>
          <th>Header 3</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Click on the plus</td>
          <td>to "expand" the row</td>
          <td>
            <button
              type="button"
              (click)="toggleRow()"
              aria-label="expand row below"
              aria-controls="expandableRow"
              [attr.aria-expanded]="isExpanded()"
              class="btn btn-outline-primary df-btn-icononly fal fa-plus"
            ></button>
          </td>
        </tr>
        <tr [class.d-none]="!isExpanded()" id="expandableRow">
          <!-- TODO here put a picture of Cell from Dragon Ball -->
          <td colspan="3">Hidden cell is now visible</td>
        </tr>
        <tr>
          <td>Cell</td>
          <td>Cell</td>
          <td>Cell</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td class="fw-bold">Footer 1</td>
          <td class="fw-bold">Footer 2</td>
          <td class="fw-bold">Footer 3</td>
        </tr>
      </tfoot>
    </table>
  `
})
export class LegacyTableExpandable {
  readonly isExpanded = signal(false);

  toggleRow() {
    this.isExpanded.update((v) => !v);
  }
}
