import { Component, signal } from '@angular/core';
import { DfAddonEnd, DfAddonStart, DfInput, DfInputGroup } from '@design-factory/angular/input';
import { DfSelect, DfSelectOptionTemplate, DfSelectValueTemplate } from '@design-factory/angular/select';

@Component({
  imports: [DfSelect, DfSelectValueTemplate, DfSelectOptionTemplate, DfInput, DfInputGroup, DfAddonStart, DfAddonEnd],
  template: `
    <div class="layout">
      @for (size of sizes; track size) {
        <df-input-group [size]="size">
          <df-select
            dfAddonStart
            [id]="'select-' + size"
            [options]="codes"
            [(value)]="code"
            aria-label="Country code"
            popupWidth="content"
          >
            <ng-template dfSelectValue let-option
              ><bdi>{{ option.label }}</bdi></ng-template
            >
            <ng-template dfSelectOption let-option
              ><bdi>{{ option.label }}</bdi></ng-template
            >
          </df-select>
          <input type="tel" dfInput aria-label="Phone number" placeholder="Phone number" />
        </df-input-group>
      }
      <df-input-group>
        <input type="text" dfInput aria-label="Amount" placeholder="Amount" />
        <df-select dfAddonEnd [options]="currencies" [(value)]="currency" aria-label="Currency" />
      </df-input-group>
      <df-input-group>
        <df-select dfAddonStart [options]="cities" [(value)]="city" aria-label="City" style="max-width: 10rem" />
        <input type="text" dfInput aria-label="Street" placeholder="Street" />
      </df-input-group>
    </div>
  `,
  styles: `
    .layout {
      display: flex;
      flex-direction: column;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-3);
    }
  `
})
export class InputAddonsSelect {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly codes = ['+1', '+33', '+44'];
  readonly currencies = ['EUR', 'USD'];
  readonly cities = ['Nice', 'Saint-Paul-de-Vence'];

  readonly code = signal<string | null>('+33');
  readonly currency = signal<string | null>('EUR');
  readonly city = signal<string | null>('Saint-Paul-de-Vence');
}
