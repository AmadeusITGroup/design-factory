import { Component } from '@angular/core';
import { DfSkeleton } from '@design-factory/angular/skeleton';

@Component({
  selector: 'df-demo-skeleton-basic',
  template: `
    <div class="col-sm-6">
      <h3><df-skeleton width="12ch" /></h3>
      <p><df-skeleton rows="3" /></p>
    </div>
  `,
  imports: [DfSkeleton]
})
export class DfDemoSkeletonBasic {}
