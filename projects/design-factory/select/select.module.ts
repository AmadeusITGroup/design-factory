import { NgModule } from '@angular/core';
import { DfManageNavSelectDirective } from './nav/manage-nav-select.directive';
import { DfManageBadgeEventsDirective } from './events/manage-badge-events.directive';
import { NgSelectModule } from '@ng-select/ng-select';
import { DfOptionHighlightDirective } from './option-highlight.directive';

export { DfManageNavSelectDirective } from './nav/manage-nav-select.directive';
export { DfManageBadgeEventsDirective } from './events/manage-badge-events.directive';
export { DfOptionHighlightDirective } from './option-highlight.directive';

@NgModule({
  imports: [DfManageNavSelectDirective, DfManageBadgeEventsDirective, DfOptionHighlightDirective],
  exports: [DfManageNavSelectDirective, DfManageBadgeEventsDirective, DfOptionHighlightDirective, NgSelectModule]
})
export class DfSelectModule {}
