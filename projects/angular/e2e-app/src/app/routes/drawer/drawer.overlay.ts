import { Component, input, ViewEncapsulation } from '@angular/core';
import {
  DfDrawer,
  DfDrawerFooterTemplate,
  DfDrawerHeaderTemplate,
  DfDrawerTitle
} from '@design-factory/angular/drawer';
import { DfButton, DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-drawer-overlay-block-end',
  imports: [DfDrawer, DfDrawerHeaderTemplate, DfDrawerFooterTemplate, DfDrawerTitle, DfButton, DfIconButton],
  template: `
    <df-drawer [position]="position()" [visible]="true">
      <ng-template dfDrawerHeader>
        <h2 dfDrawerTitle>Title</h2>
        <button
          dfIconButton
          class="fa-xmark drawer-overlay-close"
          variant="primary"
          appearance="text"
          aria-label="Close"
        ></button>
      </ng-template>
      <ng-template dfDrawerFooter>
        <button dfButton variant="primary" appearance="outline" class="drawer-overlay-footer-button">Secondary</button>
        <button dfButton variant="primary" class="drawer-overlay-footer-button">Primary</button>
      </ng-template>
    </df-drawer>
  `,
  styles: `
    .drawer-overlay-close {
      margin-inline-start: auto;
    }

    .drawer-overlay-footer-button {
      margin: var(--df-spacing-3);
    }

    .df-drawer h2 {
      margin: 0;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class DrawerOverlayBlockEnd {
  readonly position = input<'block-end' | 'block-start' | 'inline-end' | 'inline-start'>('inline-start');
}
