import { NgModule } from '@angular/core';
import { DfTriggerClickDirective } from './click/trigger-click.directive';

export { DfTriggerClickDirective } from './click/trigger-click.directive';

/**
 * @deprecated The DfAdvancedInputModule module was deprecated in 22.1, avoid setting click handlers on non-native DOM elements.
 */
@NgModule({
  imports: [DfTriggerClickDirective],
  exports: [DfTriggerClickDirective]
})
export class DfAdvancedInputModule {}
