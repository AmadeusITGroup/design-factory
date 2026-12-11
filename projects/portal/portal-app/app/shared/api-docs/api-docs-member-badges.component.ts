import { Component, input } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { VersionDesc } from './api-docs.model';

/** The badge-bearing fields shared by inputs, outputs, models, properties and methods. */
export interface MemberBadgeData {
  required?: boolean;
  since?: VersionDesc;
  deprecated?: VersionDesc;
}

/**
 * Renders the member-level status badges (two-way / required / since / deprecated) shown
 * next to an input, output, model, property or method name. Single source of truth so the
 * badge style and order stay consistent across every API table.
 */
@Component({
  selector: 'df-demo-api-member-badges',
  template: `
    @if (twoWay()) {
      <df-badge type="neutral">two-way</df-badge>
    }
    @if (member().required) {
      <df-badge type="warning">required</df-badge>
    }
    @if (member().since; as since) {
      <df-badge type="info">since {{ since.version }}</df-badge>
    }
    @if (member().deprecated; as deprecated) {
      <df-badge type="neutral">deprecated {{ deprecated.version }}</df-badge>
    }
  `,
  imports: [DfBadge]
})
export class ApiMemberBadges {
  readonly member = input.required<MemberBadgeData>();
  readonly twoWay = input<boolean>(false);
}
