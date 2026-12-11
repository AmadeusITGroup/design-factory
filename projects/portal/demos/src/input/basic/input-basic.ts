import { Component } from '@angular/core';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-input-basic',
  template: `
    <div class="d-flex flex-column gap-5" style="max-width: 300px">
      <input dfInput aria-label="Name" placeholder="Name" />
      <input dfInput type="email" aria-label="Email" placeholder="john.doe@email.com" />
      <input dfInput type="password" aria-label="Password" placeholder="Password" />
    </div>
  `,
  imports: [DfInput]
})
export class DfDemoInputBasic {}
