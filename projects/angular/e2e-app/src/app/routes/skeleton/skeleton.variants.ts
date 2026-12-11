import { Component } from '@angular/core';
import { DfSkeleton } from '@design-factory/angular/skeleton';

@Component({
  imports: [DfSkeleton],
  template: `
    <section aria-busy="true" style="display: flex; flex-direction: column; gap: 1rem; width: 20rem">
      <h2 style="margin: 0"><df-skeleton width="60%" /></h2>
      <p style="margin: 0"><df-skeleton [rows]="3" /></p>

      <div style="display: flex; align-items: center; gap: 1rem">
        <df-skeleton variant="circle" />
        <h3 style="flex: 1; margin: 0"><df-skeleton width="50%" /></h3>
      </div>

      <ul style="display: flex; flex-direction: column; gap: 0.5rem; margin: 0; padding: 0; list-style: none">
        <li style="display: flex; align-items: center; gap: 0.5rem">
          <df-skeleton variant="circle" width="1.5rem" />
          <df-skeleton width="70%" />
        </li>
        <li style="display: flex; align-items: center; gap: 0.5rem">
          <df-skeleton variant="circle" width="1.5rem" />
          <df-skeleton width="40%" />
        </li>
      </ul>

      <figure style="margin: 0"><df-skeleton variant="rectangle" height="8rem" /></figure>

      <df-skeleton variant="rectangle" width="4rem" height="4rem" style="border-radius: 1rem" />

      <form style="display: flex; flex-direction: column; gap: 0.5rem">
        <div><df-skeleton width="30%" /></div>
        <df-skeleton variant="form-field" />
        <df-skeleton variant="button" />
      </form>

      @for (size of sizes; track size) {
        <div style="display: flex; align-items: center; gap: 0.5rem">
          <df-skeleton variant="form-field" [height]="size" />
          <df-skeleton variant="button" [height]="size" />
        </div>
      }
    </section>
  `
})
export class SkeletonVariants {
  protected readonly sizes = ['sm', 'md', 'lg'] as const;
}
