import { Component, NgModule } from '@angular/core';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-module-alert',
  template: `<ngb-alert>Module alert</ngb-alert>`
})
export class ModuleAlertComponent {}

@NgModule({
  declarations: [ModuleAlertComponent],
  imports: [NgbAlertModule]
})
export class ModuleAlertModule {}
