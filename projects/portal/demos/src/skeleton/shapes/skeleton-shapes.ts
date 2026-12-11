import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfSkeleton } from '@design-factory/angular/skeleton';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-skeleton-shapes',
  templateUrl: './skeleton-shapes.html',
  imports: [DfLabel, DfSeparator, DfSkeleton, DfToggle]
})
export class DfDemoSkeletonShapes {
  readonly animated = signal(true);
}
