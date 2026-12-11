import { Component, DestroyRef, inject } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPageLoader, type DfPageLoaderRef } from '@design-factory/angular/progressindicator/loader';

@Component({
  selector: 'df-demo-progressindicator-page-loader',
  imports: [DfButton],
  template: `
    <p>The page loader closes after five seconds.</p>
    <button dfButton (click)="openPageLoader()">Open page loader</button>
  `
})
export class DfDemoProgressindicatorPageLoader {
  private readonly pageLoader = inject(DfPageLoader);
  private loaderRef?: DfPageLoaderRef;
  private closeTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.closeTimer);
      this.loaderRef?.close();
    });
  }

  protected openPageLoader(): void {
    if (this.loaderRef) {
      return;
    }

    const ref = this.pageLoader.open({ ariaLabel: 'Loading booking' });
    this.loaderRef = ref;
    this.closeTimer = setTimeout(() => {
      ref.close();
      this.loaderRef = undefined;
    }, 5000);
  }
}
