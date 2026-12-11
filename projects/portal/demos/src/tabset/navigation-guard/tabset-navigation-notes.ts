import { Component, signal, viewChild } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-tabset-guarded-notes',
  imports: [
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
    <p>Edit the draft, then select Summary. Choose Leave to navigate, or dismiss the dialog to keep editing.</p>
    <df-form-field>
      <df-label>Routed draft note</df-label>
      <input dfInput [formField]="form" />
    </df-form-field>
    <p class="mt-4 text-muted">{{ form().dirty() ? 'Unsaved changes' : 'No unsaved changes' }}</p>
    <button dfButton appearance="outline" (click)="form().reset()">Save draft</button>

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
export class GuardedNotes {
  private readonly confirmation = viewChild.required<DfModal>('confirmation');
  readonly form = form(signal(''));

  async canLeave(): Promise<boolean> {
    if (!this.form().dirty()) {
      return true;
    }
    const ref = this.confirmation().open<boolean>();
    const outcome = await ref.outcome;
    if (outcome.status !== 'closed' || !outcome.result) {
      return false;
    }
    await ref.hidden;
    return true;
  }
}
