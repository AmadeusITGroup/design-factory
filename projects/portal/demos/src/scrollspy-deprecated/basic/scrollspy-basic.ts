import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  NgbScrollSpy,
  NgbScrollSpyItem,
  NgbScrollSpyFragment,
  NgbScrollSpyMenu
} from '@ng-bootstrap/ng-bootstrap/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-deprecated-basic',
  templateUrl: './scrollspy-basic.html',
  styleUrls: ['./scrollspy-basic.scss'],
  imports: [NgbScrollSpy, NgbScrollSpyItem, NgbScrollSpyFragment, NgbScrollSpyMenu, RouterLink]
})
export class DfdScrollSpyDeprecatedBasic {}
