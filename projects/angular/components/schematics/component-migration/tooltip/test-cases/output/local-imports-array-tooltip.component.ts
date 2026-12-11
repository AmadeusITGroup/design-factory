import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
// TODO(df-migration tooltip.legacy-import): Legacy tooltip import remains for second-pass verification. Remove it after confirming no legacy tooltip APIs need it.
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap/tooltip';

export const modules = [CommonModule, NgbTooltipModule];

@Component({
  selector: 'app-local-imports-array-tooltip',
  template: `<!-- TODO(df-migration tooltip.review): This tooltip was migrated automatically. Verify behavior and visual appearance. -->
    <button dfTooltip="Local imports array tooltip">Local imports array</button>`,
  standalone: true,
  // TODO(df-migration tooltip.indirect-component-imports): Component imports use an indirect value. Add DfTooltip to that imports value after verifying its shape.
  imports: modules
})
export class LocalImportsArrayTooltipComponent {}
