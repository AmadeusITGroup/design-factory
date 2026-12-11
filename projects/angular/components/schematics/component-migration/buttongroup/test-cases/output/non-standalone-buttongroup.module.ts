import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { NgModule } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { NonStandaloneButtongroupComponent } from './non-standalone-buttongroup.component';

@NgModule({
  declarations: [NonStandaloneButtongroupComponent],
  imports: [DfButton, DfButtonGroup]
})
export class NonStandaloneButtongroupModule {}
