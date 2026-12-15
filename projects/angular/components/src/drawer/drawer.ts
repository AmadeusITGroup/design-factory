import type { DrawerConfiguration, DrawerPosition, DrawerWidget } from '@design-factory/core/components/drawer';
import { createDrawer } from '@design-factory/core/components/drawer';
import type { NavManagerItemConfig } from '@design-factory/core/services/navManager';
import { createNavManager } from '@design-factory/core/services/navManager';
import { CollapseConfig, createCollapseTransition } from '@design-factory/core/services/transitions/collapse';
import { fadeTransition } from '@design-factory/core/services/transitions/simpleClassTransition';
import { generateId } from '@design-factory/core/utils/id';
import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  Directive,
  effect,
  input,
  model,
  output,
  TemplateRef,
  ViewEncapsulation
} from '@angular/core';
import {
  AgnosWidgetDirective,
  callWidgetFactory,
  UseDirective,
  UseMultiDirective
} from '@design-factory/angular/internals';
import { DfIconButton } from '@design-factory/angular/button';
import { ɵgripLines, ɵgripLinesVertical } from '@design-factory/angular/icon';

const verticalConfig: CollapseConfig = {
  dimension: 'height',
  hideClasses: ['df-collapse-hide'],
  showClasses: ['df-collapse-show'],
  animationPendingClasses: ['df-collapse-collapsing']
};

const horizontalConfig: CollapseConfig = {
  dimension: 'width',
  hideClasses: ['df-collapse-hide'],
  showClasses: ['df-collapse-show'],
  animationPendingClasses: ['df-collapse-collapsing', 'df-collapse-horizontal']
};

/**
 * Available drawer positions.
 */
export type DfDrawerPosition = DrawerPosition;

/**
 * Available drawer display configurations.
 * - `'overlay'`: the drawer overlays the page content with a backdrop.
 * - `'inline'`: the drawer stays in the document flow and moves content as it expands/resizes.
 */
export type DfDrawerConfiguration = DrawerConfiguration;

/**
 * A directive to define a template containing the header content of the drawer.
 */
@Directive({
  selector: 'ng-template[dfDrawerHeader]'
})
export class DfDrawerHeaderTemplate {}

/**
 * A directive to define a template containing the body content of the drawer.
 */
@Directive({
  selector: 'ng-template[dfDrawerBody]'
})
export class DfDrawerBodyTemplate {}

/**
 * A directive to define a template containing the footer content of the drawer.
 */
@Directive({
  selector: 'ng-template[dfDrawerFooter]'
})
export class DfDrawerFooterTemplate {}

/**
 * Marks the visible element that labels the drawer.
 * Its id is used as the drawer `aria-labelledby` unless that input is set.
 */
