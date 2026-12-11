import { Component, signal } from '@angular/core';
import { DfCardBody, DfCardButton, DfCardCaption, DfCardGroup, DfCardHeader } from '@design-factory/angular/card';

@Component({
  imports: [DfCardBody, DfCardButton, DfCardCaption, DfCardGroup, DfCardHeader],
  styleUrls: ['./card.demo.scss'],
  template: `
    <div id="card-button" class="card-stage card-gallery">
      <button dfCardButton id="interactive-card" (click)="interactiveClicks.update((n) => n + 1)">
        <df-card-header>View itinerary</df-card-header>
        <df-card-body>
          <span class="card-description">See the flights and dates for your upcoming trip.</span>
          <df-card-caption>Departing next week</df-card-caption>
        </df-card-body>
      </button>

      <button dfCardButton id="disabled-card" disabled (click)="interactiveClicks.update((n) => n + 1)">
        <df-card-header>Past itinerary</df-card-header>
        <df-card-body>
          <span class="card-description">This trip has ended and its itinerary is no longer available.</span>
        </df-card-body>
      </button>
    </div>
    <output id="interactive-clicks">Card clicks: {{ interactiveClicks() }}</output>
    <div id="card-button-joined" class="card-stage">
      <df-card-group>
        <button dfCardButton id="joined-first-card">
          <df-card-header>Outbound itinerary</df-card-header>
          <df-card-body>
            <span>View flights and dates for your outbound trip.</span>
          </df-card-body>
        </button>
        <button dfCardButton>
          <df-card-header>Return itinerary</df-card-header>
          <df-card-body>
            <span>View your return trip.</span>
          </df-card-body>
        </button>
      </df-card-group>
    </div>
  `
})
export class CardButton {
  readonly interactiveClicks = signal(0);
}
