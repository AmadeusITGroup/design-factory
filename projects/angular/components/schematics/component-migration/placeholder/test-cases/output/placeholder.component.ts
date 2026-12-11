import { DfSkeleton } from '@design-factory/angular/skeleton';
import { Component } from '@angular/core';

@Component({
  template: `
    <div class="mb-2" aria-busy="true">
      <!-- TODO(df-migration placeholder.review): Verify skeleton dimensions, neutral appearance, layout and pulse animation. Keep loading state and announcements on the surrounding region. -->
      <df-skeleton class="col-6" data-qa="name" />
    </div>
    <!-- TODO(df-migration placeholder.review): Verify skeleton dimensions, neutral appearance, layout and pulse animation. Keep loading state and announcements on the surrounding region. -->
    <df-skeleton width="75%" height="0.8em" [animated]="false" />
    <!-- TODO(df-migration placeholder.review): Verify skeleton dimensions, neutral appearance, layout and pulse animation. Keep loading state and announcements on the surrounding region. -->
    <df-skeleton class="col-4 me-2" variant="button" height="sm" [animated]="false" />
    <!-- TODO(df-migration placeholder.review): Verify skeleton dimensions, neutral appearance, layout and pulse animation. Keep loading state and announcements on the surrounding region. -->
    <df-skeleton variant="form-field" height="lg" [animated]="false" />
  `,
  styleUrl: './placeholder.component.scss',
  imports: [DfSkeleton]
})
export class PlaceholderComponent {}
