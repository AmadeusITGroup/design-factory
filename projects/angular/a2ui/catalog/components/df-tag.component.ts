import { Component, computed } from '@angular/core';
import { AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DfTag } from '@design-factory/angular/tag';
import type { DfTagAppearance, DfTagSize, DfTagType } from '@design-factory/angular/tag';
import { TagApi } from './df-tag.api';

const TAG_TYPES: readonly DfTagType[] = [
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
const TAG_APPEARANCES: readonly DfTagAppearance[] = ['soft', 'outline'];
const TAG_SIZES: readonly DfTagSize[] = ['md', 'lg'];

@Component({
  selector: 'df-a2ui-tag',
  imports: [AccessibilityTargetDirective, DfTag],
  template: `
    <df-tag
      a2uiAccessibilityTarget
      [style.flex]="weight()"
      [type]="type()"
      [appearance]="appearance()"
      [size]="size()"
      [disabled]="disabled()"
      [closable]="false"
      [aria-label]="ariaLabel()"
    >
      {{ text() }}
    </df-tag>
  `
})
export class DfTagComponent extends CatalogComponent<typeof TagApi> {
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly text = computed(() => (this.props()['text']?.value() as string | undefined) ?? '');
  readonly type = computed<DfTagType>(() => this.clamp(this.props()['type']?.value(), TAG_TYPES, 'info'));
  readonly appearance = computed<DfTagAppearance>(() =>
    this.clamp(this.props()['appearance']?.value(), TAG_APPEARANCES, 'soft')
  );
  readonly size = computed<DfTagSize>(() => this.clamp(this.props()['size']?.value(), TAG_SIZES, 'md'));
  readonly disabled = computed(() => (this.props()['disabled']?.value() as boolean | undefined) ?? false);
  // df-tag requires an accessible name and already has role="group". The tag is presentational here
  // (`[closable]="false"`: no close control, removal shortcuts or tab stop), so the `@accessibility` label, or else the visible text, is the name.
  readonly ariaLabel = computed(() => {
    const a11y = this.props()['@accessibility']?.value() as { label?: unknown } | undefined;
    return typeof a11y?.label === 'string' && a11y.label ? a11y.label : this.text();
  });

  private clamp<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
    return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
  }
}
