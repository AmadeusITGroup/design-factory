import { Component, input, ViewEncapsulation } from '@angular/core';
import {
  DfDrawer,
  DfDrawerFooterTemplate,
  DfDrawerHeaderTemplate,
  DfDrawerTitle
} from '@design-factory/angular/drawer';
import { DfButton, DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-drawer-inline-block-end',
  imports: [DfDrawer, DfDrawerHeaderTemplate, DfDrawerFooterTemplate, DfDrawerTitle, DfButton, DfIconButton],
  template: `
    <div
      class="drawer-inline-layout demo-inline-drawer"
      [class.drawer-inline-layout-block]="position().includes('block')"
    >
      <df-drawer
        #drawer
        [position]="position()"
        configuration="inline"
        [visible]="true"
        [style.order]="position().endsWith('end') ? 2 : 1"
        [size]="position().startsWith('inline') ? 300 : 200"
      >
        <ng-template dfDrawerHeader>
          <h2 dfDrawerTitle>Title goes here</h2>
          <button
            dfIconButton
            class="fa-xmark drawer-inline-close"
            variant="primary"
            appearance="text"
            (click)="drawer.close()"
            aria-label="Close Drawer"
          ></button>
        </ng-template>
        <ng-template dfDrawerFooter>
          <button dfButton variant="primary" appearance="outline" class="drawer-inline-footer-button">Secondary</button>
          <button dfButton variant="primary" class="drawer-inline-footer-button">Primary</button>
        </ng-template>
      </df-drawer>

      <div class="drawer-inline-main" [style.order]="position() === 'inline-end' || position() === 'block-end' ? 1 : 2">
        <h2>Main Page Content</h2>
      </div>
    </div>
  `,
  styles: `
    .drawer-inline-layout {
      display: flex;
    }

    .drawer-inline-layout-block {
      flex-direction: column;
    }

    .drawer-inline-close {
      margin-inline-start: auto;
    }

    .drawer-inline-footer-button {
      margin: var(--df-spacing-3);
    }

    .drawer-inline-main {
      flex-grow: 1;
      padding: var(--df-spacing-7);
    }

    .df-drawer h2 {
      margin: 0;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class DrawerInlineBlockEnd {
  readonly position = input<'block-end' | 'block-start' | 'inline-end' | 'inline-start'>('inline-start');
}
