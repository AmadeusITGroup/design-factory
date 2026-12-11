import { booleanAttribute, Component, input, linkedSignal } from '@angular/core';
import { DfCheckboxButton, DfCheckboxButtonGroup } from '@design-factory/angular/buttongroup/checkbox';

@Component({
  styleUrls: ['../buttongroup/buttongroup.demo.scss'],
  template: `
    <div class="demo-grid" [class.mirror]="mirror()">
      @for (size of sizes; track size; let rowIndex = $index) {
        <div class="demo-row">
          <div class="demo-cell">
            <df-checkbox-button-group
              aria-label="Basic checkbox button group example"
              [size]="size"
              [appearance]="appearance()"
              [orientation]="orientation()"
              [mirror]="mirror()"
              [spaced]="spaced()"
            >
              @for (label of labels; track label; let itemIndex = $index) {
                <df-checkbox-button
                  [(checked)]="checkedByRow[rowIndex][itemIndex]"
                  [disabled]="disabled() || (itemDisabled() && itemIndex === 2)"
                >
                  {{ label }}
                </df-checkbox-button>
              }
            </df-checkbox-button-group>
          </div>
        </div>
      }
    </div>
    <button (click)="reset()">Reset</button>
  `,
  imports: [DfCheckboxButtonGroup, DfCheckboxButton]
})
export class CheckboxButtonGroup {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly labels = ['one', 'two', 'three', 'four'] as const;

  readonly orientation = input<'horizontal' | 'vertical'>('horizontal', {
    transform: (value) => (value === 'vertical' ? 'vertical' : 'horizontal')
  });
  readonly spaced = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Disables only the third item ("three"), mirroring the always-disabled option in the radio demo. */
  readonly itemDisabled = input(true, { transform: booleanAttribute });
  readonly mirror = input(false, { transform: booleanAttribute });
  readonly appearance = input<'outline' | 'solid'>('outline', {
    transform: (value) => (value === 'solid' ? 'solid' : 'outline')
  });
  /** Whether the first item ("one") starts checked. */
  readonly initialValue = input(false, { transform: booleanAttribute });

  /** checkedByRow[rowIndex][itemIndex]: checked state of one df-checkbox-button in one size row. */
  readonly checkedByRow = this.sizes.map(() =>
    this.labels.map((_, itemIndex) => linkedSignal(() => itemIndex === 0 && this.initialValue()))
  );

  reset(): void {
    this.checkedByRow.forEach((row) =>
      row.forEach((model, itemIndex) => model.set(itemIndex === 0 && this.initialValue()))
    );
  }
}