@Directive({
  selector: '[dfDrawerTitle]',
  host: { '[id]': 'id()' }
})
export class DfDrawerTitle {
  /**
   * The id applied to the title element.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());
}

/**
 * Enables users to show contextual content via a sliding panel from any screen edge.
 *
 * See {@link https://design-factory.amadeus.net/components/drawer|Design Factory documentation} for details and examples.
 * @since 21.1
 */
@Component({
  selector: 'df-drawer',
  imports: [NgTemplateOutlet, UseDirective, UseMultiDirective, DfIconButton],
  template: `
    @let isHidden = state.hidden();
    @let backdropHidden = state.backdropHidden();
    @if (!isHidden || keepInDom()) {
      @let isVertical = state.isVertical();
      @let drawerSize = size();
      <div
        class="df-drawer"
        [class]="state.className()"
        [dfUseMulti]="[directives.drawerPortalDirective, directives.drawerDirective]"
        [style.--df-drawer-size]="drawerSize !== null ? drawerSize + 'px' : ''"
      >
        <div class="df-drawer-container">
          <ng-template #defaultBodyTemplate>
            <ng-content />
          </ng-template>
          @if (hasSectionTemplates()) {
            @if (headerTemplate(); as header) {
              <div class="df-drawer-header">
                <ng-template [ngTemplateOutlet]="header" />
              </div>
            }
            <div class="df-drawer-body">
              @if (bodyTemplate(); as body) {
                <ng-template [ngTemplateOutlet]="body" />
              } @else {
                <ng-template [ngTemplateOutlet]="defaultBodyTemplate" />
              }
            </div>
            @if (footerTemplate(); as footer) {
              <div class="df-drawer-footer">
                <ng-template [ngTemplateOutlet]="footer" />
              </div>
            }
          } @else {
            <ng-template [ngTemplateOutlet]="defaultBodyTemplate" />
          }
          @if (state.resizable()) {
            <div
              class="df-drawer-splitter"
              tabindex="-1"
              [dfUse]="directives.splitterDirective"
              [style.align-items]="!isVertical ? 'center' : undefined"
              [style.justify-content]="isVertical ? 'center' : undefined"
            >
              <ng-content select="df-drawer-splitter-content">
                <button
                  dfIconButton
                  #splitterHandle
                  class="df-drawer-splitter-handle"
                  [icon]="isVertical ? gripLinesIcon : gripLinesVerticalIcon"
                  appearance="text"
                  [variant]="backdropHidden ? 'primary' : 'neutral'"
                  [mirror]="!backdropHidden"
                  transparent
                  i18n-aria-label="@@df.drawer.resize.ariaLabel"
                  aria-label="Resize drawer"
                  [dfUse]="[navManager.directive, navManagerConfig]"
                ></button>
              </ng-content>
            </div>
          }
        </div>
      </div>
    }
    @if (!backdropHidden) {
      <div
        class="df-drawer-backdrop"
        [dfUseMulti]="[directives.backdropPortalDirective, directives.backdropDirective]"
      ></div>
    }
  `,
  styles: "@use '@design-factory/components-styles/drawer';",
  encapsulation: ViewEncapsulation.None
})
export class DfDrawer extends AgnosWidgetDirective<DrawerWidget> {
  private readonly gripLinesIcon = ɵgripLines;
  private readonly gripLinesVerticalIcon = ɵgripLinesVertical;

  private readonly headerTemplate = contentChild(DfDrawerHeaderTemplate, { read: TemplateRef });
  private readonly bodyTemplate = contentChild(DfDrawerBodyTemplate, { read: TemplateRef });
  private readonly footerTemplate = contentChild(DfDrawerFooterTemplate, { read: TemplateRef });
  private readonly title = contentChild(DfDrawerTitle, { descendants: true });
  private readonly hasSectionTemplates = computed(
    () => !!this.headerTemplate() || !!this.bodyTemplate() || !!this.footerTemplate()
  );

  /**
   * If `true`, the drawer transitions are animated, otherwise they are instant.
   *
   * @defaultValue `true`
   */
  readonly animated = input(true, { transform: booleanAttribute });
  /**
   * If `true` the backdrop fade in / out will be animated.
   * Will use the `animated` input value if not specified.
   *
   * @defaultValue `true`
   */
  readonly backdropAnimated = input(true, { transform: booleanAttribute });

  /**
   * CSS classes to be applied on the widget main container
   *
   * @defaultValue ``
   */
  readonly className = input<string>('');
  /**
   * If `true` allows body scrolling when the drawer is open.
   *
   * @defaultValue `false`
   */
  readonly bodyScroll = input(false, { transform: booleanAttribute });
  /**
   * If `true` displays the backdrop element and disables the body scrolling, otherwise the body of the document is navigable
   *
   * @defaultValue `true`
   */
  readonly backdrop = input(true, { transform: booleanAttribute });
  /**
   * If `true` the drawer will be closed when clicking on the backdrop, otherwise the backdrop is static and non iteractive.
   *
   * @defaultValue `true`
   */
  readonly closeOnBackdropClick = input(true, { transform: booleanAttribute });
  /**
   * Which element should contain the drawer and backdrop DOM elements.
   * If it is not null, the drawer and backdrop DOM elements are moved to the specified container.
   * Otherwise, they stay where the widget is located.
   *
   * Defaults to `document.body` in the browser and `null` on the server.
   *
   * @defaultValue `document.body`
   */
  readonly container = input<HTMLElement | null>(null);
  /**
   * The size of the drawer in pixels.
   *
   * @defaultValue `300`
   */
  readonly size = model<number | null>(300);
  /**
   * If `true`, the drawer can be resized by the user.
   *
   * @defaultValue `false`
   */
  readonly resizable = input(false, { transform: booleanAttribute });
  /**
   * If `true`, the drawer is shown; otherwise, it is hidden.
   *
   * @defaultValue `false`
   */
  readonly visible = input(false, { transform: booleanAttribute });

