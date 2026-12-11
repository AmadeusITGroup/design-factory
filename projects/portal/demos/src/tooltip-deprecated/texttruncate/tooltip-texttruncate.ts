import { Component } from '@angular/core';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-texttruncate',
  templateUrl: './tooltip-texttruncate.html',
  imports: [NgbTooltip, DfTooltipTruncateDirective]
})
export class DfdTooltipTextTruncate {}
