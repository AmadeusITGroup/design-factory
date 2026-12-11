import { Component, input, TemplateRef, viewChild } from '@angular/core';

@Component({
  selector: 'df-md-tab',
  template: ` <ng-template #body><ng-content /></ng-template> `
})
export class MdTab {
  readonly title = input<string>();
  readonly body = viewChild.required<TemplateRef<unknown>>('body');
}
