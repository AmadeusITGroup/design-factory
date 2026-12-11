import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap/tooltip';

export const modules = [CommonModule, NgbTooltipModule];

@Component({
  selector: 'app-local-imports-array-tooltip',
  template: `<button ngbTooltip="Local imports array tooltip">Local imports array</button>`,
  standalone: true,
  imports: modules
})
export class LocalImportsArrayTooltipComponent {}
