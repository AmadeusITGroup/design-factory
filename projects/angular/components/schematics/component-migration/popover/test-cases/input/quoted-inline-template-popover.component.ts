import { Component } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-quoted-inline-template-popover',
  imports: [NgbPopoverModule],
  template: '<button [ngbPopover]="count" triggers="hover">Count</button>'
})
export class QuotedInlineTemplatePopoverComponent {
  count = 42;
}
