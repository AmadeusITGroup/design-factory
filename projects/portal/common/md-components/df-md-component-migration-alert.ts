import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MdAlert } from './df-md-alert';

const RELEASE_MANAGEMENT_URL =
  'https://amadeusworkplace.sharepoint.com/sites/AmadeusDesignFactory/SitePages/Design-Factory---Release-management.aspx?csf=1&web=1&e=Xb8giu#timeline';

@Component({
  selector: 'df-md-component-migration-alert',
  imports: [MdAlert, RouterLink],
  template: `
    <df-md-alert type="warning" [title]="title()" dismissible>
      <div class="d-flex flex-column gap-3">
        <div>
          The {{ source() }} <strong>{{ component() }}</strong> was deprecated in {{ deprecated() }} and will be removed
          in {{ removed() }}. Please migrate to the
          <a [routerLink]="url()">new {{ replacementLabel() }}</a>
          @if (replacementAlternativeLabel()) {
            or <a [routerLink]="replacementAlternativeUrl()">{{ replacementAlternativeLabel() }}</a>
          }
          as soon as possible.
        </div>
        <div>
          For more details about the release process, please refer to the
          <a [href]="releaseManagementUrl">Design Factory release management documentation</a>.
        </div>
        @if (schematic()) {
          <div>
            <strong>How to migrate</strong>
            <ol class="mb-0 mt-2">
              <li>
                Review the <a [routerLink]="url()">new {{ replacementLabel() }}</a> documentation.
              </li>
              <li>Review the <a [routerLink]="migrationGuideUrl">component migration guide</a>.</li>
              <li>
                Run <code>{{ command() }}</code>
              </li>
            </ol>
          </div>
        }
      </div>
    </df-md-alert>
  `
})
export class MdComponentMigrationAlert {
  readonly component = input.required<string>();
  readonly replacement = input('');
  readonly replacementAlternativeLabel = input('', { alias: 'replacement-alternative-label' });
  readonly replacementAlternativeUrl = input('', { alias: 'replacement-alternative-url' });
  readonly url = input.required<string>();
  readonly deprecated = input.required<string>();
  readonly schematic = input('');
  readonly source = input('ng-bootstrap');
  readonly removed = input('DF v24 (July 2027)');

  readonly releaseManagementUrl = RELEASE_MANAGEMENT_URL;
  readonly migrationGuideUrl = '/get-started/migrate';
  readonly replacementLabel = computed(() => this.replacement() || this.component());
  readonly title = computed(() => `Legacy ${this.component()} is deprecated`);
  readonly command = computed(() => `ng generate @design-factory/angular:${this.schematic()}`);
}
