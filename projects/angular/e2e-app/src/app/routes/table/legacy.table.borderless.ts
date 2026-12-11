import { Component } from '@angular/core';

@Component({
  selector: 'e2e-tables-borderless',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <table class="table table-borderless">
      <caption class="visually-hidden">
        Borderless table
      </caption>
      <thead>
        <tr>
          <th scope="col">Header 1</th>
          <th scope="col">Header 2</th>
          <th scope="col">Header 3</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Cell</td>
          <td>Cell</td>
          <td>Cell</td>
        </tr>
        <tr>
          <td>Cell</td>
          <td>Cell</td>
          <td>Cell</td>
        </tr>
        <tr>
          <td>Cell</td>
          <td>Cell</td>
          <td>Cell</td>
        </tr>
      </tbody>
    </table>
  `
})
export class LegacyTableBorderless {}
