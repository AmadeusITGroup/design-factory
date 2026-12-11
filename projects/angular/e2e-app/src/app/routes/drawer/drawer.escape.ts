import { Component, input, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfDrawer } from '@design-factory/angular/drawer';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  imports: [
    DfButton,
    DfDrawer,
    DfDropdown,
    DfDropdownItemButton,
    DfDropdownToggle,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalHeader,
    DfTooltip
  ],
  styles: `
    .drawer-escape-layout-inline {
      display: flex;
    }

    .drawer-escape-main {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--df-spacing-3);
      padding: var(--df-spacing-5);
    }
  `,
  template: `
    <div class="drawer-escape-layout" [class.drawer-escape-layout-inline]="configuration() === 'inline'">
      <df-drawer [configuration]="configuration()" [visible]="visible()" (visibleChange)="visible.set($event)">
        <button dfButton (click)="modal.open()">Open modal</button>
        <button dfButton dfTooltip="Drawer tooltip">Show tooltip</button>
        <button type="button" [dfDropdownToggle]="dropdown">Open dropdown</button>
        <df-dropdown #dropdown placement="bottom-start">
          <button dfDropdownItem>First option</button>
        </df-dropdown>
      </df-drawer>

      <div class="drawer-escape-main">
        <input aria-label="Escape value" value="Keep this value" (keydown)="clearValueOnEscape($event)" />
        <button dfButton (click)="visible.set(true)">Open drawer</button>
        <button dfButton>Outside button</button>
        <button dfButton dfTooltip="Page tooltip content">Page tooltip</button>
      </div>
    </div>

    <df-modal #modal>
      <ng-template>
        <df-modal-header>Drawer modal</df-modal-header>
        <df-modal-body>
          <p>Modal opened from the drawer.</p>
          <button dfButton (click)="modalDrawerVisible.set(true)">Open inline drawer in modal</button>
          <df-drawer
            configuration="inline"
            [visible]="modalDrawerVisible()"
            (visibleChange)="modalDrawerVisible.set($event)"
          >
            <button dfButton>Inside inline drawer</button>
          </df-drawer>
        </df-modal-body>
        <df-modal-actions>
          <button dfButton dfModalClose>Close modal</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class DrawerEscape {
  readonly configuration = input<'inline' | 'overlay'>('overlay');
  readonly visible = signal(false);
  readonly modalDrawerVisible = signal(false);

  protected clearValueOnEscape(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      (event.currentTarget as HTMLInputElement).value = '';
      event.preventDefault();
    }
  }
}
