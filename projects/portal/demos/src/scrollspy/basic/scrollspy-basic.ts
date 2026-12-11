import { Component } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-basic',
  templateUrl: './scrollspy-basic.html',
  styleUrls: ['./scrollspy-basic.scss'],
  imports: [DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu]
})
export class DfDemoScrollSpyBasic {}
