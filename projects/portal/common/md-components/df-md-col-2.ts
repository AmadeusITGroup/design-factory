import { Component } from '@angular/core';

@Component({
  selector: 'df-md-col-2',
  host: { class: 'row row-cols-1 row-cols-sm-2 align-items-start' },
  template: `<ng-content />`
})
export class MdCol2Component {}
