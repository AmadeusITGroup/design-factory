import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';

const INDIRECT_IMPORTS = [NgTemplateOutlet];

@Component({
  selector: 'app-deferred-checkbox',
  imports: [NgTemplateOutlet],
  template: `
    @if (showConditional) {
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="conditional" [checked]="conditional" />
        <label class="form-check-label" for="conditional">Conditional</label>
      </div>
    }

    @for (option of options; track option.id) {
      <div class="form-check">
        <input class="form-check-input" type="checkbox" [id]="option.id" [checked]="option.selected" />
        <label class="form-check-label" [for]="option.id">{{ option.label }}</label>
      </div>
    }

    <ul class="field-list">
      @for (column of options; track column.id) {
        <li class="form-check">
          <input class="form-check-input" type="checkbox" [id]="column.id" [checked]="column.selected" />
          <label class="form-check-label" [for]="column.id">{{ column.label }}</label>
        </li>
      }
    </ul>

    <ng-container *ngTemplateOutlet="checkboxTemplate"></ng-container>
    <ng-template #checkboxTemplate>
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="template" [checked]="templateSelected" />
        <label class="form-check-label" for="template">Template checkbox</label>
      </div>
    </ng-template>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="rich-label" />
      <label class="form-check-label" for="rich-label">Rich <strong>projected</strong> label</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="native-event" (change)="recordNativeEvent($event)" />
      <label class="form-check-label" for="native-event">Native event</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" prefixId="input-prefix" />
      <label class="form-check-label" prefixFor="label-prefix">Mismatched prefix</label>
    </div>
  `
})
export class DeferredCheckboxComponent {
  readonly showConditional = true;
  readonly conditional = false;
  readonly templateSelected = false;
  readonly options = [{ id: 'one', label: 'One', selected: true }];

  recordNativeEvent(_event: Event): void {}
}

@Component({
  selector: 'app-indirect-checkbox',
  imports: INDIRECT_IMPORTS,
  template: `
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="indirect-import" />
      <label class="form-check-label" for="indirect-import">Indirect imports</label>
    </div>
  `
})
export class IndirectCheckboxComponent {}
