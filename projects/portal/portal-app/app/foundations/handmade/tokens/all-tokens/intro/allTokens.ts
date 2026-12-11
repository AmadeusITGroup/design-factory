import { Component, inject, signal } from '@angular/core';
import { FILTER_VALUE } from '../accordionsToken.component';
import { debounce, form, FormField } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput, DfInputClear, DfInputGroup } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-design-tokens-all-tokens-intro',
  templateUrl: './allTokens.html',
  imports: [FormField, DfFormField, DfLabel, DfInputGroup, DfInput, DfInputClear]
})
export class DfdDesignTokensAllTokensIntro {
  readonly isAlertCollapsed = signal(true);
  private readonly tokenSearch = inject(FILTER_VALUE);

  readonly filterForm = form(this.tokenSearch, (schemaPath) => {
    debounce(schemaPath, 200);
  });

  toggleCollapse() {
    this.isAlertCollapsed.update((v) => !v);
  }
  reset() {
    this.tokenSearch.set('');
  }
}
