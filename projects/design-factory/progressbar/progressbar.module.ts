import { NgModule } from '@angular/core';
import { DfProgressbarComponent } from './progressbar.component';
import { NgbProgressbarModule } from '@ng-bootstrap/ng-bootstrap/progressbar';

export { DfProgressbarComponent } from './progressbar.component';

@NgModule({
  imports: [DfProgressbarComponent],
  exports: [DfProgressbarComponent, NgbProgressbarModule]
})
export class DfProgressbarModule {}
