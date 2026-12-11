import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-container',
  templateUrl: './tooltip-container.html',
  styles: ['.card { padding: 50px 0; text-align: center; overflow:hidden }'],
  imports: [NgbTooltip]
})
export class DfdTooltipContainer {}
