import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-quoted-inline-template-popover',
  imports: [NgbPopoverModule, DfTooltip],
  template: '<!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->\n    <button [dfTooltip]="count ? `${count}` : null">Count</button>'
})
export class QuotedInlineTemplatePopoverComponent {
  count = 42;
}
