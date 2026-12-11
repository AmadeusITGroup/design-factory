import { Component, signal } from '@angular/core';
import {
  DfCard,
  DfCardBody,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardGroup,
  DfCardHeader,
  DfCardMedia,
  DfCardRadio,
  DfCardRadioGroup
} from '@design-factory/angular/card';

@Component({
  imports: [
    DfCard,
    DfCardBody,
    DfCardCaption,
    DfCardCheckbox,
    DfCardCheckboxGroup,
    DfCardGroup,
    DfCardHeader,
    DfCardMedia,
    DfCardRadio,
    DfCardRadioGroup
  ],
  styleUrls: ['./card.demo.scss'],
  template: `
    <div id="card-group" class="card-stage">
      <df-card-group>
        <df-card>
          <img dfCardMedia [src]="image" alt="Blue mountains beneath a yellow sun" />
          <df-card-header><h3>First card</h3></df-card-header>
          <df-card-body>
            <p>A wider card with more supporting text to demonstrate varying heights.</p>
            <df-card-caption>Updated today</df-card-caption>
          </df-card-body>
        </df-card>
        <df-card>
          <img dfCardMedia [src]="image" alt="Blue mountains beneath a yellow sun" />
          <df-card-header><h3>Second card</h3></df-card-header>
          <df-card-body>
            <p>A short card with the same image height.</p>
          </df-card-body>
        </df-card>
        <df-card>
          <img dfCardMedia [src]="image" alt="Blue mountains beneath a yellow sun" />
          <df-card-header><h3>Third card</h3></df-card-header>
          <df-card-body>
            <p>Another card with an image and a longer paragraph that wraps onto several lines.</p>
            <df-card-caption>Updated last week</df-card-caption>
          </df-card-body>
        </df-card>
      </df-card-group>

      <df-card-checkbox-group>
        <df-card-group>
          <df-card-checkbox [(checked)]="first">
            <df-card-header>First extra</df-card-header>
            <df-card-body><df-card-caption>An independent selection.</df-card-caption></df-card-body>
          </df-card-checkbox>
          <df-card-checkbox [(checked)]="second">
            <df-card-header>Second extra</df-card-header>
            <df-card-body><df-card-caption>Another independent selection.</df-card-caption></df-card-body>
          </df-card-checkbox>
          <df-card-checkbox [(checked)]="third">
            <df-card-header>Third extra</df-card-header>
            <df-card-body><df-card-caption>A third independent selection.</df-card-caption></df-card-body>
          </df-card-checkbox>
        </df-card-group>
      </df-card-checkbox-group>

      <df-card-radio-group [(value)]="selected">
        <df-card-group>
          <df-card-radio value="first">
            <df-card-header>First option</df-card-header>
            <df-card-body><df-card-caption>A single selection.</df-card-caption></df-card-body>
          </df-card-radio>
          <df-card-radio value="second">
            <df-card-header>Second option</df-card-header>
            <df-card-body><df-card-caption>Another single selection.</df-card-caption></df-card-body>
          </df-card-radio>
          <df-card-radio value="third">
            <df-card-header>Third option</df-card-header>
            <df-card-body><df-card-caption>A third single selection.</df-card-caption></df-card-body>
          </df-card-radio>
        </df-card-group>
      </df-card-radio-group>
    </div>
  `
})
export class CardGroup {
  readonly first = signal(true);
  readonly second = signal(false);
  readonly third = signal(false);
  readonly selected = signal('first');
  readonly image =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 140'%3E%3Crect width='320' height='140' fill='%23d6eaf0'/%3E%3Ccircle cx='260' cy='35' r='23' fill='%23f9d68a'/%3E%3Cpath d='M0 115 95 34l78 75 59-48 88 79H0' fill='%2382a9b1'/%3E%3Cpath d='M0 140 115 75l105 65' fill='%234f7e87'/%3E%3C/svg%3E";
}
