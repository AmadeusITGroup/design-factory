import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export const AdvancedButtonImports = [CommonModule];

@Component({
  selector: 'app-indirect-imports-button',
  template: `<button class="btn btn-primary" type="button">Indirect imports</button>`,
  imports: AdvancedButtonImports
})
export class IndirectImportsButtonComponent {}
