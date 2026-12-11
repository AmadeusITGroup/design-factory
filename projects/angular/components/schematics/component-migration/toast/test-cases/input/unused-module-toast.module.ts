import { Component, Directive, NgModule } from '@angular/core';
import { DfToastModule, DfTooltipModule } from '@design-factory/design-factory';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap/toast';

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
  imports: [DfToastModule, NgbToastModule, DfTooltipModule],
  exports: [UnusedModuleToastComponent]
})
export class UnusedModuleToastModule {}
