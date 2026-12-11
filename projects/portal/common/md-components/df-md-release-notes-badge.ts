import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import { DfBadge, type DfBadgeType } from '@design-factory/angular/badge';
import { DfIcon } from '@design-factory/angular/icon';

export type MdReleaseNotesBadgeType = 'added' | 'removed' | 'updated';

const BADGE_TYPE: Record<MdReleaseNotesBadgeType, DfBadgeType> = {
  added: 'success',
  removed: 'danger',
  updated: 'info'
};

const BADGE_ICON: Record<MdReleaseNotesBadgeType, string> = {
  added: 'fa-plus-circle',
  removed: 'fa-minus-circle',
  updated: 'fa-refresh'
};

@Component({
  selector: 'df-md-release-notes-badge',
  imports: [DfBadge, DfIcon],
  template: `<df-badge class="mt-6 mb-5" size="sm" [type]="badgeType()"
    ><df-icon class="fa-light" [class]="badgeIcon()" /> <ng-content
  /></df-badge>`,
  encapsulation: ViewEncapsulation.None
})
export class MdReleaseNotesBadge {
  readonly type = input<MdReleaseNotesBadgeType, string | undefined>('updated', {
    transform: (value: string | undefined) => (value?.toLowerCase() as MdReleaseNotesBadgeType) ?? 'updated'
  });

  protected readonly badgeType = computed(() => BADGE_TYPE[this.type()] ?? BADGE_TYPE.updated);
  protected readonly badgeIcon = computed(() => BADGE_ICON[this.type()] ?? BADGE_ICON.updated);
}
