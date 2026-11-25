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

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.loaderRef?.close();
    });
  }

  protected async openPageLoader(): Promise<void> {
    if (this.loaderRef) {
      return;
    }

    const ref = this.pageLoader.open();
    this.loaderRef = ref;
    try {
      await this.fetchBooking();
    } finally {
      ref.close();
      this.loaderRef = undefined;
    }
  }

  private async fetchBooking(): Promise<void> {
    // Simulate fetching booking data with a delay of 5 seconds
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}
