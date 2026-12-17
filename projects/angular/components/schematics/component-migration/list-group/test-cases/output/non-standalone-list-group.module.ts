import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NonStandaloneListGroupComponent } from './non-standalone-list-group.component';
import { DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink } from '@design-factory/angular/list-group';

@NgModule({
  declarations: [NonStandaloneListGroupComponent],
  imports: [CommonModule, DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink]
})
export class NonStandaloneListGroupModule {}
