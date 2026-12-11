import { Component } from '@angular/core';
// TODO(df-migration tabset.legacy-import): Legacy nav import remains for second-pass verification. Remove it after confirming no legacy ngbNav APIs need it.
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-unknown-template',
  templateUrl: './missing-template.component.html',
  imports: [NgbNavModule]
})
export class UnknownTemplateComponent {}
