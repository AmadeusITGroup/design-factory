import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  type DfModalOutcome,
  DfModalSecondaryActions,
  DfModalService,
  type DfModalType
} from '@design-factory/angular/modal';

interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-template',
  templateUrl: './modal-template.html',
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class DfDemoModalTemplate {
  private readonly modalService = inject(DfModalService);

  protected readonly result: SaveResult = { saved: true };
  protected readonly type = signal<DfModalType>('warning');
  protected readonly lastOutcome = signal('No outcome yet.');

  protected async openModal(content: TemplateRef<unknown>): Promise<void> {
    const outcome = await this.modalService.open<SaveResult>(content, { type: this.type }).outcome;
    this.lastOutcome.set(this.describeOutcome(outcome));
  }

  private describeOutcome(outcome: DfModalOutcome<SaveResult>): string {
    return outcome.status === 'closed'
      ? `Closed with result: ${JSON.stringify(outcome.result)}`
      : `Dismissed with reason: ${outcome.reason}`;
  }
}
