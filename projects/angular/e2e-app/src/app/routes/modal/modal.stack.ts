import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  imports: [
    DfButton,
    DfDropdown,
    DfDropdownItemButton,
    DfDropdownToggle,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalHeader,
    DfModalSecondaryActions,
    DfPopover,
    DfPopoverAnchor,
    DfPopoverBody,
    DfPopoverHeader,
    DfTooltip
  ],
  styles: `
    .parent-modal-body {
      min-block-size: 12rem;
    }

    .child-modal-controls {
      display: flex;
      flex-wrap: wrap;
      gap: var(--df-spacing-5);
    }
  `,
  template: `
    <button id="modal-stack-trigger" dfButton (click)="parentModal.open()">Open first modal</button>

    <df-modal #parentModal>
      <ng-template>
        <df-modal-header>First modal</df-modal-header>

        <df-modal-body class="parent-modal-body">
          <p>This modal remains open behind the second modal.</p>
        </df-modal-body>

        <df-modal-actions>
          <df-modal-secondary-actions>
            <button dfButton dfModalClose appearance="outline">Close first modal</button>
          </df-modal-secondary-actions>
          <button id="modal-stack-child-trigger" dfButton (click)="childModal.open()">Open second modal</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>

    <df-modal #childModal centered>
      <ng-template>
        <df-modal-header>Second modal</df-modal-header>

        <df-modal-body>
          <div class="child-modal-controls">
            <button id="modal-stack-tooltip-trigger" dfButton appearance="outline" dfTooltip="Stacked modal tooltip">
              Show tooltip
            </button>

            <button id="modal-stack-dropdown-trigger" type="button" appearance="outline" [dfDropdownToggle]="dropdown">
              Open dropdown
            </button>
            <df-dropdown #dropdown container="body" placement="bottom-start" role="listbox">
              <button dfDropdownItem aria-selected="false">First option</button>
              <button dfDropdownItem aria-selected="false">Second option</button>
              <button dfDropdownItem aria-selected="false">Third option</button>
              <button dfDropdownItem aria-selected="false">Fourth option</button>
            </df-dropdown>

            <button dfButton appearance="outline" [dfPopover]="stackedModalPopover">Open popover</button>
            <df-popover #stackedModalPopover container="body" placement="bottom">
              <ng-template>
                <df-popover-header>Stacked modal popover</df-popover-header>
                <df-popover-body>
                  <p>This popover is not clipped by the modal.</p>
                </df-popover-body>
              </ng-template>
            </df-popover>
          </div>
        </df-modal-body>

        <df-modal-actions>
          <button dfButton dfModalClose>Back to first modal</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class ModalStack {}
