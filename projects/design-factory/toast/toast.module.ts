import { NgModule } from '@angular/core';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap/toast';
import { DfInsertIconModule } from '@design-factory/design-factory/icon';

/**
 * @deprecated The DfToastModule module was deprecated in 22.1, use the {@link https://design-factory.amadeus.net/components/toast|new toast} from `@design-factory/angular/toast` instead.
 */
@NgModule({
  imports: [DfInsertIconModule],
  exports: [NgbToastModule, DfInsertIconModule]
})
export class DfToastModule {}
