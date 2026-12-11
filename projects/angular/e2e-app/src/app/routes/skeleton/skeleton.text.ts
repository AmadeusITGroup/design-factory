import { Component } from '@angular/core';
import { DfSkeleton } from '@design-factory/angular/skeleton';

// The real text column is kept next to the skeletons for manual comparison; only the skeleton column is snapshotted
@Component({
  imports: [DfSkeleton],
  template: `
    <div style="display: flex; gap: 1rem">
      <div style="display: flex; flex-direction: column; width: 10rem; gap: 1rem">
        <p style="margin: 0">Paragraph text<br />on three<br />lines</p>
        <p style="margin: 0; font-size: 1.5rem">Custom size<br />on two lines</p>
        <h1 style="margin: 0">Heading 1</h1>
        <h2 style="margin: 0">Heading 2</h2>
        <h3 style="margin: 0">Heading 3</h3>
        <h4 style="margin: 0">Heading 4</h4>
        <h5 style="margin: 0">Heading 5</h5>
        <h6 style="margin: 0">Heading 6</h6>
      </div>
      <div data-testid="skeletons" style="display: flex; flex-direction: column; width: 10rem; gap: 1rem">
        <p style="margin: 0"><df-skeleton [rows]="3" /></p>
        <p style="margin: 0; font-size: 1.5rem"><df-skeleton [rows]="2" /></p>
        <h1 style="margin: 0"><df-skeleton width="60%" /></h1>
        <h2 style="margin: 0"><df-skeleton width="60%" /></h2>
        <h3 style="margin: 0"><df-skeleton width="60%" /></h3>
        <h4 style="margin: 0"><df-skeleton width="60%" /></h4>
        <h5 style="margin: 0"><df-skeleton width="60%" /></h5>
        <h6 style="margin: 0"><df-skeleton width="60%" /></h6>
      </div>
    </div>
  `
})
export class SkeletonText {}
