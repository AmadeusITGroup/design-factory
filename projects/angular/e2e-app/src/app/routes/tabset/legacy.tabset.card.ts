import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  imports: [NgbNavModule],
  styleUrl: './tabset.fixture.scss',
  template: `
    @for (alignment of alignments; track alignment) {
      <div class="card example" [id]="alignment">
        <ul
          ngbNav
          #nav="ngbNav"
          class="nav-tabs"
          [class.nav-justified]="alignment === 'justified'"
          aria-label="Record"
          [animation]="false"
        >
          <li ngbNavItem="summary">
            <button ngbNavLink>
              <span class="label"><span class="fal fa-circle-info" aria-hidden="true"></span> Summary</span>
            </button>
            <ng-template ngbNavContent>Record summary.</ng-template>
          </li>
          <li ngbNavItem="history" [disabled]="true">
            <button ngbNavLink>
              <span class="label"><span class="fal fa-circle-info" aria-hidden="true"></span> History</span>
            </button>
            <ng-template ngbNavContent>Record history.</ng-template>
          </li>
          <li ngbNavItem="details">
            <button ngbNavLink>Details</button>
            <ng-template ngbNavContent>Record details.</ng-template>
          </li>
        </ul>
        <div [ngbNavOutlet]="nav"></div>
      </div>
    }
  `
})
export class LegacyTabsetCard {
  readonly alignments = ['start', 'justified'] as const;
}
