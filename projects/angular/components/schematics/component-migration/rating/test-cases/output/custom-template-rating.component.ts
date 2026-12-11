import { DfRating } from '@design-factory/angular/rating';
import { Component, signal, TemplateRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-custom-template-rating',
  template: `
    <!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <!-- TODO(df-migration rating.custom-template): DfRating has fixed stars and does not project a custom star template. Remove or replace this legacy template using the rating guide. -->
    <df-rating [(value)]="rating" [max]="5">
      <ng-template let-fill="fill">
        <span class="df-rating-decimal fa-light fa-star">
          <span class="df-rating-decimal-half fa-solid fa-star" [style.width.%]="fill"></span>
        </span>
      </ng-template>
    </df-rating>

    <ng-template #hearts let-fill="fill">
      <span class="fa-light fa-heart" [class.fa-solid]="fill === 100"></span>
    </ng-template>
    <!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <!-- TODO(df-migration rating.custom-template): DfRating has fixed stars and does not project a custom star template. Remove or replace this legacy template using the rating guide. -->
    <df-rating [value]="rating()" [max]="5" [starTemplate]="hearts()"></df-rating>

    <!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <!-- TODO(df-migration rating.custom-template): DfRating has fixed stars and does not project a custom star template. Remove or replace this legacy template using the rating guide. -->
    <df-rating [value]="rating() / 5" [max]="1" readonly>
      <ng-template let-fill="fill">
        <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
          <span class="df-rating-decimal-half fa-solid fa-star" [style.width.%]="fill"></span>
        </span>
      </ng-template>
    </df-rating>
  `,
  imports: [DfRating]
})
export class CustomTemplateRatingComponent {
  readonly rating = signal(4.3);
  readonly hearts = viewChild.required<TemplateRef<{ fill: number }>>('hearts');
}
