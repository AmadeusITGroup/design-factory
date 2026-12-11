import { Component, Directive, NgModule } from '@angular/core';
import { DfTooltipModule } from '@design-factory/design-factory';

@Component({
  selector: 'app-unused-module-toast',
  template: `<span dfTooltip="Copy">Copy</span>`,
  standalone: false
})
export class UnusedModuleToastComponent {}

@Directive({
  selector: '[appUnusedModuleToast]',
  standalone: false
})
export class UnusedModuleToastDirective {}

@NgModule({
  declarations: [UnusedModuleToastComponent, UnusedModuleToastDirective],
  imports: [DfTooltipModule],
  exports: [UnusedModuleToastComponent]
})
export class UnusedModuleToastModule {}
