import { Component } from '@angular/core';

@Component({
  selector: 'app-default-button',
  styles: '.btn-primary:hover { filter: brightness(0.9); }',
  styleUrl: './default-button.component.scss',
  template: `
    <button class="btn btn-primary my-action w-100" type="button">Primary solid</button>
    <button class="btn btn-primary" type="submit">Submit button</button>
    <button class="btn btn-primary btn-sm" type="button">Small</button>
    <button class="btn btn-primary btn-lg" type="button">Large</button>
    <button class="btn btn-primary custom" [class.text-success]="active" type="button">Dynamic</button>
    <button class="btn btn-primary custom-action {{ extraClasses }}" type="button">Dynamic class interpolation</button>
    <button class="btn btn-primary custom-action" [class.btn-lg]="large" type="button">Dynamic size overlay</button>
  `
})
export class DefaultButtonComponent {
  active = true;
  extraClasses = '';
  large = true;
}
