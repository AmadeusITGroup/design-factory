import { Component, computed } from '@angular/core';
import { AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DfBadge } from '@design-factory/angular/badge';
import type { DfBadgeAppearance, DfBadgeSize, DfBadgeType } from '@design-factory/angular/badge';
import { BadgeApi } from './df-badge.api';
import { namedGroupRole } from './df-named-group-role';

const BADGE_TYPES: readonly DfBadgeType[] = [
  'success',
  'info',
  'warning',
  'danger',
  'neutral',
  'tip',
  'chromatic1',
  'chromatic2',
  'white'
];
const BADGE_APPEARANCES: readonly DfBadgeAppearance[] = ['solid', 'dot'];
const BADGE_SIZES: readonly DfBadgeSize[] = ['sm', 'md', 'lg'];

@Component({
  selector: 'df-a2ui-badge',
  imports: [AccessibilityTargetDirective, DfBadge],
  template: `
    <df-badge
      a2uiAccessibilityTarget
      [attr.role]="role()"
      [style.flex]="weight()"
      [type]="type()"
      [appearance]="appearance()"
      [size]="size()"
    >
      {{ text() }}
    </df-badge>
  `
})
export class DfBadgeComponent extends CatalogComponent<typeof BadgeApi> {
  readonly role = computed(() => namedGroupRole(this.props()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly text = computed(() => (this.props()['text']?.value() as string | undefined) ?? '');
  readonly type = computed<DfBadgeType>(() => this.clamp(this.props()['type']?.value(), BADGE_TYPES, 'info'));
  readonly appearance = computed<DfBadgeAppearance>(() =>
    this.clamp(this.props()['appearance']?.value(), BADGE_APPEARANCES, 'solid')
  );
  readonly size = computed<DfBadgeSize>(() => this.clamp(this.props()['size']?.value(), BADGE_SIZES, 'md'));

  private clamp<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
    return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
  }
}
