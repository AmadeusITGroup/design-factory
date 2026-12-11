import { Component, computed, signal } from '@angular/core';
import {
  DfProgressIndicatorContentProgressBar,
  DfProgressIndicatorDirective
} from '@design-factory/design-factory/progressindicator';

@Component({
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfProgressIndicatorDirective],
  template: `
    <div class="m-3">
      <div
        id="busy-region"
        class="border rounded position-relative p-3"
        style="inline-size: 20rem; min-block-size: 7rem"
        [dfProgressIndicator]="activeLoader() !== null"
        [dfProgressIndicatorConfig]="config()"
      >
        <label><input type="checkbox" class="form-check-input" /> Sync</label>
      </div>

      <div class="mt-4 d-flex gap-2">
        <button type="button" class="btn btn-primary" (click)="activeLoader.set('spinner')">Show spinner</button>
        <button type="button" class="btn btn-primary" (click)="activeLoader.set('bar')">Show progress bar</button>
        <button type="button" class="btn btn-outline-primary" (click)="activeLoader.set(null)">Finish loading</button>
      </div>
      <label class="mt-3"><input type="checkbox" class="form-check-input" /> Notify me</label>
    </div>
  `
})
export class LegacyProgressIndicatorContextual {
  private readonly activeLoader = signal<'spinner' | 'bar' | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  private readonly progressBar = new DfProgressIndicatorContentProgressBar({ ariaLabel: 'Syncing' });
  private readonly config = computed(() => ({
    content: this.activeLoader() === 'bar' ? this.progressBar : undefined,
    options: {}
  }));
}
