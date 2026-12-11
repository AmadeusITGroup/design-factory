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
 * Displays the API docs of a component configuration entry. A DF config entry for a component DfFoo is named,
 * by convention, DfFooConfig and documents the configurable properties plus the provide/inject helper methods.
 */
@Component({
  selector: 'df-demo-api-docs-config',
  templateUrl: './api-docs-config.component.html',
  imports: [RouterLink, DfdApiDocsBadge, DfScrollSpyFragment, ApiProperties, ApiMethods, DfIconButton]
})
export class DfdApiDocsConfig {
  readonly type = input.required<string>();
  readonly apiDocs = computed(() => docs[this.type()] as ClassDesc);
}
