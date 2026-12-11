import { booleanAttribute, Component, computed, input, linkedSignal } from '@angular/core';

@Component({
  styleUrls: ['../buttongroup/buttongroup.demo.scss'],
  template: `
    <div class="demo-grid" [class.mirror]="mirror()">
      @for (size of sizes; track size; let rowIndex = $index) {
        <div class="demo-row">
          <div class="demo-cell">
            <div
              aria-label="Basic checkbox button group example"
              [class.btn-group-lg]="size === 'lg'"
              [class.btn-group-sm]="size === 'sm'"
              [class.btn-group]="orientation() !== 'vertical'"
              [class.btn-group-vertical]="orientation() === 'vertical'"
              [class.df-btn-group-spaced]="spaced()"
              role="group"
            >
              @for (label of labels; track label; let itemIndex = $index) {
                <input
                  class="btn-check"
                  type="checkbox"
                  id="checkbox-{{ size }}-{{ label }}"
                  [checked]="checkedByRow[rowIndex][itemIndex]()"
                  [disabled]="disabled() || (itemDisabled() && itemIndex === 2)"
                  (change)="checkedByRow[rowIndex][itemIndex].set(!checkedByRow[rowIndex][itemIndex]())"
                />
                <label [class]="labelClasses()" for="checkbox-{{ size }}-{{ label }}">{{ label }}</label>
              }
            </div>
          </div>
        </div>
      }
    </div>
    <button (click)="reset()">Reset</button>
  `
})
export class LegacyButtonGroupCheckbox {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly labels = ['one', 'two', 'three', 'four'] as const;

  readonly orientation = input<'horizontal' | 'vertical'>();
  readonly spaced = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Disables only the third item ("three"), mirroring the always-disabled option in the legacy radio demo. */
  readonly itemDisabled = input(true, { transform: booleanAttribute });
  readonly mirror = input(false, { transform: booleanAttribute });
  readonly appearance = input<'outline' | 'solid'>();
  /** Whether the first item ("one") starts checked. */
  readonly initialValue = input(false, { transform: booleanAttribute });

  readonly labelClasses = computed(
    () =>
      `btn ${this.mirror() ? 'df-' : ''}btn${this.appearance() === 'solid' ? '' : '-outline'}-primary${this.mirror() ? '-mirror' : ''}`
  );

  /** checkedByRow[rowIndex][itemIndex]: checked state of one checkbox in one size row. */
  readonly checkedByRow = this.sizes.map(() =>
    this.labels.map((_, itemIndex) => linkedSignal(() => itemIndex === 0 && this.initialValue()))
  );

  reset(): void {
    this.checkedByRow.forEach((row) =>
      row.forEach((model, itemIndex) => model.set(itemIndex === 0 && this.initialValue()))
    );
  }
}
