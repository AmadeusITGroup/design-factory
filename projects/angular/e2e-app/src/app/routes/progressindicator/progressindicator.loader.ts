import { Component, inject, input } from '@angular/core';
import { DfLoader } from '@design-factory/angular/progressindicator/loader';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  imports: [DfLoader],
  template: `
    <main id="loader-examples" class="m-3">
      <section id="loader-sizes" class="d-inline-flex align-items-center gap-3 p-2">
        @let custom = scenario() === 'custom';
        <df-loader [icon]="custom ? loaderIcon : undefined">Loading flights</df-loader>
        @if (!custom) {
          <df-loader aria-label="Loading booking" />
        }
      </section>
    </main>
  `
})
export class ProgressIndicatorLoader {
  readonly loaderIcon = inject(DomSanitizer).bypassSecurityTrustHtml(
    '<svg viewBox="0 0 48 48" fill="currentColor"><path d="M24 4 44 24 24 44 4 24Z" /></svg>'
  );
  readonly scenario = input<string>();
}
