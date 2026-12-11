import { Component, signal } from '@angular/core';
import { DfTagButton } from '@design-factory/angular/tag';

const FILTERS = ['All', 'Flights', 'Hotels', 'Cars'];

@Component({
  selector: 'df-demo-tag-interactive',
  templateUrl: './tag-interactive.html',
  imports: [DfTagButton]
})
export class DfDemoTagInteractive {
  readonly filters = FILTERS;
  readonly selected = signal('All');
}
