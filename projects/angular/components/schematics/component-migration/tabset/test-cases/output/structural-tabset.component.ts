import { DfTab, DfTabContent, DfTabSet, DfTabSetOutlet } from '@design-factory/angular/tabset';
import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-tabset',
  template: `
    <div class="secondary">
      <!-- TODO(df-migration tabset.ids): Tab ids are now strings that also become DOM ids. Use stable string ids, update the bound selected values and TypeScript comparisons, and keep ids and their <id>-panel ids unique on the page. -->
      <!-- TODO(df-migration tabset.keep-content): [human] destroyOnHide=false was mapped to keepContent. Retained panels are now created when first displayed instead of immediately; verify code that relies on hidden panels being initialized. -->
      <!-- TODO(df-migration tabset.aria-label): Add an aria-label or aria-labelledby that names this tab list for assistive technologies. -->
      <!-- TODO(df-migration tabset.appearance): [human] A parent element has the legacy .secondary class, which is not supported anymore; this nav was migrated to regular tabs. Classes kept on the panel outlet (card-body) may conflict with DF panel styles. Check the result with your designer. -->
      <df-tabset alignment="justified" class="mb-2" keepContent [animated]="false" [panelOutlet]="tabPanels">
        @for (tab of tabs; track tab.id) {
          @if (tab.visible) {
          <df-tab [id]="tab.id" [label]="tab.title">
            <ng-template dfTabContent>{{ tab.content }}</ng-template>
          </df-tab>
          }
        }
        @if (showExtra) {
          <df-tab id="extra" label="Extra">
            <ng-template dfTabContent>Extra content</ng-template>
          </df-tab>
        }
      </df-tabset>
      <div class="card">
        <df-tabset-outlet #tabPanels class="card-body" />
      </div>
    </div>

    <!-- TODO(df-migration tabset.ids): Tab ids are now strings that also become DOM ids. Use stable string ids, update the bound selected values and TypeScript comparisons, and keep ids and their <id>-panel ids unique on the page. -->
    <!-- TODO(df-migration tabset.aria-label): Add an aria-label or aria-labelledby that names this tab list for assistive technologies. -->
    <!-- TODO(df-migration tabset.appearance): [human] .nav-fill was mapped to alignment="justified", which gives every tab the same width. .nav-sm was removed because small tabs are not supported. Custom classes (custom-tabs) were kept; verify they still apply to the new markup. Check the result with your designer. -->
    <df-tabset alignment="justified" class="custom-tabs" [keepContent]="!(destroyPanels)">
      <ng-container *ngFor="let item of items; let i = index">
      @if (!item.hidden) {
      <df-tab [id]="'' + (i)" [label]="item.label">
        <ng-template dfTabContent>{{ item.body }}</ng-template>
      </df-tab>
      }
      </ng-container>
    </df-tabset>

    <df-tabset aria-label="Outer">
      <df-tab id="outer-one" label="Outer one">
        <ng-template dfTabContent>
          <df-tabset aria-label="Inner">
            <df-tab id="inner-one" label="Inner one">
              <ng-template dfTabContent>Inner content</ng-template>
            </df-tab>
          </df-tabset>
        </ng-template>
      </df-tab>
    </df-tabset>
  `,
  imports: [NgFor, DfTab, DfTabContent, DfTabSet, DfTabSetOutlet]
})
export class StructuralTabsetComponent {
  tabs = [{ id: 'a', title: 'A', content: 'A content', visible: true }];
  items = [{ label: 'Item', body: 'Item body', hidden: false }];
  showExtra = true;
  destroyPanels = true;
}
