import { Component, inject, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModalService } from '@design-factory/angular/modal';
import { ModalOutcomeContent, type SaveResult } from './modal-outcome-content';

@Component({
  selector: 'df-demo-modal-outcome',
  template: `
    <button dfButton (click)="openModal()">Open outcome modal</button>
    <p class="mt-4" aria-live="polite">{{ lastOutcome() }}</p>
  `,
  imports: [DfButton]
})
export class DfDemoModalOutcome {
  private readonly modalService = inject(DfModalService);

  protected readonly lastOutcome = signal('No outcome yet.');

  protected async openModal(): Promise<void> {
    const modalRef = this.modalService.open<SaveResult>(ModalOutcomeContent);
    const outcome = await modalRef.outcome;

    if (outcome.status === 'closed') {
      this.lastOutcome.set(`Closed with result: ${JSON.stringify(outcome.result)}`);
    } else {
      this.lastOutcome.set(`Dismissed with reason: ${outcome.reason}`);
    }
  }
}
