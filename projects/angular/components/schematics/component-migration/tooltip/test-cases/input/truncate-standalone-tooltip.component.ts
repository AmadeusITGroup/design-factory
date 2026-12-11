import { Component } from '@angular/core';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-truncate-standalone-tooltip',
  template: `<button ngbTooltip="Truncated tooltip" dfTooltipTruncate>Truncated</button>`,
  imports: [NgbTooltip, DfTooltipTruncateDirective]
})
export class TruncateStandaloneTooltipComponent {}
