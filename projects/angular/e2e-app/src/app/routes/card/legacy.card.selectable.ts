import { Component, signal } from '@angular/core';
import { DfManageCardSelectionDirective } from '@design-factory/design-factory/card';

@Component({
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfManageCardSelectionDirective],
  template: `
    <div id="card-selectable" class="d-inline-flex flex-column gap-5 p-3">
      <div class="d-flex gap-5">
        @for (card of checkboxCards; track card.id) {
          <div class="card btn btn-outline-primary p-0" style="width: 280px" [dfManageCardSelected]="card.selected()">
            <div class="card-body">
              <div class="form-check d-flex align-items-center card-title ps-0 gap-3">
                <input
                  #input
                  class="form-check-input m-0"
                  type="checkbox"
                  [id]="card.id"
                  [checked]="card.selected()"
                  (change)="card.selected.set(input.checked)"
                />
                <label class="form-check-label h3 mb-0" [for]="card.id">{{ card.label }}</label>
              </div>
              <p class="card-text ms-6">This is a card that can be selected as checkbox.</p>
            </div>
          </div>
        }
      </div>
      <div class="d-flex gap-5" role="radiogroup">
        @for (card of radioCards; track card.id) {
          <div
            class="card btn btn-outline-primary p-0"
            style="width: 280px"
            [dfManageCardSelected]="selectedRadio() === card.id"
          >
            <div class="card-body">
              <div class="form-check d-flex align-items-center card-title ps-0 gap-3">
                <input
                  class="form-check-input m-0"
                  type="radio"
                  name="card-selectable-radio"
                  [id]="card.id"
                  [checked]="selectedRadio() === card.id"
                  (change)="selectedRadio.set(card.id)"
                />
                <label class="form-check-label h3 mb-0" [for]="card.id">{{ card.label }}</label>
              </div>
              <p class="card-text ms-6">This is a card that can be selected as a radio button.</p>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class LegacyCardSelectable {
  readonly checkboxCards = [
    { id: 'card-selectable-checkbox-1', label: 'Checkbox card 1', selected: signal(true) },
    { id: 'card-selectable-checkbox-2', label: 'Checkbox card 2', selected: signal(false) }
  ];

  readonly radioCards = [
    { id: 'card-selectable-radio-1', label: 'Radio card 1' },
    { id: 'card-selectable-radio-2', label: 'Radio card 2' }
  ];
  readonly selectedRadio = signal('card-selectable-radio-1');
}
