import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  imports: [DfButton, DfCard, DfCardActions, DfCardBody, DfCardCaption, DfCardHeader, DfCardMedia, DfCardSubtitle],
  styleUrls: ['./card.demo.scss'],
  template: `
    <div id="card-basic" class="card-stage card-gallery">
      <df-card id="static-card">
        <df-card-header><h3>Booking details</h3></df-card-header>
        <df-card-body>
          <p>Review your itinerary and travel documents before departure.</p>
          <df-card-caption>Updated today</df-card-caption>
          <span data-testid="extra-content">Confirmation available</span>
        </df-card-body>
      </df-card>

      <df-card id="borderless-card" borderless>
        <df-card-header><h3>Travel notes</h3></df-card-header>
        <df-card-body>
          <p>Keep your plans and reminders in one place.</p>
        </df-card-body>
      </df-card>

      <df-card id="image-card">
        <img dfCardMedia [src]="image" alt="Illustrated mountain landscape" />
        <df-card-header>
          <h3>Mountain escape</h3>
          <df-card-subtitle>A short subtitle</df-card-subtitle>
        </df-card-header>
        <df-card-body>
          <p>Explore the trails and plan your next trip.</p>
          <df-card-caption>Updated yesterday</df-card-caption>
          <span data-testid="extra-content">More information</span>
        </df-card-body>
        <df-card-actions>
          <button dfButton (click)="actionClicks.update((count) => count + 1)">Read article</button>
          <button dfButton appearance="outline" (click)="secondaryActionClicks.update((count) => count + 1)">
            Share article
          </button>
        </df-card-actions>
      </df-card>

      <df-card id="padded-image-card">
        <img dfCardMedia withPadding [src]="image" alt="Illustrated mountain landscape" />
        <df-card-header><h3>Padded image</h3></df-card-header>
        <df-card-body>
          <p>Content below the padded image.</p>
        </df-card-body>
      </df-card>
    </div>
    <output id="action-clicks">Action clicks: {{ actionClicks() }}</output>
    <output id="secondary-action-clicks">Share clicks: {{ secondaryActionClicks() }}</output>
  `
})
export class CardBasic {
  readonly image =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 140'%3E%3Crect width='320' height='140' fill='%23d6eaf0'/%3E%3Ccircle cx='260' cy='35' r='23' fill='%23f9d68a'/%3E%3Cpath d='M0 115 95 34l78 75 59-48 88 79H0' fill='%2382a9b1'/%3E%3Cpath d='M0 140 115 75l105 65' fill='%234f7e87'/%3E%3C/svg%3E";
  readonly actionClicks = signal(0);
  readonly secondaryActionClicks = signal(0);
}
