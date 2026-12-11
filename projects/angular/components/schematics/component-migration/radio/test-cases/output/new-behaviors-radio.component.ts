import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-new-behaviors-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <!-- TODO(df-migration radio.no-form-binding): [human] This radio group has no reactive value source to hoist. The schematic created an unbound group; add a form binding manually if these options should be controlled by a form. -->
    <df-radio-group>
      <!-- TODO(df-migration radio.missing-label): [human] This df-radio has no recognizable label content. Add a label so the option is accessible. -->
      <df-radio value="economy"></df-radio>
    </df-radio-group>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <df-radio-group [formField]="unlabeledField">
      <!-- TODO(df-migration radio.missing-label): [human] This df-radio has no recognizable label content. Add a label so the option is accessible. -->
      <df-radio value="a"></df-radio>
      <!-- TODO(df-migration radio.missing-label): [human] This df-radio has no recognizable label content. Add a label so the option is accessible. -->
      <df-radio value="b"></df-radio>
    </df-radio-group>

    <ng-container *ngTemplateOutlet="sharedTemplate"></ng-container>
    <ng-container *ngTemplateOutlet="sharedTemplate"></ng-container>
    <ng-template #sharedTemplate>
      <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
      <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
      <!-- TODO(df-migration radio.ambiguous-container): [human] This <ng-template> is referenced by multiple (or no) *ngTemplateOutlet call sites, so its container could not be resolved unambiguously. A df-radio-group was added inside it; verify it produces the intended markup at every call site. -->
      <df-radio-group [formField]="sharedField">
        <df-radio value="a" id="shared-a">Option A</df-radio>
        <df-radio value="b" id="shared-b">Option B</df-radio>
      </df-radio-group>
    </ng-template>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <df-radio-group [formField]="loopField">
    @for (option of loopOptions; track option.id) {
        <df-radio [value]="option.id">{{ option.label }}</df-radio>
    }
    </df-radio-group>
  `,
  imports: [FormField, NgTemplateOutlet, DfRadio, DfRadioGroup]
})
export class NewBehaviorsRadioComponent {
  unlabeledField = form(signal('a'));
  sharedField = form(signal('a'));
  loopField = form(signal('first'));
  loopOptions = [
    { id: 'first', label: 'First' },
    { id: 'second', label: 'Second' }
  ];
}
