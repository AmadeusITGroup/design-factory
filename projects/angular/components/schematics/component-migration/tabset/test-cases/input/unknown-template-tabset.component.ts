import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-unknown-template',
  templateUrl: './missing-template.component.html',
  imports: [NgbNavModule]
})
export class UnknownTemplateComponent {}
