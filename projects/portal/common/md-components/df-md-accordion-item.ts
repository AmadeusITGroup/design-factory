import { booleanAttribute, Component, input, TemplateRef, viewChild } from '@angular/core';

@Component({
  selector: 'df-md-accordion-item',
  template: ` <ng-template #body><ng-content /></ng-template> `
})
export class MdAccordionItem {
  readonly title = input<string>();
  readonly expanded = input(false, { transform: booleanAttribute });
  readonly body = viewChild.required<TemplateRef<unknown>>('body');
}
