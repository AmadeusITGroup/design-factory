import { Component, effect, inject, Injector, signal } from '@angular/core';

import { IFloatingFilter, IFloatingFilterParams, TextFilter } from 'ag-grid-community';
import { AgFrameworkComponent } from 'ag-grid-angular';
import { FormField, form } from '@angular/forms/signals';

interface ParentModelData {
  type: string | null | undefined;
  filter: string;
}

@Component({
  selector: 'e2e-table-floating-filter',
  template: `
    <div class="form-group form-sm mb-0 mx-2">
      <div class="input-group">
        <div class="input-group-prepend">
          <button
            type="button"
            class="input-group-text fa-filter"
            [class]="isActive() ? 'fa-solid' : 'fa-light'"
            aria-label="Open menu filters"
            (click)="openFloatingFilter()"
          ></button>
        </div>
        <input
          type="text"
          class="form-control form-control-sm df-input-withicon"
          placeholder="Search"
          aria-label="Search"
          [formField]="valueForm"
          autocomplete="off"
        />
      </div>
    </div>
  `,
  imports: [FormField]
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
