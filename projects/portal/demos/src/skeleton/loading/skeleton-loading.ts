import { Component } from '@angular/core';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfSkeleton } from '@design-factory/angular/skeleton';

@Component({
  selector: 'df-demo-skeleton-loading',
  templateUrl: './skeleton-loading.html',
  styles: `
    .skeleton-card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 18rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  `,
  imports: [DfCard, DfCardBody, DfCardHeader, DfSkeleton]
})
export class DfDemoSkeletonLoading {}
