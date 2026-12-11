import { Component } from '@angular/core';

@Component({
  selector: 'app-variant-button',
  template: `
    <button class="btn btn-outline-primary" type="button">Primary outline</button>
    <button class="btn btn-outline-primary df-btn-tertiary" type="button">Primary text</button>
    <button class="btn btn-danger" type="button">Danger solid</button>
    <button class="btn btn-outline-danger" type="button">Danger outline</button>
    <button class="btn btn-outline-danger df-btn-tertiary" type="button">Danger text</button>
    <button class="btn btn-neutral" type="button">Neutral solid</button>
    <button class="btn btn-outline-neutral" type="button">Neutral outline</button>
  `
})
export class VariantButtonComponent {}
