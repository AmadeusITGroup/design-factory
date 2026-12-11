import { Component, inject, input, numberAttribute, type OnDestroy } from '@angular/core';
import { DfProgressIndicatorRef, DfProgressIndicatorService } from '@design-factory/design-factory/progressindicator';

@Component({
  template: `
    <div class="p-3" [style.min-height]="scenario() === 'scroll' ? '200vh' : null">
      <button type="button" class="btn btn-primary me-2" (click)="open()">Start loading</button>
      <label><input type="checkbox" class="form-check-input" /> Sync</label>
    </div>
  `
})
export class LegacyProgressIndicatorPageLoader implements OnDestroy {
  readonly scenario = input<string>();
  readonly duration = input(5000, { transform: (value: unknown) => numberAttribute(value, 5000) });
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  private readonly service = inject(DfProgressIndicatorService);
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  private ref?: DfProgressIndicatorRef;
  private timer?: ReturnType<typeof setTimeout>;

  ngOnDestroy(): void {
    clearTimeout(this.timer);
    this.close();
  }

  private open(): void {
    if (!this.ref) {
      this.ref = this.service.open(undefined);
      this.timer = setTimeout(() => this.close(), this.duration());
    }
  }

  private close(): void {
    if (this.ref) {
      this.service.close(this.ref);
      this.ref = undefined;
    }
  }
}
