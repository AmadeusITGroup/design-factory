import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfBadge, type DfBadgeType } from '@design-factory/angular/badge';
import { DfIcon } from '@design-factory/angular/icon';
import type { Accessibility, Status, Support } from '../types';

const accessibilityDataList: Record<Accessibility, { type: DfBadgeType; icon: string }> = {
  'WCAG 2.2 AA': { type: 'success', icon: 'fa-badge-check' },
  'WCAG 2.2 AAA': { type: 'success', icon: 'fa-universal-access' },
  'Accessibility issues': { type: 'danger', icon: 'fa-octagon-minus' }
};

const supportDataList: Record<Support, DfBadgeType> = {
  Themed: 'neutral',
  'Token Map': 'info',
  Override: 'success',
  Extension: 'tip'
};

const statusDataList: Record<Status, { type: DfBadgeType; icon: string }> = {
  'Alpha component': { type: 'tip', icon: 'fa-vial' },
  Available: { type: 'success', icon: 'fa-circle-check' },
  Deprecated: { type: 'warning', icon: 'fa-triangle-exclamation' }
};

@Component({
  selector: 'df-portal-common-component-status',
  template: `
    <div class="d-inline-flex flex-wrap gap-6 gap-md-9">
      @if (since()) {
        <div>
          <div class="status-label mb-3">Since</div>
          <df-badge type="info"><df-icon class="fa-light fa-clock" /> {{ since() }}</df-badge>
        </div>
      }
      @if (accessibility()) {
        <div>
          <div class="status-label mb-3">Accessibility</div>
          <df-badge [type]="accessibilityData()?.type ?? 'neutral'"
            ><df-icon class="fa-light {{ accessibilityData()?.icon }}" /> {{ accessibility() }}</df-badge
          >
        </div>
      }
      @if (support(); as support) {
        <div>
          <div class="status-label mb-3">Support</div>
          <df-badge [type]="supportType()">{{ support }}</df-badge>
        </div>
      }
      @if (specification(); as specification) {
        <div>
          <div class="status-label mb-3">Specification</div>
          <a [routerLink]="specification"
            >{{ specificationLabel() }} <df-icon class="fa-light fa-arrow-up-right-from-square" aria-hidden="true"
          /></a>
        </div>
      }
      @if (status()) {
        <div>
          <div class="status-label mb-3">Status</div>
          <df-badge [type]="statusData()?.type ?? 'neutral'"
            ><df-icon class="fa-light {{ statusData()?.icon }}" /> {{ status() }}</df-badge
          >
        </div>
      }
    </div>
  `,
  styles: `
    .status-label {
      height: 1.25rem;
    }
  `,
  imports: [DfBadge, DfIcon, RouterLink]
})
export class ComponentStatusComponent {
  readonly since = input(<string | undefined>undefined);
  readonly accessibility = input(<Accessibility | undefined>undefined);
  readonly status = input(<Status | undefined>undefined);
  readonly support = input(<Support | undefined>undefined);
  readonly specification = input(<string | undefined>undefined);

  /** Label of the specification link, derived from the last segment of its route (e.g. `/components/card` gives Card). */
  readonly specificationLabel = computed(() => {
    const slug = this.specification()?.split('/').filter(Boolean).pop() ?? '';
    return slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ');
  });
  readonly supportType = computed(() => {
    const support = this.support();
    return support ? supportDataList[support] : 'neutral';
  });
  readonly accessibilityData = computed(() => {
    const accessibility = this.accessibility();
    return accessibility ? accessibilityDataList[accessibility] : undefined;
  });
  readonly statusData = computed(() => {
    const status = this.status();
    return status ? statusDataList[status] : undefined;
  });
}
