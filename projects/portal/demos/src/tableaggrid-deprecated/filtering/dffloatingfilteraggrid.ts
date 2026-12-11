import { Component, effect, inject, Injector, signal } from '@angular/core';

import { IFloatingFilter, IFloatingFilterParams, TextFilter } from 'ag-grid-community';
import { AgFrameworkComponent } from 'ag-grid-angular';
import { FormField, form } from '@angular/forms/signals';
import { DfInputGroup, DfInput } from '@design-factory/angular/input';
import { DfIconButton } from '@design-factory/angular/button';

interface ParentModelData {
  type: string | null | undefined;
  filter: string;
}

@Component({
  selector: 'df-demo-advanced-table-filtering-floatingfilteraggrid',
  templateUrl: './dffloatingfilteraggrid.html',
  imports: [FormField, DfInputGroup, DfInput, DfIconButton]
})
export class DfFloatingfilterAggrid
  implements IFloatingFilter<ParentModelData>, AgFrameworkComponent<IFloatingFilterParams<TextFilter>>
{
  private params!: IFloatingFilterParams<TextFilter>;

  readonly currentValue = signal('');
  readonly valueForm = form(this.currentValue);

  private currentTransform: string | null | undefined = 'contains';
  readonly isActive = signal(false);

  private readonly injector = inject(Injector);

  agInit(params: IFloatingFilterParams<TextFilter>): void {
    this.params = params;

    effect(
      () => {
        const valueToUse = this.currentValue() === '' ? null : this.currentValue();
        this.params.parentFilterInstance((instance) => {
          // (instance).getFrameworkComponentInstance().onChange(valueToUse);
          instance.onFloatingFilterChanged(this.currentTransform, valueToUse);
        });
      },
      { injector: this.injector }
    );
  }

  openFloatingFilter() {
    this.params.api.showColumnMenu(this.params.column);
  }

  onParentModelChanged(parentModel: ParentModelData): void {
    if (!parentModel) {
      this.currentValue.set('');
      this.currentTransform = 'contains';
      this.isActive.set(false);
    } else {
      // note that the filter could be anything here, but our purposes we're assuming a greater than filter only,
      // so just read off the value and use that
      this.currentTransform = parentModel.type;
      this.currentValue.set(parentModel.filter);
      this.isActive.set(true);
    }
  }
}
