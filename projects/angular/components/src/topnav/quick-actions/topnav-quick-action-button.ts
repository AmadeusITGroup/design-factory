import {
  booleanAttribute,
  Component,
  contentChild,
  Directive,
  effect,
  inject,
  input,
  output,
  TemplateRef,
  untracked,
  viewChild
} from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfPopover, DfPopoverAnchor } from '@design-factory/angular/popover';
import { NgTemplateOutlet } from '@angular/common';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DF_TOPNAV_QUICK_ACTION_ELEMENT, DfTopNavQuickActionElement } from './topnav-quick-action-element';
/**
 * @import { DfTopNavQuickActions } from '@design-factory/angular/topnav';
 */
import { DfButton } from '@design-factory/angular/button';
import { DfTopNav } from '../topnav';

/**
 * The TopNav action content directive, used to provide the content of the popover or drawer associated to a {@link DfTopNavQuickActionButton}.
 *
 * It is showed in a popover in desktop and in a drawer on tablet and mobile when the associated quick action button is clicked.
 * @since 21.1
 */
@Directive({ selector: 'ng-template[dfTopNavQuickActionButtonContent]' })
export class DfTopNavQuickActionButtonContent {}

/**
 * The TopNav action icon directive, used to provide a custom icon for the {@link DfTopNavQuickActionButton}.
 *
 * If not provided, the quick action button will use the default icon specified by the {@link DfTopNavQuickActionButton.icon} input.
 * @since 21.1
 */
@Directive({ selector: 'ng-template[dfTopNavQuickActionButtonIcon]' })
export class DfTopNavQuickActionButtonIcon {}

/**
 * The TopNav quick action button component, used to display a quick action button in the TopNav.
 *
 * It should be used inside a {@link DfTopNavQuickActions} component.
 *
 * It can be associated with a popover content using the {@link DfTopNavQuickActionButtonContent} directive or be used alone with the {@link DfTopNavQuickActionButton.act} output.
 *
 * The icon can be set through the {@link DfTopNavQuickActionButton.icon} input or by using the {@link DfTopNavQuickActionButtonIcon} directive.
 *
 * See {@link https://design-factory.amadeus.net/components/topnav/developer#quick-actions|Design Factory example}
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-quick-action-button',
  template: `
    <button
      dfButton
      transparent
      appearance="text"
      [variant]="appearance()"
      [mirror]="mainNavAppliedStyle() === 'mirror'"
      [attr.aria-label]="label()"
      [dfPopover]="popover"
      [dfPopoverDisabled]="!actionContent()"
      [disabled]="disabled()"
      (click)="act.emit()"
      class="df-btn-icononly df-topnav-quick-action-btn"
    >
      <ng-template #dfTopNavQuickActionDefaultIcon>
        <df-icon class="df-topnav-toggle-icon fal" [class]="icon()" />
      </ng-template>
      <ng-container *ngTemplateOutlet="actionIcon() || dfTopNavQuickActionDefaultIcon" />
    </button>
    <df-popover #popover placement="bottom-end" container="body">
      <ng-template>
        <ng-container *ngTemplateOutlet="actionContent() || null" />
      </ng-template>
    </df-popover>
  `,
  imports: [DfButton, DfPopover, DfPopoverAnchor, NgTemplateOutlet, DfIcon],
  providers: [{ provide: DF_TOPNAV_QUICK_ACTION_ELEMENT, useExisting: DfTopNavQuickActionButton }]
})
export class DfTopNavQuickActionButton extends DfTopNavQuickActionElement {
  /**
   * The appearance of the quick action button, which will determine its color. It can be either 'primary' or 'neutral'.
   */
  readonly appearance = input<'primary' | 'neutral'>('neutral');
  /**
   * The label of the quick action button, which will be used as the aria-label attribute for accessibility on desktop and label in the drawer.
   */
  readonly label = input.required<string>();
  /**
   * The icon of the quick action button.
   */
  readonly icon = input<string>();
  /**
   * Whether the quick action button is disabled or not.
   */
  readonly disabled = input(false, { transform: booleanAttribute });
  /**
   * The event emitted when the quick action button is clicked. It can be used to perform an action instead of showing the associated popover or drawer content.
   */
  readonly act = output();

  private readonly actionContent = contentChild(DfTopNavQuickActionButtonContent, { read: TemplateRef });
  private readonly actionIcon = contentChild(DfTopNavQuickActionButtonIcon, { read: TemplateRef });

  private readonly popover = viewChild.required<DfPopover>('popover');

  private readonly isLg = trackWindow('lg');

  constructor() {
    super();
    /**
     * Need to close the popover on smaller screen
     */
    effect(() => {
      if (!this.isLg() || !this.actionContent()) {
        untracked(() => {
          void this.popover().close(false);
        });
      }
    });
  }

  private readonly mainNavAppliedStyle = inject(DfTopNav)['mainNavAppliedStyle'];
}
