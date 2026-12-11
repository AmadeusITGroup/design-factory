import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  type DfModalDismissReason,
  DfModalHeader,
  DfModalSecondaryActions,
  type DfModalType
} from '@design-factory/angular/modal';

interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-declarative',
  templateUrl: './modal-declarative.html',
  imports: [
    DfButton,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalDismiss,
    DfModalHeader,
    DfModalSecondaryActions
  ]
})
export class DfDemoModalDeclarative {
  protected readonly result: SaveResult = { saved: true };
  protected readonly type = signal<DfModalType>('warning');
  protected readonly lastOutcome = signal('No outcome yet.');

  protected onClosed(result: SaveResult): void {
    this.lastOutcome.set(`Closed with result: ${JSON.stringify(result)}`);
  }

  protected onDismissed(reason: DfModalDismissReason): void {
    this.lastOutcome.set(`Dismissed with reason: ${reason}`);
  }
}
