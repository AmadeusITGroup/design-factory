import { DfPopover, DfPopoverAnchor, DfPopoverBody } from '@design-factory/angular/popover';
import { Component } from '@angular/core';

@Component({
  selector: 'app-styles-popover',
  styleUrl: './styles-popover.component.scss',
  template: `<!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover">Styled</button>
<df-popover #popover>
  <ng-template>
    <df-popover-body>Styled content</df-popover-body>
  </ng-template>
</df-popover>`,
  imports: [DfPopover, DfPopoverAnchor, DfPopoverBody]
})
export class StylesPopoverComponent {}
