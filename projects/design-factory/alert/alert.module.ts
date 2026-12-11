import { NgModule } from '@angular/core';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap/alert';
import { DfInsertIconModule } from '@design-factory/design-factory/icon';

/**
 * @deprecated The DfAlertModule module was deprecated in 22.1, use the {@link https://design-factory.amadeus.net/components/alert|new alert} from `@design-factory/angular/alert` instead.
 */
@NgModule({
  imports: [DfInsertIconModule],
  exports: [NgbAlertModule, DfInsertIconModule]
})
export class DfAlertModule {}
