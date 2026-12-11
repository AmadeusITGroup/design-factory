import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  NgbScrollSpy,
  NgbScrollSpyItem,
  NgbScrollSpyFragment,
  NgbScrollSpyMenu
} from '@ng-bootstrap/ng-bootstrap/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-deprecated-validation',
  templateUrl: './scrollspy-validation.html',
  styleUrls: ['./scrollspy-validation.scss'],
  imports: [NgbScrollSpy, NgbScrollSpyItem, NgbScrollSpyFragment, NgbScrollSpyMenu, RouterLink]
})
export class DfdScrollSpyDeprecatedValidation {}
