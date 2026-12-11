import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';
import { DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-sidenav-basic-with-icon',
  templateUrl: './sidenav-basic-with-icon.html',
  imports: [DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent, DfTopNav, DfTopNavBrand, RouterOutlet]
})
export class DfDemoSidenavBasicWithIcon {}
