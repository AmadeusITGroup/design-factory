import { Component } from '@angular/core';
import { DfCardBody, DfCardCaption, DfCardHeader, DfCardLink } from '@design-factory/angular/card';

@Component({
  imports: [DfCardBody, DfCardCaption, DfCardHeader, DfCardLink],
  styleUrls: ['./card.demo.scss'],
  template: `
    <div id="card-link" class="card-stage card-gallery">
      <a dfCardLink id="interactive-card" href="/card/basic">
        <df-card-header>View itinerary</df-card-header>
        <df-card-body>
          <span class="card-description">See the flights and dates for your upcoming trip.</span>
          <df-card-caption>Departing next week</df-card-caption>
        </df-card-body>
      </a>

      <a dfCardLink id="disabled-card" href="https://www.google.com/" disabled>
        <df-card-header>Past itinerary</df-card-header>
        <df-card-body>
          <span class="card-description">This trip has ended and its itinerary is no longer available.</span>
        </df-card-body>
      </a>
    </div>
  `
})
export class CardLink {}
