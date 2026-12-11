import { DfRating } from '@design-factory/angular/rating';
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-mechanical-rating',
  styleUrl: './mechanical-rating.component.scss',
  styles: '/* TODO(df-migration rating.style): [human] Legacy rating selector uses ngb-rating. Review the style mapping in .df-migration/rating/guide.md. */ ngb-rating { margin: 0; } .unrelated { color: inherit; }',
  template: `
    <!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <df-rating [(value)]="rating" aria-label="Default maximum" max="10"></df-rating>
    <!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <df-rating
      [value]="readonlyRating"
      [max]="5"
      [readonly]="true"
      [id]="ratingId"
      [tabindex]="-1"
      [aria-labelledby]="labelId"
      [aria-describedby]="descriptionId"
    ></df-rating>
    <!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <df-rating
      [value]="3.5"
      [max]="5"
      resettable
      (valueChange)="onRatingChange($event)"
      (hover)="onHover($event)"
      (leave)="onLeave($event)"
    ></df-rating>
    <!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <df-rating [formControl]="control" [max]="5" required="true"></df-rating>
  `,
  imports: [DfRating, ReactiveFormsModule]
})
export class MechanicalRatingComponent {
  readonly rating = signal<number | null>(3);
  readonly readonlyRating = 2.5;
  readonly control = new FormControl<number | null>(null);
  readonly ratingId = 'rating';
  readonly labelId = 'rating-label';
  readonly descriptionId = 'rating-description';

  onRatingChange(_value: number | null) {}
  onHover(_value: number) {}
  onLeave(_value: number) {}
}
