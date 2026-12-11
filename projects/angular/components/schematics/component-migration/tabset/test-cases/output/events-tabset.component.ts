import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';
import { Component } from '@angular/core';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-events-tabset',
  template: `
    <!-- TODO(df-migration tabset.selection-events): (navChange) was mapped to (selectedChange), which is emitted after the selection changed and cannot cancel it. Move any cancellation logic to [canSelect]. (shown)="onShown($event)" was removed because there are no shown/hidden events anymore. Move this logic to (selectedChange). -->
    <!-- TODO(df-migration tabset.programmatic-api): Template reference #nav now points to the new tabset. Replace select(id) calls with an update of the bound selected model and read the selection from that model. -->
    <!-- TODO(df-migration tabset.aria-label): Add an aria-label or aria-labelledby that names this tab list for assistive technologies. -->
    <df-tabset #nav [(selected)]="active" (selectedChange)="onTabChange($event)">
      <!-- TODO(df-migration tabset.interactive-label): [human] Tooltip, popover or dropdown directives were removed from the tab link: ngbTooltip="Profile details". The new tab renders its own button; redesign this interaction. -->
      <!-- TODO(df-migration tabset.tab-attributes): [human] Legacy tab attributes were removed: data-testid="profile-tab", class="custom-link". The new tab renders its own button; move test hooks, styles or behavior elsewhere if they are still needed. -->
      <!-- TODO(df-migration tabset.selection-events): The content template variable let-active is no longer provided. Derive the active state from the bound selected model or a #tab reference with isSelected(). -->
      <df-tab id="profile" label="Profile">
        <ng-template dfTabContent let-active>
          @if (active) {
            <app-profile />
          }
        </ng-template>
      </df-tab>
      <!-- TODO(df-migration tabset.selection-events): (shown)="loadDocuments()" was removed. Move this logic to (selectedChange) or [canSelect] on the tabset. -->
      <!-- TODO(df-migration tabset.closable): The label contains a close control. Remove it and use closable with (closeRequested) on the tab, calling the same close logic. -->
      <df-tab id="documents">
        <ng-template dfTabLabel>
          Documents
          <button type="button" class="btn-close" aria-label="Close" (click)="close('documents')"></button>
        </ng-template>
        <ng-template dfTabContent>Documents content</ng-template>
      </df-tab>
      <!-- TODO(df-migration tabset.interactive-label): [human] The label contains interactive content, which is not supported inside the new tab. Redesign it. -->
      <df-tab id="help">
        <ng-template dfTabLabel>Help <a href="/help">more</a></ng-template>
        <ng-template dfTabContent>Help content</ng-template>
      </df-tab>
    </df-tabset>
    <button type="button" (click)="nav.select('help')">Show help</button>

    <!-- TODO(df-migration tabset.selection-events): (navChange)="beforeChange($event)" was removed because there is no cancelable change event anymore. Implement cancellation with [canSelect] and post-selection logic with (selectedChange). -->
    <df-tabset aria-label="Guarded">
      <df-tab id="a" label="A">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
    </df-tabset>

    <!-- TODO(df-migration tabset.selection-events): (navChange) was mapped to (selectedChange), which is emitted after the selection changed and cannot cancel it. Move any cancellation logic to [canSelect]. -->
    <df-tabset (selectedChange)="changed()" aria-label="Simple">
      <df-tab id="a" label="A">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
    </df-tabset>
  `,
  imports: [NgbTooltipModule, DfTab, DfTabContent, DfTabLabel, DfTabSet]
})
export class EventsTabsetComponent {
  active = 'profile';

  onTabChange(_id: string) {}
  onShown(_id: string) {}
  loadDocuments() {}
  close(_id: string) {}
  beforeChange(_event: unknown) {}
  changed() {}
}
