import { Component } from '@angular/core';

@Component({
  selector: 'df-md-col-3',
  host: { class: 'row row-cols-1 row-cols-sm-3 align-items-start' },
  template: `<ng-content />`
})
export class MdCol3Component {}
