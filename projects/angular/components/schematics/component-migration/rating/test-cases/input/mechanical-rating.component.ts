import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgbRating, NgbRatingModule } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'app-mechanical-rating',
  styleUrl: './mechanical-rating.component.scss',
  styles: 'ngb-rating { margin: 0; } .unrelated { color: inherit; }',
  template: `
    <ngb-rating [(rate)]="rating" aria-label="Default maximum"></ngb-rating>
    <ngb-rating
      [rate]="readonlyRating"
      [max]="5"
      [readonly]="true"
      [attr.id]="ratingId"
      [attr.tabindex]="-1"
      [attr.aria-labelledby]="labelId"
      [attr.aria-describedby]="descriptionId"
    ></ngb-rating>
    <ngb-rating
      rate="3.5"
      [max]="5"
      resettable
      (rateChange)="onRatingChange($event)"
      (hover)="onHover($event)"
      (leave)="onLeave($event)"
    ></ngb-rating>
    <ngb-rating [formControl]="control" [max]="5" aria-required="true"></ngb-rating>
  `,
  imports: [NgbRating, NgbRatingModule, ReactiveFormsModule]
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
