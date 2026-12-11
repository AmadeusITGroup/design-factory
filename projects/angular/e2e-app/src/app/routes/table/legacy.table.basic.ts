import { Component } from '@angular/core';

@Component({
  selector: 'e2e-tables-basic',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <table class="table">
      <caption class="visually-hidden">
        Basic table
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
export class LegacyTableBasic {}
