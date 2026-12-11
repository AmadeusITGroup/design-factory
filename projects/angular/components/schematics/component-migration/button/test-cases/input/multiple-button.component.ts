import { Component } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  template: `<button class="btn btn-primary" type="button">Primary button</button>`
})
export class PrimaryButtonComponent {}

@Component({
  selector: 'app-icon-button-link',
  template: `<a class="btn btn-outline-primary df-btn-icononly icon-df-bluetooth" href="/icon" aria-label="Bluetooth"></a>`,
  imports: [ExistingDirective]
})
export class IconButtonLinkComponent {}

class ExistingDirective {}
