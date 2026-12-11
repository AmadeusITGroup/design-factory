import { Component } from '@angular/core';
import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';

@Component({
  selector: 'app-tooltip-overflowflex',
  imports: [DfOverflowTooltip],
  styles: `
    .demo-container {
      display: flex;
      background-color: chartreuse;

      :host-context([data-df-theme='dark']) & {
        background-color: #3f5f00;
      }

      padding-inline: 0.75rem;
      width: 200px;
    }
  `,
  template: `
    <div class="demo-container">
      <p dfOverflowTooltip>
        Very very long text that would need a tooltip for displaying the full text when the text container is too small
      </p>
    </div>
  `
})
export class TooltipOverflow {}
