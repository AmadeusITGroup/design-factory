import { Component } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import { DfButton, DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-card-deprecated-expandable',
  templateUrl: './cards-expandable.html',
  imports: [NgbCollapse, DfButton, DfIconButton]
})
export class NgbdCardsExpandable {
  isCollapsed = true;
  isCollapsed2 = true;
  isCollapsed3 = true;
  isCollapsed4 = true;
}