  /**
   * If `true`, the drawer element is kept in the DOM when it is not visible.
   * This can be useful to preserve the state of the drawer content when it is hidden.
   *
   * @defaultValue `false`
   */
  readonly keepInDom = input(false, { transform: booleanAttribute });

  /**
   * The display configuration of the drawer.
   * - `'overlay'` (default): the drawer overlays the page content with a backdrop.
   * - `'inline'`: the drawer stays in the document flow and moves content as it expands/resizes.
   *
   * @defaultValue `'overlay'`
   */
  readonly configuration = input<DrawerConfiguration>('overlay');

  /**
   * The position of the drawer on the screen.
   *
   * @defaultValue `'inline-start'`
   */
  readonly position = input<DfDrawerPosition>('inline-start');

  /**
   * IDs of elements labelling the drawer.
   *
   * Takes precedence over the `dfDrawerTitle` element. An overlay drawer is a modal dialog and must have an
   * accessible name: use `dfDrawerTitle` on its visible heading or set this input.
   */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });

  /**
   * IDs of elements describing the drawer.
   */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaDescribedBy = input<string>(undefined, { alias: 'aria-describedby' });

  /**
   * Event to be triggered when the visible property changes.
   *
   * @param visible - new value of the visible propery
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  readonly visibleChange = output<boolean>();

  /**
   * Event to be triggered when the minimized state changes.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  readonly minimizedChange = output<boolean>();

  /**
   *  Event to be triggered when the maximized state changes.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  readonly maximizedChange = output<boolean>();

  /**
   * Event to be triggered when the user start or stop moving the drawer.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  readonly resizingChange = output<boolean>();

  /**
   * If `true` focuses the drawer when it is opened.
   *
   * @defaultValue `true`
   */
  readonly focusOnInit = input(true, { transform: booleanAttribute });

  private readonly navManager = createNavManager();

  private readonly navManagerConfig: NavManagerItemConfig = {
    keys: {
      Home: this.navManager.focusFirst,
      End: this.navManager.focusLast
    }
  };

  /**
   * Event to be triggered when the minimum size is reached.
   *
   * @defaultValue `null`
   */
  readonly minSize = output<void>();

  /**
   * Event to be triggered when the maximum size is reached.
   *
   * @defaultValue `null`
   */
  readonly maxSize = output<void>();

  constructor() {
    const widget = callWidgetFactory(createDrawer, {
      defaultConfig: {
        bodyScroll: false,
        backdrop: true,
        transition: createCollapseTransition(horizontalConfig),
        verticalTransition: createCollapseTransition(verticalConfig),
        backdropTransition: fadeTransition
      },
      events: {
        onSizeChange: (size) => {
          this.size.set(size);
        },
        onVisibleChange: (visible) => {
          this.visibleChange.emit(visible);
        },
        onMinimizedChange: (isMinimized) => {
          this.minimizedChange.emit(isMinimized);
        },
        onMaximizedChange: (isMaximized) => {
          this.maximizedChange.emit(isMaximized);
        },
        onResizingChange: (isResizing) => {
          this.resizingChange.emit(isResizing);
        }
      }
    });
    super(widget);
    effect(() =>
      this._agnosWidget.patch({
        ariaLabelledBy: this.ariaLabelledBy() ?? this.title()?.id() ?? '',
        ariaDescribedBy: this.ariaDescribedBy() ?? ''
      })
    );
  }

  /**
   * Trigger the opening of the drawer.
   *
   * @param animated - whether the transition should be animated. If the parameter is not defined, the `animated` is defined by the component input or the default config.
   *
   * @returns A promise that resolves once the opening transition has finished.
   */
  public open(animated?: boolean): Promise<void> {
    return this.api.open(animated);
  }

  /**
   * Trigger the closing of the drawer.
   *
   * @param animated - whether the transition should be animated. If the parameter is not defined, the `animated` is defined by the component input or the default config.
   *
   * @returns A promise that resolves once the closing transition has finished.
   */
  public close(animated?: boolean): Promise<void> {
    return this.api.close(animated);
  }
}
