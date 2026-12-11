import { Component, ViewChild } from '@angular/core';
import { NgbAccordionDirective, NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-programmatic-import-accordion',
  template: `<div></div>`,
  imports: [NgbAccordionModule]
})
export class ProgrammaticImportAccordionComponent {
  @ViewChild(NgbAccordionDirective) accordion?: NgbAccordionDirective;
}
