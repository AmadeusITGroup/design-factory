import { Component } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-status',
  templateUrl: './scrollspy-status.html',
  styleUrls: ['./scrollspy-status.scss'],
  imports: [DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu]
})
export class DfDemoScrollSpyStatus {}
