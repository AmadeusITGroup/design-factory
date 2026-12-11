import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { DfIconButton } from '@design-factory/angular/button';
import { DfFormFieldControl } from '@design-factory/angular/form-field';
import { DfIcon } from '@design-factory/angular/icon';
import { callWidgetFactory } from '@design-factory/angular/internals';
import { ɵDfOptionContent } from '@design-factory/angular/internals/option';
import { createSelect } from '@design-factory/core/components/select';
import { DF_SELECT_I18N_DEFAULTS, DfSelectBase, type SelectOption, type SelectTarget } from './select.base';
import type { DfSelectValue } from './select.types';

/**
 * Non-editable single-value select. Use either an options array or df-option declarations.
 * Integrates with Signal Forms and df-form-field; null represents no selection.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-select',
  imports: [NgTemplateOutlet, ɵDfOptionContent, DfIcon, DfIconButton],
  providers: [{ provide: DfFormFieldControl, useExisting: DfSelect }],
  templateUrl: './select.html'
})
export class DfSelect<TValue extends DfSelectValue = string>
  extends DfSelectBase<TValue>
  implements FormValueControl<TValue | null>
{
  /**
   * Selected application value, supporting two-way binding through `valueChange`.
   *
   * Unmatched values remain in the model and display the placeholder until a matching option is available.
   *
   * @defaultValue `null`
   */
  readonly value = model<TValue | null>(null);

  protected override readonly selected = computed(() => {
    const value = this.value();
    return this.entries().flat.find((option) => value !== null && this.compareWith()(option.value, value));
  });

  constructor() {
    super(callWidgetFactory(createSelect, { defaultConfig: DF_SELECT_I18N_DEFAULTS }));
  }

  protected override isSelected(option: SelectOption<TValue>) {
    const value = this.value();
    return value !== null && this.compareWith()(option.value, value);
  }

  protected override commit(option: SelectTarget<TValue> | undefined, restoreFocus = true) {
    if (!option || 'options' in option || option.disabled || this.disabled() || this.readonly()) {
      return;
    }
    if (!this.isSelected(option)) {
      this.value.set(option.value);
    }
    this.widget.api.close();
    if (restoreFocus) {
      this.focus();
    }
  }

  protected override resetValue() {
    this.value.set(null);
  }
}
