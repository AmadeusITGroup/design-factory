import { Component, input, signal } from '@angular/core';
import { ɵstarSolid } from '@design-factory/angular/icon';
import { DfLoaderOverlay, type DfLoaderOverlayBackdrop } from '@design-factory/angular/progressindicator/loader';

@Component({
  imports: [DfLoaderOverlay],
  template: `
    <div style="display: flex; flex-direction: column; gap: var(--df-spacing-5); padding: var(--df-spacing-5)">
      <div
        id="busy-region"
        style="inline-size: 20rem; min-block-size: 7rem; padding: var(--df-spacing-5); border: 1px solid var(--df-color-neutral-alt-default-border)"
        [dfLoaderOverlay]="backdrop() !== null"
        [dfLoaderOverlayBackdrop]="backdrop() ?? 'alt'"
        dfLoaderOverlayLabel="Syncing"
        [dfLoaderOverlayIcon]="icon() === 'star' ? starIcon : undefined"
      >
        <div style="display: flex; justify-content: space-between; align-items: center">
          <label><input type="checkbox" /> Sync</label>
          <div
            aria-hidden="true"
            style="inline-size: 4rem; block-size: 2rem; background: var(--df-color-danger-main-default-background)"
          ></div>
        </div>
      </div>

      <div style="display: flex; gap: var(--df-spacing-3)">
        <button type="button" (click)="backdrop.set('alt')">Show alt backdrop</button>
        <button type="button" (click)="backdrop.set('main')">Show main backdrop</button>
        <button type="button" (click)="backdrop.set(null)">Finish loading</button>
      </div>
      <label><input type="checkbox" /> Notify me</label>
    </div>
  `
})
export class ProgressIndicatorContextual {
  protected readonly backdrop = signal<DfLoaderOverlayBackdrop | null>(null);
  protected readonly starIcon = ɵstarSolid;
  readonly icon = input<string>();
}
