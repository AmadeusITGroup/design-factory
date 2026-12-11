import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfIconButton } from '@design-factory/angular/button';
import { DfScrollSpyFragment } from '@design-factory/angular/scrollspy';
import docs from '../../../api-docs';
import { DfdApiDocsBadge } from './api-docs-badge.component';
import { ApiMethods } from './api-docs-methods.component';
import { ApiProperties } from './api-docs-properties.component';
import { ClassDesc } from './api-docs.model';

/**
 * Displays the API docs of a class, which is not a directive.
 *
 * For Config services, use DfdApiDocsConfig instead.
 */
@Component({
  selector: 'df-demo-api-docs-class',
  templateUrl: './api-docs-class.component.html',
  styles: [
    `
      .label-cell {
        width: 25%;
      }

      .content-cell {
        width: 75%;
      }
    `
  ],
  imports: [RouterLink, DfdApiDocsBadge, DfScrollSpyFragment, ApiProperties, ApiMethods, DfIconButton]
})
export class DfdApiDocsClass {
  readonly type = input.required<string>();
  readonly apiDocs = computed(() => docs[this.type()] as ClassDesc);
}
