import { Component } from '@angular/core';
import { DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';

@Component({
  selector: 'app-sidenav-external',
  imports: [DfSidenavComponent, DfSidenavLinkComponent, DfSidenavItemComponent],
  template: `
    <div style="height: 300px;">
      <df-sidenav #sidenav>
        <df-sidenav-item label="Active parent">
          <df-sidenav-link linkPath="https://www.example.com" label="External Link" active external />
        </df-sidenav-item>
        <df-sidenav-item label="Inactive parent">
          <df-sidenav-link linkPath="https://www.amadeus.com" label="Amadeus.com" [active]="false" external />
        </df-sidenav-item>
      </df-sidenav>
    </div>
  `
})
export class SidenavExternal {}
