import { Component, ViewChild } from '@angular/core';
// TODO(df-migration accordion.legacy-import): Legacy accordion import remains for second-pass verification. Remove it after confirming no legacy accordion APIs need it.
// TODO(df-migration accordion.programmatic-import): [human] This file still imports legacy ng-bootstrap accordion TypeScript APIs. Review programmatic usage manually because the new API returns promises.
import { NgbAccordionDirective, NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-programmatic-import-accordion',
  template: `<div></div>`,
  imports: [NgbAccordionModule]
})
export class ProgrammaticImportAccordionComponent {
  @ViewChild(NgbAccordionDirective) accordion?: NgbAccordionDirective;
}
