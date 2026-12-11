import { DfButton } from '@design-factory/angular/button';
import { NgModule } from '@angular/core';
import { NonStandaloneButtonComponent } from './non-standalone-button.component';

@NgModule({
  declarations: [NonStandaloneButtonComponent],
  imports: [DfButton],
  exports: [NonStandaloneButtonComponent]
})
export class NonStandaloneButtonModule {}
