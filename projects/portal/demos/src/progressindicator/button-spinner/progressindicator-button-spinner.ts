import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DfButtonSpinner, DfIconButtonLoading } from '@design-factory/angular/progressindicator/button';

@Component({
  selector: 'df-demo-progressindicator-button-spinner',
  templateUrl: './progressindicator-button-spinner.html',
  imports: [DfButton, DfIconButton, DfIcon, DfButtonSpinner, DfIconButtonLoading]
})
export class DfDemoProgressindicatorButtonSpinner {
  protected readonly saving = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected save() {
    if (this.saving()) {
      return;
    }
    this.saving.set(true);
    this.timer = setTimeout(() => this.saving.set(false), 3000);
  }
}
