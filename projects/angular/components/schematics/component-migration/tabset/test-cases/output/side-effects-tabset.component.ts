import { DfTab, DfTabContent, DfTabLink, DfTabSet, DfTabSetNav } from '@design-factory/angular/tabset';
import { Component } from '@angular/core';

@Component({
  selector: 'app-side-effects-tabset',
  template: `
    <df-tabset aria-label="Tabs" [(selected)]="active">
      <!-- TODO(df-migration tabset.selection-events): (click)="active = 'one'; save()" was removed. Move this logic to (selectedChange) or [canSelect] on the tabset. -->
      <df-tab id="one" label="One">
        <ng-template dfTabContent>One content</ng-template>
      </df-tab>
      <!-- TODO(df-migration tabset.selection-events): (keydown)="save(); $event.preventDefault()" was removed. Move this logic to (selectedChange) or [canSelect] on the tabset. -->
      <df-tab id="two" label="Two">
        <ng-template dfTabContent>Two content</ng-template>
      </df-tab>
      <!-- TODO(df-migration tabset.selection-events): (keyup)="save(); $event.preventDefault()" was removed. Move this logic to (selectedChange) or [canSelect] on the tabset. -->
      <df-tab id="three" label="Three">
        <ng-template dfTabContent>Three content</ng-template>
      </df-tab>
      <df-tab id="four" label="Four">
        <ng-template dfTabContent>Four content</ng-template>
      </df-tab>
    </df-tabset>

    <!-- TODO(df-migration tabset.routed): Routed tabs were migrated to df-tabset-nav and dfTabLink: the router now selects the tab. Verify routerLinkActiveOptions for overlapping routes and that the parent route redirects to a default tab. df-tabset-nav renders its own router-outlet: remove the router-outlet that displayed these routes, or keep it inside a df-tabset-nav-panel bound with [panel]. -->
    <df-tabset-nav aria-label="Routed tabs">
      <a dfTabLink routerLink="/home">Home</a>
      <a dfTabLink routerLink="/settings" (keydown)="save(); $event.preventDefault()">Settings</a>
    </df-tabset-nav>
  `,
  imports: [DfTab, DfTabContent, DfTabLink, DfTabSet, DfTabSetNav]
})
export class SideEffectsTabsetComponent {
  active = 'one';

  save() {}
}
