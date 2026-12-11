import { DfToggle } from '@design-factory/angular/toggle';
import { DfLabel } from '@design-factory/angular/form-field';
import { NgModule } from '@angular/core';
import { NonStandaloneToggleComponent } from './non-standalone-toggle.component';

@NgModule({
  declarations: [NonStandaloneToggleComponent],
  imports: [DfToggle, DfLabel]
})
export class NonStandaloneToggleModule {}
