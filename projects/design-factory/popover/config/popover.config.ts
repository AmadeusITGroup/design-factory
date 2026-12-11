import { NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';
import { Service } from '@angular/core';

/**
 * @deprecated The DfPopoverConfig class was deprecated in 22.1, use the {@link https://design-factory.amadeus.net/components/popover|new popover} from `@design-factory/angular/popover` instead.
 */
@Service({ autoProvided: false })
export class DfPopoverConfig extends NgbPopoverConfig {
  override autoClose = 'outside' as const;
}
