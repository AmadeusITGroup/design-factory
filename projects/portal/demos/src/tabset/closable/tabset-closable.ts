import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';

const DOCUMENTS = [
  { id: 'document-1', title: 'Itinerary', confirmClose: false },
  { id: 'document-2', title: 'Traveler', confirmClose: false },
  { id: 'document-3', title: 'Payment', confirmClose: true }
];

@Component({
  selector: 'df-demo-tabset-closable',
  host: { class: 'd-block p-5' },
  imports: [DfTabSet, DfTab, DfTabContent, DfButton, DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader],
  template: `
    <p id="close-tab-help">Click a close icon, or focus a tab and press Delete to close it.</p>
    <p>Payment asks for confirmation. The other documents close immediately.</p>
    <df-tabset aria-label="Open documents" [(selected)]="selected">
      @for (doc of docs(); track doc.id) {
        <df-tab
          [id]="doc.id"
          [label]="doc.title"
          aria-describedby="close-tab-help"
          closable
          (closeRequested)="close(doc.id)"
        >
          <ng-template dfTabContent>{{ doc.title }} content.</ng-template>
        </df-tab>
      }
    </df-tabset>
    @if (!docs().length) {
      <p>No documents open.</p>
    }
    <p class="mt-5">
      Selected ID: <code>{{ selected() ?? 'undefined' }}</code>
    </p>
    <div class="d-flex flex-wrap gap-3">
      <button #addDocument dfButton appearance="outline" (click)="add()">Add document</button>
      <button dfButton appearance="outline" (click)="reset()">Reset</button>
    </div>

    <df-modal #confirmation>
      <ng-template>
        <df-modal-header>Close tab?</df-modal-header>
        <df-modal-body>Are you sure you want to close this tab?</df-modal-body>
        <df-modal-actions>
          <button dfButton [dfModalClose]="true">Close tab</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class DfDemoTabsetClosable {
  private readonly confirmation = viewChild.required<DfModal>('confirmation');
  private readonly addDocumentButton = viewChild.required('addDocument', {
    read: ElementRef<HTMLButtonElement>
  });
  readonly docs = signal([...DOCUMENTS]);
  readonly selected = signal<string | undefined>('document-1');
  private nextId = 4;

  async close(id: string): Promise<void> {
    if (this.docs().find((doc) => doc.id === id)?.confirmClose) {
      const ref = this.confirmation().open<boolean>();
      const outcome = await ref.outcome;
      if (outcome.status !== 'closed' || !outcome.result) {
        return;
      }
      await ref.hidden;
    }
    this.docs.update((docs) => docs.filter((doc) => doc.id !== id));
    if (!this.docs().length) {
      this.addDocumentButton().nativeElement.focus();
    }
  }

  add(): void {
    const number = this.nextId++;
    const id = 'document-' + number;
    this.docs.update((docs) => [...docs, { id, title: 'Document ' + number, confirmClose: false }]);
    this.selected.set(id);
  }

  reset(): void {
    this.docs.set([...DOCUMENTS]);
    this.selected.set('document-1');
    this.nextId = 4;
  }
}
