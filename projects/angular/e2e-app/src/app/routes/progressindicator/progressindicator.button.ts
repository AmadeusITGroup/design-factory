import { booleanAttribute, Component, input, signal } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import type { DfButtonAppearance, DfButtonSize } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { DfIcon } from '@design-factory/angular/icon';
import { DfButtonSpinner, DfIconButtonLoading } from '@design-factory/angular/progressindicator/button';

@Component({
  selector: 'e2e-button-spinner-row',
  imports: [DfButton, DfIconButton, DfIcon, DfButtonSpinner, DfIconButtonLoading],
  host: { style: 'display: flex; flex-wrap: wrap; align-items: center; gap: 1rem' },
  template: `
    <button dfButton [size]="size()" [appearance]="appearance()" [mirror]="mirror()">
      Save changes
      @if (loading()) {
        <df-button-spinner replaceLabel />
      }
    </button>
    <button dfButton [size]="size()" [appearance]="appearance()" [mirror]="mirror()">
      @if (loading()) {
        <df-button-spinner />
      } @else {
        <df-icon class="fa-light fa-floppy-disk" />
      }
      Save
    </button>
    <button dfButton [size]="size()" [appearance]="appearance()" [mirror]="mirror()">
      {{ loading() ? 'Deleting' : 'Delete' }}
      @if (loading()) {
        <df-button-spinner />
      } @else {
        <df-icon class="fa-light fa-trash" />
      }
    </button>
    <button
      dfIconButton
      class="fa-light fa-trash"
      aria-label="Delete"
      [size]="size()"
      [appearance]="appearance()"
      [mirror]="mirror()"
      [dfIconButtonLoading]="loading()"
    ></button>
  `
})
class ButtonSpinnerRow {
  readonly loading = input.required<boolean>();
  readonly size = input<DfButtonSize>('md');
  readonly appearance = input<DfButtonAppearance>('solid');
  readonly mirror = input(false, { transform: booleanAttribute });
}

@Component({
  selector: 'e2e-link-spinner-row',
  imports: [DfButton, DfIconButton, DfIcon, DfButtonSpinner, DfIconButtonLoading],
  host: { style: 'display: flex; flex-wrap: wrap; align-items: center; gap: 1rem' },
  template: `
    <a dfButton href="#" [size]="size()">
      Save changes
      @if (loading()) {
        <df-button-spinner replaceLabel />
      }
    </a>
    <a dfButton href="#" [size]="size()">
      @if (loading()) {
        <df-button-spinner />
      } @else {
        <df-icon class="fa-light fa-floppy-disk" />
      }
      Save
    </a>
    <a
      dfIconButton
      href="#"
      class="fa-light fa-trash"
      aria-label="Delete"
      [size]="size()"
      [dfIconButtonLoading]="loading()"
    ></a>
  `
})
class LinkSpinnerRow {
  readonly loading = input.required<boolean>();
  readonly size = input<DfButtonSize>('md');
}

@Component({
  imports: [
    DfButton,
    DfIconButton,
    DfButtonGroup,
    DfButtonSpinner,
    DfIconButtonLoading,
    ButtonSpinnerRow,
    LinkSpinnerRow
  ],
  styleUrls: ['../button/button.demo.scss'],
  template: `
    <main style="padding: 0.5rem">
      <label>
        <input id="loading-toggle" type="checkbox" [checked]="loading()" (change)="loading.set(!loading())" />
        Loading
      </label>
      <section id="button-spinner-sizes" style="display: grid; gap: 1rem; padding: 0.5rem">
        @for (size of sizes; track size) {
          <e2e-button-spinner-row [loading]="loading()" [size]="size" />
        }
      </section>
      <section id="button-spinner-links" style="display: grid; gap: 1rem; padding: 0.5rem">
        @for (size of sizes; track size) {
          <e2e-link-spinner-row [loading]="loading()" [size]="size" />
        }
      </section>
      <section
        id="button-spinner-appearances"
        class="demo-grid"
        [class.demo-grid-alt-body]="mirror()"
        style="display: grid; gap: 1rem; padding: 0.5rem"
      >
        @for (appearance of appearances; track appearance) {
          <e2e-button-spinner-row [loading]="loading()" [appearance]="appearance" [mirror]="mirror()" />
        }
      </section>
      <section
        id="button-spinner-misc"
        style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; padding: 0.5rem"
      >
        <a dfButton href="#">
          Next
          @if (loading()) {
            <df-button-spinner replaceLabel />
          }
        </a>
        <a dfIconButton href="#" class="fa-light fa-trash" aria-label="Delete" [dfIconButtonLoading]="loading()"></a>
        <df-button-group>
          <button dfButton appearance="outline">Cancel</button>
          <button dfButton>
            <span>Confirm</span>
            @if (loading()) {
              <df-button-spinner replaceLabel />
            }
          </button>
        </df-button-group>
      </section>
    </main>
  `
})
export class ProgressIndicatorButton {
  readonly sizes: DfButtonSize[] = ['sm', 'md', 'lg'];
  readonly appearances: DfButtonAppearance[] = ['solid', 'outline', 'text'];
  readonly loading = signal(true);
  /** Bound from the `mirror` query parameter via `withComponentInputBinding()`. */
  readonly mirror = input(false, { transform: booleanAttribute });
}
