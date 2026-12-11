import { Component } from '@angular/core';
import { DfProgressBar, DfProgressBarDescription } from '@design-factory/angular/progressindicator/progressbar';

@Component({
  imports: [DfProgressBar, DfProgressBarDescription],
  template: `
    <main
      id="progress-bar-variants"
      style="display: flex; flex-direction: column; gap: var(--df-spacing-5); padding: var(--df-spacing-5); max-width: 24rem; box-sizing: content-box"
    >
      <section id="determinate">
        <df-progress-bar [value]="30" [max]="60" aria-valuetext="Uploaded 50%">
          File upload
          <df-progress-bar-description>Uploaded 50%</df-progress-bar-description>
        </df-progress-bar>
      </section>
      <section id="indeterminate"><df-progress-bar>Preparing upload</df-progress-bar></section>
      <section id="aria-only">
        <df-progress-bar [value]="8" aria-label="Report upload" />
      </section>
    </main>
  `
})
export class ProgressIndicatorProgressbar {}
