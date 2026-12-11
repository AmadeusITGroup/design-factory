import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export const AdvancedButtonImports = [CommonModule];

@Component({
  selector: 'app-indirect-imports-button',
  template: `<!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
    <button dfButton>Indirect imports</button>`,
  // TODO(df-migration button.indirect-component-imports): Component imports use an indirect value. Add the required DF button imports after verifying its shape.
  imports: AdvancedButtonImports
})
export class IndirectImportsButtonComponent {}
