import { Component, ViewEncapsulation } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-customclass',
  templateUrl: './tooltip-customclass.html',
  encapsulation: ViewEncapsulation.None,
  styles: [
    `
      .my-custom-class .tooltip-inner {
        background-color: var(--df-color-success-main-default-background);
        color: var(--df-color-success-main-default-foreground);
        font-size: 125%;
      }
      .my-custom-class.bs-tooltip-end .tooltip-arrow::before {
        border-right-color: var(--df-color-success-main-default-border);
      }
      .my-custom-class.bs-tooltip-start .tooltip-arrow::before {
        border-left-color: var(--df-color-success-main-default-border);
      }
      .my-custom-class.bs-tooltip-top .tooltip-arrow::before {
        border-top-color: var(--df-color-success-main-default-border);
      }
      .my-custom-class.bs-tooltip-bottom .tooltip-arrow::before {
        border-bottom-color: var(--df-color-success-main-default-border);
      }
    `
  ],
  imports: [NgbTooltip]
})
export class DfdTooltipCustomclass {}
