import { Component } from '@angular/core';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-input-states',
  template: `
    <div class="d-flex flex-column gap-5" style="max-width: 300px">
      <input dfInput dfSize="sm" aria-label="Small input" placeholder="Small" />
      <input dfInput aria-label="Readonly input" value="Readonly" readonly />
      <input dfInput dfSize="lg" aria-label="Disabled input" value="Disabled" disabled />
    </div>
  `,
  imports: [DfInput]
})
export class DfDemoInputStates {}
