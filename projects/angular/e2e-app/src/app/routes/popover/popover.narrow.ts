import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader],
  styles: `
    :host {
      display: block;
      padding-top: var(--df-spacing-7);
    }

    .popover-narrow-container {
      display: flex;
      justify-content: center;
    }
  `,
  template: `
    <div class="popover-narrow-container">
      <button dfButton appearance="outline" [dfPopover]="narrowPopover">Narrow</button>
      <df-popover #narrowPopover placement="bottom">
        <ng-template>
          <df-popover-header>Narrow viewport</df-popover-header>
          <df-popover-body><p>Popover content that is long enough to wrap on a narrow screen.</p></df-popover-body>
        </ng-template>
      </df-popover>
    </div>
  `
})
export class PopoverNarrow {}
