import { Component } from '@angular/core';

@Component({
  selector: 'e2e-tables-striped',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <table class="table table-striped">
      <caption class="visually-hidden">
        Table with striped rows
      </caption>
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">First</th>
          <th scope="col">Last</th>
          <th scope="col">Handle</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">1</th>
          <td>Mark</td>
          <td>Otto</td>
          <td>&#64;mdo</td>
        </tr>
        <tr>
          <th scope="row">2</th>
          <td>Jacob</td>
          <td>Thornton</td>
          <td>&#64;fat</td>
        </tr>
        <tr>
          <th scope="row">3</th>
          <td>Larry</td>
          <td>the Bird</td>
          <td>&#64;twitter</td>
        </tr>
      </tbody>
    </table>
  `
})
export class LegacyTableStriped {}
