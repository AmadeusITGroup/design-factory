import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-alert-banner',
  templateUrl: './alert-banner.html',
  imports: [DfAlert, DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavNavigation, DfTopNavNavigationLink]
})
export class DfDemoAlertBanner {}
