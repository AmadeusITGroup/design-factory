import { Component, inject, input, numberAttribute, OnDestroy } from '@angular/core';
import { DfPageLoader, type DfPageLoaderRef } from '@design-factory/angular/progressindicator/loader';
import { DfButton } from '@design-factory/angular/button';

@Component({
  imports: [DfButton],
  template: `
    <main class="p-3" [style.min-height]="scenario() === 'scroll' ? '200vh' : null">
      <button dfButton type="button" class="me-2" (click)="open()">Start loading</button>
      <label><input type="checkbox" class="form-check-input" /> Sync</label>
    </main>
  `
})
export class ProgressIndicatorPageLoader implements OnDestroy {
  private readonly progress = inject(DfPageLoader);
  private readonly operations = new Map<ReturnType<typeof setTimeout>, DfPageLoaderRef>();
  readonly scenario = input<string>();
  readonly duration = input(5000, { transform: (value: unknown) => numberAttribute(value, 5000) });

  open(): void {
    const ref = this.progress.open({ ariaLabel: 'Loading booking' });
    const timer = setTimeout(() => {
      this.operations.delete(timer);
      ref.close();
    }, this.duration());
    this.operations.set(timer, ref);
  }

  ngOnDestroy(): void {
    for (const [timer, ref] of this.operations) {
      clearTimeout(timer);
      ref.close();
    }
  }
}
