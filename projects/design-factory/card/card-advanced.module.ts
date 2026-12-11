import { NgModule } from '@angular/core';
import { DfManageCardSelectionDirective } from './manage-card-selection.directive';

export { DfManageCardSelectionDirective } from './manage-card-selection.directive';

/**
 * @deprecated The DfAdvancedCardModule module was deprecated in 22.1, use the {@link https://design-factory.amadeus.net/components/card|new card} from `@design-factory/angular/card` instead.
 */
@NgModule({
  imports: [DfManageCardSelectionDirective],
  exports: [DfManageCardSelectionDirective]
})
export class DfAdvancedCardModule {}
