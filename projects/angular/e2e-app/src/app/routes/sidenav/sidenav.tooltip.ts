import { Component } from '@angular/core';
import { DfSidenavComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';
import { DfAppContainer, DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

/**
 * Collapsible sidenav with icons, a short label and a label too long to fit: used to check the label tooltip.
 */
@Component({
  selector: 'app-sidenav-tooltip',
  imports: [DfSidenavComponent, DfSidenavLinkComponent, DfTopNav, DfTopNavBrand, DfAppContainer],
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
        <df-sidenav #sidenav resizable collapsible [searchable]="false">
          <df-sidenav-link linkPath="./home" label="Short" icon="fa-home" />
          <df-sidenav-link
            linkPath="./long"
            label="A very long link label that cannot fit in the sidenav width at all"
            icon="fa-star"
          />
        </df-sidenav>
      </main>
    </df-app-container>
  `
})
export class SidenavTooltip {}
