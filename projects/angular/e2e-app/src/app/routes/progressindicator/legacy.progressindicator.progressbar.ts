import { Component } from '@angular/core';
import { DfProgressbarComponent } from '@design-factory/design-factory/progressbar';
import { Subject } from 'rxjs';

@Component({
  imports: [DfProgressbarComponent],
  styles: `
    .mirrored-bar {
      background-color: var(--df-color-primary-main-default-background);
    }
  `,
  template: `
    <div class="m-3" style="max-width: 24rem">
      <span id="completed-upload-label" class="visually-hidden">Upload complete</span>
      <div id="progress-bar-variants" class="d-grid gap-3">
        <df-progressbar [value]="30" [maxValue]="60" text="Uploaded %PERCENTAGE%" ariaLabel="File upload" />
        <df-progressbar infiniteAnimation ariaLabel="Preparing upload" />
        <df-progressbar [value]="8" ariaLabel="Report upload" />
        <div class="mirrored-bar p-2">
          <df-progressbar class="df-dark-background-version" [value]="75" ariaLabel="Saving" />
        </div>
      </div>

      <div id="progress-bar-legacy" class="mt-4">
        <df-progressbar [value]="100" ariaLabelledBy="completed-upload-label" />
      </div>

      <div id="observable-progress-bar" class="mt-4">
        <button type="button" class="btn btn-primary me-2" (click)="start$.next()">Start</button>
        <button type="button" class="btn btn-outline-primary" (click)="end$.next()">Stop</button>
        <df-progressbar class="mt-3" [start$]="start$" [end$]="end$" ariaLabel="Syncing" />
      </div>
    </div>
  `
})
export class LegacyProgressIndicatorProgressbar {
  private readonly start$ = new Subject<void>();
  private readonly end$ = new Subject<void>();
}
