import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { Component } from '@angular/core';

@Component({
  selector: 'app-styled-tabset',
  templateUrl: './styled-tabset.component.html',
  styleUrl: './styled-tabset.component.scss',
  imports: [DfTab, DfTabContent, DfTabSet]
})
export class StyledTabsetComponent {}
