import { DfAlert } from '@design-factory/angular/alert';
import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'app-module-alert',
  template: `<!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert class="mb-5" dismissible>Module alert</df-alert>`
})
export class ModuleAlertComponent {}

@NgModule({
  declarations: [ModuleAlertComponent],
  imports: [DfAlert]
})
export class ModuleAlertModule {}
