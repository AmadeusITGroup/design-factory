import { Component, input } from '@angular/core';

@Component({
  selector: 'df-md-col-item',
  host: { class: 'col d-flex flex-wrap justify-content-center', '[class]': '"justify-content-md-" + align()' },
  template: `<ng-content />`
})
export class MdColItemComponent {
  readonly align = input('center', { transform: (value: 'start' | 'center' | 'end' | undefined) => value || 'center' });
}
