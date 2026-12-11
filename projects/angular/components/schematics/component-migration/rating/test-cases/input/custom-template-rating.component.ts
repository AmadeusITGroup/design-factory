import { Component, signal, TemplateRef, viewChild } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'app-custom-template-rating',
  template: `
    <ngb-rating [(rate)]="rating" [max]="5">
      <ng-template let-fill="fill">
        <span class="df-rating-decimal fa-light fa-star">
          <span class="df-rating-decimal-half fa-solid fa-star" [style.width.%]="fill"></span>
        </span>
      </ng-template>
    </ngb-rating>

    <ng-template #hearts let-fill="fill">
      <span class="fa-light fa-heart" [class.fa-solid]="fill === 100"></span>
    </ng-template>
    <ngb-rating [rate]="rating()" [max]="5" [starTemplate]="hearts()"></ngb-rating>

    <ngb-rating [rate]="rating() / 5" [max]="1" readonly>
      <ng-template let-fill="fill">
        <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
          <span class="df-rating-decimal-half fa-solid fa-star" [style.width.%]="fill"></span>
        </span>
      </ng-template>
    </ngb-rating>
  `,
  imports: [NgbRating]
})
export class CustomTemplateRatingComponent {
  readonly rating = signal(4.3);
  readonly hearts = viewChild.required<TemplateRef<{ fill: number }>>('hearts');
}
