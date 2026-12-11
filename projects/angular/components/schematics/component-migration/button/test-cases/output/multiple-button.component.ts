import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  template: `<!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton>Primary button</button>`,
  imports: [DfButton]
})
export class PrimaryButtonComponent {}

@Component({
  selector: 'app-icon-button-link',
  template: `<!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <a dfIconButton appearance="outline" class="icon-df-bluetooth" href="/icon" aria-label="Bluetooth"></a>`,
  imports: [ExistingDirective, DfIconButton]
})
export class IconButtonLinkComponent {}

class ExistingDirective {}
