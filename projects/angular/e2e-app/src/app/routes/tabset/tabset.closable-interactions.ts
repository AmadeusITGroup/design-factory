import { Component, signal, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';

type DocumentTab = { id: string; label: string; content: string };

@Component({
  imports: [DfButton, DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader, DfTab, DfTabContent, DfTabSet],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset aria-label="Documents">
      @for (tab of tabs(); track tab.id) {
        <df-tab
          [label]="tab.label"
          [disabled]="tab.id === disabledTab()"
          closable
          (closeRequested)="requestClose(tab.id)"
        >
          <ng-template dfTabContent>{{ tab.content }}</ng-template>
        </df-tab>
      }
    </df-tabset>

    <label>
      Disabled tab
      <select #disabledTabSelect (change)="disabledTab.set(disabledTabSelect.value)">
        <option value="">None</option>
        <option value="two">Two</option>
        <option value="three">Three</option>
      </select>
    </label>

    <df-modal #confirmModal>
      <ng-template>
        <df-modal-header>Close Confirmation?</df-modal-header>
        <df-modal-body>Are you sure you want to close the Confirmation tab?</df-modal-body>
        <df-modal-actions>
          <button dfButton dfModalClose>Close tab</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class TabsetClosableInteractions {
  protected readonly tabs = signal<DocumentTab[]>([
    { id: 'confirmation', label: 'Confirmation', content: 'Confirmation content.' },
    { id: 'one', label: 'One', content: 'Tab one content.' },
    { id: 'two', label: 'Two', content: 'Tab two content.' },
    { id: 'three', label: 'Three', content: 'Tab three content.' }
  ]);
  protected readonly disabledTab = signal('');
  private readonly confirmModal = viewChild.required<DfModal>('confirmModal');

  protected async requestClose(id: string): Promise<void> {
    if (id === 'confirmation') {
      const ref = this.confirmModal().open();
      const outcome = await ref.outcome;
      if (outcome.status !== 'closed') {
        return;
      }
      await ref.hidden;
    }
    this.tabs.update((tabs) => tabs.filter((tab) => tab.id !== id));
  }
}
