import { Component, signal, viewChild } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';
import { DfTab, DfTabContent, DfTabSet, type DfTabSetCanSelect } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-can-select',
  host: { class: 'd-block p-5' },
  imports: [
    DfTabSet,
    DfTab,
    DfTabContent,
    DfButton,
    DfFormField,
    DfLabel,
    DfInput,
    FormField,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalHeader
  ],
  template: `
    <p>Edit the draft, then select Summary. Choose Leave to discard your changes, or dismiss the dialog to stay.</p>
    <df-tabset aria-label="Guarded record" selected="details" [canSelect]="canSelect">
      <df-tab id="summary" label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab id="details" label="Details">
        <ng-template dfTabContent>
          <df-form-field>
            <df-label>Draft note</df-label>
            <input dfInput [formField]="form" />
          </df-form-field>
          <p class="mt-4 text-muted">{{ form().dirty() ? 'Unsaved changes' : 'No unsaved changes' }}</p>
          <button dfButton appearance="outline" (click)="saveDraft()">Save draft</button>
        </ng-template>
      </df-tab>
    </df-tabset>

    <df-modal #confirmation>
      <ng-template>
        <df-modal-header>Leave without saving?</df-modal-header>
        <df-modal-body>Your draft has unsaved changes.</df-modal-body>
        <df-modal-actions>
          <button dfButton [dfModalClose]="true">Leave</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class DfDemoTabsetCanSelect {
  private readonly confirmation = viewChild.required<DfModal>('confirmation');
  private savedNote = '';
  readonly form = form(signal(''));

  saveDraft(): void {
    this.savedNote = this.form().value();
    this.form().reset();
  }

  readonly canSelect: DfTabSetCanSelect = async ({ current }) => {
    if (current !== 'details' || !this.form().dirty()) {
      return true;
    }
    const ref = this.confirmation().open<boolean>();
    const outcome = await ref.outcome;
    if (outcome.status === 'closed' && outcome.result) {
      await ref.hidden;
      this.form().reset(this.savedNote);
      return true;
    }
    return false;
  };
}
