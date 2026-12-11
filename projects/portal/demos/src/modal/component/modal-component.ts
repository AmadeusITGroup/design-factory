import { Component, inject, inputBinding, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { type DfModalOutcome, DfModalService, type DfModalType } from '@design-factory/angular/modal';
import { ModalComponentContent } from './modal-component-content';

interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-component',
  template: `
    <button dfButton (click)="openModal()">Open component modal</button>
    <p class="mt-4" aria-live="polite">{{ lastOutcome() }}</p>
  `,
  imports: [DfButton]
})
export class DfDemoModalComponent {
  private readonly modalService = inject(DfModalService);

  protected readonly heading = signal('Unsaved changes');
  protected readonly type = signal<DfModalType>('warning');
  protected readonly lastOutcome = signal('No outcome yet.');

  protected async openModal(): Promise<void> {
    const outcome = await this.modalService.open<SaveResult>(ModalComponentContent, {
      bindings: [inputBinding('heading', this.heading)],
      type: this.type
    }).outcome;
    this.lastOutcome.set(this.describeOutcome(outcome));
  }

  private describeOutcome(outcome: DfModalOutcome<SaveResult>): string {
    return outcome.status === 'closed'
      ? `Closed with result: ${JSON.stringify(outcome.result)}`
      : `Dismissed with reason: ${outcome.reason}`;
  }
}
