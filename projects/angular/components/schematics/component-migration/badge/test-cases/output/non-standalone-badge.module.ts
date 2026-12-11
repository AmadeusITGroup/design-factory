import { DfBadge } from '@design-factory/angular/badge';
import { DfTag } from '@design-factory/angular/tag';
import { NgModule } from '@angular/core';
import { NonStandaloneBadgeComponent } from './non-standalone-badge.component';

@NgModule({
  declarations: [NonStandaloneBadgeComponent],
  imports: [DfBadge, DfTag],
  exports: [NonStandaloneBadgeComponent]
})
export class NonStandaloneBadgeModule {}
