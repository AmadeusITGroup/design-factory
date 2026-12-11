import { Component } from '@angular/core';

@Component({
  selector: 'df-md-caption',
  host: {
    class: 'd-block figure-caption'
  },
  template: `<ng-content />`
})
export class MdCaptionComponent {}
