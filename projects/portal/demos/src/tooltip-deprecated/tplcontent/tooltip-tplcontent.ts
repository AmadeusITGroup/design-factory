import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-tplcontent',
  templateUrl: './tooltip-tplcontent.html',
  imports: [NgbTooltip]
})
export class DfdTooltipTplcontent {
  name = 'World';
}
