import { NgModule } from '@angular/core';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { DfTooltipTruncateDirective } from './truncate/tooltipTruncate.directive';

export { DfTooltipTruncateDirective } from './truncate/tooltipTruncate.directive';

/**
 * @deprecated The DfTooltipModule module was deprecated in 22.0, use the {@link https://design-factory.amadeus.net/components/tooltip|new tooltip} from `@design-factory/angular/tooltip` instead
 */
@NgModule({
  imports: [DfTooltipTruncateDirective],
  exports: [DfTooltipTruncateDirective, NgbTooltipModule]
})
export class DfTooltipModule {}
