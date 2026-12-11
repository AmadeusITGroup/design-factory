import { Component, signal } from '@angular/core';

@Component({
  template: `
    <div id="card-expandable" class="p-3" style="width: 500px">
      <div class="df-accordion-card">
        @for (card of cards; track card.id) {
          <div class="card">
            <div class="card-header d-flex align-items-center">
              <button
                type="button"
                class="btn btn-outline-primary df-btn-tertiary df-btn-icononly fal"
                [class.fa-chevron-right]="!card.expanded()"
                [class.fa-chevron-down]="card.expanded()"
                [attr.aria-labelledby]="card.id + '-title'"
                [attr.aria-controls]="card.id + '-body'"
                [attr.aria-expanded]="card.expanded()"
                (click)="card.expanded.set(!card.expanded())"
              ></button>
              <span class="ms-3" [id]="card.id + '-title'">Featured</span>
              <button type="button" class="btn btn-outline-primary ms-auto">My action in header</button>
            </div>
            <div [id]="card.id + '-body'" [hidden]="!card.expanded()">
              <div class="card-body">
                <h3 class="card-title">Boot Polish</h3>
                <p class="card-text">
                  Boot polish is a waxy paste, cream, or liquid used to polish, shine, and waterproof leather shoes or
                  boots.
                </p>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class LegacyCardExpandable {
  // The first card starts expanded so a single screenshot covers both the expanded and collapsed states.
  readonly cards = [
    { id: 'card-expandable-1', expanded: signal(true) },
    { id: 'card-expandable-2', expanded: signal(false) }
  ];
}
