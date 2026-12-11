import { NgModule } from '@angular/core';
import { DfIfMediaDirective } from './ifMedia.directive';

export { DfIfMediaDirective } from './ifMedia.directive';

/**
 * @deprecated The DfMediaModule directive was deprecated in 22.0, use `trackWindow` from `@design-factory/angular/breakpoints` instead
 */
@NgModule({
  imports: [DfIfMediaDirective],
  exports: [DfIfMediaDirective]
})
export class DfMediaModule {}
