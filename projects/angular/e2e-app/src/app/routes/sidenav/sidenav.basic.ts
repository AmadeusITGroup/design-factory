import { Component, input } from '@angular/core';
import { DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';
import { DfTopNav, DfTopNavBrand, DfAppContainer } from '@design-factory/angular/topnav';

@Component({
  selector: 'app-sidenav-basic',
  imports: [
    DfSidenavComponent,
    DfSidenavLinkComponent,
    DfSidenavItemComponent,
    DfTopNav,
    DfTopNavBrand,
    DfAppContainer
  ],
  template: `
    <df-app-container>
      <df-topnav
        mainNavStyle="mirror"
        showToggle
        [navExpanded]="!sidenav.isMinimized()"
        (navExpandedChange)="sidenav.toggleMinimize(!$event)"
      >
        <df-topnav-brand product="Design Factory" />
      </df-topnav>
      <main>
        <df-sidenav #sidenav [resizable]="resizable()" [searchable]="searchable()" [collapsible]="collapsible()">
          <df-sidenav-item label="Active parent" icon="fa-plane">
            <df-sidenav-link linkPath="." label="Active link" />
          </df-sidenav-item>
          <df-sidenav-link linkPath="./home" label="Link" icon="fa-plane" />
        </df-sidenav>
      </main>
    </df-app-container>
  `
})
export class SidenavBasic {
  readonly resizable = input(false);
  readonly searchable = input(false);
  readonly collapsible = input(false);
}
