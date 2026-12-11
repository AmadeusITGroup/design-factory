import { Component, signal } from '@angular/core';
import { DfTextArea } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-input-multiline',
  template: `
    <textarea
      dfTextArea
      rows="4"
      aria-label="Travel preferences"
      placeholder="Add your preferences"
      [(value)]="preferences"
    ></textarea>
  `,
  imports: [DfTextArea]
})
export class DfDemoInputMultiline {
  readonly preferences = signal('Window seat, vegetarian meal');
}
