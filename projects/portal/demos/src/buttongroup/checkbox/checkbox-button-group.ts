import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { disabled, form, FormField } from '@angular/forms/signals';
import { DfCheckboxButton, DfCheckboxButtonGroup } from '@design-factory/angular/buttongroup/checkbox';

@Component({
  selector: 'df-demo-checkbox-button-group',
  templateUrl: './checkbox-button-group.html',
  imports: [DfCheckboxButton, DfCheckboxButtonGroup, FormField, JsonPipe]
})
export class DfDemoCheckboxButtonGroup {
  private readonly contentTypesModel = signal({ images: true, videos: false, documents: false });
  readonly contentTypesForm = form(this.contentTypesModel);

  private readonly statusesModel = signal({ active: true, pending: false, archived: false });
  readonly statusesForm = form(this.statusesModel, (schemaPath) => {
    disabled(schemaPath.pending);
  });

  private readonly availableTimesModel = signal({
    sixThirty: true,
    sevenThirty: false,
    eightThirty: false,
    nineThirty: false
  });
  readonly availableTimesForm = form(this.availableTimesModel, (schemaPath) => {
    disabled(schemaPath.eightThirty);
  });
}
