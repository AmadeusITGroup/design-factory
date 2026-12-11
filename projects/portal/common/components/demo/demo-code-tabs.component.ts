import { Component, computed, input, Pipe, PipeTransform, ViewEncapsulation } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import { CodeComponent } from '@design-factory/df-portal-common/components/code';

@Pipe({ name: 'name' })
class NamePipe implements PipeTransform {
  transform = (value: string) => value.split('/').pop() || '';
}

@Component({
  selector: 'df-portal-common-demo-code-tabs',
  encapsulation: ViewEncapsulation.None,
  imports: [DfBadge, NgbCollapse, CodeComponent, DfTabSet, DfTab, DfTabLabel, DfTabContent, NamePipe],
  template: `
    <div [ngbCollapse]="collapsed()" class="code-container" [class]="iframe() ? 'border border-top-0' : 'border-top'">
      @defer (when !collapsed()) {
        @if (visibleFiles().length > 1) {
          <df-tabset aria-label="Source files">
            @for (file of visibleFiles(); track file) {
              <df-tab>
                <ng-template dfTabLabel>
                  @switch (file.name.split('.').pop()!) {
                    @case ('ts') {
                      <df-badge size="sm" type="info" title="Component class">C</df-badge>
                    }
                    @case ('html') {
                      <df-badge size="sm" type="neutral" title="HTML template">T</df-badge>
                    }
                    @case ('scss') {
                      <df-badge size="sm" type="info" title="Sassy Cascading Style Sheet">S</df-badge>
                    }
                    @case ('css') {
                      <df-badge size="sm" type="info" title="Cascading Style Sheet">S</df-badge>
                    }
                  }
                  <span>{{ file.name | name }}</span>
                </ng-template>
                <ng-template dfTabContent>
                  <df-portal-common-code [code]="file.code" [language]="file.name" />
                </ng-template>
              </df-tab>
            }
          </df-tabset>
        } @else {
          <df-portal-common-code [code]="visibleFiles()[0].code" [language]="visibleFiles()[0].name" />
        }
      }
    </div>
  `,
  styles: `
    .code-container .df-tabset-panel {
      padding: 0;
    }
  `
})
export class DemoCodeTabsComponent {
  readonly collapsed = input.required<boolean>();
  readonly files = input<{ name: string; code: string }[]>([]);
  readonly iframe = input(false);
  readonly visibleFiles = computed(() => this.files().filter((file) => file.name !== 'routes.ts'));
}
