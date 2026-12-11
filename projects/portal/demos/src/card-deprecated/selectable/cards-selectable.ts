import { Component, signal } from '@angular/core';
import { DfManageCardSelectionDirective } from '@design-factory/design-factory/card';
import { form, FormField } from '@angular/forms/signals';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-card-deprecated-selectable',
  templateUrl: './cards-selectable.html',
  imports: [DfManageCardSelectionDirective, DfLabel, DfToggle, FormField]
})
export class NgbdCardsSelectable {
  readonly selected = signal(true);
  readonly formSelected = form(this.selected);
  readonly isCheckboxVisible = signal(true);
  readonly formCheckboxVisible = form(this.isCheckboxVisible);
  readonly isRadioVisible = signal(true);
  readonly formRadioVisible = form(this.isRadioVisible);

  private readonly model = signal('');
  readonly form = form(this.model);
}
