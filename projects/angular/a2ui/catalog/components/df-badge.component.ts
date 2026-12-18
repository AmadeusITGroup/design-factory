import { Component, computed } from '@angular/core';
import { AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DfIcon } from '@design-factory/angular/icon';
import { DfBadge } from '@design-factory/angular/badge';
import { DfTooltip } from '@design-factory/angular/tooltip';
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
/** Badge guidelines: truncate after 30 characters (spaces included) and show the full text in a tooltip. */
const MAX_TEXT_LENGTH = 30;

@Component({
  selector: 'df-a2ui-badge',
  imports: [AccessibilityTargetDirective, DfBadge, DfIcon, DfTooltip],
  template: `
    <div [style.flex]="weight()">
      <df-badge
        a2uiAccessibilityTarget
        [attr.role]="role()"
        [attr.tabindex]="truncated() ? 0 : null"
        [dfTooltip]="text()"
        [dfTooltipDisabled]="!truncated()"
        [type]="type()"
        [appearance]="appearance()"
        [size]="size()"
      >
        @if (iconClass(); as iconClass) {
          <df-icon [class]="iconClass" />
        }
        {{ displayText() }}
      </df-badge>
    </div>
  `
})
export class DfBadgeComponent extends CatalogComponent<typeof BadgeApi> {
  /** A text bound to the data model can change while the page is open, so it is announced with `role="status"`. */
  readonly role = computed(() => (this.dynamic() ? 'status' : namedGroupRole(this.props())));
  private readonly dynamic = computed(() => {
    const raw = this.props()['text']?.raw;
    return typeof raw === 'object' && raw !== null;
  });
  readonly iconClass = computed(() => {
    const value = this.props()['iconClass']?.value();
    return typeof value === 'string' && value ? value : null;
  });
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly text = computed(() => (this.props()['text']?.value() as string | undefined) ?? '');
  private readonly characters = computed(() => Array.from(this.text()));
  // A tooltip needs a focusable host, so a truncated badge joins the tab order to let keyboard users read it.
  readonly truncated = computed(() => this.characters().length > MAX_TEXT_LENGTH);
  readonly displayText = computed(() =>
    this.truncated() ? `${this.characters().slice(0, MAX_TEXT_LENGTH).join('')}…` : this.text()
  );
  readonly type = computed<DfBadgeType>(() => this.clamp(this.props()['type']?.value(), BADGE_TYPES, 'info'));
  readonly appearance = computed<DfBadgeAppearance>(() =>
    this.clamp(this.props()['appearance']?.value(), BADGE_APPEARANCES, 'solid')
  );
  readonly size = computed<DfBadgeSize>(() => this.clamp(this.props()['size']?.value(), BADGE_SIZES, 'md'));

  private clamp<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
    return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
  }
}
