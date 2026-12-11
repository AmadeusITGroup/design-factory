import { DfSeparator } from '@design-factory/angular/separator';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NonStandaloneSeparatorComponent } from './non-standalone-separator.component';

@NgModule({
  declarations: [NonStandaloneSeparatorComponent],
  imports: [CommonModule, DfSeparator]
})
export class NonStandaloneSeparatorModule {}
