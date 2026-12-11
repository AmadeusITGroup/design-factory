import { NgModule } from '@angular/core';
import { SkipLinksContainerComponent } from './components/skip-links-container/skip-links-container.component';
import { SkipLinkDirective } from './directives/skip-link.directive';

export { SkipLinksContainerComponent } from './components/skip-links-container/skip-links-container.component';
export { SkipLinkDirective } from './directives/skip-link.directive';
@NgModule({
  imports: [SkipLinkDirective, SkipLinksContainerComponent],
  exports: [SkipLinkDirective, SkipLinksContainerComponent]
})
export class DfAccessibilityModule {}
