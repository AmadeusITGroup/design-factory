import { Component, input, signal } from '@angular/core';
import { DfSidenavInput, DfSideNavInputNode } from '@design-factory/angular/sidenav';
import { DfAppContainer, DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

@Component({
  selector: 'app-sidenav-input',
  imports: [DfSidenavInput, DfTopNav, DfTopNavBrand, DfAppContainer],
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
        <df-sidenav-input
          #sidenav
          [items]="items()"
          [resizable]="resizable()"
          [searchable]="searchable()"
          [collapsible]="collapsible()"
        />
      </main>
    </df-app-container>
  `
})
export class SidenavInput {
  readonly resizable = input(false);
  readonly searchable = input(false);
  readonly collapsible = input(false);

  readonly items = signal<DfSideNavInputNode[]>([
    {
      label: 'Root Link Home',
      linkPath: '/sidenav/input/home',
      routerLinkActiveOptions: { exact: true },
      icon: 'fa-home'
    },
    {
      label: 'Root Link External',
      linkPath: 'https://amadeus.com',
      active: false,
      external: true,
      routerLinkActiveOptions: { exact: true },
      icon: 'fa-arrow-up-right-from-square'
    },
    {
      label: 'Level 1 - Aviation',
      icon: 'fa-plane',
      children: [
        { label: 'Level 1 Link A', linkPath: '/sidenav/input/l1/a' },
        {
          label: 'Level 2 - Operations',
          children: [
            { label: 'Level 2 Link A', linkPath: '/sidenav/input/l2/a' },
            {
              label: 'Level 3 - Scheduling (max item depth)',
              children: [
                { label: 'Level 3 Link A', linkPath: '/sidenav/input/l3/a' },
                { label: 'Level 3 Link B', linkPath: '/sidenav/input/l3/b' }
              ]
            }
          ]
        }
      ]
    },
    {
      label: 'Level 1 - Hotels',
      icon: 'fa-hotel',
      children: [
        { label: 'Hotels Dashboard', linkPath: '/sidenav/input/hotels/dashboard' },
        {
          label: 'Level 2 - Distribution',
          children: [
            { label: 'Inventory', linkPath: '/sidenav/input/hotels/inventory' },
            {
              label: 'Level 3 - Contracts',
              children: [{ label: 'Partner Contracts', linkPath: '/sidenav/input/hotels/contracts/partners' }]
            }
          ]
        }
      ]
    },
    {
      label: 'Level 1 - Rail',
      icon: 'fa-train',
      children: [{ label: 'Rail Overview', linkPath: '/sidenav/input/rail/overview' }]
    }
  ]);
}
