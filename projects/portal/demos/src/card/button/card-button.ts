import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardButton,
  DfCardCaption,
  DfCardHeader,
  DfCardLink,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-button',
  templateUrl: './card-button.html',
  styles: `
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  `,
  imports: [DfCardBody, DfCardButton, DfCardCaption, DfCardHeader, DfCardLink, DfCardSubtitle]
})
export class DfDemoCardButton {
  readonly clicks = signal(0);
}
