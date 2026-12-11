import { NgModule } from '@angular/core';
import { DfInsertIconDirective } from './insert-icon.directive';

export { DfInsertIconDirective } from './insert-icon.directive';

/**
 * @deprecated The DfInsertIconModule module was deprecated in 22.1. It provided the `dfInsertAlertIcon` / `dfInsertToastIcon` directive for legacy `ngb-alert` / `ngb-toast`; use the {@link https://design-factory.amadeus.net/components/alert|new alert} and {@link https://design-factory.amadeus.net/components/toast|new toast} from `@design-factory/angular` instead.
 */
@NgModule({
  imports: [DfInsertIconDirective],
  exports: [DfInsertIconDirective]
})
export class DfInsertIconModule {}
