import {
  Component,
  computed,
  contentChildren,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
  viewChildren,
  ViewEncapsulation
} from '@angular/core';
import { DfIcon, ɵxmark, ɵchevronRight, ɵellipsisVertical, ɵarrowLeft } from '@design-factory/angular/icon';
import { DfTopNavQuickActionButton } from './topnav-quick-action-button';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfDrawer } from '@design-factory/angular/drawer';
import { NgTemplateOutlet } from '@angular/common';
import { DfAppContainer } from '../app-container';
import { DF_TOPNAV_QUICK_ACTION_ELEMENT } from './topnav-quick-action-element';
import { DfTopNavQuickAction } from './topnav-quick-action';
import { DfTopNavQuickActionSearch } from './topnav-quick-action-search';
import { DfIconButton } from '@design-factory/angular/button';
import { DfTopNav } from '../topnav';
import { DfSeparator } from '@design-factory/angular/separator';

/**
 * The TopNav quick actions component, used to display a list of quick action buttons in the TopNav. On large screens, the buttons are displayed inline, while on smaller screens, they are displayed in a drawer.
 *
 * See {@link https://design-factory.amadeus.net/components/topnav/developer#quick-actions|Design Factory example}
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-quick-actions',
  styles: `
    @use '@design-factory/components-styles/topnav/quick-actions';
    .df-topnav-drawer-host {
      display: none;
    }
  `,
  host: {
    '[style.display]': "'contents'",
    ngSkipHydration: 'true'
  },
  template: ` <div class="df-topnav-quick-actions">
    <div class="df-topnav-quick-actions-desktop">
      <ng-content />
    </div>
    <div class="df-topnav-quick-actions-mobile">
      <button
        dfIconButton
        appearance="text"
        variant="neutral"
        transparent
        [mirror]="mainNavAppliedStyle() === 'mirror'"
        aria-label="Toggle quick actions menu"
        i18n-aria-label="@@df.topnav.toggle-quick-actions.ariaLabel"
        (click)="menuExpanded.set(!menuExpanded())"
        [icon]="menuExpanded() ? xmarkIcon : ellipsisVerticalIcon"
      ></button>
      <df-drawer
        class="df-topnav-drawer-host"
        position="inline-end"
        className="df-topnav-quick-actions-drawer {{ !isMd() ? 'df-topnav-quick-actions-drawer-mobile' : '' }}"
        [(visible)]="menuExpanded"
        [focusOnInit]="false"
        [keepInDom]="false"
        [container]="drawerContainer()"
        [size]="null"
        [backdrop]="isMd()"
        [bodyScroll]="true"
        [animated]="false"
        [backdropAnimated]="true"
        #drawer
      >
        @let selected = selectedQuickAction();
        @if (selected) {
          <button
            type="button"
            class="df-topnav-drawer-button"
            (click)="prevSelectedQuickAction.set(selectedQuickAction()); selectedQuickAction.set(undefined)"
            #selectedBtn
          >
            <df-icon class="df-topnav-drawer-button-icon" [icon]="arrowLeftIcon" />
            <span>{{ selected.label() }}</span>
          </button>
          <df-separator class="df-topnav-drawer-divider" />
          <ng-container *ngTemplateOutlet="selected['actionContent']()" />
        } @else {
          <div class="df-topnav-drawer-buttons-container">
            @if (searchElement(); as search) {
              <div role="search" [attr.aria-label]="search.ariaLabel()">
                <ng-container [ngTemplateOutlet]="search['templateRef']()" />
              </div>
            }
            @for (actionElement of actionElements(); track actionElement) {
              @if (isButton(actionElement)) {
                <button
                  type="button"
                  class="df-topnav-drawer-button"
                  (click)="clickQuickAction(actionElement)"
                  [disabled]="actionElement.disabled()"
                  #drawerButton
                  [id]="actionLabelToId(actionElement)"
                >
                  <ng-template #dfQuickActionDefaultIcon>
                    <df-icon class="fal" [class]="actionElement.icon()" />
                  </ng-template>
                  <ng-container *ngTemplateOutlet="actionElement['actionIcon']() || dfQuickActionDefaultIcon" />
                  <span>{{ actionElement.label() }}</span>
                  @if (actionElement['actionContent']()) {
                    <df-icon
                      class="df-topnav-drawer-button-icon df-topnav-drawer-button-icon-end"
                      [icon]="chevronRightIcon"
                    />
                  }
                </button>
              } @else {
                <ng-container *ngTemplateOutlet="actionElement['drawerContent']() ?? actionElement['content']()" />
              }
            }
          </div>
        }
      </df-drawer>
    </div>
  </div>`,
  imports: [DfDrawer, NgTemplateOutlet, DfIconButton, DfIcon, DfSeparator],
  encapsulation: ViewEncapsulation.None
})
export class DfTopNavQuickActions {
  private readonly xmarkIcon = ɵxmark;
  private readonly chevronRightIcon = ɵchevronRight;
  private readonly ellipsisVerticalIcon = ɵellipsisVertical;
  private readonly arrowLeftIcon = ɵarrowLeft;

  /**
   * When true, the quick action buttons will be displayed in reversed order in the drawer on smaller screens. This is useful when the quick actions are defined in the template in the same order as the navigation items, so that the first quick action is closest to the navigation on smaller screens. Defaults to true.
   */
  readonly reversedVertical = input(true);
  /**
   * The container element in which the drawer will be rendered on smaller screens. By default, it will try to render in the drawer container provided by the app container, and if not available, it will render in the body element. This input can be used to specify a different container element for the drawer.
   */
  readonly tabletDrawerContainer = input<HTMLElement>();

  private readonly appContainer = inject(DfAppContainer, { optional: true });
  private readonly _actionElements = contentChildren(DF_TOPNAV_QUICK_ACTION_ELEMENT);
  private readonly drawer = viewChild('drawer', { read: DfDrawer });
  private readonly document = inject(DOCUMENT);
  private readonly selectedBtn = viewChild<ElementRef<HTMLElement>>('selectedBtn');
  private readonly drawerButtons = viewChildren<ElementRef<HTMLElement>>('drawerButton');

  // Responsive signals
  private readonly isMd = trackWindow('md', true);
  private readonly isLg = trackWindow('lg', true);

  // the drawer container is the app container drawer container if available, otherwise it falls back to the body element. On md screens, it can be overridden by the tabletDrawerContainer input
  private readonly drawerContainer = computed(() =>
    this.isMd()
      ? (this.tabletDrawerContainer() ??
        this.appContainer?.['drawerContainerActions']?.()?.nativeElement ??
        this.document.body)
      : this.document.body
  );

  private readonly actionElements = computed<(DfTopNavQuickActionButton | DfTopNavQuickAction)[]>(
    () =>
      (this.reversedVertical() && !this.isLg() ? [...this._actionElements()].reverse() : this._actionElements()).filter(
        (el) => !(el instanceof DfTopNavQuickActionSearch)
      ) as (DfTopNavQuickActionButton | DfTopNavQuickAction)[]
  );
  private readonly searchElement = computed(() =>
    this._actionElements().find((el) => el instanceof DfTopNavQuickActionSearch)
  );

  protected isButton(action: DfTopNavQuickActionButton | DfTopNavQuickAction): action is DfTopNavQuickActionButton {
    return action instanceof DfTopNavQuickActionButton;
  }

  protected isAction(action: DfTopNavQuickActionButton | DfTopNavQuickAction): action is DfTopNavQuickAction {
    return action instanceof DfTopNavQuickAction;
  }

  private readonly menuExpanded = signal(false);
  // the selected quick action in the
  private readonly selectedQuickAction = signal<DfTopNavQuickActionButton | undefined>(undefined);
  private readonly prevSelectedQuickAction = signal<DfTopNavQuickActionButton | undefined>(undefined);

  protected async clickQuickAction(actionBtn: DfTopNavQuickActionButton) {
    if (actionBtn['actionContent']()) {
      this.selectedQuickAction.set(actionBtn);
    } else {
      await this.drawer()!.close(false);
      actionBtn.act.emit();
    }
  }

  protected actionLabelToId(actionBtn: DfTopNavQuickActionButton): string {
    return 'df-drawer-button-' + actionBtn.label().toLocaleLowerCase().replace(/ /g, '-');
  }

  constructor() {
    // resets the menu state when resizing to large screens, as the drawer will be closed and the selected button will be hidden
    effect(() => {
      if (this.isLg()) {
        this.menuExpanded.set(false);
      }
    });
    effect(() => {
      if (!this.menuExpanded()) {
        this.selectedQuickAction.set(undefined);
      }
    });
    effect(() => {
      this.selectedBtn()?.nativeElement?.focus?.();
    });
    effect(() => {
      if (this.prevSelectedQuickAction() && this.drawerButtons().length > 0) {
        const prevSelectedBtn = this.drawerButtons().find(
          (btn) => btn.nativeElement.id === this.actionLabelToId(this.prevSelectedQuickAction()!)
        );
        prevSelectedBtn?.nativeElement?.focus?.();
        this.prevSelectedQuickAction.set(undefined);
      }
    });
  }

  private readonly mainNavAppliedStyle = inject(DfTopNav)['mainNavAppliedStyle'];
}
