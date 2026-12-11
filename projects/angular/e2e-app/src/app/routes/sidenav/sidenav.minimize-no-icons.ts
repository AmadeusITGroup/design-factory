import { Component } from '@angular/core';
import { DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';
import { DfAppContainer, DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

/**
 * Collapsible sidenav without any icon: when minimized, the drawer uses the narrow no-icon width.
 */
@Component({
  selector: 'app-sidenav-minimize-no-icons',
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
        <df-sidenav #sidenav resizable collapsible searchable>
          <df-sidenav-item label="Active parent">
            <df-sidenav-link linkPath="." label="Active link" />
          </df-sidenav-item>
          <df-sidenav-item label="Non active parent">
            <df-sidenav-link linkPath="./somewhere" label="Non active link" />
          </df-sidenav-item>
          <df-sidenav-link linkPath="./home" label="Link" />
        </df-sidenav>
      </main>
    </df-app-container>
  `
})
export class SidenavMinimizeNoIcons {}
