/* eslint-disable @angular-eslint/component-selector */
import { booleanAttribute, Component, computed, ElementRef, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLinkActive } from '@angular/router';
import { ɵDfButtonHost } from '@design-factory/angular/button';
import { generateId } from '@design-factory/core/utils/id';
import { DfTabClose } from './tab-close';
import { DfTabSetNav } from './tabset-nav';

/**
 * A routed tab with projected, non-interactive label content. Apply `RouterLink` to the same anchor.
 *
 * @since 22.1
 */
@Component({
  selector: 'a[dfTabLink]',
  imports: [DfTabClose],
  host: {
    class: 'df-tabset-tab',
    role: 'tab',
    '[id]': 'id()',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.aria-controls]': 'tabset.panelId()',
    '[attr.aria-keyshortcuts]': 'closable() && !disabled() ? "Delete" : null',
    '[attr.tabindex]': 'tabset.focus.tabIndex(this)',
    '(focus)': 'tabset.focus.onFocus(this)',
    '(keydown)': 'onKeyDown($event)',
    '(keyup)': 'onKeyUp($event)'
  },
  hostDirectives: [
    { directive: ɵDfButtonHost, inputs: ['disabled'] },
    { directive: RouterLinkActive, inputs: ['routerLinkActiveOptions'] }
  ],
  template: `
    <span class="df-tabset-label"><ng-content /></span>
    @if (closable()) {
      <span dfTabClose [disabled]="disabled()" (closeRequested)="closeRequested.emit()"></span>
    }
  `
})
export class DfTabLink {
  /** ID of the tab anchor. Generated when omitted. */
  readonly id = input(generateId());

  /** Whether this link is the tabset's selected link for the current route. */
  readonly isSelected = computed(() => this.tabset.selectedTab() === this);

  /** Shows a close control. Clicking it, or pressing Delete on the focused tab, emits `closeRequested`. */
  readonly closable = input(false, { transform: booleanAttribute });

  /**
   * Emits when the user clicks the close icon or presses Delete on a focused, enabled, closable tab.
   * The application is responsible for removing the tab; the tabset does not remove the link or navigate.
   * Removing a focused link moves focus to the next enabled link, or the previous enabled link if none follows.
   */
  readonly closeRequested = output<void>();

  protected readonly tabset = inject(DfTabSetNav);
  private readonly activeLink = inject(RouterLinkActive);
  /** @internal */
  readonly active = toSignal(this.activeLink.isActiveChange, { initialValue: this.activeLink.isActive });
  /** @internal */
  readonly disabled = inject(ɵDfButtonHost).disabled;
  /** @internal */
  readonly element = inject<ElementRef<HTMLAnchorElement>>(ElementRef).nativeElement;

  constructor() {
    this.activeLink.routerLinkActiveOptions = {
      paths: 'subset',
      queryParams: 'ignored',
      matrixParams: 'ignored',
      fragment: 'ignored'
    };
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (event.key === ' ') {
      event.preventDefault();
    }
    if (event.key === 'Delete' && this.closable() && !this.disabled()) {
      this.closeRequested.emit();
    }
    this.tabset.focus.onKeyDown(event, this);
  }

  protected onKeyUp(event: KeyboardEvent): void {
    if (event.key === ' ') {
      event.preventDefault();
      // Match native buttons: activate on Space release, through the existing disabled/RouterLink click path.
      this.element.click();
    }
  }
}
