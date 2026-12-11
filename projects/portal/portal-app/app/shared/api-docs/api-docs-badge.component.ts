import { Component, computed, input } from '@angular/core';
import { DfBadge, type DfBadgeType } from '@design-factory/angular/badge';
import { ApiType } from './api-docs.model';

const BADGES: { [key in ApiType]: DfBadgeType } = {
  Directive: 'success',
  Component: 'success',
  Service: 'info',
  Configuration: 'info',
  Class: 'danger',
  Interface: 'danger'
};

@Component({
  selector: 'df-demo-api-docs-badge',
  template: `
    <h5 class="d-flex gap-3">
      @if (deprecated(); as deprecated) {
        <df-badge type="neutral">Deprecated {{ deprecated.version }}</df-badge>
      }
      &nbsp;
      @if (since(); as since) {
        <df-badge type="info">Since {{ since.version }}</df-badge>
      }
      &nbsp;
      <df-badge [type]="badgeType()">{{ type() }}</df-badge>
    </h5>
  `,
  imports: [DfBadge]
})
export class DfdApiDocsBadge {
  readonly deprecated = input<{ version: string }>();
  readonly since = input<{ version: string }>();
  readonly type = input.required<ApiType>();
  readonly badgeType = computed(() => BADGES[this.type()]);
}
