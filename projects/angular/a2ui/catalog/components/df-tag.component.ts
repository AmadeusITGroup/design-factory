import { Component, computed, effect, ElementRef, inject, isDevMode, signal } from '@angular/core';
import { A2uiRendererService, CatalogComponent } from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import { DfTag, DfTagButton } from '@design-factory/angular/tag';
import type { DfTagAppearance, DfTagSize, DfTagType } from '@design-factory/angular/tag';
import { DfTooltip } from '@design-factory/angular/tooltip';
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
const TAG_MODES = ['closable', 'actionable'] as const;
type TagMode = (typeof TAG_MODES)[number];
/** Tag guidelines: truncate after 30 characters (spaces included) and show the full text in a tooltip. */
const MAX_TEXT_LENGTH = 30;
const TABBABLE = 'a[href], button, input, select, textarea, [tabindex]';

@Component({
  selector: 'df-a2ui-tag',
  imports: [DfTag, DfTagButton, DfTooltip],
  template: `
    @if (mode() === 'actionable') {
      <div [style.flex]="weight()">
        <df-tag-button
          [attr.aria-description]="description()"
          [dfTooltip]="text()"
          [dfTooltipDisabled]="!truncated()"
          [type]="type()"
          [appearance]="appearance()"
          [size]="size()"
          [disabled]="disabled()"
          [aria-label]="ariaLabel()"
          (click)="handleAction()"
        >
          {{ displayText() }}
        </df-tag-button>
      </div>
    } @else if (!closed()) {
      <div [style.flex]="weight()">
        <df-tag
          [attr.aria-description]="description()"
          [dfTooltip]="text()"
          [dfTooltipDisabled]="!truncated()"
          [type]="type()"
          [appearance]="appearance()"
          [size]="size()"
          [disabled]="disabled()"
          [aria-label]="ariaLabel()"
          (closeRequested)="handleCloseRequested()"
        >
          {{ displayText() }}
        </df-tag>
      </div>
    }
  `
})
export class DfTagComponent extends CatalogComponent<typeof TagApi> {
  private readonly rendererService = inject(A2uiRendererService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  // The tag hides itself once closed, so the close has a visible effect even without an `action`.
  readonly closed = signal(false);
  readonly surface = computed(() => this.rendererService.surfaceGroup.getSurface(this.surfaceId()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly text = computed(() => (this.props()['text']?.value() as string | undefined) ?? '');
  private readonly characters = computed(() => Array.from(this.text()));
  // A tag is always focusable (close or button), so its tooltip is reachable by keyboard without any extra tabindex.
  readonly truncated = computed(() => this.characters().length > MAX_TEXT_LENGTH);
  readonly displayText = computed(() =>
    this.truncated() ? `${this.characters().slice(0, MAX_TEXT_LENGTH).join('')}…` : this.text()
  );
  readonly mode = computed<TagMode>(() => this.clamp(this.props()['mode']?.value(), TAG_MODES, 'closable'));
  readonly type = computed<DfTagType>(() => this.clamp(this.props()['type']?.value(), TAG_TYPES, 'info'));
  readonly appearance = computed<DfTagAppearance>(() =>
    this.clamp(this.props()['appearance']?.value(), TAG_APPEARANCES, 'soft')
  );
  readonly size = computed<DfTagSize>(() => this.clamp(this.props()['size']?.value(), TAG_SIZES, 'md'));
  readonly disabled = computed(() => (this.props()['disabled']?.value() as boolean | undefined) ?? false);
  private readonly a11y = computed(
    () => (this.props()['@accessibility']?.value() ?? {}) as { label?: unknown; description?: unknown }
  );
  // df-tag and df-tag-button require an accessible name: the `@accessibility` label, or else the full text, is the
  // name. As the Tag accessibility guidelines ask, it also says which key removes or selects the tag. The
  // `a2uiAccessibilityTarget` directive is not used: it would write the bare label over this name.
  readonly ariaLabel = computed(() => {
    const label = this.a11y().label;
    const name = typeof label === 'string' && label ? label : this.text();
    return this.mode() === 'actionable'
      ? $localize`:@@df.a2ui.tag.actionAriaLabel:${name}:name:. Press Enter to select`
      : $localize`:@@df.a2ui.tag.ariaLabel:${name}:name:. Press Delete to remove`;
  });
  readonly description = computed(() => {
    const description = this.a11y().description;
    return typeof description === 'string' && description ? description : null;
  });

  constructor() {
    super();
    // A static label has no interaction, which the Tag guidelines forbid: an actionable tag needs an `action`.
    effect(() => {
      if (isDevMode() && this.mode() === 'actionable' && !this.props()['action']) {
        console.warn(
          `A2UI Tag "${this.componentId()}" is actionable but has no \`action\`. A tag without a clear interaction is not allowed: use a Badge for a static label.`
        );
      }
    });
  }

  handleAction(): void {
    this.dispatch((action) => action);
  }

  handleCloseRequested(): void {
    // The tag had the focus and is about to leave the DOM: hand the focus over first, or it falls back to the page body.
    this.moveFocusAway();
    this.closed.set(true);

    // Only an event carries the closed context; a functionCall is forwarded unchanged.
    this.dispatch((action) =>
      'event' in action
        ? { event: { ...action.event, context: { ...(action.event.context ?? {}), closed: true } } }
        : action
    );
  }

  private dispatch(build: (action: Action) => Action): void {
    // The binder resolves `action` to an async closure; the declared action object is on `raw`.
    const action = this.props()['action']?.raw as Action | undefined;
    const surface = this.surface();
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      void surface.dispatchAction(dataContext.resolveAction(build(action)), this.componentId());
    }
  }

  // Focuses the next focusable element after the tag, else the previous one (like the Tag developer guide does).
  private moveFocusAway(): void {
    const tag = this.host.querySelector('df-tag');
    if (!tag) return;
    const candidates = Array.from(this.host.ownerDocument.querySelectorAll<HTMLElement>(TABBABLE)).filter(
      (el) => !this.host.contains(el) && el.tabIndex >= 0 && !el.matches(':disabled, [aria-disabled="true"]')
    );
    const next = candidates.find((el) => tag.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    (next ?? candidates.at(-1))?.focus();
  }

  private clamp<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
    return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
  }
}
